# Precondition: tracker and triage labels

The engineering skills read this repo's configuration from `docs/agents/`:

- `docs/agents/issue-tracker.md` — where issues live and how to publish, fetch, and link them
- `docs/agents/triage-labels.md` — the label string for each canonical triage role

If either file a skill needs is missing, tell the user to run `/init-harness`, then carry on with the defaults instead of stopping:

- **Tracker**: the local-markdown tracker, following [issue-tracker-local.md](./issue-tracker-local.md).
- **Triage labels**: the canonical role names as label strings, per [triage-labels.md](./triage-labels.md).
