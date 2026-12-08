# Project decisions

Record non-obvious project choices here. Use `templates/adr.md` for detailed architecture decisions under `docs/adr/`.

## ADR-000: Keep repository instructions in the repository

- Status: accepted
- Date: 2026-12-08

### Context

Fresh worktrees and collaborators need the same project constraints and commands.

### Decision

Keep the adapted instruction kit in the repository (Option A). Use `Development` as the integration branch; `main` remains protected for releases only.

### Consequences

The project guidance is available from a fresh checkout. Pull requests target `Development`; repository settings and the release process must preserve the separate role of `main`.
