---
name: implement
description: "Implement a piece of work based on a spec or set of tickets."
disable-model-invocation: true
---

Implement the work described by the user in the spec or tickets.

Before changing anything, record the current `HEAD` SHA as the start point. `/code-review` diffs committed work against it, so this review covers only this piece of work.

Use /tdd where possible, at pre-agreed seams.

Run typechecking regularly, single test files regularly, and the full test suite once at the end.

Once the full suite passes, commit your work to the current branch.

Then use /code-review with the start point as the fixed point. If the start point is unknown, use the merge-base with the default branch.

Act on the review's findings, including any refactoring, keeping the suite green, and commit that as a follow-up.
