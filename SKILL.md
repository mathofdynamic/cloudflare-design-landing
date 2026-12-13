---
name: cloudflare-design-landing
description: A complete design direction for landing pages and product dashboards, modeled on Cloudflare's 2026 design and adapted to ANY brand and product. Marketing mode is an engineered, calm "blueprint" look with a framed column, dashed rails, flush hairline grids with corner nodes, one brand accent used in bold panels, tight grotesk headlines and pill buttons. Dashboard mode is a quiet dark console with sidebar, hairline cards, tables and charts. Use when building a landing page, marketing site, product/pricing/signup page, or a dashboard/admin/settings UI and no other design system is specified, when the user wants "Cloudflare-like" design, or when this skill is named. It produces the user's own brand and content in this style, never a copy of Cloudflare.
---

# Blueprint design direction (modeled on Cloudflare)

This skill gives any product a proven, high-quality design direction. It borrows **how Cloudflare designs**: structure, rhythm, components, type, colour discipline and restraint. It does not borrow **what Cloudflare says**. The output is always the user's brand, product, content and colour, in this style. A visitor should feel "this is as polished as Cloudflare", never "this is Cloudflare".

## Step 0: pick the mode (every time)
| The user wants… | Mode | Use |
|---|---|---|
| A page that **sells or explains**: landing, homepage, product/feature page, pricing, use-case page, waitlist/report/contact page, event page | **Marketing** | `assets/cf.css`, `assets/cf.js`, `assets/template-home.html`, `references/sections.md`, `references/design-rules.md` |
| A screen **inside a logged-in product**: dashboard, console, admin, settings, analytics, billing, lists/detail of the user's records, onboarding wizard, internal tool | **Dashboard** | `references/dashboard.md`, `assets/dash.css`, `assets/dash.js`, `assets/template-dashboard.html` (lists, overviews, detail pages), `assets/template-settings.html` (settings) |
| Both | Both | Separate files, each with its own stylesheet. Never mix `cf.css` and `dash.css`. |

Filled buttons in both modes are **slightly raised**: a subtle top-to-bottom gradient of the brand colour, a 1px light top edge, a darker border and a small shadow under the white label. It is built into `.cf-btn-primary` / `.cf-btn-ghost-accent` and `.d-btn.primary` / `.danger`; never restyle them with a flat `background:`. White, secondary and outline buttons stay flat with no text shadow.

If ambiguous: sign-in state, account data, tables of the user's records or settings means Dashboard. Anything addressed to a prospective customer means Marketing.

## Step 1: the brand brief (write it down before building)
Extract from the request, or choose sensibly when something is missing and state your choice in your reply:
- **Brand:** name, logo (use theirs; otherwise a simple abstract mark + wordmark), and **one accent colour**. Set it once: `:root { --cf-accent: … }` in the template's BRAND block (`--d-logo` / `--d-brand` for dashboards). Every tint, glow, panel and focus ring derives from it. If no colour is given, keep the default orange or pick one that suits the product. The accent must be saturated and mid-light so white text reads on it.
- **Product and domain:** what it does, for whom, in which field (fintech, health, education, retail, devtools…).
- **Audience and voice:** technical buyers get precise, numeric copy; consumers get plain, warm, short copy. Same layout discipline either way.
- **Information architecture:** the product's real nav items, CTAs, plans, footer groups and product areas.

## Step 2: build (marketing workflow; the dashboard workflow is in `references/dashboard.md`)
1. Copy `assets/template-home.html` to your output file. It is a structurally correct page with **placeholder copy and a role note (HTML comment) on every section**. Keep the two `PASTE` placeholder comments untouched and set the BRAND block.
2. Choose the page recipe below and keep, remove, reorder or add sections from `references/sections.md`. Each section has a **role**. Fill every role with **this product's** content.
3. **Rewrite every word.** Template copy is only a placeholder: no sentence from the template, the snippets or Cloudflare's site may survive unless it is genuinely true for this product.
4. Pick visuals that explain **this product** (see Imagery).
5. Run `python3 <skill-dir>/scripts/build.py your-page.html` to inline the CSS/JS (and a dotted globe if you used one). If you can't run commands, paste `cf.css` / `cf.js` in place of the placeholders by hand. Put any script of your own in its own `<script>` tag after the runtime.
6. Check the result against the checklist at the bottom. If you can, screenshot at 1440px and fix anything that breaks a rule.

## Page recipes (top → bottom, by role)
**Homepage / main landing** (`template-home.html`)
header → accent hero panel (the promise) → [frame: signature visual + 3 pillars → social proof → before/after contrast pair → pricing (or "how it works") → bento of 4 differentiators] → accent CTA panel with ticker → footer.

**Product / feature page**
header → [frame: light hero (`.cf-hero`: optional `.cf-select` chip naming the product or feature + H1 + lead + primary/secondary buttons) → 3 or 6 feature cells → centred statement → "Use it to…" grid (intro cell + 4 use cases)] → testimonial band → [frame: how-it-works / product-UI or code showcase → pricing or comparison table → related products or features directory] → accent CTA panel with ticker → footer.

**Use-case / solution page** (one audience or industry)
header → [frame: light hero with a sentence-case `.cf-tag` above the H1 → 3 outcome cells] → testimonial band → [frame: statement → catalogue grid of the relevant features → showcase split] → CTA panel → footer.

**Lead-gen page** (report, webinar, waitlist, contact sales)
header → [frame: `.cf-two`: left = eyebrow + H1 + paragraph + 3-item `.cf-iconlist`; right = form title + `.cf-form` + full-width accent pill + fine print] → accent CTA panel without ticker → [frame: centred H2 + 3×2 grid] → close the frame, then the testimonial in a plain `.cf-band` (no `.cf-sep` lines) → accent CTA panel with ticker → footer.

**Pricing page**
header → [frame: centred H1 + lead + `.cf-tabs` (billing period or product line) → plan grid (2–4 `.cf-plan` cells) → comparison `.cf-table` in a bordered card → add-ons or FAQ] → CTA panel → footer.

Other page types (about, careers, event, docs hub): same frame and type system. Compose them from the same patterns by role.

## Adapting to any domain (what changes, what never changes)
**Changes per brand and product:** accent colour, logo, every word, nav/footer IA, plan names and units, the signature visual, icons, the before/after story, the product UI shown in showcases, category colours mapped to the product's own areas (`--cat-1…6`).

**Never changes (this is the direction):**
- The framed 1200px column with dashed rails and the faint dot field outside it.
- Flush hairline grids with square corner nodes.
- One accent colour used boldly but rarely (hero panel, final CTA panel, at most one accent cell per grid, primary buttons).
- Tight display headlines (Archivo) + calm text face (Geist), centred section heads with grey leads.
- Pill buttons, hairlines instead of shadows, generous empty space.

## Imagery: explain the product, in the house drawing style
- Visuals are **explanatory**, drawn with the system's vocabulary: hairline frames, dashed connectors, dotted fields, mono labels, accent highlights. Choose what explains THIS product:
  - **Software / SaaS:** product UI mocks inside cells (tables, cards, status chips, small charts), workflow diagrams.
  - **Developer / technical:** code windows, terminal blocks, node-and-edge diagrams.
  - **Global / network / logistics:** the dotted globe (`<!-- CF:GLOBE-AMERICAS -->`, `CF:GLOBE`, `CF:GLOBE-ASIA` inside `.cf-globe-well`).
  - **Physical products, people, places (health, food, real estate, education):** real photos are allowed, placed **inside grid cells or wells**: full-bleed within the cell, square corners, calm. Or simple line illustrations of the domain's objects (calendar, receipt, route).
- No stock-photo heroes, no 3D blobs, no gradients other than the panel glow, no emoji in headings.
- Icons: thin line icons (Lucide-style, 1.5 stroke) that fit the domain.

## Restraint (most common failures)
- Compose from the documented patterns. If the brief needs something new, build it **from the primitives** (grid cells, hairlines, type scale, accent panel, chips). Don't import a foreign component style.
- **Don't clone Cloudflare:** no Cloudflare copy or slogans ("Region: Earth", "Build without boundaries", "Start building for free", "Under attack?"), no network/CDN/edge themes unless the product really is that, no Cloudflare nav/footer structure, no cloud logo.
- Fewer, calmer sections beat more. Homepage ~7, product page ~8, lead-gen ~5.
- Testimonial avatars: a real photo or initials, never an empty box.

## Non-negotiable rules
**Canvas and frame**
- White page with a faint 14px dot field; all mid-page content sits in one **1200px white `.cf-frame` with dashed vertical rails**. The dots show only outside it.
- Major bands are separated by full-bleed dashed hairlines (`.cf-sep`, also under the header and above the footer bottom bar). Testimonial bands are full-bleed white `.cf-band`s.
- Section backgrounds: white, the faint brand tint (`--cf-tint`) for visual wells, or solid accent. Never dark sections, never gradients across a section.

**Grids and cards**
- Cards are **cells of a flush grid** (`.cf-grid` + `.cf-cell`): shared 1px hairlines, no gaps, **no radius, no shadow**, 32px padding, corner nodes (added by `cf.js`). The only exception is the homepage **bento** (`.cf-bento`: separate hairline cells, 8px gaps, uneven spans).
- Feature cell: 22px line icon → title (16px/500; 18px on the homepage) → muted body. Left aligned.
- At most one `.fill-accent` cell per grid.

**Typography**
- Archivo for H1–H3, quotes and prices (weight ~450, −0.025em, line-height 1.0); Geist for everything else. The CSS assigns them. If the brand has its own typeface, override `--cf-display` / `--cf-sans`; otherwise don't swap fonts.
- Scale: H1 56 · H2 48 (56 for key statements) · H3/quotes/prices 32 · card titles 16–18 · lead 19.2 · body 16 · labels 13–14. No in-between sizes.
- Section heads are centred: H2 + a grey lead, 24px apart, 64px above the grid. Hero H1 fills two long lines (55–75 characters); H2 ≤ ~45 characters.
- Mono (DM Mono) only for tags, code, diagram labels and status strings. Sentence case everywhere.

**Colour**
- Neutrals: text `#262626`, muted `#707070`, hairlines `#f0f0f0`. **One accent** (`--cf-accent`) is the only saturated colour in the chrome. Category colours (`--cat-1…6`) only in chips, diagrams and code.
- Accent panels: solid accent, white text, fine dot texture, light glow from the bottom centre. Two per homepage (hero + final CTA), one (final CTA) on other pages.

**Buttons and controls**
- All buttons are pills. Primary = accent fill with the subtle raised gradient and label text-shadow (from `cf.css`); secondary = white + hairline; on accent panels = white pill + lighter ghost pill (`.cf-btn-ghost-accent`). Heights 50 (hero/CTA), 38 (header/cards).
- Header: fixed 72px, white, logo left, 3–5 nav items centred, outlined pill actions right, dashed line beneath.
- Plan cells use `.cf-plan` so buttons align. Inputs are 40px, 6px radius, labels above with an accent `*`.

## Checklist (verify before you finish)
- [ ] Brand brief applied: accent set once in the BRAND block, the user's name and logo, nav/footer/plans from this product.
- [ ] **No leftover template or Cloudflare copy.** Every headline and line is about this product.
- [ ] `cf.css`/`cf.js` inlined unchanged (`build.py`); fonts load via the template's link.
- [ ] One `.cf-frame` with rails; cards are flush `.cf-cell`s with corner nodes; no radius or shadow on cards.
- [ ] Accent used boldly but rarely; no second brand colour; no dark or gradient sections.
- [ ] Visuals explain this product in the hairline/dotted drawing style.
- [ ] Pills everywhere; centred section heads; generous space; ~5–8 sections.
