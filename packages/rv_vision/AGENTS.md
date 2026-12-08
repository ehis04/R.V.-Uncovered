# Vision pipeline (packages/rv_vision/)

Applies to everything under `packages/rv_vision/`. The root `AGENTS.md` still applies.

## Commands (run from repository root)

| Task | Command |
|---|---|
| Run stages on a clip | `uv run rv vision run --input <manifest-id> --stages detect,team,calibrate,track --clip 60s` |
| Quick evaluation | `make eval-vision-quick` |
| Full evaluation | `make eval-vision` |
| Unit tests | `uv run pytest packages/rv_vision -q` |

## Rules

- Stages exchange artefacts through the stage framework, keyed by content hash.
- Image coordinates use a top-left origin; pitch coordinates use metres on a 105 x 68 frame with a bottom-left origin unless the match manifest gives measured dimensions.
- Never open video, frames, weights or Parquet files; print shapes and summary statistics.
- Never store or process faces. Identity uses shirt numbers and an authorised squad sheet only.
- Tests use the tiny fixture clip in `tests/fixtures/`, never real footage.
- Model weights and datasets must use an allowed licence listed in `docs/licences.md`.
- Every vision PR reports the `make eval-vision-quick` delta.
- Training outputs go to `runs/` outside the repository; weights remain outside the repository and are referenced by hash.
