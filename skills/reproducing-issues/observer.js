() => {
  // Extra CSS selector for elements to record when they appear; set from the user's watch spec, '' for none.
  const EXTRA = ''

  const w = window
  if (w.__watch) w.__watch.stop()

  const t0 = performance.now()
  const at = () => Math.round(performance.now() - t0)
  const events = []
  const tracked = new Map()
  const clip = (s) => String(s).slice(0, 300)

  const domSel = ['[role="alert"]', '[role="status"]', '[role="alertdialog"]', 'dialog[open]', EXTRA]
    .filter(Boolean)
    .join(', ')
  const liveSel = '[aria-live]:not([aria-live="off"])'
  // Elements often get their text after insertion, so the label is re-read later.
  const label = (el) =>
    clip(
      el.getAttribute('aria-label') ||
        (el.innerText || '').trim() ||
        (el.shadowRoot?.textContent || '').trim() ||
        el.getAttribute('data-testid') ||
        ''
    )
  const describe = (el) => ({
    tag: el.tagName.toLowerCase(),
    testid: el.getAttribute('data-testid'),
    role: el.getAttribute('role')
  })
  // A removed element has no innerText, so only fill a label that is still missing.
  const refresh = (el, e) => {
    if (!e.text || e.text === e.testid) e.text = label(el) || e.text
  }
  const record = (el) => {
    if (tracked.has(el)) return
    const e = { t: at(), source: 'dom', ...describe(el), text: label(el) }
    tracked.set(el, e)
    events.push(e)
    setTimeout(() => refresh(el, e), 500)
  }
  const scan = (node) => {
    if (node.nodeType !== 1) return
    if (node.matches(domSel) || node.parentElement?.closest(liveSel)) record(node)
    node.querySelectorAll(domSel).forEach(record)
  }
  const mo = new MutationObserver((muts) => muts.forEach((m) => m.addedNodes.forEach(scan)))
  mo.observe(document.body, { childList: true, subtree: true })

  const original = { error: console.error, warn: console.warn }
  for (const level of ['error', 'warn']) {
    console[level] = (...args) => {
      events.push({ t: at(), source: 'console', level, text: clip(args.map(String).join(' ')) })
      original[level].apply(console, args)
    }
  }

  const onError = (e) => events.push({ t: at(), source: 'uncaught', text: clip(e.message || e.error) })
  const onRejection = (e) =>
    events.push({ t: at(), source: 'unhandledrejection', text: clip(e.reason?.stack || e.reason) })
  w.addEventListener('error', onError)
  w.addEventListener('unhandledrejection', onRejection)

  // responseStatus is Chromium-only and 0 for opaque cross-origin responses; the MCP network list is the full record.
  const onResources = (entries) => {
    for (const r of entries) {
      if (r.responseStatus >= 400)
        events.push({ t: Math.round(r.startTime - t0), source: 'network', status: r.responseStatus, url: clip(r.name) })
    }
  }
  const po = new PerformanceObserver((list) => onResources(list.getEntries()))
  po.observe({ type: 'resource', buffered: false })

  w.__watch = {
    mark: (text) => {
      events.push({ t: at(), source: 'mark', text: clip(text) })
      return at()
    },
    stop: () => {
      mo.disconnect()
      // Observer callbacks are async; drain entries not yet delivered.
      onResources(po.takeRecords())
      po.disconnect()
      Object.assign(console, original)
      w.removeEventListener('error', onError)
      w.removeEventListener('unhandledrejection', onRejection)
      tracked.forEach((e, el) => refresh(el, e))
      events.push({ t: at(), source: 'mark', text: 'stop' })
      delete w.__watch
      return events.sort((a, b) => a.t - b.t)
    }
  }
  events.push({ t: 0, source: 'mark', text: 'start' })
  return { installed: true, url: location.href, domSel }
}
