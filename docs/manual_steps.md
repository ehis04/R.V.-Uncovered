# Steps that need a person

Statuses are checked against the verification requirement before being treated as complete. No credentials, names or consent records belong here.

| ID | Step | Status | Blocks | Opened | Done | Verify |
|---|---|---|---|---|---|---|
| HUMAN-01 | Confirm repository licence, initial repository setup and integration-branch settings ([issue #2](https://github.com/ehis04/R.V.-Uncovered/issues/2)) | open | Repository setup completion | 2026-12-08 | | Developer can push a feature branch and open a PR; licence and required settings are recorded |
| HUMAN-02 | Choose whether repository instruction files are committed (Option A) or local only (Option B) | done | Cloud sessions if Option B | 2026-12-08 | 2026-12-08 | ADR-000 records Option A |
| HUMAN-03 | Decide on any flagged non-permissive dependency, model or data licence | open | Only the flagged item | | | Decision is recorded in `docs/licences.md` |
| HUMAN-04 | Create the question-feature provider API key and spending cap | open | Live Ask and live evaluation | | | `make eval-ask-smoke` passes in CI |
| HUMAN-05 | Set up GPU compute and private storage for weights and artefacts | open | Model training and full-match inference | | | Test job writes an artefact to the private bucket |
| HUMAN-06 | Obtain club permission, player consent and DPIA approval | open | All amateur footage processing | | | Consent status is verified outside the repository |
| HUMAN-07 | Optionally record consented fixed-camera footage | open | Fixed-camera fallback only | | | Manifest and footage are present in `data_root` |
| HUMAN-08a | Request access to gated SoccerNet data if needed | open | Gated datasets only | | | A gated dataset download succeeds |
| HUMAN-08b | Decide whether to purchase Sportmonks | open | Injury context beyond open data | | | Adapter smoke test succeeds if purchased |
| HUMAN-08c | Create hosting accounts and configure deployment secrets | open | Deployment | | | Preview deployment is reachable |
| HUMAN-09 | Supply an authorised squad sheet for each amateur match | open | Amateur identity matching | | | Sheet validates against its schema |
| HUMAN-10 | Download approved matches and verify the amateur gold labels | open | Amateur evaluation and adaptation | | | Gold-set manifest records every reviewed frame |
| HUMAN-11 | Label event segments for the event gold set | open | Event-detection evaluation | | | Event gold file validates |
| HUMAN-12 | Approve any publication that shows amateur material | open | Publication of amateur material only | | | Approval is recorded without personal data |
| HUMAN-13 | Review the pilot output as coach | open | M4 exit | | | Structured coach review is complete |
| HUMAN-14 | Approve and freeze the Ask evaluation set | open | Ask threshold evaluation | | | Evaluation set has an approval note and frozen version |
| HUMAN-15 | Review the public write-up and demo | open | Final public write-up | | | Owner review is recorded |
| HUMAN-16 | Create Apple and Google developer accounts if app-store builds are approved | open | Stretch milestone S2 | | | Accounts are configured |

## Notes

- HUMAN issues are tracked with the `needs-human` label.
- Signed forms, secrets, player names and consent records stay outside the repository.
