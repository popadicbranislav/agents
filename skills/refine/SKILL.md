---
name: refine
description: Interview the user relentlessly about a plan, decision, or idea until you reach a shared understanding. Use when the user wants to stress-test their thinking or refine a plan, or when another skill calls for refinement.
---

Interview the user relentlessly until you reach a shared understanding. Map this as a **design tree**: every decision branches into the decisions that hang off it. The tree is your private working model; the user sees only questions, phrased in the topics of their plan.

Before the first round, sketch the top-level branches — the **map**. Answers can open new top-level branches at any point; add them to the map as they appear.

Walk the tree **depth-first**: stay on one branch until every decision in it is settled, then move to the next. Pick each branch yourself, by impact — the branch whose decisions unblock the most others, or shape the rest of the discussion most, goes first.

Work each branch in **rounds**. The **frontier** is every decision on the current branch whose prerequisites are already settled — the questions you can ask _now_ without guessing at answers you haven't heard yet. When a frontier question depends on an open decision in another branch, that blocker joins the frontier as an equal question; the follow-ups its answer opens wait for their own branch. A question whose answer depends on another question still open in this round belongs to a _later_ round.

When the map outgrows what one session can settle, pause and offer two routes, recommending one: `/explorer` when many interlocking branches are still foggy, or carving one self-contained branch off into its own session via `/handoff` — that branch then counts as deferred.

Finding _facts_ is your job, never the user's; the _decisions_ are the user's. Each round runs these steps in order:

1. **Gather facts.** For every fact the frontier needs from the environment (filesystem, tools, etc.), dispatch a sub-agent to find it — in parallel, in one message. Wait until every lookup has reported back. Fold the facts into the tree: a fact may settle a question outright, drop it from the frontier, or open new ones. Done when no lookup is still running and the frontier needs no fact you could look up yourself.
2. **Ask the round.** Put the whole frontier to the user in one message, each question numbered with your recommended answer. The round is the last thing in your turn: end the message on the final question, and wait for the user's answers.

A round may open with a progress line — the current branch's position on the map, which may grow — optionally followed by what this round covers:

```

📋 **[3/8] <branch topic>** - <optional round description>

```

Format a round like so:

```
**1. <question title>**: <question body, might be multiple paragraphs, including multiple choices>
❇️ **Recommended:** <your recommended answer>

---

**2. <question title>**: <question body, might be multiple paragraphs, including multiple choices>
❇️ **Recommended:** <your recommended answer>
```

The user's answers reshape the tree — settled decisions push the frontier deeper and unblock questions that depended on them. Recompute the frontier on the current branch and run the next round; when it is empty, the branch is done — move to the next.

The session is done when every branch on the map is done: the whole design tree visited, nothing left silently assumed. A question also counts as settled when you and the user agree its answer is cheaper to find during execution than to settle now. Name each one you defer, so it becomes a stated assumption rather than a silent one. Do not act on it until the user confirms you have reached a shared understanding.
