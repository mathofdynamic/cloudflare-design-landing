# cloudflare-design-landing

A [Claude Code skill](https://docs.claude.com/en/docs/claude-code/skills) that gives **any brand** a strong, proven design direction for **landing pages and product dashboards**. The direction is modeled on Cloudflare's 2026 design: its structure, rhythm, components, type and colour discipline. It is **not** a Cloudflare clone. Claude uses your brand name, colour, logo, product and words, and builds them in this style.

- **Marketing mode** (homepages, product/feature pages, pricing, use-case and lead-gen pages): a calm "blueprint" look with a framed column and dashed rails, flush hairline grids with corner nodes, one brand accent used in bold panels, tight display headlines, pill buttons, and explanatory visuals drawn in a hairline/dotted style.
- **Dashboard mode** (consoles, admin panels, record lists, detail pages, analytics, settings): a quiet dark console with a sidebar, hairline cards, tables, metric tiles and charts, all in your action colour.

The skill reads the request and picks the mode on its own.

## Examples (made by Claude from one-paragraph briefs, using only this skill)

| Dental clinic software · teal | Budgeting app feature · purple |
|---|---|
| ![](examples/dental-clinic-homepage.jpg) | ![](examples/budgeting-app-feature-page.jpg) |

| School platform dashboard · green | Settings screen (template) |
|---|---|
| ![](examples/school-dashboard.jpg) | ![](examples/settings-screen.jpg) |

## Install

```bash
git clone https://github.com/mathofdynamic/cloudflare-design-landing ~/.claude/skills/cloudflare-design-landing
```

Then ask Claude Code for things like:
- *"Build the homepage for Brightsmile, our dental clinic software. Brand colour #0f9d8a."*
- *"Design the teacher dashboard for our school platform."*
- *"Make a pricing page for our app in the Cloudflare-like style."*

## How it adapts to your brand

| You provide (or Claude chooses) | Skill keeps constant |
|---|---|
| Brand name, logo, **one accent colour** (`--cf-accent` / `--d-brand`; every tint, glow and chart derives from it) | Framed 1200px column, dashed rails, dot field |
| Product, audience and voice (technical or consumer) | Flush hairline grids with corner nodes |
| Navigation, plans, footer: your information architecture | One accent, used boldly but rarely |
| Visuals that explain your product: UI mocks, workflow diagrams, photos in cells, a dotted globe only when geography matters | Type scale (Archivo display + Geist text, Inter in dashboards), pills, spacing rhythm |

Templates and snippets contain **placeholder copy plus a role note for every section**, and the skill tells Claude to rewrite every word and never reuse Cloudflare's copy, slogans, nav or logo.

## What's inside

| Path | What it is |
|---|---|
| `SKILL.md` | Entry point: mode router, brand brief, workflow, page recipes by role, adaptation rules, checklist |
| `assets/cf.css`, `cf.js`, `template-home.html` | Marketing foundation, runtime and starter page |
| `assets/dash.css`, `dash.js`, `template-dashboard.html`, `template-settings.html` | Dashboard foundation, runtime (sparklines, charts, diagram wires) and starters |
| `assets/globe*.svg` | Dotted-continent globes in the brand colour (Natural Earth data, public domain) |
| `references/sections.md` | 21 marketing section patterns with when-to-use notes |
| `references/dashboard.md` | Dashboard rules, recipes and snippets for any domain |
| `references/design-rules.md` | The measured spec of the reference design |
| `scripts/build.py` | Inlines CSS/JS/globes so each page is one self-contained HTML file |

## How it was built

About 130 cloudflare.com pages and 19 dashboard screens were measured: computed styles, tokens, spacing and component anatomy. Free fonts were chosen in blind side-by-side tests (Archivo + Geist came closest to the proprietary originals). The skill was refined over 9 rounds in which fresh Claude agents built pages from short briefs and blind judges compared them with the reference. Average similarity of style reached about 86%. It was then generalised and re-tested on non-technical brands (dental clinic, consumer finance, school), so the direction transfers without copying.

## Notes

- Not affiliated with or endorsed by Cloudflare. "Cloudflare" is a trademark of Cloudflare, Inc. This skill reproduces a design *direction* and ships no Cloudflare logos, fonts, images or copy.
- MIT licensed.
