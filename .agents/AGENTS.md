# Fitlane Agent Guidelines

Use the repository skills in `.agents/skills/` for task-specific work. Read the relevant `SKILL.md` before making changes.

## Project conventions

- Use TypeScript and `.tsx` for React components.
- Place code in the closest feature or shared folder:
  - `src/layout/components/` for site-wide layout components.
  - `src/features/<feature>/components/` for feature-specific components.
  - `src/components/` for reusable components shared by multiple features.
- Use named exports for React components.
- Keep route definitions in `src/app/router.tsx`; components must not create their own routers.
- Use `NavLink` for navigation items so active states are available.
- Use `lucide-react` for icons and add `aria-hidden="true"` to decorative icons.
- Use Tailwind utilities and the existing theme tokens from `src/styles/colors.css` and `src/styles/theme.css`.
- Prefer `bg-background`, `bg-sidebar`, `bg-hover`, `text-heading`, `text-body`, `text-primary`, `border-border`, and existing status utilities over hard-coded colors.
- Add accessible labels to icon-only controls and use semantic landmarks.
- Keep components focused; extract repeated data or behavior into a shared module or hook.
- Follow component-wise separation for every new UI change. Keep page-level state, data loading, and feature orchestration in `src/features/<feature>/pages/`; move each meaningful visual unit or interaction into its own named component under `src/features/<feature>/components/` (for example, the Leads page uses separate `LeadCard`, `LeadFilter`, `LeadSearch`, and `LeadForm` components). Pass state and callbacks through typed props; do not reference page-local variables or handlers from a separate component. Before adding a component, inspect the nearest existing page and components and match their folder, export, prop, and styling patterns.
- Run `npm run build` after implementation when dependencies and the environment are available.

## Layout conventions

- `AdminLayout` owns the page shell and renders nested routes through `<Outlet />`.
- `Sidebar` owns primary navigation and uses `NavLink` with `end` for `/`.
- `Header` receives its page title through props and stays independent of route definitions.

## Repository skills

- [create-component](.agents/skills/create-component/SKILL.md)
- [create-dashboard-page](.agents/skills/create-dashboard-page/SKILL.md)
- [create-crud-feature](.agents/skills/create-crud-feature/SKILL.md)
- [integrate-rest-api](.agents/skills/integrate-rest-api/SKILL.md)
- [create-accessible-form](.agents/skills/create-accessible-form/SKILL.md)
- [accessibility-review](.agents/skills/accessibility-review/SKILL.md)
- [code-review](.agents/skills/code-review/SKILL.md)
- [generate-unit-tests](.agents/skills/generate-unit-tests/SKILL.md)
