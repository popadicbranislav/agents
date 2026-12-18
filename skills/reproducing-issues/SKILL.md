---
name: reproducing-issues
description: Record what a web page does while the user reproduces an issue in it through the Chrome DevTools MCP — console errors, failed requests, uncaught exceptions, alerts and toasts — and report a timeline when they say stop. Use when the user wants you to watch a page, catch an intermittent issue, or observe while they reproduce a bug.
---

# Reproducing issues

The user drives the app; you record. You stay hands-off between start and stop: every click, keystroke and navigation in the watched page is the user's.

## 1. Preflight

Use the Chrome DevTools MCP, not the Playwright MCP. Playwright's `--extension` mode drops the tab when Edge detaches its debugger. This happens when the page adds a frame the extension cannot debug, for example the NBG Maps APL editor. The Chrome DevTools MCP attaches over the debugging port and does not have this problem.

1. Confirm these tools are callable: `list_pages`, `navigate_page`, `evaluate_script`, `list_network_requests`, `list_console_messages`. Load them through tool search if they are deferred.
2. Confirm a browser listens on port 9222: `curl -s localhost:9222/json/version`. If it does not, ask the user to run `dbgedge` in PowerShell (it starts Edge with `--remote-debugging-port=9222` and the persistent profile `C:\temp\edge-pw`) and log in. Do not start the browser yourself.
3. Run `list_pages` and use that page's `pageId` in every call. Page ids change when the browser restarts, so call `list_pages` again when a tool reports a restart or reconnect.

## 2. Inputs

- **URL** — required. Ask for it if the user did not give one.
- **What to watch** — optional. Without it, watch the defaults: console errors and warnings, failed requests (4xx/5xx, aborted), uncaught exceptions and unhandled rejections, and alerts, toasts and dialogs appearing. When the user names something specific, translate it into what the tools can record — a CSS selector for `EXTRA` in the observer, a URL pattern for the network filter, a response-body check at stop — and say back what you will record.

## 3. Start

1. Use `navigate_page` to open the URL, or select the page the user already has open. If it lands on a login page, the user logs in in that window first.
2. Read [`observer.js`](observer.js), set `EXTRA` if the watch spec named elements, and pass the whole file as the `function` of `evaluate_script`.
3. The step is done when it returns `installed: true`. Tell the user recording has started, that "mark: <label>" timestamps a moment of their choosing, and that "stop" ends the session. End your turn there.

The observer lives in the page, so a reload or full navigation removes it. To survive reloads, pass the observer wrapped as `(<observer source>)()` as `initScript` to `navigate_page`; it runs on each new document. I did not test this. If the user's flow includes one, say so up front: the rest of that session is covered only by the MCP's own network and console records.

## 4. Recording

Wait for the user's messages; each one is either a mark or stop. For "mark: X", run `evaluate_script` with `() => window.__watch.mark(X)` and reply in one line. Time is measured from start to stop, however long the user takes, so you never sleep or poll in between.

## 5. Stop

1. Run `() => window.__watch?.stop()`. It returns the event list in time order. If it returns nothing, the page reloaded or navigated during the session: record that as a gap.
2. Run `list_network_requests` (resource types `document`, `xhr`, `fetch`; filter by the watch spec's URL pattern yourself, because the tool has no URL filter) and `list_console_messages` with types `warn` and `error`. They cover what the observer cannot: requests before start or after a reload, aborted requests, and cross-origin statuses. Fetch response bodies only when the watch spec asks about them.
3. The step is done when every captured event is either in the timeline or counted in the summary, and every blind spot is listed under Gaps.

## 6. Report

```markdown
## Watch report: <url>
Watched: <defaults | what the user asked for> · <start> → <stop> (<duration>)

### Timeline
| t      | Source  | Event                                      |
| ------ | ------- | ------------------------------------------ |
| +0.0s  | mark    | start                                      |
| +12.3s | mark    | "<user's label>"                           |
| +12.9s | network | POST /api/x → 500                          |
| +13.1s | console | error: TypeError: cannot read 'id' of null |
| +13.4s | toast   | "<toast text>"                             |
| +40.2s | mark    | stop                                       |

### Summary
- Counts per source. Group repeats, e.g. "4× POST /api/x → 500".

### Gaps
- What could not be captured, e.g. a reload at +20s dropped the observer, or elements inside shadow roots.
```

Events from the MCP's own records carry no timestamp: list them in the summary, not the timeline. Report facts; label any inference as one. Investigate causes only when the user asks. Leave the browser open and offer to close it.
