# XobiyaERP Website Redesign — Research & Technical Audit

## 1. Existing Stack Verified
- **Frontend**: React 19.0.1, TypeScript 5.8, Vite 6.2.3, Tailwind CSS v4 (`@tailwindcss/vite` 4.1.14), `react-router-dom` 6.30.6, `motion` 12.38.0, `lucide-react` 0.546.0, `recharts` 3.8.1.
- **Backend (Primary)**: Node.js + Express 4.21 + Knex 3.2 + MySQL2 (`server/`).
- **Authenticated Routes**: `/dashboard`, `/ecosystem`, `/workers`, `/positions`, `/absences`, `/assignments`, `/requisitions`, `/procurement`, `/sales`, `/login`.
- **Note on Legacy References**: The repository also contains secondary PHP/Python scaffolding in `backend/`, while the active production web app served by `npm run dev` / `npm run build` is the React + Vite frontend in `src/`. All public website pages preserve this architecture with zero breaking changes to existing ERP routes, authentication, or database schemas.

## 2. Implemented vs. Planned Modules
- **Live Workspace Modules**: Dashboard, ERP Ecosystem, Workers, Positions, Absences, Assignments, Requisitions, Procurement, Sales & CRM.
- **Roadmap / Connected Suite Pages**: Additional modules (Recruitment, Attendance, Payroll, Performance, Accounting, Invoicing, Expenses, Financial Reports, Contacts, Customer Management, Inventory, Manufacturing, Logistics, Assets, Projects, Documents, Calendar, Chat, Help Desk) receive honest, dedicated `/products/:slug` pages explaining their capabilities and cross-module connections without fabricating fake certifications or customer counts.

## 3. Agency Agents & Skills Applied
- `agency-ui-designer` — Tokenized color, spacing, Inter + Manrope typography, and accessible focus states.
- `agency-ux-architect` — Light/dark theme architecture, responsive rail/drawer navigation, and `/products/:slug` IA.
- `agency-ui-finish-gate-reviewer` — Product-specific UI mockups instead of generic filler or stock photos.
- `agency-frontend-developer` — Reusable React/TypeScript templates, `MotionConfig reducedMotion="user"`, zero unnecessary dependencies.
- `agency-section-508-accessibility-specialist` — Semantic landmarks, ARIA tabs/accordions/dialogs, keyboard navigation, and contrast compliance.
