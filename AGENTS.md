# Agent Instructions — XobiyaHR Frontend

These rules exist to prevent broken imports, missing dependencies, and features
that only appear to work. Apply them on **every** task that adds or changes a
route, page, component, or dependency.

## Pre-flight: verify before writing code

1. **Paths** — Confirm the exact file exists at the path you intend to import.
   Check directory casing and nesting (for example `src/pages/crm/Crm.tsx`, not
   `src/pages/Crm.tsx`). Use a file search; never rely on memory.
2. **Aliases** — Read `vite.config.ts` and `tsconfig.json`. Confirm aliases such
   as `@` resolve to the same real directory in both. Do not assume `@` means
   `src/`.
3. **Exports** — For every named import, confirm the symbol is actually exported
   by the target file. Do not invent hooks or components (for example `useApi`)
   that were never defined.
4. **Dependencies** — For every third-party package, confirm it is listed in
   `package.json` and installed. If it is missing, either install it explicitly
   or implement the feature with what already exists. Never import a package or
   UI-kit path on assumption.
5. **Icons and symbols** — Verify icon/component names exist in the installed
   version of the library before using them.
6. **No dead imports** — Remove imports you do not use. An unused import that
   points to a missing file still breaks Vite's pre-transform and the build.

## Post-flight: verify after writing code

7. Run `npm run build`. Fix **all** reported errors, not just the first one.
   A successful transform of one file does not validate the whole module graph.
8. If a dev server is available, confirm the changed modules transform without
   errors and that the affected route loads.
9. Report what you verified. If something cannot be verified, stop and ask
   instead of guessing.

## Project conventions

- Frontend source lives in `src/`. The `@` alias maps to `src/`.
- Feature pages may live in subdirectories (for example `src/pages/crm/` and
  `src/pages/accounting/`). Import them at their full relative path.
- Shared API client: `src/lib/api.js`. Feature modules use `useApi()` and its
  generic `get/post/put/patch/delete` helpers; those helpers strip a duplicate
  leading `/api` because `API_BASE` already ends in `/api`.
- Shared UI primitives live in `src/components/ui/`. Use them instead of adding
  a new UI dependency.
- Toasts require `ToastProvider` (already mounted in `App.tsx`); call `useToast()`
  inside it.
- `npm run build` runs Vite only. `npm run lint` runs `tsc --noEmit`; if the
  project lacks React type packages, rely on the build and report the gap
  rather than silently ignoring it.
