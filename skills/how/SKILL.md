---
name: how
description: "How X works: subsystem architecture, runtime flow, code walkthroughs before a change, and placement questions (where should this live, which layer owns it). Returns a mental model of the area. For motivation, use why."
disable-model-invocation: true
---

# How

If the scope is ambiguous, state your interpretation and go on; the user can redirect.

1. Spawn one read-only subagent with the user's question and this brief:

   > Explore the codebase and write an architectural explanation for a senior engineer new to this area. They should come away with a mental model solid enough to start working in it confidently. Cite the files each part rests on.

2. Present its output close to verbatim. Edit lightly for clarity or to add context from the conversation.

When part of the question is about motive, answer the mechanism and point the user to `/why` for the rest.
