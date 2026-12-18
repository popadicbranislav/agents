---
name: pr
description: "Use when writing a PR/MR body, or when commits pushed to an open PR/MR leave its body stale."
metadata:
  credits:
    skill: show-me
    author: Dex Horthy
    organisation: Humanlayer
    url: "https://github.com/humanlayer/skills/blob/main/plugins/show-me/skills/show-me/SKILL.md"
---

Use this template for writing the PR body. Omit optional sections that would be empty.

```markdown
## Why

<ticket link>

<optional: motivation>

## ⚠️ Irreversible

<optional section>
<what can't be undone> — <consequence if it goes wrong>
<precaution: backup, coordination, merge/deploy order>

## Summary

<diagram, diff-sketch, or tree>

## Evidence

<optional section>
<before/after, or one line per proof>

## Notes

<optional section>
- <effect outside the diff>
```

## Focus

Write the essence: what the change brings to the codebase and why. Scale coverage to the impact on the system, not to the lines changed — a one-line change that reshapes a dependent system earns full coverage; a sweeping mechanical change earns one sentence.

Leave to the linked ticket or spec what it already explains, and to the diff what a reviewer finds at a glance. Keep specific file or line references where they help locate the code. Skip preambles. Use the user's domain language from `GLOSSARY.md`.

## Updating an open PR

When pushed commits make the body stale, bring it back in line: edit in place, add an `Update` section, or post a comment — whichever fits the change. When the placement isn't obvious, ask the user.

## Sections

### Why

Put the ticket link on the first line. Add a sentence or two of motivation only when there is no ticket, or the ticket doesn't explain this PR's angle.

### Irreversible

Include only when reverting the merge does not restore the previous state — destructive data operations (dropped columns, one-way migrations, deleted resources), published contracts or released versions consumers rely on, messages sent to external systems, infrastructure state a revert won't undo. State what can't be undone, the consequence if it goes wrong, and the required precaution, a line or two each.

### Summary

Pick the smallest view that makes the key point clear.

- Show logic or an algorithm as pseudocode:

```text
on(save)
  if content is unchanged
    return cached result
  write new content
  return fresh result
```

- Show runtime control flow as a call tree:

```text
submitForm
  createSession
    persistPrompt
    launchAgent
  navigateToSession
```

- Show UI structure as a component tree, including state and module boundaries that matter:

```text
<SessionPage> (apps/example/src/routes/session.tsx)
  useSessionEvents()
  <SessionToolbar>
    <RunSkillButton> (packages/ui)
```

- Show file responsibility or a broad refactor as a shallow file tree:

```text
src/
├── commands/       # parses user actions
├── sessions/       # owns session state
└── transport/      # sends API requests
```

- Show component interaction, control flow, or data flow with Mermaid:

```mermaid
sequenceDiagram
    participant User
    participant UI
    participant Daemon
    User->>UI: choose command
    UI->>Daemon: send expanded prompt
    Daemon-->>UI: stream result
```

- Use `diff` when the point is what changes and the surrounding shape already exists. Match the diff shape to the topic.

For a component change:

```diff
 <SessionPage>
   useSessionEvents()
   <SessionToolbar>
+    <RunSkillButton />
   <SessionTimeline>
+    <SkillResultCard />
```

For a file-layout change:

```diff
 src/
 ├── commands/
+│   └── show-me.ts       # expands the slash command
 ├── sessions/
-└── transport.ts
+└── transport/
+    ├── client.ts
+    └── stream.ts
```

For a call-tree or call-stack change:

```diff
 submitForm
   createSession
     persistPrompt
+    expandSkillMention
     launchAgent
-  navigateToSession
+  navigateToSession
+    subscribeToEvents
```

For a state or control-flow change:

```diff
 on(save)
-  write content
+  if content is unchanged
+    return cached result
+  write new content
+  invalidate cache
```

- Show the whole block when most of it is new, when omitted context would hide ownership or order, or when the user needs a copyable target shape:

```ts
function expandSkill(command: string): string {
  const skillName = command.slice(1);
  return `use the ${skillName} skill`;
}
```

#### Guidance

Place each visual next to the short text it supports. Keep only the calls, files, props, states, and boundaries needed to answer the user's current question or the options to resolve the current discussion point.

You may use one of these, you may use several, it is unlikely you will use all of them. Use your judgement and don't overwhelm the user.

### Evidence

Include only when it shows something a green pipeline doesn't. Prefer a screenshot for visual changes and test or command output for behaviour.

Show a before and after for visual or behavioural changes. Otherwise write one line per proof:

```text
`rejects expired token` — failed before, passes now
```

Quote only the decisive lines of any output.

### Notes

Bullets for effects outside the diff that a reviewer wouldn't see from it: consumers, other services, UI regressions, deploy steps.
