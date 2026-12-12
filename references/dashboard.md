# Dashboard mode: product UI / console / admin / settings

Measured from 19 screens of the Cloudflare dashboard (dash.cloudflare.com, December 2026: account home, Workers & Pages list, worker detail, Durable Objects, Workers plans, AI models catalog, Workers AI usage, AI Gateway, feature flags, create-app flow, user/account settings: profile, notifications, API tokens, 2FA, billing, limits, lists). It is built on Cloudflare's Kumo component system: **dark, quiet, dense, Inter, blue actions**. It shares only a few marketing traits (hairlines, blueprint guides in focused flows, the orange logo).

Use `assets/dash.css` + `assets/dash.js` + `assets/template-dashboard.html` (list/overview screens) or **`assets/template-settings.html`** (any settings/account/profile/API-key/billing screen: start from it and only change the modal body). **Never mix `cf.css` into a dashboard** and never put dashboard chrome on a landing page.

## 1. Rules that make it look right
- **Theme:** dark by default. Canvas `#030303`, cards `#0f0f0f`, card headers/footers sit on the canvas colour (darker than the card body), hairlines `#262626`, control borders `#333`. Light theme only if the user asks (`<html class="light">`).
- **Accent:** primary buttons, active underline tabs, switches, links and selection are **blue `#1d63ed`**. Orange appears only in the logo mark. Status: green dot = healthy/enabled, red = error, amber = warning.
- **Type:** Inter. Page title 22px/600 (28px for hub pages like "Models", "Workers AI"), with an optional 22px grey line icon before it and a small grey "View docs" chip after it. Description 15px grey under the title. UI text 14px, nav and table text 13–14px/500, labels 13px grey, metric values 22–26px/600. Never use display sizes or the marketing faces (Archivo/Geist).
- **Shell:** top-left brand bar (logo + account switcher with ⇅ chevron) above a 256px left sidebar; 56px top bar with breadcrumbs (`Section › resource › environment ⇅`) on the left and Ask AI / Support / bell / avatar on the right; centred footer bar of links separated by thin vertical rules. All separated by 1px hairlines; there are no shadows on the chrome.
- **Sidebar:** quick-search field with `Ctrl K`; items 13px/500 white with 15px grey line icons and right chevrons; grey group labels ("Build", "Protect & connect", "Manage account"); expanded group shows sub-items indented behind a vertical guide line; the active item has a `#161616` rounded fill. Small outlined pill badges "New" / "Beta".
- **Content column:** centred, max ~1040px (1320px for wide tables/catalogues). Optional **right rail** (352px, hairline left border) for usage meters, account details, help cards.
- **Page header row:** title + description left, actions right (primary blue button with a leading "+" icon; secondary dark outlined buttons). 28px below it comes the toolbar.
- **Toolbar (always, above every list/table):** one rounded container holding the search input and segmented dropdowns ("Show all ⇅", "Last modified ⇅", refresh), separated by vertical hairlines; a full-bleed hairline runs behind it (built into `.d-toolbar`).
- **Cards:** 8px radius, 1px `#262626` border, no shadow. Header strip (44px, 14px/500 title, optional count badge or an arrow icon on the right) on canvas colour; body on `#0f0f0f`; optional footer strip on canvas colour with small grey links/stats.
- **Lists of resources** are stacked cards (`.d-item`, 12px apart): blue product icon, name 15px/500, underlined grey URL, "18h ago" + a more-menu icon (three dots, SVG) on the right, and a footer strip ("View deployments ↗" left, inline stats right).
- **Status and time:** status dots are green (active/healthy) or grey (inactive) only, with red reserved for real errors; times are relative ("5mo ago"). Overflow counts use `<span class="d-plus">+3</span>`. Arrows and chevrons are SVG icons, never text glyphs like → « ‹.
- **Tables:** sortable headers use `<i class="d-sort"></i>` (never the ⇅ glyph); no row-action menu column unless the brief needs it; empty values are a dim "—". Data cells are near-white (dates too); only placeholders like "—" are dim. Inside a bordered rounded wrapper; header row on canvas colour with 13px grey labels, sort chevrons and **vertical hairlines between header cells**; 44px rows; first column often has a green status dot; numbers right aligned; pager below ("Showing 1-10 of 51" left, boxed first/prev/1/next/last chevron icons right).
- **Metric tiles:** label (13px grey) + a more-menu icon, big value with a green/red delta (↗ 135.1%), and an **edge-to-edge blue line + translucent area sparkline** filling the bottom; empty tiles show a grey wave and a centred "No data" pill.
- **Charts:** thin 1.5px blue lines with a 12% blue area fill, faint horizontal gridlines, 11px grey axis labels, no chart borders; bar charts use lavender `#a197f0` thin bars.
- **Controls:** 36px inputs/selects (8px radius, `#0f0f0f`, `#333` border); segmented control = rounded container with the active segment raised (`#161616` + border); underline tabs with a blue 2px indicator; switches (blue when on); checkmarks in blue for feature lists.
- **Banners:** info banner = deep navy fill with blue text and a dark secondary button on the right.
- **Empty states:** centred 15px/600 title + grey line + optional blue primary button, inside a card.
- **Settings pages are a modal panel, not a page:** keep the normal dashboard shell rendered behind it (sidebar, top bar), cover it with `.d-modal-scrim`, and open `.d-modal` (inset 28px, 10px radius, hairline border) with a close `×` top-right. Its left column `.d-modal-nav` (collapsible groups get a right chevron and an indented sub-list like the main sidebar, e.g. "API credentials ⌄ → API tokens / API keys") has two groups: "User settings" + email, "Account settings" + account name, each followed by icon nav items; the active item has the `#161616` fill. The body (`.d-modal-body`) holds the usual page header (18px title + View docs chip + description, primary action right), toolbar and table, or stacks of `.d-setting` rows. Destructive action = red button. The dashboard footer stays visible, dimmed, under the scrim.
- **Focused flows (create/onboarding/deploy):** no sidebar; a centred 520px card on the canvas framed by vertical and horizontal hairline guides with small circle nodes at the intersections (`.d-blueprint`, the marketing blueprint DNA in dark); step list on the right ("○ Select a method / ● Deploy").
- **Detail pages have no page title block:** the resource name lives in the breadcrumb. Top bar shows breadcrumbs + environment switcher; under it a tab row (`.d-seg` style: Overview, Metrics, Deployments, Settings…) with actions on the right (Invite, Edit code, primary "Visit ↗"); content (use `<main class="d-content wide">`, ~1600px) = **full width first**: a one-line URL strip card (globe icon, underlined URL, "by user · 2 months ago" right) → one tall canvas card holding the bindings **flow diagram** directly (`.d-flow`, no card header, lots of empty space below the nodes; connectors are thin grey lines with softly rounded right-angle elbows and small arrowheads, drawn by `dash.js` from `<svg class="wires">`) → **then** a two-column grid (main + 280px side) starting with the metrics strip card (sparklines here are quiet: `<svg class="spark quiet">`; deltas small and grey) (`.d-metrics`, header "Metrics" + soft badge "Last 24 hours" + → arrow, values ~22px, faint sparklines or "No data" pills) → deployments card using the **compact list table** (`.d-table.list`: no header row; mono short hash + copy icon, italic grey message, status = `.d-status` blue bar **only for the active deployment**, `<span class="d-dot"></span> Ready` green dot for the others, soft badge "CLI", author, age); side column: "Domains and routes" card (`.d-rail-card-row` rows of: white 14px/500 label like "workers.dev" or "Custom domains", plain value or "—" below) and "Next steps" card (`.d-steps-list`: small icon + white title, body text in normal colour, → arrow centred right). The environment switcher in the breadcrumb is a globe icon + plain text + ⇅ chevron, not a pill. Keep it sparse: no extra big charts, no checklists, no stat grids.

## 2. Page recipes
- **Resource list** (Workers & Pages, Databases, Gateways): page header → toolbar → `.d-item` list or `.d-table` → pager; right rail with Usage + Account details + one promo/help card. (= `template-dashboard.html` without the analytics block.)
- **Overview / account home:** centred hero line ("Pick up where you left off.", 30px/600) with a large search field, then three columns of recent items, then an Analytics header (title + time-range select) and `.d-stats` tiles (2 big + 4 small).
- **Analytics / usage page:** page header with icon title → info banner → card "Usage by …" with segmented metric switch + date range select in its header and a split body (chart left, empty state right) → "What to do next" card with outlined link-buttons.
- **Catalogue** (models, templates): search + 4–5 filter selects in one row → "We found 309 models" → 3-column grid of cards: logo + name/provider, 2-line description, soft tag chips, a divider, "From $0.40 per 1M tokens", and a footer strip with "Terms ↗" + "Copy ID".
- **Plans / pricing (in-app):** 3 plan columns at top (name, price 26px, description, button; current plan = disabled outline button, upgrade = blue), then a long comparison table with bold row labels grouped under small uppercase section headings, the paid column subtly highlighted with a lighter fill.
- **Settings:** see above.
- **Detail:** see above.

## 3. Snippets (beyond the template)

Toolbar with refresh (use it on every list/table page, including inside the settings modal):
```html
<div class="d-toolbar"><label class="d-input"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input placeholder="Search..."></label><span class="refresh"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12a9 9 0 0 1-15.5 6.2M3 12a9 9 0 0 1 15.5-6.2M21 4v5h-5M3 20v-5h5"/></svg></span></div>
```

Settings modal skeleton:
```html
<!-- the normal .d-app shell is rendered first, then: -->
<div class="d-modal-scrim"></div>
<div class="d-modal">
  <nav class="d-modal-nav">
    <div class="group"><div class="who">User settings<span>dana@northwind.dev</span></div>
      <a class="d-nav-item" href="#">General</a><a class="d-nav-item" href="#">Notifications</a>
      <a class="d-nav-item" href="#">API credentials<svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg></a>
      <div class="d-nav-sub"><a class="d-nav-item on" href="#">API tokens</a><a class="d-nav-item" href="#">API keys</a></div>
      <a class="d-nav-item" href="#">Authentication</a></div>
    <div class="group"><div class="who">Account settings<span>Default account (1f7410)</span></div>
      <a class="d-nav-item" href="#">General</a><a class="d-nav-item" href="#">Billing</a></div>
  </nav>
  <div class="d-modal-body"><!-- page header, toolbar, table … --></div>
  <button class="d-icon-btn d-modal-close" aria-label="Close"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg></button>
</div>
```

Table:
```html
<div class="d-table-wrap"><table class="d-table">
  <tr><th>Name<i class="d-sort"></i></th><th>Value</th><th>Permissions</th><th>Last used<i class="d-sort"></i></th><th>Created<i class="d-sort"></i></th></tr>
  <tr><td class="strong"><span class="d-dot"></span>&nbsp; deploy-token</td><td class="dim">—</td><td>Account.D1, Account.Analytics <span class="dim">+3</span></td><td>5mo ago</td><td>5mo ago</td></tr>
</table></div>
<div class="d-pager"><span class="left">Showing 1-5 of 5 <i class="vr"></i> Per page: <span class="d-select">20 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m7 9 5-5 5 5M7 15l5 5 5-5"/></svg></span></span><span class="d-pages"><span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m11 17-5-5 5-5M18 17l-5-5 5-5"/></svg></span><span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg></span><span class="on">1</span><span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg></span><span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m13 17 5-5-5-5M6 17l5-5-5-5"/></svg></span></span></div>
```

Compact list table (deployments):
```html
<div class="d-card"><div class="d-card-head">Deployments<span class="arrow"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></div>
<table class="d-table list"><tr><td class="mono dim">2d3978e6 ⧉</td><td class="msg">Manually deployed</td><td><span class="d-status">Ready</span></td><td><span class="d-badge soft">CLI</span></td><td>by dana</td><td class="dim">2mo ago</td></tr></table></div>
```

Card with header, metrics strip and arrow:
```html
<div class="d-card">
  <div class="d-card-head"><span>Metrics <span class="d-badge soft">Last 24 hours</span></span><span class="dim"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></div>
  <div class="d-metrics" style="--n:3">
    <div><div class="label">Invocations</div><div class="value">0</div><svg class="spark" data-empty style="position:absolute;left:0;right:0;bottom:0;width:100%;height:44px"></svg></div>
    <div><div class="label">CPU time</div><div class="value">0 ms</div></div>
    <div><div class="label">Errors</div><div class="value">0</div></div>
  </div>
</div>
```

Usage chart card with segmented control:
```html
<div class="d-card">
  <div class="d-card-head">Usage by model type</div>
  <div class="d-card-body" style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid var(--d-line)">
    <div><div>Neurons used today: 1.37k/10k</div><div class="muted" style="font-size:13px">Model types appear after they have been used.</div></div>
    <div class="d-actions"><div class="d-seg"><button>Cost</button><button class="on">Neurons</button></div><span class="d-select">▦ Last 24 hours</span></div>
  </div>
  <div class="d-card-body"><svg class="d-chart" data-type="bar" data-points="190,170,80,200,190,80,120,..." data-labels="Dec 11 13:45,Dec 11 18:45,Dec 11 23:45,Dec 12 04:45,Dec 12 12:15"></svg></div>
</div>
```

Settings rows:
```html
<div class="d-card d-row-list">
  <div class="d-setting"><div><h5>Security key authentication</h5><p>Secure your account with a hardware security key.</p></div><a class="d-btn sm" href="#">+ Add key</a></div>
  <div class="d-setting"><div><h5>Keyboard shortcuts</h5><p>Navigate and act faster across the dashboard.</p></div><span class="d-switch on"></span></div>
</div>
```

Info banner and empty state:
```html
<div class="d-banner"><div><b>Gateway and models</b>Models run on our network. The gateway supports third-party providers and helps you optimise requests.</div><a class="d-btn sm" href="#">View all models</a></div>
<div class="d-card"><div class="d-empty"><h4>No apps created</h4><p>An app groups your flags for a function or an external application.</p><a class="d-btn primary sm" style="margin-top:16px" href="#">Create app</a></div></div>
```

Flow diagram (bindings):
```html
<div class="d-flow">
  <div><div class="d-node"><div class="d-node-head">Domains <span class="d-badge count">1</span><svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg></div></div>
       <div class="d-node"><div class="d-node-head">Queues <span class="d-badge count">0</span></div></div></div>
  <div class="d-node"><div class="d-node-head">⟨⟩ checkout-api <span class="d-dot" style="margin-left:auto;background:var(--d-brand)"></span></div>
       <div style="border-top:1px solid var(--d-line);padding:10px 12px;font-size:13px"><div class="muted">Observability</div><div style="display:flex;justify-content:space-between;margin-top:6px">Logs <span class="d-badge"><span class="d-dot"></span>Enabled</span></div></div></div>
  <div class="d-node"><div class="d-node-head">Bindings <span class="d-badge count">1</span></div></div>
</div>
```
Connectors: give each node an `id`, add `<svg class="wires" data-links="dom>fn,q>fn,fn>bind" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none"></svg>` inside `.d-flow`; `dash.js` draws grey 1px lines with softly rounded elbows and small arrowheads. Left-side sources are **separate collapsed nodes** (title + count badge + chevron ⌄) stacked 16px apart; the bindings node ends with an "Add a binding  +" row. Keep the canvas ~290px tall.
