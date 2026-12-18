---
name: handoff
description: Compact the current conversation into a handoff document for another agent to pick up. Use when the user asks for a handoff, or a skill routes here (for example refine carving off a branch).
argument-hint: "What will the next session be used for?"
---

Write a handoff document so a fresh agent can continue the work.

## When

Write one when the user asks in plain words, or when a skill routes here. Near the end of the context window, only suggest one; never write it unprompted.

## Where

- A path the user names wins, for handoffs that travel to a colleague or another machine.
- Otherwise save into the work's home: `<home>/handoffs/<date>-<focus>.md`, with `<date>` as `YYYY-MM-DD` and `<focus>` a short kebab-case slug of what the next session does. Never the temp directory.
- No home yet: create `.scratch/<slug>/` in the repo the work belongs to, named `[<area>-][<key>-]<desc>` (area tag from the root AGENTS.md, Jira key if there is one), and state the new path in your reply.

Write it with the Write tool, never through Bash: the capture log records only file-tool writes.

## Content

- The first line says the focus of the next session.
- Only state that changes: where the work stopped, what's next, open questions.
- Link durable facts (maps, specs, plans, ADRs, issues, commits, diffs) by path or URL instead of copying them.
- When a standing rule turns up, suggest to the user moving it into steering (AGENTS.md, a skill) instead of copying it into the handoff.
- Add a "suggested skills" section naming skills the next agent should invoke.
- Redact sensitive information, such as API keys, passwords, or personally identifiable information.

If the user passed arguments, treat them as a description of what the next session will focus on and tailor the doc accordingly.
