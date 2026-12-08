---
name: create-issue
description: Create a well-scoped GitHub issue with the gh CLI. Use before starting any non-trivial feature, bug fix or refactor that has no issue yet; when an out-of-scope bug, tech debt or follow-up is found mid-task; or when the user asks to log, track or ticket something.
---

# Create an issue

An issue records *why* a piece of work happened. Each issue is one outcome that one PR can close.

## Steps

1. **Check for duplicates:** `gh issue list --state all --search "<keywords>"`.
   If a matching issue exists, comment on it (or reopen it) instead of creating a new one.
2. **Pick the type.** It sets the title prefix and the label:

   | Type | Issue title example | Label |
   |---|---|---|
   | feature | `feat: add game state timeline` | `enhancement` |
   | bug | `fix: correct homography drift on fast pans` | `bug` |
   | refactor / chore | `chore: configure the CI checks` | `chore` |
   | docs | `docs: document metric definitions` | `documentation` |

3. **Write the body** using the matching template (see Templates). Fill in every section. Only delete one if it really doesn't apply.
4. **Create the issue:**
   `gh issue create --title "<title>" --body-file <file> --label <label>`
   Use only labels that already exist (`gh label list`). Ask before creating a new label.
5. **Milestones and labels:** backlog tickets belong to their `M0`–`M7` milestone and area label (`area:context`, `area:metrics`, `area:ask`, `area:vision`, `area:web`, `area:data` or `area:eval`). HUMAN issues use `needs-human`. Include the ticket ID as `Ticket: M2-04` in the body.
6. **Report back** with the issue number and URL.

## Templates

Use the repo's templates as the body. Strip the `---` front matter and the HTML comments, then fill in each section:
- Feature, refactor, chore or docs: `.github/ISSUE_TEMPLATE/feature_request.md`
- Bug: `.github/ISSUE_TEMPLATE/bug_report.md`

If those files don't exist, use these sections:
- Feature: Context · Proposed change · Acceptance criteria (checkboxes) · Out of scope
- Bug: What happens · Expected · Steps to reproduce · Evidence · Acceptance criteria (must include a regression test)

Acceptance criteria must be observable and testable ("returns 400 for an empty rubric"), not vague ("works properly").

## Rules

- Issue titles: Conventional prefix, imperative mood, lowercase, no full stop, at most 72 characters. They describe work still to do. Commit and PR titles use past tense because they describe completed work.
- **Split** an issue that has more than ~6 acceptance criteria, or that covers frontend and backend work which could ship separately. Link the pieces with `Part of #<n>`.
- **Mid-task discoveries:** if you find something out of scope, create an issue for it, list it under "Follow-ups" in the current PR, and carry on with the original task. Don't fix it on the current branch.
- Don't open issues for trivial in-scope fixes. Just fix those as part of the current work.
- Never include secrets, tokens or real user/student data. Use placeholders such as `user@example.com`.
- Do not attribute authorship to AI tools, assistants or agents in issue text.
