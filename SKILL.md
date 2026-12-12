---
name: cloudflare-design-landing
description: Design and build web pages in the visual language of Cloudflare (2026). Two modes, chosen from the task. (1) MARKETING / LANDING — homepages, product, solution, pricing, signup/report pages: white "blueprint" canvas framed by dashed rails, flush hairline grids with square corner nodes, one hot-orange accent (#ff5e1f), rounded orange hero/CTA panels with dot texture and sunrise glow, tight grotesk headlines, pill buttons. (2) DASHBOARD / APP UI — consoles, admin panels, settings, analytics, resource lists, onboarding flows: the dark Kumo-style dashboard with Inter, 256px sidebar, hairline cards, blue primary actions, blue area charts. Use whenever the user asks for anything "like Cloudflare", "Cloudflare style", or names this skill.
---

# Cloudflare-style pages: landing and dashboard

## Step 0: pick the mode (do this first, every time)
| The user wants… | Mode | Read / use |
|---|---|---|
| A page that **sells or explains**: landing, homepage, product/feature page, pricing page, solution page, waitlist/report/contact page, event page | **Marketing** | everything below this table: `assets/cf.css`, `assets/cf.js`, `assets/template-home.html`, `references/sections.md`, `references/design-rules.md` |
| A screen **inside a logged-in product**: dashboard, console, admin, settings, analytics, usage, billing, list/detail of resources, onboarding/create wizard, internal tool | **Dashboard** | `references/dashboard.md` (rules + recipes + snippets), `assets/dash.css`, `assets/dash.js`, `assets/template-dashboard.html` (lists, overviews, detail pages) and `assets/template-settings.html` (settings screens). Follow the same workflow (copy template → paste CSS/JS → compose), but use the dashboard rules **instead of** the marketing rules below. |
| Both (e.g. "landing page and the app dashboard") | Both | Build them as separate files, each with its own stylesheet. Never mix `cf.css` and `dash.css`. |

In **both** modes the same discipline applies: copy the template, paste the CSS/JS verbatim, compose only documented patterns, don't invent new components, and keep content sparse (Cloudflare screens are calm and leave empty space).

If it's ambiguous, decide from the content: anything with sign-in state, account data, tables of the user's resources, or settings is Dashboard; anything addressed to a prospective customer is Marketing.

---

# Marketing mode

You are reproducing a precise, recognisable design system. Fidelity comes from **using the provided CSS verbatim and composing the provided section patterns**, not from improvising. The style is calm, technical, and engineered: white space, hairlines, one orange.

## Files in this skill (read them; do not guess)
- `assets/cf.css`: the foundation stylesheet. **Inline it whole and unchanged** in a `<style>` tag. Never rewrite, "simplify", or replace it with Tailwind.
- `assets/cf.js`: small runtime (grid corner nodes, ticker loop, tabs). Inline it before `</body>`.
- `assets/template-home.html`: a complete homepage built correctly. **Start every page by copying this file**, then swap, remove, and add sections.
- `references/sections.md`: copy-paste HTML for every other section type (product hero, testimonial, directory list, steps + code, form page, pricing table, logo strip, stats…). Read it before building anything that isn't in the template.
- `assets/globe*.svg`: dotted-continent globes (Americas, Europe/Africa, Asia). Put `<!-- CF:GLOBE-AMERICAS -->` (or `CF:GLOBE`, `CF:GLOBE-ASIA`) inside `<div class="cf-globe-well">` and `build.py` inlines it. Use these instead of drawing your own globe.
- `scripts/build.py`: inlines the CSS/JS (and globes) into your page.
- `references/design-rules.md`: measured spec (type scale, colors, spacing, anatomy of every component) and the reasons behind them. Read it when you need a value that the CSS doesn't already give you.

## Workflow
1. Pick the **page type** and its section recipe (below). Write the copy first: short, confident, technical, sentence case.
2. Copy `assets/template-home.html` → your output file and edit its content, **keeping the two `PASTE` placeholder comments untouched**. When the page is done, run `python3 <skill-dir>/scripts/build.py your-page.html` to inline `cf.css` and `cf.js` (same command for dashboards). If you cannot run commands, paste the two files' full contents in place of the placeholders by hand. Put any extra script of your own in its **own** `<script>` tag after the runtime.
3. Replace the brand: wordmark text, logo mark (keep it simple and abstract; **never draw the Cloudflare cloud logo or use the Cloudflare name** unless the user is Cloudflare), nav labels, footer columns.
4. Compose sections only from the template and `references/sections.md`. Every section between the hero and the final CTA lives **inside one `.cf-frame`**.
5. Check the result against the **Fidelity checklist** at the bottom. If you can screenshot, look at it at 1440px wide and fix anything that breaks a rule.

## Page recipes (top → bottom)
**Homepage / platform landing** (`template-home.html` as-is)
header → orange hero panel (`.cf-panel.hero`) → [frame: statement + visual + 3-up feature grid → social proof / logos → contrast pair (white cell vs orange cell) → pricing 4-up → bento with one orange cell] → orange CTA panel with ticker → footer.

The final orange CTA panel starts **directly** after the frame ends (no extra margin; the last section's bottom padding is the gap). Footer = 7–8 link groups in two rows of four columns.

**Product page** (most common page on the site)
header → [frame: light hero (`.cf-hero`: dotted patch + category `.cf-select` chip, H1, lead, primary + secondary buttons) → 3-up or 3×2 feature grid with icons → centred statement section (H2 + 1–2 lead paragraphs) → "You can use X to:" grid (left cell = `.cf-tag` + H3 + text + button, right cells = use cases) ] → full-bleed `.cf-sep` → testimonial `.cf-quote` → `.cf-sep` → [frame: steps + code section → pricing table → "Powerful primitives" directory list grid] → orange CTA panel with ticker → footer.

**Solution page**
header → [frame: light hero with orange `.cf-tag` (sentence case) above H1, no buttons or one, → 3-up text-only grid] → `.cf-sep` + testimonial + `.cf-sep` → [frame: "Proven X infrastructure…" H2 statement → product catalogue grid (icon + title inline, body below) → code/feature split] → CTA panel → footer.

**Resource / signup / contact page** (two columns)
header → [frame: `.cf-two` grid: left = `.cf-eyebrow` (sans, uppercase) + left-aligned H1 + body paragraph + `.cf-iconlist`; right = H3 form title + `.cf-form` + full-width orange pill + fineprint] → orange CTA panel **without** ticker (pattern 18) → [frame: centred H2 (no lead) + 3×2 feature grid] → **close the frame**, then the testimonial in a plain full-width `.cf-band` (white, no rails, **no** `.cf-sep` lines on this page type) → orange CTA panel **with** ticker → footer. Form submit starts in the pale `.pending` state; add a neutral `.cf-verify` box ("Verify you are human") above it.

**Pricing page**
header → [frame: centred H1 "Scale predictably" + lead + `.cf-tabs` segmented control → 4-up plan grid → comparison `.cf-table` inside a bordered card → add-ons 3-up grid] → CTA panel → footer.

## Restraint (the most common failure)
- **Only use patterns that exist** in the template or `references/sections.md`. Do not invent new component types (custom stat strips, pipelines, timelines, checklists, coloured badges, gradient cards). If the brief needs something not covered, build it from `.cf-grid` cells + the type scale + hairlines, nothing else.
- Testimonial avatars: a real photo (`style="background-image:url(…)"`) or the person's initials inside `.avatar`; never an empty box.
- Fewer, calmer sections beat more sections. A product page is ~8 sections, a homepage ~7, a resource page ~5.
- Keep illustrations sparse and grey/orange; leave generous empty space inside cells.

## Non-negotiable rules
**Canvas and frame**
- Page background is white with a faint 14px dot field; content sits in a **1200px white column framed by dashed vertical rails** (`.cf-frame`). The dots show only outside the rails.
- Testimonials sit in a full-bleed white `.cf-band` (no dots) between two `.cf-sep` lines.
- Major bands are separated by **full-bleed dashed hairlines** (`.cf-sep`, also under the header and above the footer bottom bar). Dashes are long (16px on, 16px off) and very light (#e8e8e8).
- No section background colours except: white, warm off-white `#f9f7f6` / `#fffbf5` for a visual cell, and solid accent orange. **Never** dark sections, gradients across a section, or coloured bands.

**Grids and cards**
- The one exception is the homepage **bento** (`.cf-bento`): separate hairline cells with 8px gaps in uneven spans (wide+narrow, then narrow+wide), content anchored to the bottom of each cell, visuals allowed to bleed off the cell's right edge.
- Cards are **cells of a flush grid** (`.cf-grid` + `.cf-cell`): shared 1px `#f0f0f0` hairlines, no gaps, **no border radius, no shadow**, 32px padding. `cf.js` adds 9px white squares on every cell corner; that detail is essential.
- Feature cell anatomy: 24px line icon (stroke 1.5, `#262626`) → 16px gap → 18px title (weight 450–500) → 6px → 16px muted body (#707070). Left aligned.
- At most **one** solid-orange cell per grid; it's the hero of that grid.

**Typography**
- Two free faces stand in for the original proprietary grotesk: **Archivo** for H1–H3, pull quotes and prices (weight ~450, never 600/700, tight −0.025em tracking, line-height 1.0) and **Geist** for everything else (body, nav, buttons, card titles at 500). The CSS already assigns them; don't swap fonts.
- Scale: H1 56px · section H2 48px (or 56px for key statements) · H3/pull quotes/prices 32px · card titles 18px · lead 19.2px · body 16px · labels 13–14px. Don't invent in-between sizes.
- Section headers are **centred**: H2, then a lead line in 70% grey, 24px apart, and 64px above the grid. Hero H1s are 55–75 characters so they fill **two long lines** (~880px each); section H2s ≤ ~45 characters.
- Text wrapping: headings and leads use `text-wrap: balance` (already in the CSS); never leave a one-word last line.
- Mono (DM Mono) only for: uppercase eyebrows, `.cf-tag` chips, code, diagram labels, status strings. Never for headings or body. `.cf-tag` is **mixed case** mono ("Workers", "Vectorize"); the eyebrow (`.cf-eyebrow`) is the uppercase **sans** label.
- Sentence case everywhere (only eyebrows and mono tags are uppercase). No gradient text, no emoji in headings.

**Colour**
- Text `#262626`, muted `#707070`, lead `rgba(38,38,38,.7)`. Hairlines `#f0f0f0`. Accent `#ff5e1f` is the **only** saturated colour in the UI chrome.
- Category colours (`--cat-compute` blue, `--cat-ai` green, `--cat-storage` magenta, `--cat-media` purple, `--cat-security` red, `--cat-sase` teal) appear **only** inside product chips and diagrams, as a dashed stroke + 10% tint.
- Orange panels: solid `#ff5e1f`, white text, fine white dot texture, warm yellow glow rising from the bottom centre. Use exactly two per homepage (hero + final CTA) and one (final CTA) on other pages.

**Buttons and controls**
- Pricing plan cells use `.cf-cell.cf-plan` so every "See X plan" button sits on the same baseline.
- **All buttons are pills.** Primary = orange fill/white text; secondary = white with `#f0f0f0` hairline. On orange: white pill (dark text) + lighter-orange ghost pill. Size 50px tall (hero, CTA), 38px (header, cards).
- Header: logo left, 4 nav links centred (with tiny up/down chevrons), right side = outlined pill buttons (Login, Contact sales) + round search button. Fixed, 72px, white, dashed line beneath.
- Inputs: 40px, 6px radius, `#e5e5e5` border, labels above with an orange `*`.

**Imagery and diagrams**
- No stock photos, no 3D, no illustrations of people. Visuals are **technical diagrams**: dotted globes/maps in orange, node-and-edge flows with dashed connectors, dashed "selection box" chips with handles, code windows, status chips, data tables, waveform/dot bar charts.
- Icons: thin line icons (Lucide-style, 1.5 stroke), monochrome `#262626` in cells, `#8a8a8a` in lists, orange inside `.cf-iconlist` tinted squares.

## Fidelity checklist (verify before you finish)
- [ ] `cf.css` and `cf.js` are inlined unchanged; fonts load with the exact link from the template (Archivo for display sizes, Geist for text, DM Mono).
- [ ] Fixed white 72px header with centred nav, pill buttons, dashed underline.
- [ ] All mid-page content is inside one `.cf-frame` (dashed rails visible, dots outside).
- [ ] Every card is a `.cf-cell` in a `.cf-grid`, with no radius, no shadow, and corner nodes visible.
- [ ] Headings at weight 450–500, tight, centred section headers with grey lead lines.
- [ ] Only orange as accent; category colours only on chips/diagrams; no dark or gradient sections.
- [ ] Buttons are pills; the primary CTA is orange (white on orange panels).
- [ ] Orange CTA panel (rounded 16px, inset 8px from the viewport edges) before the footer; homepage also opens with one.
- [ ] Footer: wordmark + theme toggle at left, 4 link columns with 13px grey group labels, dashed rule, © left, legal links right.
- [ ] Copy is short, specific, technical; numbers in headlines ("335+ cities", "50ms") are encouraged.
