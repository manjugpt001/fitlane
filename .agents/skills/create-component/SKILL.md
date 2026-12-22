# Create Component

Use this skill when adding a reusable or feature-specific React component.

## Workflow

1. Inspect nearby components and existing theme tokens before coding.
2. Put the component in the closest `src/components`, `src/layout/components`, or feature component folder.
3. Define a small TypeScript props interface and use a named export.
4. Use Tailwind utilities and existing tokens; do not introduce duplicate color constants.
5. Use semantic HTML, keyboard-accessible controls, and labelled icon-only buttons.
6. Reuse existing shared components such as `StatCard` and `DataTable` when applicable.
7. Verify imports and run `npm run build` when possible.
