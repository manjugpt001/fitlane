# Create Dashboard Page

Use this skill when creating or extending a dashboard page.

## Workflow

1. Follow the existing `AdminLayout` and route structure; do not add a second page header.
2. Keep page content in `src/features/<feature>/pages/` and feature visualizations in `components/`.
3. Use shared `StatCard`, `DataTable`, and theme tokens for consistent presentation.
4. Build responsive grids that work from narrow screens through desktop widths.
5. Provide meaningful labels and accessible chart summaries or fallback text.
6. Keep dashboard mock data separate from presentation when it grows beyond a few values.
7. Verify the route and run the production build.
