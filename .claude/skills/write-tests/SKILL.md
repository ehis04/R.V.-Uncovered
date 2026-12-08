---
name: write-tests
description: Write or improve automated tests (unit, integration, component, regression). Use when adding or changing behaviour, fixing a bug, when coverage of a module is thin, or when the user asks for tests.
---

# Write tests

A good test fails when the code is wrong, passes when it's right, and tells the reader what behaviour is expected. Use the test framework and commands from AGENTS.md.

## 1. Decide what to test

- **New behaviour:** the main success path, each meaningful branch, boundaries (empty, one, many, max), invalid input, and failure of each dependency (network, DB, permissions).
- **Bug fix:** write the regression test **first**, run it, and confirm it fails for the reason in the issue. Then fix the code and confirm it passes.
- **Refactor:** tests should already cover the behaviour. If they don't, add characterisation tests *before* refactoring, then don't change them during the refactor.
- Don't test framework internals, private helpers directly, or trivial getters and setters.

## 2. Pick the level

| What | Level | Notes |
|---|---|---|
| Pure logic (calculations, parsing, rules) | Unit | Fast, no I/O, the bulk of tests |
| Service + DB / API endpoint | Integration | Real test DB where AGENTS.md provides one; mock only external services |
| UI component | Component (e.g. Testing Library) | Query by role/label as a user would, not by class or test-id |
| Critical user journey | End-to-end | A few only; they're slow and brittle |

## 3. Write it

- **Find the nearest existing test file** and copy its structure, fixtures and helpers. Don't invent a new style.
- **Name tests after behaviour:** `returns 400 when rubric has no items`, not `test_grade_2`.
- **Arrange / Act / Assert,** with one behaviour per test. Several asserts are fine if they describe one outcome.
- **Mock at boundaries** only (HTTP clients, clock, randomness, third-party SDKs). Don't mock the code under test or its close collaborators.
- **Deterministic:** freeze time, seed randomness, no real network, no sleeping. Tests must pass in any order.
- **Assert on behaviour** (return values, HTTP status and body, rendered text, DB state). Don't assert on log text or whole-page snapshots.
- Use placeholder data (`user@example.com`, `Test School`), never real people's data.

For `packages/rv_core`, build tests from hand-written canonical event lists and assert observable game-state behavior. Keep the core tests pure: no files, network or model calls. Vision tests use only the tiny fixture clip in `tests/fixtures/`, measured in seconds. Use Hypothesis for metric invariants such as interval tiling and exposure totals.

Example shape:
```python
def test_game_state_intervals_tile_the_match(event_list):
    intervals = build_game_state_timeline(event_list)

    assert intervals[0].start_seconds == 0
    assert intervals[-1].end_seconds == event_list.match_duration_seconds
    assert all(left.end_seconds == right.start_seconds for left, right in zip(intervals, intervals[1:]))
```

## 4. Check the test is real

- Run the new test on its own and confirm it passes.
- **Sabotage check:** briefly break the code under test (e.g. flip a condition) and confirm the test fails, then revert. A test that still passes is testing nothing.
- Run the affected test file and confirm nothing else broke.

## Rules

- Never weaken, skip or delete an existing test to make a change pass. If a test looks wrong, say why and ask.
- Commit tests with the change they cover (`test:` commits only for test-only additions).
