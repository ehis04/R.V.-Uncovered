# Frontend (apps/web/)

Applies to everything under `apps/web/`. The root `AGENTS.md` still applies.

## Commands (run from repository root)

| Task | Command |
|---|---|
| Development server | `make dev-web` |
| Typecheck | `pnpm -C apps/web typecheck` |
| Test one file | `pnpm -C apps/web vitest run <path>` |

## Conventions

- Use named exports and TypeScript strictness; do not use `any`.
- Data access goes through the generated API client, not direct component fetches.
- Follow `docs/design-system.md`; use semantic HTML, keyboard access and accessible names.
- Handle loading, empty, error and success states.
- Do not display amateur player data publicly; public amateur material requires the documented human approval gate.
- Generated API client files are not edited by hand.
