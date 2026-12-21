# Create CRUD Feature

Use this skill when adding create, read, update, and delete flows for a feature.

## Workflow

1. Inspect the router, existing feature folders, shared cards, tables, and form patterns.
2. Create the feature under `src/features/<feature>/` with pages, components, types, and services as needed.
3. Keep domain types separate from view components and make row keys stable.
4. Reuse `DataTable` for tabular data and `StatCard` for summary metrics.
5. Add loading, empty, error, and success states for data-driven screens.
6. Make mutations explicit, keyboard accessible, and safe to repeat where possible.
7. Register routes only in `src/app/router.tsx` and verify the build.
