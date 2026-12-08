# AGENTS.md

This file is the source of truth for repository development instructions.
Update it when conventions change. Keep project guidance here, not in tool-specific files.

## Project

R.V. Uncovered provides context-adjusted football analytics, a question feature over named metrics, and match-video analysis for amateur football.
Stack: Python 3.12 (uv), FastAPI, DuckDB and Parquet, PostgreSQL 16 if writes are later needed, PyTorch 2.x, Next.js 15, TypeScript 5.x, Node 22 and pnpm.

## Commands

The setup command is available now. Other Makefile commands are M0 targets; keep this table aligned with tested targets as they are implemented.

| Task | Command |
|---|---|
| Setup | `bash scripts/setup-agent-kit.sh` (Git Bash on Windows) |
| Checks | `make check` |
| Tests | `make test` |
| API | `make dev-api` |
| Web | `make dev-web` |
| Evaluation | `make eval-vision-quick`, `make eval-vision`, or `make eval-ask` |
| Python test file / case | `uv run pytest PATH -q` / `uv run pytest PATH::TEST_NAME -q` |
| Web test file | `pnpm -C apps/web vitest run PATH` |
| Pipeline | `uv run rv SUBCOMMAND` |

Use `make check`, not individual linters, before finishing. Vision iteration uses `--clip 60s`; never run full-match stages while iterating.

## Project structure

- `packages/rv_core` is pure: no I/O, network access or model calls.
- Only `packages/rv_data` reads external data sources; only `packages/rv_vision` reads video.
- `packages/rv_metrics/definitions/` is the sole source of metric definitions.
- `data_root` is outside the repository. Never add raw or derived data files to Git.
- Generated API client files are generated; do not edit them by hand.
- The canonical event model is shared by professional-data and amateur-video pipelines.
- Match state includes score, players on pitch, period, and substitution context.
- Amateur outputs are private by default; public release requires the documented approval gate.
- Named metric definitions generate method pages and Ask tool descriptions from one source.
- `apps/web`, `services/api`, `packages/rv_vision` have nested `AGENTS.md` guides.

## Code style

- Follow existing patterns and use type hints on public Python functions.
- Validate external boundaries with Pydantic models.
- Include units in Python names where useful (`_m`, `_s`, `_mps`).
- Pitch coordinates are metres on a 105 x 68 frame with the origin at bottom-left unless the manifest records measured dimensions.
- TypeScript has no `any`; narrow `unknown` and use named exports.
- Comments explain why, not what. Interactive UI elements must be keyboard reachable and accessible.

## Testing

- Every behaviour change ships with a focused test; bug fixes start with a failing regression test.
- While iterating, run the affected test; before finishing, run `make check`.
- Vision tests use only the tiny fixture clip in `tests/fixtures/`, with duration in seconds.
- Metric definitions have property tests for invariants, such as game-state minutes summing to match length.
- `make eval-*` jobs are separate from unit tests and run in their own CI job.
- Never delete or skip a failing test to make a change pass.

## Git workflow

1. Branches use `{type}/{ticket-id}-{short-kebab-desc}`, for example `feat/m2-01-game-state` or `chore/m0-04-ci`.
2. Commits use Conventional Commits, past tense, lowercase, no full stop and at most 72 characters. Examples: `feat: implemented game state timeline`, `fix: fixed homography drift on fast pans`, `chore: updated ruff config`.
3. Issue titles may use imperative mood because they describe work to do. Commit and PR titles use past tense because they describe completed work.
4. Keep one logical change per commit. PRs link the issue (`Closes #ISSUE`) and use `.github/pull_request_template.md`.
5. `Development` is the integration branch. `main` is protected and receives releases only. Never push directly to either.
6. Never force-push shared branches, rewrite shared history, or use `--no-verify`.
7. Repository files must not attribute authorship to AI tools, assistants or agents. The kit's own instruction files are the sole exception.

## Boundaries

**Decide and record:** for dependencies, first check `docs/licences.md`; record non-obvious decisions in `docs/decisions.md`. Database changes need a reversible migration and a recorded decision. Put a plan in the PR body for refactors over five files. Merge only after CI passes and a fresh-context review has no blocking findings.

**Stop at a human gate:** anything listed in `docs/manual_steps.md`; non-permissive licences; publishing real footage, player identity or club data; spending money or creating accounts; or changing the repository licence. Log the gate, open a `needs-human` issue and continue with unblocked work.

**Never:** commit data-root contents (video, frames, squad sheets, consent forms or labels with names); log names; use faces for identification; commit secrets or `.env` files; force-push; push to `main` or `Development`; or skip hooks.

## When unsure

| Situation | Do this |
|---|---|
| Requirement is ambiguous | Choose the reading most consistent with the project brief, record it as an assumption, and continue |
| Existing code contradicts this file | Follow this file and open a chore issue for the conflict |
| A fix needs a dependency | Check its licence, add it, and justify it in the PR body |
| Task is bigger than expected | Split the issue and ship the first piece |
| The same approach failed three times | Record attempts in the issue and move to the next unblocked ticket |
| Blocked on a person | Log the HUMAN ID, label the issue `needs-human`, and move on |

## Working efficiently

- Search before opening files; read only what is needed and do not reread files already reviewed.
- Never print frames, arrays or DataFrames; print shapes and summary statistics.
- Never open files under `data_root`, model weights or video.
- Keep generated files, caches, virtual environments and downloaded data out of commits.

## More detail

- Skills: `create-issue`, `ship-change`, `code-review`, `write-tests`, `ui-implementation` in `.agents/skills/`.
- Nested guides: `apps/web/AGENTS.md`, `services/api/AGENTS.md`, `packages/rv_vision/AGENTS.md`.
- UI guidance: `docs/design-system.md`; project decisions: `docs/decisions.md`; human gates: `docs/manual_steps.md`.
- Architecture and evaluation specifications live under `docs/spec/`; metric methods live under `docs/methods/`.
