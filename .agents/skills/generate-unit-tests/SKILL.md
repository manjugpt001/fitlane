# Generate Unit Tests

Use this skill when adding tests for components, utilities, hooks, or feature logic.

## Workflow

1. Inspect the project test dependencies and existing test conventions before writing tests.
2. Test user-visible behavior and meaningful business logic rather than implementation details.
3. Cover the happy path, empty state, error state, validation, and important boundary cases.
4. Keep test data deterministic and use accessible queries where the test framework supports them.
5. Mock network boundaries, not internal implementation unnecessarily.
6. Run focused tests first, then the available broader test or build command.
