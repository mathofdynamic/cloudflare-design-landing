# Dashboard mode: product UI, console, admin, settings

This is a design direction for **any** logged-in product (CRM, clinic system, e-commerce admin, learning platform, finance app, developer console…). It is modeled on the Cloudflare dashboard (dark, quiet, dense, Inter, one action colour), measured from 19 of its screens. The structure and component rules carry over to any domain. All names, data and vocabulary come from the user's product.

Start from `assets/template-dashboard.html` (lists, overviews, detail pages) or `assets/template-settings.html` (any settings, account, profile, API-key, billing or team screen: keep the modal, change only its nav labels and body). Both use `dash.css` + `dash.js`. Run `scripts/build.py` to inline them. **Never mix `cf.css` into a dashboard.** All copy in the templates and snippets is placeholder: replace it with the user's records, fields and actions.

## 0. Brand and vocabulary
- **Logo colour:** `--d-logo` = the brand colour (the logo mark is the only place it must appear).
- **Action colour:** `--d-brand` drives primary buttons, active tabs, switches, links, selection **and charts** (all derived from it). Use the **brand colour** whenever it is saturated and reads on near-black: most blues, indigos, violets, purples, teals and greens. If the brand colour is warm (orange, red, yellow, pink) or very dark or pale, keep it in the logo only and use the calm default blue for actions, as the reference does (orange logo, blue actions). Status dots stay green/grey/red whatever the action colour.
- **Theme:** dark by default; `<html class="light">` gives the light theme (use it if the brand or user prefers light).
- **Vocabulary:** map the template's generic "Projects / items" to the product's real objects (patients, orders, courses, invoices, deals, servers) and its real metrics.

## 1. Rules that make it look right
- **Surfaces:** canvas `#030303`, cards `#0f0f0f`, card headers/footers on the canvas colour (darker than the card body), hairlines `#262626`, control borders `#333`. No shadows on the chrome.
- **Type:** Inter. Page title 22px/600 (28px for hub pages), with an optional grey line icon before it and a small grey "View docs" or "Learn more" chip after it. Description 15px grey under the title. UI text 14px, nav and table text 13–14px/500, labels 13px grey, metric values 22–26px/600. No display sizes, no marketing faces.
- **Shell:** top-left brand bar (logo + workspace/account switcher with a ⇅ chevron) above a 256px left sidebar; 56px top bar with breadcrumbs (`Section › record › environment-or-view ⇅`) on the left and help / notifications / avatar (plus an assistant action if the product has one) on the right; centred footer bar of links separated by thin vertical rules.
- **Sidebar:** quick-search field with `Ctrl K`; items 14px/500 with 15px grey line icons and right chevrons; grey group labels that match the product's areas (e.g. "Clinic", "Billing", "Manage account"); an expanded group shows sub-items indented behind a vertical guide line; the active item has a `#161616` rounded fill. Small outlined "New" / "Beta" pills.
- **Content column:** centred, max ~1100px (`.d-content.wide` ~1600px for detail pages, wide tables and catalogues). Optional **right rail** (352px, hairline left border) for usage meters, account details and help cards.
- **Filled buttons are not flat:** `.d-btn.primary` (and `.danger`) carry a slight top-to-bottom gradient of the action colour (a little lighter at the top, a little deeper at the bottom), a 1px light inner line on the top edge, a darker 1px border and a small dark shadow under the white label (`text-shadow: 0 1px 1px rgba(0,0,0,.28)`). `dash.css` derives all of it from `--d-brand`, so never restyle them with a flat `background:`. Secondary/outline buttons stay flat, with no text shadow.
- **Page header row:** title + description on the left, actions on the right (primary button with a leading "+" icon; secondary dark outlined buttons). The toolbar comes 28px below.
- **Toolbar (always above a list or table):** an outer framed container holding the search field (plus optional segmented filters like "All statuses ⇅", "Last modified ⇅") and a refresh button joined to its right end. A full-bleed hairline runs behind it (built into `.d-toolbar`).
- **Cards:** 8px radius, 1px `#262626` border. Header strip (40px, 14px/500, optional count badge or arrow icon) on the canvas colour; body on `#0f0f0f`; optional footer strip.
- **Record lists** are stacked cards (`.d-item`, 12px apart): coloured icon, name 15px/500, an underlined grey secondary line (URL, email, ID), a relative time + more-menu icon on the right, and a footer strip with a link on the left and 1–2 inline stats on the right.
- **Status and time:** status dots are green (active/healthy) or grey (inactive), with red only for real errors. Show status as the dot only; no extra status words in table rows. Times are relative ("5mo ago"). Overflow counts: `<span class="d-plus">+3</span>`. Arrows and chevrons are SVG icons, never text glyphs.
- **Tables:** bordered rounded wrapper; header row on the canvas colour with 13px grey labels, `<i class="d-sort"></i>` sort icons and vertical hairlines between header cells only; 44px rows, near-white data cells; empty values are a dim "—"; first column may carry a status dot; pager below.
- **Metric tiles:** label + more-menu icon, big value with a small green/red delta, an edge-to-edge sparkline at the bottom (`<svg class="spark" data-points>`); empty tiles get a grey wave and a "No data" pill. On detail pages use quiet sparklines (`spark quiet`).
- **Charts:** thin 1.5px lines in the action colour with a faint area fill, faint gridlines, 11px grey axis labels, no chart borders; bars use the lavender `--d-chart-2`.
- **Controls:** 36px inputs and selects (8px radius); segmented control with a raised active segment; underline tabs with a 2px indicator in the action colour; switches; checkmarks for feature lists.
- **Banners:** info banner = deep navy fill, light-blue text, dark secondary button on the right.
- **Empty states:** centred 15px/600 title + grey line + optional primary button, inside a card.
- **Focused flows** (create, onboarding, checkout, import): no sidebar; a centred ~520px card on the canvas, framed by hairline guides with small circle nodes at the intersections (`.d-blueprint`); a step list on the right ("○ Choose a plan / ● Confirm").

## 2. Page recipes (generic; map them to the product)
- **Record list** (projects, patients, orders, courses…): page header → toolbar → `.d-item` list or `.d-table` → pager; right rail with usage/quota + account details + one help card. (= `template-dashboard.html` without the analytics block.)
- **Home / overview:** a centred greeting line (30px/600) with a large search field → three columns of recent items/shortcuts → an "Analytics" header with a time-range select → `.d-stats` tiles (2 large + 4 small).
- **Record detail:** no page title block (the name lives in the breadcrumb); under the top bar a tab row (`.d-seg`: Overview, Activity, Settings…) with actions on the right. Content (`.d-content.wide`), full width first: a one-line summary strip card (icon, key identifier, "updated by X · 2 days ago") → a relationships canvas (`.d-flow` diagram of what this record is connected to: e.g. patient → appointments → invoices, or service → database). **Then** a two-column grid (main + 280px side): a metrics strip card (`.d-metrics`) and an activity card using the compact list table (`.d-table.list`); side cards with key properties (`.d-rail-card-row`) and "Next steps" (`.d-steps-list`). Keep it sparse.
- **Analytics / usage:** page header with icon → info banner → a card with a segmented metric switch + date range in its header and a chart/empty-state split body → a "What to do next" card with outlined link-buttons.
- **Catalogue** (templates, integrations, products): search + 3–5 filter selects in one row → "We found N …" → 3-column grid of cards (logo + name/provider, 2-line description, soft tag chips, a divider, a price or meta line, a footer strip with 2 small links).
- **In-app plans:** 3 plan columns (name, price 26px, description, button; current plan = disabled outline, upgrade = primary), then a long comparison table grouped under small uppercase section headings, with the recommended column subtly highlighted.
- **Settings:** `template-settings.html`. The dashboard shell sits behind a scrim; the modal (inset below the top bar) has its own left nav in two groups ("User settings" + email, "Account/Workspace settings" + name), collapsible groups with indented sub-items, and a body with page header, toolbar and table or stacks of `.d-setting` rows. Destructive actions use a red button.

## 3. Snippets (placeholders: replace names and data)

Toolbar with joined refresh:
```html
<div class="d-toolbar"><label class="d-input"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input placeholder="Search..."></label><span class="refresh"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12a9 9 0 0 1-15.5 6.2M3 12a9 9 0 0 1 15.5-6.2M21 4v5h-5M3 20v-5h5"/></svg></span></div>
```

Table + pager:
```html
<div class="d-table-wrap"><table class="d-table">
  <tr><th>Name<i class="d-sort"></i></th><th>Owner</th><th>Tags</th><th>Last activity<i class="d-sort"></i></th><th>Created<i class="d-sort"></i></th></tr>
  <tr><td class="strong"><span class="d-dot"></span>&nbsp;&nbsp;Spring campaign</td><td>Maya Okafor</td><td>Marketing, Q2<span class="d-plus">+3</span></td><td>2h ago</td><td>5mo ago</td></tr>
  <tr><td class="strong"><span class="d-dot off"></span>&nbsp;&nbsp;Vendor audit</td><td class="dim">—</td><td>Finance</td><td>3mo ago</td><td>1y ago</td></tr>
</table></div>
<div class="d-pager"><span class="left">Showing 1-2 of 2 <i class="vr"></i> Per page: <span class="d-select">20 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m7 9 5-5 5 5M7 15l5 5 5-5"/></svg></span></span><span class="d-pages"><span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m11 17-5-5 5-5M18 17l-5-5 5-5"/></svg></span><span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m15 18-6-6 6-6"/></svg></span><span class="on">1</span><span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m9 18 6-6-6-6"/></svg></span><span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m13 17 5-5-5-5M6 17l5-5-5-5"/></svg></span></span></div>
```

Compact activity list (detail pages):
```html
<div class="d-card"><div class="d-card-head">Recent activity<span class="arrow"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></div>
<table class="d-table list">
  <tr><td class="mono dim">INV-2041</td><td class="msg">Invoice sent to client</td><td><span class="d-status">Current</span></td><td><span class="d-badge soft">Email</span></td><td>by Maya</td><td class="dim">2h ago</td></tr>
  <tr><td class="mono dim">INV-2038</td><td class="msg">Payment received</td><td><span class="d-dot"></span> Paid</td><td><span class="d-badge soft">Card</span></td><td>by system</td><td class="dim">3d ago</td></tr>
</table></div>
```
`.d-status` (bar in the action colour) marks only the current/active row; other rows use a green dot.

Metrics strip:
```html
<div class="d-card">
  <div class="d-card-head"><span>Metrics <span class="d-badge soft">Last 30 days</span></span><span class="arrow"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></div>
  <div class="d-metrics" style="--n:3">
    <div><div class="label">Revenue</div><div class="value">$48.2k</div><svg class="spark quiet" data-points="3,4,4,5,6,5,7,8,7,9"></svg></div>
    <div><div class="label">Orders</div><div class="value">1,284</div><svg class="spark quiet" data-points="5,5,6,5,7,6,6,8,7,8"></svg></div>
    <div><div class="label">Refunds</div><div class="value">0</div><svg class="spark" data-empty></svg></div>
  </div>
</div>
```

Chart card with segmented switch:
```html
<div class="d-card">
  <div class="d-card-head">Usage by plan</div>
  <div class="d-card-body" style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid var(--d-line)">
    <div><div>Active seats: 184 / 250</div><div class="muted" style="font-size:13px">Seats count once a member edits or approves.</div></div>
    <div class="d-actions"><div class="d-seg"><button>Cost</button><button class="on">Seats</button></div><span class="d-select">Last 30 days</span></div>
  </div>
  <div class="d-card-body"><svg class="d-chart" data-type="bar" data-points="120,140,135,150,160,158,170,176,184" data-labels="Mar,Apr,May,Jun,Jul"></svg></div>
</div>
```

Settings rows:
```html
<div class="d-card d-row-list">
  <div class="d-setting"><div><h5>Two-factor authentication</h5><p>Require a second step when signing in.</p></div><a class="d-btn sm" href="#">Set up</a></div>
  <div class="d-setting"><div><h5>Weekly summary email</h5><p>A digest of activity every Monday.</p></div><span class="d-switch on"></span></div>
</div>
```

Info banner and empty state:
```html
<div class="d-banner"><div><b>New: automatic reminders</b>Overdue items now trigger a reminder to their owner.</div><a class="d-btn sm" href="#">Learn more</a></div>
<div class="d-card"><div class="d-empty"><h4>No projects yet</h4><p>Projects group the work, people and files for one goal.</p><a class="d-btn primary sm" style="margin-top:16px" href="#">Create project</a></div></div>
```

Relationships diagram (`.d-flow`):
```html
<div class="d-flow">
  <svg class="wires" data-links="src1>main,src2>main,main>dst" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none"></svg>
  <div><div class="d-node" id="src1"><div class="d-node-head">Customers <span class="d-badge count">2</span><svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg></div></div>
       <div class="d-node" id="src2" style="margin-top:16px"><div class="d-node-head">Contracts <span class="d-badge count">1</span><svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg></div></div></div>
  <div class="d-node" id="main"><div class="d-node-head">Spring campaign <span class="d-dot" style="margin-left:auto;background:var(--d-brand)"></span></div>
       <div style="border-top:1px solid var(--d-line);padding:10px 12px;font-size:13px"><div class="muted">Automations</div><div style="display:flex;justify-content:space-between;margin-top:6px">Reminders <span class="d-badge"><span class="d-dot"></span>On</span></div></div></div>
  <div class="d-node" id="dst"><div class="d-node-head">Linked items <span class="d-badge count">3</span></div><div style="border-top:1px solid var(--d-line);padding:10px 12px;font-size:13px" class="muted">Add a link +</div></div>
</div>
```
All columns share one top edge; `dash.js` draws thin grey connectors with softly rounded elbows and arrowheads between the ids in `data-links`. Keep the canvas ~290px tall with empty space below the nodes.
