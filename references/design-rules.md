# Design rules: the measured spec

> **How to read this file.** These are the measured values of the reference design (Cloudflare, 2026). They define the *direction*: proportions, rhythm, type scale, component anatomy. When you build for a brand, every mention of "orange"/`#ff5e1f` means **the brand accent** (`--cf-accent`), every example of copy or product (CDN, Workers, "335+ cities") is the reference's content, not yours, and the imagery rules translate to "explain the user's product in this drawing style".

Measured from computed styles and 1440px screenshots of ~130 cloudflare.com marketing pages (homepage, ~70 product pages, solutions, plans, resource/form pages, careers, events, partners, legal), December 2026. Values here are already encoded in `assets/cf.css`; this file explains them so you can extend the system without breaking it.

## 1. Character
- **Engineered calm.** Lots of white, hairlines thinner than you think, one loud colour used sparingly but in big confident blocks.
- **Blueprint metaphor.** Dashed guide rails, square nodes at intersections, dashed "selection boxes" with handles (like a design tool), dotted fields. The page looks like a technical drawing.
- **Proof over decoration.** Visuals are diagrams, code, status chips, tables, maps of the network. Copy leans on numbers.

## 2. Typography
| role | size / line-height | weight | tracking | colour |
|---|---|---|---|---|
| H1 (hero) | 56 / 56 | 500* | −1.4px (−0.025em) | #262626 or white on orange |
| H2 section | 48 / 48 (key statements 56) | 500* | −1.2px | #262626 |
| H3 / pull quote / price / big number | 32 / 32 | 500* | −0.8px | #262626 |
| card title | 18 / 21.6 (16 in dense grids) | 500* | −0.45px | #262626 |
| lead (under H1/H2) | 19.2 / 23 | 400 | −0.48px | rgba(38,38,38,.7); #262626 on product heroes; white on orange |
| body | 16 / 19.2 | 400 | −0.04px | #707070 in cards, #262626 for primary paragraphs |
| small / meta | 14 / 16 | 400 | −0.14px | #727272 |
| group label | 13 / 15 | 500 | 0 | #727272 |
| eyebrow / tag | 12–13 mono, uppercase | 400 | +0.02em | #707070 or accent |
| nav link | 16 | 500 | 0 | #262626 |

*The original faces are proprietary. In blind side-by-side tests with identical copy, **Archivo at ~450** matched the original headlines best (line breaks and widths within 1%), and **Geist** matched the body/UI text best (ahead of Archivo and Inter Tight). So display sizes use Archivo (`--cf-display`, `--cf-hw: 450`) and text uses Geist (`--cf-sans`). Mono substitute: DM Mono. If you hold licences for the original fonts, override `--cf-display`/`--cf-sans` with them.

Rules: headings never bold; line-height 1.0 on all display sizes; section headers centred; long hero headlines break into two balanced lines (use `<br>` if needed); a single word may be orange (e.g. a plan name "Paid").

## 3. Colour
- Accent `#ff5e1f` (hover/lighter `#ff7038`, pressed `#d63c01`, muted text `#bf4c14`).
- Text `#262626`; muted `#707070`/`#727272`; faint `rgba(38,38,38,.4)`.
- Surfaces: `#ffffff`, `#fdfdfc`, warm `#f9f7f6`, cream `#fffbf5` (visual wells, e.g. behind globe).
- Lines: `#f0f0f0` (cards, buttons), `#e5e5e5` (inputs, node squares), warm `#f0e3de` (lines on cream), rails `#e8e8e8` dashed.
- Category colours (stroke / 10% fill): compute `#0a95ff`, AI `#00bd7d`, storage `#ee0ddb`, media `#9616ff`, security `#b52831`, SASE `#0d9488`. Only in product chips, diagrams, code syntax.
- Status: danger `#ed1641` on `#fde8ec` (P0 chips), "Under attack?" link `#b52831`.

## 4. Layout & spacing
- Viewport reference 1440. Header 72px fixed. Content column **1200px** centred (so 120px gutters at 1440), framed by dashed rails at its edges. Section horizontal padding 32px inside narrower content.
- Vertical rhythm: ~120px from the end of one section's grid to the next H2; 24px H2 → lead; 64px lead → grid. Hero panels: 8px inset from viewport edges, 16px radius, ~720px tall on the homepage.
- Grids: 2, 3 or 4 equal columns, flush (gap 0), cells padded 32px (40px for list cells), hairline borders. Wide visuals (globe, code) can sit inset 160px inside the frame above a grid, butting onto it.
- Footer sits outside the frame: logo column 258px + 4 equal columns, 13px grey group labels, 16px links with 14px gaps, a big empty band (~120px), then a dashed rule and the legal bar.

## 5. Components
- **Header:** abstract logo + uppercase spaced wordmark (letter-spacing .14em, bold) at left; centred nav (Products ⌃⌄, Solutions ⌃⌄, Resources ⌃⌄, Pricing); right: optional red "Under attack?" link, pill outline buttons (Login, Contact sales), round search icon button. A dashed hairline runs under it.
- **Buttons:** pill radius always. Heights 50 (hero), 42, 38 (header/cards). Primary orange, with a subtle top-to-bottom gradient, a light 1px top edge and a small text-shadow under the label (skill choice for depth; the same treatment as the dashboard's blue buttons); secondary white + hairline; on orange: white + ghost (#ff7038 with white/10% border). Labels 16px/500, sentence case: "Start building for free", "View docs", "Contact sales", "See more".
- **Orange panel:** `#ff5e1f`, inset highlight at the top edge, fine white dot texture (4px pitch, fading at the left and right edges), warm yellow glow rising from the bottom centre (~680×300 ellipse), centred white H1 (56), lead (19.2, ~40px below), white pill CTA (~56px below). Final CTA adds a marquee ticker band at the bottom: 56px, white/18% top border, 16px white items each with a small line icon.
- **Selection chip (`.cf-select`):** dashed 1px category-colour border, 10% tint fill, 4px radius, 50px tall, icon + product name, tiny square handles on left and right. Sits on a ~300×150 dotted patch above product H1s.
- **Tag (`.cf-tag`):** mono uppercase 13px, dashed accent border, 5% tint, 4px radius, 34px tall, small icon. Used above card headings ("DNS", "WORKERS"); in sentence-case variant above solution H1s.
- **Feature cell:** icon 24 → title 18 → body 16 muted. No backgrounds, no shadows, no radius.
- **Contrast pair:** two equal cells, left white "problem" cell with a scattered, partially clipped collage of status chips, alerts and quotes (grey, mono, red P0 badges); right solid orange "solution" cell with a calm white H2 and one success toast.
- **Pricing cell:** plan name 16/500, "for …" muted, price 32 + "/month" muted 14, small bordered chips for features, secondary pill "See X plan".
- **Pricing table card:** 8px radius bordered card with a faint outer ring, table rows separated by hairlines, 14px grey header row.
- **Testimonial:** quote 32px/500 left (max ~680px), quotation marks inline, author row (40px square avatar, name + title 14px grey); right column: customer logo (~96px) with company name under it. Framed by full-bleed dashed separators.
- **Directory list:** category label 13px grey; items = 20px grey icon + name (15px, #262626) + description (15px grey).
- **Steps list:** rows separated by hairlines; the active row gets `#f9f7f6` fill and a 3px orange left bar.
- **Code window:** white, 8px radius, hairline, faint shadow; file tabs in 12px mono (active dark, others light grey); line numbers `01 02 …` light grey; syntax: keywords orange, strings blue, functions purple. Often placed on a hatched/cream cell.
- **Forms:** labels 14px above inputs with orange asterisk; inputs 40px / 6px radius / #e5e5e5; two-column rows for name/email/company; full-width orange pill submit; 14px light-grey fine print with underlined link.
- **Icon list:** 40px rounded-6 squares tinted orange 9% with orange 18px icon; title 18px; body 16px muted.
- **Segmented tabs:** pill container with hairline; active segment solid orange with white text and icon.

## 6. Motion (optional; keep subtle)
- Ticker marquee ~40s linear loop. Hover: buttons lighten, links turn orange, nav gets a 5% grey wash. Dots in diagrams may pulse (opacity .55 → 1, 2.2s). No parallax, no big scroll animations.

## 7. Don'ts (things that instantly break the look)
- Rounded, shadowed "floating" cards with gaps between them.
- Bold (600–700) headlines, or wide letter-spacing on headings.
- Gradients other than the orange panel glow; purple/blue SaaS gradients; dark mode sections.
- More than one accent colour; coloured section backgrounds.
- Square or slightly-rounded buttons. Buttons are pills.
- Stock photography, 3D blobs, emoji, illustrated people.
- Left-aligned section headers (except testimonial and form pages).
- Centring body copy inside cards.
