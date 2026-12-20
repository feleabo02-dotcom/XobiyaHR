# Discovery & Agent Assignment — Frontend Review

Generated for the review requested in `agent.md` and the guardrails in `AGENTS.md`.

## 1. Repository discovery

| Item | Finding |
|---|---|
| `./.agency/` | **Absent.** The `agent.md` prerequisite cannot be met in this checkout. No agents, skills, or workflows were invented to fill the gap. |
| Installed agent capability | The harness exposes `agency-*` skills/subagents (code review, security, design/UI, architecture, etc.). These were used instead of the missing repository. |
| Frontend source | `src/` — 47 TS/TSX/JS/CSS files. Feature pages include `src/pages/crm/`, `src/pages/accounting/`, and flat `src/pages/*`. |
| Shared UI kit | `src/components/ui/` — card, button, input, select, table, badge, use-toast. |
| Design system | `docs/website-redesign/design-system.md` (Inter/Manrope, `#FE4E00` accent, dark surfaces). |
| Prior research | `docs/website-redesign/{research-report,sitemap,final-summary}.md` and `docs/odoo-replication/**` already exist. No duplicate research was produced. |
| Build | `npm run build` (Vite). `npm run lint` runs `tsc --noEmit`, but React type packages are not installed in `package.json`. |

## 2. Agent assignment matrix

| Agent (harness `agency-*`) | Assignment | Expected deliverable | Status |
|---|---|---|---|
| `engineering-code-reviewer` | Import paths, named exports, absent packages, dead imports, icon names, route integrity, broken state logic in CRM/accounting pages | Concise findings with `file:line` | Completed |
| `security-senior-secops` | Secrets, unsafe HTML, token/session storage, route guards, console exposure | Severity-ranked findings with `file:line` | Completed |
| `design-ui-finish-gate-reviewer` | Shared-primitive adoption, accessibility blockers, non-working dynamic Tailwind classes, fake data | Concise findings with `file:line` | Completed |
| Lead (this session) | Discovery, build verification, alias/config checks, implementing fixes, final report | Verified build + documented outcomes | Completed |

## 3. Execution gates

| Gate | Requirement | Status |
|---|---|---|
| Gate 1 — Before development | Inspect security architecture, auth, tenant boundaries | Covered by security review; results pending |
| Gate 2 — During architecture | No competing design systems; shared UI kit | Existing kit confirmed; findings pending |
| Gate 3 — During implementation | No invented endpoints/packages; no dead imports | Guardrails applied in `AGENTS.md` |
| Gate 4 — Before release | Run build, fix all errors, verify routes | `npm run build` passes (see `codebase-review.md`) |

## 4. Known gaps

- `.agency` is missing: required Agency Agent skills/workflows from `agent.md` are unavailable.
- React type packages were absent; `@types/react` and `@types/react-dom` were installed and `src/vite-env.d.ts` added, so `npm run lint` is now a reliable gate (passes).
- Large single bundle (~1.1 MB) is reported by Vite; code splitting is not yet implemented.

## 5. Final report

See `docs/development/codebase-review.md` for findings fixed, verification results, and open risks.
