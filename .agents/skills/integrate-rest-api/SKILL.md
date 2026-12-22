# Integrate REST API

Use this skill when connecting a feature to a REST endpoint.

## Server folder

Keep backend code separate from the React client under the repository-level `server/` folder:

```text
server/
├── src/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── routes/
│   ├── services/
│   └── types/
└── tests/
```

Do not add framework-specific runtime files until the backend stack is selected. Keep client request functions in the feature service module and server route handlers inside `server/src/routes/`.

## Workflow

1. Inspect the project dependencies and existing service conventions before adding a client.
2. Keep request functions in a feature service module, not inside JSX render logic.
3. Define request and response types and normalize API data at the service boundary.
4. Handle loading, empty, error, retry, and mutation states in the UI.
5. Avoid exposing secrets in the client and use environment variables only for public configuration.
6. Keep effects cancellable or ignore stale responses when the component unmounts.
7. Test success and failure paths and run the production build.
