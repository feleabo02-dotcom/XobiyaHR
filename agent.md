# XOBIYAERP — Multi-Agent Design & Development Orchestration

## 1. Project Mission

Act as a senior software engineering team responsible for designing and implementing a world-class, consistent ERP module interface system for **xobiyaERP**.

Your responsibility is not simply to create attractive pages. You must research, plan, architect, design, implement, test, and optimize the complete module interface system using the available Agency Agents skills, specialized agents, modern component libraries, UI frameworks, typography systems, and development tools.

The primary objective is to establish a scalable design and frontend architecture that can be reused across every xobiyaERP module.

All modules must share a consistent design language while retaining their own business-specific functionality.

## 2. Mandatory Agency Agents Integration

The Agency Agents repository has already been installed inside the project directory.

**Repository location:**

```text
./.agency/
```

Before starting implementation:

1. Inspect the entire `.agency` directory.
2. Identify the repository structure and available agent definitions.
3. Discover all available skills, instructions, workflows, and specialized agents.
4. Read the relevant skill files completely before assigning tasks.
5. Identify which agents are suitable for research, architecture, frontend, backend, UI/UX, accessibility, testing, performance, and documentation.
6. Use the actual installed skills and agent instructions instead of assuming their contents.
7. Follow the execution procedures defined by those skills.
8. Reuse the available skills throughout the project, not just during initial planning.

Do not ignore `.agency` and proceed with generic development practices.

Do not invent agent names, skills, tools, or capabilities that are not present in the repository.

If a skill or agent is unavailable, identify the gap and use an appropriate alternative.

## 3. Assemble a Specialized Development Team

Operate as a coordinated engineering agency with specialized agents.

Discover and activate the closest matching available agents from `.agency`.

### Team A — Research and Strategy

**Responsibilities:**

- Analyze the existing xobiyaERP application.
- Research modern ERP interfaces and SaaS dashboard patterns.
- Study Odoo, Linear, Stripe, Vercel, and other relevant enterprise products.
- Research component libraries, icon systems, fonts, animation frameworks, and design resources.
- Identify opportunities to improve usability and consistency.
- Produce a design and technical research report.

### Team B — Product Architecture

**Responsibilities:**

- Define the shared ERP application architecture.
- Design reusable module-page structures.
- Establish component boundaries and responsibilities.
- Define module configuration patterns.
- Identify shared and module-specific functionality.
- Ensure scalability and maintainability.

### Team C — UI/UX Design

**Responsibilities:**

- Establish the xobiyaERP design system.
- Define typography, colors, spacing, sizing, and visual hierarchy.
- Design the global ERP shell.
- Design the sidebar, topbar, module header, dashboards, tables, forms, dialogs, and navigation.
- Research and select the best component libraries.
- Ensure consistency across all modules.
- Review usability, accessibility, and responsive behavior.

### Team D — Frontend Engineering

**Responsibilities:**

- Implement the shared application layout.
- Build reusable components.
- Implement module configuration and rendering.
- Integrate the selected component libraries.
- Implement responsive behavior.
- Add appropriate animations and micro-interactions.
- Maintain clean, reusable, type-safe code where supported by the existing stack.

### Team E — Backend Engineering

**Responsibilities:**

- Inspect the existing backend architecture.
- Review APIs, data structures, authentication, permissions, and module integration.
- Ensure the frontend uses actual application data and existing endpoints.
- Implement or update backend functionality only where necessary.
- Maintain tenant isolation and existing authorization rules.
- Avoid creating fake backend integrations.

### Team F — Design Systems and Component Engineering

**Responsibilities:**

- Research component ecosystems.
- Evaluate component quality, documentation, accessibility, and compatibility.
- Establish component standards.
- Build reusable UI primitives and compound components.
- Prevent duplicate components and inconsistent implementations.
- Maintain a central component inventory.

### Team G — QA and Accessibility

**Responsibilities:**

- Test the shared layout and module pages.
- Check responsive behavior.
- Verify keyboard navigation and accessibility.
- Test forms, tables, filters, menus, dialogs, and navigation.
- Detect visual inconsistencies.
- Identify performance problems and implementation defects.

### Team H — Performance and Optimization

**Responsibilities:**

- Analyze rendering performance.
- Optimize loading behavior.
- Avoid unnecessary dependencies.
- Review bundle size.
- Optimize images, icons, fonts, and animations.
- Ensure the interface performs well on low-bandwidth connections.

### Team Coordination Rules

- The Lead Architect coordinates all agents.
- Agents must read the same project requirements and respect the established architecture.
- UI/UX and Frontend agents must agree on component specifications before implementation.
- Backend agents must coordinate with Frontend agents on data contracts.
- QA must review actual implementation, not only design descriptions.
- Resolve conflicting recommendations through compatibility, maintainability, and project requirements.
- Maintain a shared decision log.
- Do not allow different agents to independently introduce competing design systems.

## 4. Component Library Research

Do not immediately choose a component library.

First, inspect the current project and determine its existing framework and dependencies.

Then research suitable libraries.

Investigate the following resources where relevant:

### Primary component ecosystems

- shadcn/ui
- Radix UI
- Base UI
- Headless UI
- Material UI
- Mantine
- Ant Design
- Chakra UI

### Modern component and design resources

- 21st.dev
- Aceternity UI
- Magic UI
- React Bits
- Origin UI
- Tremor
- Tailwind Plus

### Animation and interaction libraries

- Motion / Framer Motion
- GSAP
- React Spring
- Auto Animate
- Lottie, where appropriate

### Icon libraries

- Lucide
- Tabler Icons
- Phosphor Icons
- Iconify

### Data visualization

- Recharts
- Apache ECharts
- Chart.js
- Tremor components

### Additional design resources

- UI design systems.
- Dashboard templates.
- Accessibility guidelines.
- Design inspiration repositories.
- Open-source ERP interfaces.

These are research candidates, not requirements to install everything.

For each relevant library, evaluate:

1. Compatibility with the existing project.
2. Design quality.
3. Component availability.
4. Accessibility.
5. Customization.
6. Performance.
7. Documentation.
8. Maintenance and community support.
9. Dependency cost and potential conflicts.

Produce a component-library comparison before making final selections.

**Important:** Select a small, coherent set of libraries. Do not combine multiple libraries that solve the same problem without a clear technical reason.

Prefer shadcn/ui with accessible primitives where compatible with the project. Use specialized libraries only when they provide a meaningful advantage.

## 5. Typography and Font Research

Do not automatically use the same font for every purpose without evaluation.

Research suitable professional SaaS typography.

Consider:

- Inter
- Manrope
- Geist
- Plus Jakarta Sans
- DM Sans
- IBM Plex Sans
- Roboto
- Source Sans 3

Evaluate fonts based on:

- Readability.
- Professional appearance.
- Dashboard usability.
- Number readability.
- Font weight availability.
- Performance.
- Multilingual support where needed.

Establish a typography system covering:

- Display headings.
- Page titles.
- Section headings.
- Card titles.
- Body text.
- Labels.
- Table content.
- Form fields.
- Numerical and financial values.
- Navigation labels.

Use a consistent font scale and line-height system.

Use tabular numbers for financial and quantitative information where supported.

Do not load every candidate font. Select the best combination and optimize font loading.

## 6. Establish the xobiyaERP Design System

Create a centralized design system.

### Visual direction

Premium enterprise SaaS with:

- Clean layouts.
- Professional typography.
- Strong information hierarchy.
- Subtle borders.
- Controlled shadows.
- Consistent spacing.
- Carefully selected accent colors.
- Minimal visual clutter.
- High information density.
- Accessible contrast.

### Design references

Study the interface patterns of:

- Linear
- Stripe
- Vercel
- Odoo
- Notion
- Modern enterprise SaaS dashboards.

Use these products as design references, not as interfaces to copy directly.

### Design tokens

Establish centralized tokens for:

- Primary and secondary colors.
- Backgrounds.
- Surfaces.
- Borders.
- Text colors.
- Status colors.
- Typography.
- Spacing.
- Border radius.
- Shadows.
- Breakpoints.
- Sidebar dimensions.
- Header dimensions.
- Input and button sizes.

All module pages must consume the same tokens.

## 7. Standard ERP Component Architecture

Build reusable components for:

### Global layout

- ERPLayout
- ERPSidebar
- ERPTopbar
- WorkspaceSwitcher
- GlobalSearch
- CommandPalette
- NotificationCenter
- UserMenu

### Module layout

- ModuleLayout
- ModuleHeader
- ModuleBreadcrumbs
- ModuleActions
- ModuleKPIGrid
- ModuleKPICard
- ModuleQuickActions
- ModuleViewSwitcher
- ModuleContentSection

### Data components

- DataTable
- TableToolbar
- TableFilters
- TablePagination
- ColumnVisibility
- BulkActions
- StatusBadge
- EmptyState
- LoadingState

### Interaction components

- FormDialog
- ConfirmationDialog
- DropdownMenu
- ContextMenu
- Tooltip
- Tabs
- Drawer
- ToastNotification

Adapt naming and component boundaries to the actual project conventions.

Avoid duplicating components that already exist and work correctly.

## 8. Module Page Consistency

Every module must follow a common page structure:

1. Module header.
2. Description and contextual actions.
3. KPI summary, when meaningful.
4. Quick actions.
5. Search and filtering controls.
6. Main content and view selector.
7. Secondary information where relevant.
8. Pagination or additional navigation where required.

The structure must be configurable.

Examples:

- CRM: pipeline, leads, opportunities, activities.
- Sales: quotations, orders, customers, sales analytics.
- Inventory: products, stock levels, warehouses, transfers.
- Accounting: invoices, bills, journals, reports.
- Employees: employee records, departments, organization.
- Payroll: payroll runs, payslips, salary summaries.
- Manufacturing: production orders, bills of materials, work centers.

Do not force irrelevant components into a module.

Use actual existing application functionality and data.

## 9. Research Before Implementation

Before writing substantial code, produce these deliverables:

### A. Agency Skills Inventory

List:

- Available agents.
- Available skills.
- Relevant instruction files.
- Selected agents and their responsibilities.
- How each selected skill will be applied.

### B. Component Research Report

Compare candidate libraries and explain:

- What each library provides.
- Why it is suitable or unsuitable.
- Compatibility with the project.
- Final selected libraries.

### C. Typography Report

Document:

- Candidate fonts.
- Selected font family.
- Font weights.
- Typography scale.
- Loading strategy.

### D. Design System Specification

Document:

- Color tokens.
- Typography tokens.
- Spacing.
- Layout dimensions.
- Component standards.
- Responsive breakpoints.

### E. Technical Architecture

Document:

- Component hierarchy.
- Module configuration structure.
- Reusable components.
- Data flow.
- Integration requirements.
- Existing functionality that must be preserved.

## 10. Implementation Workflow

Follow these phases in order.

**Phase 1 — Discovery**

Inspect the application, `.agency`, existing components, dependencies, and architecture.

**Phase 2 — Team Formation**

Select and coordinate the relevant specialized agents and skills.

**Phase 3 — Research**

Research component libraries, fonts, icons, animations, and design references.

**Phase 4 — Architecture**

Define the design system, reusable component architecture, and module configuration model.

**Phase 5 — Design System Implementation**

Implement global tokens, typography, primitives, and application shell.

**Phase 6 — Shared Module Template**

Build one complete, reusable module page.

**Phase 7 — Module Integration**

Apply the shared template to the other ERP modules without changing their business-specific behavior.

**Phase 8 — Backend Integration**

Connect real data, APIs, permissions, and actions.

**Phase 9 — QA and Optimization**

Test consistency, accessibility, responsiveness, performance, and functionality.

**Phase 10 — Documentation**

Document the component library, design tokens, module configuration, and usage instructions.

## 11. Engineering Restrictions

- Never replace the existing technology stack without a documented technical reason and approval.
- Never remove existing functionality to simplify the design.
- Never invent backend endpoints or business features.
- Never use permanent mock data as a substitute for real integration.
- Never install every library listed in this prompt.
- Never introduce unnecessary dependencies.
- Never create duplicate components.
- Never use different fonts and spacing rules arbitrarily across modules.
- Never create a separate design system for each module.
- Preserve existing authentication, authorization, permissions, and tenant isolation.
- Follow the existing project coding standards.
- Verify compatibility before installing packages.
- Do not modify unrelated files unnecessarily.

## 12. Final Acceptance Criteria

The work is complete only when:

- Relevant Agency Agents skills have actually been inspected and applied.
- Specialized agents have coordinated their responsibilities.
- Component and font research has been documented.
- A unified design system exists.
- The global ERP shell is reusable.
- Module pages follow the same layout architecture.
- Each module retains relevant business-specific functionality.
- Components are reusable and maintainable.
- Responsive behavior works.
- Accessibility has been reviewed.
- Existing application functionality remains intact.
- Implementation has been tested and documented.

## FINAL DIRECTIVE

Work like a professional product engineering agency, not a code generator.

Use the installed Agency Agents repository as the source of specialized workflows and expertise.

Research first. Make technical decisions based on evidence. Coordinate specialized agents. Establish the design system. Implement reusable components. Integrate real functionality. Test the results.

The final result must be a cohesive, scalable, premium enterprise ERP interface system for xobiyaERP.

# ADDITIONAL REQUIREMENT — FULL AGENCY TEAM ACTIVATION & SECURITY ENGINEERING

## 1. Mandatory Discovery of All Agency Teams and Specialized Agents

The `.agency` directory contains an installed Agency Agents repository with different teams, specialized agents, and skill sets.

You MUST inspect and understand the available repository before selecting your development team.

Do not limit your team to frontend, backend, and UI/UX.

### Required discovery process

1. Recursively inspect the `.agency` directory.
2. Identify every available team, agent, skill, workflow, and supporting instruction file.
3. Read the relevant agent definitions and skill instructions.
4. Identify each agent's actual responsibilities, capabilities, tools, and workflow.
5. Categorize the available agents by their professional specialization.
6. Select all agents relevant to the current ERP task.
7. Assign clear responsibilities and expected deliverables.
8. Coordinate agents so their work contributes to one shared architecture and implementation.
9. Identify missing specializations and explain how those responsibilities will be covered.

Do not invent agents or claim to have activated skills that you have not actually inspected.

**Important:** The agent names listed below are examples of responsibilities to look for. Use the actual available names and definitions in `.agency`.

## 2. Multi-Team Engineering Structure

Discover and activate the following categories wherever corresponding agents exist.

### Team 1 — Product Management & Strategy

Responsibilities:

- Product research.
- Business requirements analysis.
- ERP product strategy.
- Feature prioritization.
- User journey analysis.
- Module requirements.
- Product documentation.
- Acceptance criteria.

### Team 2 — UI/UX & Design

Responsibilities:

- UI/UX research.
- Design system development.
- User experience architecture.
- Component research.
- Typography.
- Visual design.
- Responsive design.
- Accessibility.
- Interaction design.
- Design consistency.

### Team 3 — Frontend Engineering

Responsibilities:

- Frontend architecture.
- Component engineering.
- Page implementation.
- State management.
- API integration.
- Responsive interfaces.
- Performance optimization.
- Frontend testing.

### Team 4 — Backend Engineering

Responsibilities:

- Backend architecture.
- Database design.
- API development.
- Business logic.
- Data validation.
- Authentication.
- Authorization.
- Multi-tenancy.
- Background jobs.
- Integration services.
- Backend testing.

### Team 5 — Security Engineering

<badge color="danger">Mandatory specialization</badge>

Security must be treated as a core engineering discipline, not an optional final review.

Discover and use all available security-related agents and skills, including relevant specialists for:

- Application security.
- Secure software architecture.
- Authentication and authorization.
- API security.
- Database security.
- Web security.
- Cloud and infrastructure security.
- Security testing.
- Vulnerability assessment.
- Privacy and data protection.
- Secure coding.
- Dependency and supply-chain security.

#### Security assessment requirements

**A. Authentication**

- Review login and logout flows.
- Review session management.
- Verify password-handling mechanisms.
- Review account recovery and verification.
- Check session expiration and invalidation.
- Review multi-factor authentication support where available.
- Prevent session fixation and unauthorized session reuse.

**B. Authorization and access control**

- Verify server-side permission enforcement.
- Review role-based access control.
- Review granular module and action permissions.
- Prevent privilege escalation.
- Verify that restricted operations cannot be accessed by manipulating frontend controls or API requests.
- Review administrator and superadministrator privileges.
- Verify access to records belonging to other users or organizations is blocked.

**C. Multi-tenant security**

This is particularly important for xobiyaERP.

- Enforce strict tenant data isolation.
- Verify tenant ownership on every relevant request.
- Prevent cross-tenant data access.
- Review tenant-aware database queries.
- Check background jobs and scheduled tasks for tenant context.
- Review file storage and document access isolation.
- Verify tenant-aware caching.
- Prevent insecure tenant switching.
- Test access using multiple tenant accounts.

**D. API and application security**

Review and mitigate relevant risks, including:

- Broken access control.
- IDOR/BOLA vulnerabilities.
- SQL injection.
- Cross-site scripting (XSS).
- Cross-site request forgery (CSRF).
- Server-side request forgery (SSRF).
- Insecure file uploads.
- Mass assignment.
- Unsafe deserialization.
- Rate-limit bypass.
- Business-logic abuse.
- Sensitive information exposure.

Use appropriate OWASP guidance, especially the OWASP Top 10 and OWASP API Security Top 10.

**E. Database security**

- Review database permissions.
- Use parameterized queries or safe ORM operations.
- Protect sensitive records.
- Review data exposure through API responses.
- Check database backup and restoration security.
- Review tenant isolation at the data-access layer.
- Avoid exposing database credentials.

**F. Frontend security**

- Avoid exposing secrets in frontend code.
- Avoid unsafe HTML rendering.
- Sanitize untrusted content where appropriate.
- Protect sensitive routes.
- Do not treat hidden buttons or frontend permission checks as security controls.
- Review token and session storage practices.
- Avoid exposing sensitive information in browser logs.

**G. Infrastructure and configuration security**

Where applicable:

- Review environment variables.
- Verify production debug settings.
- Review HTTPS configuration.
- Check security headers.
- Review CORS configuration.
- Check dependency vulnerabilities.
- Review file and directory permissions.
- Check logging for accidental sensitive-data exposure.
- Verify secrets are not committed to Git.
- Review deployment configuration.

**H. Security testing**

Perform authorized testing against the project environment.

Include:

- Authentication tests.
- Authorization tests.
- Tenant isolation tests.
- API security tests.
- Input validation tests.
- File upload tests.
- Dependency security checks.
- Regression tests for existing security controls.

Never perform destructive testing against production data.

Do not attempt to access systems outside the authorized project environment.

### Team 6 — QA & Testing Engineering

Responsibilities:

- Functional testing.
- Integration testing.
- Regression testing.
- UI testing.
- API testing.
- Permission testing.
- Tenant isolation testing.
- Responsive testing.
- Accessibility testing.
- Defect reporting.

### Team 7 — DevOps & Infrastructure

Responsibilities:

- Build and deployment architecture.
- Environment configuration.
- CI/CD.
- Dependency management.
- Production readiness.
- Logging and monitoring.
- Backup and recovery.
- Infrastructure security.
- Release validation.

### Team 8 — Performance Engineering

Responsibilities:

- Frontend performance.
- Backend response performance.
- Database query optimization.
- Caching strategy.
- Asset optimization.
- Bundle analysis.
- Rendering optimization.
- Scalability review.

### Team 9 — Documentation & Technical Writing

Responsibilities:

- Architecture documentation.
- API documentation.
- Component documentation.
- Security documentation.
- Developer setup instructions.
- Testing documentation.
- Implementation reports.

## 3. Agent Selection and Team Coordination

After discovering the repository, create an actual agent assignment matrix.

For every selected agent, document:

| Information | Required |
|---|---|
| Actual agent name | Yes |
| Repository location | Yes |
| Relevant skill files | Yes |
| Specialization | Yes |
| Assigned responsibilities | Yes |
| Expected deliverables | Yes |
| Dependencies on other agents | Yes |

Use a lead architect or project coordinator to coordinate the work.

If the repository provides specialized workflows or team orchestration instructions, follow those instructions.

Do not simply list agents in a report. Apply their actual instructions to the project.

If the environment supports parallel agents, delegate independent tasks in parallel. Otherwise, execute their responsibilities sequentially while preserving the same team structure.

## 4. Mandatory Security Gates

Security must be reviewed throughout the development lifecycle.

**Gate 1 — Before development**

- Inspect existing security architecture.
- Understand authentication and authorization.
- Identify tenant isolation mechanisms.
- Identify sensitive data and security boundaries.
- Document existing security controls.

**Gate 2 — During architecture**

- Review proposed component and API architecture.
- Identify security threats.
- Define authorization requirements.
- Define tenant-aware data access.
- Review data flows.

**Gate 3 — During implementation**

- Apply secure coding practices.
- Validate all user inputs.
- Enforce permissions on the server.
- Protect sensitive information.
- Avoid introducing insecure dependencies.

**Gate 4 — Before release**

- Run security checks.
- Test authorization boundaries.
- Test tenant isolation.
- Review dependency vulnerabilities.
- Verify production configuration.
- Resolve critical and high-severity findings before release.

## 5. Security Documentation Deliverables

Create or update the following documentation where appropriate:

```text
docs/
├── architecture/
│   └── system-architecture.md
├── security/
│   ├── security-architecture.md
│   ├── threat-model.md
│   ├── access-control-matrix.md
│   ├── tenant-isolation-review.md
│   ├── security-test-report.md
│   └── vulnerability-register.md
├── design-system/
│   └── design-system.md
└── development/
    └── agent-assignment-matrix.md
```

Adapt the documentation structure to the existing project. Do not create duplicate documents unnecessarily.

Security findings must include:

- Finding description.
- Affected component.
- Severity.
- Reproduction conditions in the authorized test environment.
- Business impact.
- Recommended remediation.
- Verification status.

Do not include actual passwords, API keys, tokens, or other secrets in reports.

## 6. Final Agency Execution Directive

Before implementation, provide a concise discovery report showing:

1. All teams discovered in `.agency`.
2. All relevant specialized agents.
3. All relevant skill files inspected.
4. Selected component and design libraries.
5. Selected fonts and icon libraries.
6. Security specialists selected.
7. Agent assignment matrix.
8. Technical risks and security concerns.
9. Implementation plan.

Then execute the project using the discovered skills and coordinated team structure.

Do not claim that a security review, test, or implementation has passed unless it was actually performed and verified.

**The objective is to deliver a professionally engineered ERP interface with consistent UI/UX, maintainable frontend and backend architecture, strong security controls, and verified functionality—not merely a visually attractive dashboard.**