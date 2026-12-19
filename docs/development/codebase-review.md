# Codebase Review & Improvement Report

Scope: frontend review requested via `agent.md`, using the guardrails in `AGENTS.md`.
Date: 2026-12-19. All changes are uncommitted.

## Method

- Discovery: `./.agency/` is absent; the harness-provided `agency-*` agents were used instead (see `discovery-and-assignment.md`).
- Three independent read-only reviews: correctness/imports, security, UI consistency/accessibility.
- Mechanical verification with `npm run lint`, `npm run build`, and dev-server module transforms.
- Existing design system (`docs/website-redesign/design-system.md`) was treated as the single source of truth.

## Findings fixed

### Correctness and build

| Finding | Fix |
|---|---|
| Original Vite failure: `Failed to resolve import "./pages/Crm"` | Import corrected to `./pages/crm/Crm`; CRM module rewritten to remove missing packages, invalid icons, and undefined variables. |
| `@` alias inconsistent between Vite and TypeScript | Both now resolve to `src/`. |
| `useApi()` and generic `get/post/put/patch/delete` helpers did not exist | Added to `src/lib/api.js` with `/api` prefix normalization. |
| Shared UI primitives missing | Added `card`, `button`, `input`, `select`, `table`, `badge`, `use-toast` under `src/components/ui/`; `ToastProvider` mounted in `App.tsx`. |
| `npm run lint` failed with 23 type errors | Root cause: React type packages missing. Installed `@types/react` and `@types/react-dom` as dev dependencies and added `src/vite-env.d.ts` for Vite client types. Remaining real errors fixed. |
| `Accounting.tsx` guarded on nonexistent `user.company_id` and redirected to unregistered `/setup-company` | Guard removed; dead `useAuth`/`useTheme`/`useNavigate`/`useState` imports removed. |
| `Account.tsx`-style broken classes: `dark-bg-[...]`, `text-semibold`, literal `{className}` | Replaced with `bg-[var(--bg-canvas)]`, `font-semibold`, and template interpolation. |
| `Assignments.tsx` filtered positions on undeclared `status` field | Added optional `status` to the local `Position` interface. |
| `TableCell` could not accept `colSpan` | Table cell/head primitives now use `TdHTMLAttributes`/`ThHTMLAttributes`. |
| Dead imports in `Absences`, `Assignments`, `Requisitions`, `Workers` | Removed. |
| CRM row actions threw without a catch (unhandled rejection, no feedback) | `LeadsKanban` wraps row actions, calls `onLeadsChanged`, and shows a destructive toast on failure. |
| Dashboard "View All Requests" had no handler; hardcoded 84% progress bar; non-functional Real-time/Historical toggle | Button wired to `/absences`; fake progress bar and fake toggle removed. |
| Workers table showed hardcoded "Synced" for every row | Now renders the real `worker.status` field. |

### Security

| Finding | Fix / status |
|---|---|
| Hardcoded demo admin credentials and "Bypass Login" button | Gated behind `import.meta.env.DEV`; production builds no longer include the control. Email placeholder changed to `you@company.com`. |
| Cleartext API fallback `http://localhost:4000/api` | Production startup now logs an explicit error if `VITE_API_URL` is missing or non-HTTPS. |
| JWT in `localStorage` (`xobiya_token`) | **Open.** Requires backend cookie auth (`HttpOnly; Secure; SameSite=Lax`) and `credentials: 'include'`; do not change unilaterally. |
| Client-only auth/role gating (`App.tsx`, `AppSidebar.tsx`, `CommandPalette.tsx`) | **Open.** These are UX controls only; every API endpoint must enforce auth and roles server-side. |
| DB credentials in `docker/docker-compose.yml` and `backend/fastapi/config.py` | Out of scope for this frontend review. |
| Unsafe HTML sinks, token/password/PII console logging, other hardcoded secrets | Clean in reviewed frontend source. |

### UI consistency and accessibility

| Finding | Fix |
|---|---|
| Shared button/badge primary used blue instead of documented `#FE4E00` accent | Variants now use the documented accent/hover/accessible-text colors. |
| Search inputs relied on placeholder only | Added `aria-label` to search fields across assignments, positions, modules, requisitions, CRM, and workers. |
| Select triggers had no accessible name/state | `SelectTrigger` now accepts `aria-label`, exposes `aria-haspopup="listbox"` and `aria-expanded`; CRM report filters pass labels. |
| Icon-only buttons had no accessible name | Added `aria-label` to modal close buttons, selection controls, and approve/reject/cancel actions. |
| 46 form controls had visually associated but programmatically unlinked labels | Added matching `aria-label` values (derived from each label) via a deterministic one-off script; JSX/TypeScript verified afterwards. |
| Login form labels had no `htmlFor`, errors had no live region | Added `htmlFor`/`id`, `autocomplete`, and `role="alert"`/`aria-live="polite"`. |

Non-blocking deviation retained: several legacy pages still use raw Tailwind buttons instead of the shared `Button` primitive. This is styling consistency only, not a functional or accessibility defect, and was left unchanged to avoid an unrelated broad refactor.

## Verification

| Check | Result |
|---|---|
| `npm run lint` (`tsc --noEmit`) | Pass, no errors. |
| `npm run build` | Pass — 2773 modules transformed. Only Vite's >500 kB chunk warning remains. |
| Dev server transforms | HTTP 200 for `/`, `App.tsx`, `LoginPage`, `Dashboard`, `Workers`, `Absences`, `Assignments`, `Positions`, `Procurement`, `Requisitions`, `Sales`, accounting page, all five CRM pages, and the shared select/table primitives. |
| Import paths / named exports / package presence / lucide icon names / route targets | Clean per correctness review. |

## Open risks

1. JWT stored in `localStorage` — XSS-exfiltratable; coordinate a backend cookie-auth migration.
2. Client-side role gating — must be enforced server-side on every endpoint.
3. Bundle size ~1.12 MB (313 kB gzip) — consider route-level code splitting.
4. `.agency/` missing — the repository-local agent workflow described in `agent.md` could not be executed.
5. DB credentials in compose/FastAPI config — outside this frontend scope but should be moved to environment secrets.
