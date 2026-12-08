# Backend (services/api/)

Applies to everything under `services/api/`. The root `AGENTS.md` still applies.

## Commands (run from repository root)

| Task | Command |
|---|---|
| Development server | `make dev-api` |
| Tests | `uv run pytest services/api -q` |
| One test file | `uv run pytest services/api/tests/test_example.py -q` |

## Layering

Routes validate request and response data and call services. Services hold business logic. Only repository adapters may access persistence. Do not import from a higher layer into a lower one.

## Conventions

- Use Pydantic schemas at API boundaries; do not return internal objects directly.
- Keep the API read-only except for the defined question endpoint.
- Log identifiers and operational metadata only, never player names or other personal data.
- Errors must be explicit and use the shared API error mapping.
