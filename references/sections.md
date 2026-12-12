# Section patterns

Copy these blocks into the page. They assume `cf.css` + `cf.js` are inlined. Everything except the header, accent panels, `.cf-sep`, testimonial bands and the footer goes **inside `<div class="cf-frame">`**.

**All copy below is placeholder for a fictional product ("Acme", a work-management tool).** It shows length and tone only. Replace every word with the user's own product content. Pick icons that fit the user's domain (any Lucide icon: 24×24 viewBox, `stroke="currentColor" stroke-width="1.5" fill="none"`).

| # | Pattern | Role / when to use |
|---|---|---|
| 1 | Light product hero | Top of product, feature and use-case pages |
| 2 | Feature grid 3×2 | Right under a light hero: 3 or 6 capabilities |
| 3 | Centred statement | Breathing space between dense sections |
| 4 | "Use it to…" grid | Concrete jobs the product does |
| 5 | Testimonial band | One customer voice; full-bleed |
| 6 | Showcase: steps + visual | How it works: step list on the right, product UI / code / photo on the left |
| 7 | How it works, 3 steps | Simple, non-technical onboarding story |
| 8 | Pricing / spec table card | Usage pricing, specs, plan limits |
| 9 | Directory list | Many products/features/integrations grouped by category |
| 10 | Use-case hero + text grid | Industry or audience pages |
| 11 | Two-column form page | Lead-gen: report, waitlist, demo, contact |
| 12 | Pricing page head | Pricing pages |
| 13 | Stats row | Proof in numbers |
| 14 | Flow diagram | How parts connect (any domain: people, money, data, goods) |
| 15 | Pipeline diagram | A process or tiering explained in boxes |
| 16 | Logo strip / dotted globe | Social proof / geographic reach |
| 17 | Catalogue grid | Compact list of features with one-line descriptions |
| 18 | CTA panel without ticker | Mid-page call to action |
| 19 | Product UI cell | Show the actual product (mock UI built from hairline elements) |
| 20 | Photo cell | Domains where real people, places or objects matter |
| 21 | FAQ | Objection handling on pricing and lead-gen pages |

---

## 1. Light product hero
The `.cf-select` "selection box" chip names the product or feature. Colour it with a category colour that you map to the product's areas (`--cat-1` … `--cat-6`), or use `class="cf-select neutral"`.
```html
<section class="cf-hero">
  <div class="cf-hero-art">
    <span class="cf-select" style="--c:var(--cat-1)">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M20 6 9 17l-5-5"/></svg>
      Approvals
    </span>
  </div>
  <h1 class="cf-h1">Get every sign-off in hours,<br>not days</h1>
  <p class="cf-lead">Acme Approvals routes each request to the right person, reminds them automatically and keeps a complete record of every decision.</p>
  <div class="cf-actions">
    <a class="cf-btn cf-btn-primary" href="#">Try it free</a>
    <a class="cf-btn cf-btn-secondary" href="#">See how it works</a>
  </div>
</section>
```
Richer variant: replace the dotted patch with a small flow diagram (pattern 14) around the chip.

## 2. Feature grid, 3×2 (directly under a light hero)
```html
<section style="padding-top:0">
  <div class="cf-grid c3">
    <div class="cf-cell cf-feature">
      <svg class="cf-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M9 2h6"/></svg>
      <h3 class="cf-h4">Automatic reminders</h3>
      <p class="cf-body">Approvers get a nudge at the right moment, so nothing sits in an inbox.</p>
    </div>
    <!-- 2 or 5 more cells, same anatomy -->
  </div>
</section>
```
Use 3 or 6 cells (for 4, use `c4` or `c2`).

## 3. Centred statement
```html
<section class="cf-section">
  <div class="cf-section-head">
    <h2 class="cf-h2">Decisions with a paper trail, without the paper</h2>
    <p class="cf-lead" style="font-size:16px;color:var(--cf-fg-muted);max-width:700px">Every request, comment and approval is stored with who, when and why, ready for your next audit.</p>
  </div>
</section>
```

## 4. "Use it to…" grid
```html
<section class="cf-section">
  <div class="cf-grid c3">
    <div class="cf-cell span-row">
      <span class="cf-tag"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M20 6 9 17l-5-5"/></svg>Approvals</span>
      <h3 class="cf-h3" style="margin-top:20px">Teams use Approvals to:</h3>
      <p class="cf-body" style="margin-top:20px">Real examples from customers like you.</p>
      <a class="cf-btn cf-btn-secondary sm" style="margin-top:28px" href="#">See customer stories</a>
    </div>
    <div class="cf-cell"><h3 class="cf-h4">Sign off on spend</h3><p class="cf-body" style="margin-top:6px">Purchase requests go to the budget owner with the quote attached.</p></div>
    <div class="cf-cell"><h3 class="cf-h4">Review content</h3><p class="cf-body" style="margin-top:6px">Legal and brand review in one pass, with comments in context.</p></div>
    <div class="cf-cell"><h3 class="cf-h4">Onboard vendors</h3><p class="cf-body" style="margin-top:6px">Collect documents and approvals before the first invoice.</p></div>
    <div class="cf-cell"><h3 class="cf-h4">Approve time off</h3><p class="cf-body" style="margin-top:6px">Managers see coverage before they say yes.</p></div>
  </div>
</section>
```

## 5. Testimonial band (outside the frame)
Close the frame before it and open a new `.cf-frame` after it. On lead-gen pages, leave out the two `.cf-sep` lines.
```html
</div><!-- close cf-frame -->
<div class="cf-band" style="margin-top:96px">
<div class="cf-sep"></div>
<section class="cf-quote">
  <div>
    <blockquote>"We cut our approval time from four days to six hours, and audits stopped being a scramble."</blockquote>
    <div class="who"><span class="avatar">MO</span><span>Maya Okafor<br>Head of Operations, Northwind</span></div><!-- avatar: style="background-image:url(photo.jpg)" when you have one -->
  </div>
  <div class="brand"><span class="logo"><!-- customer logo (SVG or <img>), ~72px --></span>Northwind</div>
</section>
<div class="cf-sep"></div>
</div>
<div class="cf-frame"><!-- reopen -->
```
Case-study variant: no quotation marks; the blockquote is a one-sentence result with a number in it.

## 6. Showcase: steps + visual
Left cell holds the visual that fits the product: a **product UI cell** (pattern 19) for SaaS, a **code window** (below) for developer products, a **photo cell** (pattern 20) for physical products. The right cell lists 3 steps or benefits; the active one gets the accent bar.
```html
<section class="cf-section">
  <div class="cf-section-head">
    <h2 class="cf-h2">From request to decision in three steps</h2>
    <p class="cf-lead">Set it up once; Acme handles the routing from then on.</p>
  </div>
  <div class="cf-grid" style="grid-template-columns:2fr 1fr">
    <div class="cf-cell hatch" style="padding:24px 64px">
      <!-- visual: pattern 19 UI mock, or a code window like this one (developer products only): -->
      <div class="cf-code" style="min-height:380px">
        <div class="tabs"><span class="on">request.json</span><span>rules.yml</span></div>
<pre><span class="ln">01</span>{
<span class="ln">02</span>  <span class="s">"type"</span>: <span class="s">"purchase"</span>,
<span class="ln">03</span>  <span class="s">"amount"</span>: <span class="k">4200</span>,
<span class="ln">04</span>  <span class="s">"route_to"</span>: <span class="s">"budget_owner"</span>
<span class="ln">05</span>}</pre>
      </div>
    </div>
    <div class="cf-cell" style="padding:0">
      <div class="cf-steps">
        <div class="on"><h3 class="cf-h4">Submit a request</h3><p class="cf-body">From a form, email or chat. Attachments come along.</p></div>
        <div><h3 class="cf-h4">Route automatically</h3><p class="cf-body">Rules pick the approver by amount, team or type.</p></div>
        <div style="border-bottom:0"><h3 class="cf-h4">Decide and record</h3><p class="cf-body">One click to approve; the record files itself.</p></div>
      </div>
    </div>
  </div>
</section>
```

## 7. How it works, 3 steps (simple, any audience)
```html
<section class="cf-section">
  <div class="cf-section-head"><h2 class="cf-h2">Up and running in a day</h2></div>
  <div class="cf-grid c3">
    <div class="cf-cell"><span class="cf-tag" style="margin-bottom:20px">01</span><h3 class="cf-h4">Import your team</h3><p class="cf-body" style="margin-top:6px">Sync people and roles from your directory.</p></div>
    <div class="cf-cell"><span class="cf-tag" style="margin-bottom:20px">02</span><h3 class="cf-h4">Pick a template</h3><p class="cf-body" style="margin-top:6px">Start from 40 ready-made workflows.</p></div>
    <div class="cf-cell"><span class="cf-tag" style="margin-bottom:20px">03</span><h3 class="cf-h4">Invite approvers</h3><p class="cf-body" style="margin-top:6px">They approve from email; no training needed.</p></div>
  </div>
</section>
```

## 8. Pricing / spec table card
```html
<section class="cf-section">
  <div class="cf-section-head"><h2 class="cf-h2">Approvals pricing</h2><p class="cf-lead" style="font-size:16px">Included in every paid plan. <a href="#" style="text-decoration:underline">Compare plans</a></p></div>
  <div style="margin:0 64px;border:1px solid var(--cf-line);border-radius:8px;padding:8px 24px;box-shadow:0 0 0 4px #fafafa">
    <table class="cf-table">
      <tr><th>Item</th><th>Free</th><th>Team</th></tr>
      <tr><td><span class="dc"></span>Workflows</td><td>3</td><td>Unlimited</td></tr>
      <tr><td style="border:0"><span class="dc"></span>Audit history</td><td style="border:0">30 days</td><td style="border:0">Forever</td></tr>
    </table>
  </div>
</section>
```

## 9. Directory list
For brands with many products, features or integrations. A dense directory of 3–6 categories (one or two rows of three cells), 4–8 items each: grey icon + name + one-line description.
```html
<section class="cf-section">
  <div class="cf-section-head">
    <h2 class="cf-h2">Everything connects</h2>
    <p class="cf-lead">Acme works with the tools your teams already use.</p>
  </div>
  <div class="cf-grid c3">
    <div class="cf-cell" style="padding:40px">
      <div class="cf-list-cat">Communication</div>
      <div class="cf-list">
        <a href="#"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 5h16v11H8l-4 4z"/></svg><span class="t">Chat</span><span class="d">Approve from any channel</span></a>
        <a href="#"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 6h18v12H3zM3 6l9 7 9-7"/></svg><span class="t">Email</span><span class="d">Reply to approve</span></a>
        <!-- 4–8 items per category -->
      </div>
    </div>
    <div class="cf-cell" style="padding:40px"><div class="cf-list-cat">Finance</div><div class="cf-list"><!-- … --></div></div>
    <div class="cf-cell" style="padding:40px"><div class="cf-list-cat">Identity</div><div class="cf-list"><!-- … --></div></div>
  </div>
</section>
```

## 10. Use-case hero + text grid
```html
<section class="cf-hero" style="padding-top:64px">
  <span class="cf-tag sans"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 21h18M5 21V8l7-5 7 5v13"/></svg>For finance teams</span>
  <h1 class="cf-h1" style="font-size:48px;margin-top:72px">Close the month without chasing a single signature</h1>
  <p class="cf-lead" style="font-size:16px">Spend approvals, vendor onboarding and audit evidence in one place.</p>
</section>
<div class="cf-grid c3">
  <div class="cf-cell"><h3 class="cf-h4">Policy-based routing</h3><p class="cf-body" style="margin-top:8px">Thresholds and owners from your spend policy.</p></div>
  <div class="cf-cell"><h3 class="cf-h4">Audit-ready records</h3><p class="cf-body" style="margin-top:8px">Export evidence in one click.</p></div>
  <div class="cf-cell"><h3 class="cf-h4">ERP sync</h3><p class="cf-body" style="margin-top:8px">Approved spend posts automatically.</p></div>
</div>
```

## 11. Two-column form page (lead-gen)
```html
<section class="cf-two">
  <div>
    <p class="cf-eyebrow">2027 operations report</p>
    <h1 class="cf-h1" style="margin-top:24px">How 500 companies cut approval time in half</h1>
    <p class="cf-body" style="margin-top:32px;max-width:470px">We studied 2.1 million requests to see where work waits, and what the fastest teams do differently.</p>
    <ul class="cf-iconlist" style="margin-top:32px">
      <li><span class="ib"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 17l6-6 4 4 8-8M15 7h6v6"/></svg></span><div><h3 class="cf-h4">Requests wait 3.2 days on average</h3><p class="cf-body">Most of that time is spent waiting for one person.</p></div></li>
      <li><span class="ib"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg></span><div><h3 class="cf-h4">Reminders halve the delay</h3><p class="cf-body">Automatic nudges beat manual follow-ups.</p></div></li>
    </ul>
  </div>
  <div>
    <h2 class="cf-h3">Get the full report.<br>Free, 32 pages.</h2>
    <form class="cf-form" style="margin-top:28px">
      <div><label>First name <i>*</i></label><input class="cf-input"></div>
      <div><label>Last name <i>*</i></label><input class="cf-input"></div>
      <div><label>Work email <i>*</i></label><input class="cf-input" type="email"></div>
      <div><label>Company <i>*</i></label><input class="cf-input"></div>
      <div class="full"><label>Country <i>*</i></label><select class="cf-input"><option></option></select></div>
      <div class="full cf-verify"><i></i>Verify you are human</div>
      <div class="full"><button class="cf-btn cf-btn-primary pending" type="submit">Download the report</button></div>
      <p class="full cf-fineprint">By submitting this form you agree to receive emails from Acme. Unsubscribe any time. <a href="#">Privacy policy</a></p>
    </form>
  </div>
</section>
```

## 12. Pricing page head
```html
<section class="cf-hero" style="padding:96px 32px 64px">
  <h1 class="cf-h1">Plans that grow with your team</h1>
  <p class="cf-lead" style="font-size:16px;margin-top:16px;color:var(--cf-fg-muted)">Start free. Upgrade when you need more workflows, history or control.</p>
  <div class="cf-tabs" style="margin-top:40px"><button class="on">Monthly</button><button>Yearly · save 20%</button></div>
</section>
<div class="cf-grid c4"><!-- 2–4 `.cf-cell.cf-plan` cells: see the template's pricing section; on a pricing page use full-width secondary buttons (style="width:100%") --></div>
```

## 13. Stats row
```html
<div class="cf-grid c4">
  <div class="cf-cell"><div class="cf-h3">12,000</div><p class="cf-body" style="margin-top:10px">teams</p></div>
  <div class="cf-cell"><div class="cf-h3">6 h</div><p class="cf-body" style="margin-top:10px">median approval time</p></div>
  <div class="cf-cell"><div class="cf-h3">99.99%</div><p class="cf-body" style="margin-top:10px">uptime last 12 months</p></div>
  <div class="cf-cell"><div class="cf-h3 cf-accent-text">40+</div><p class="cf-body" style="margin-top:10px">integrations</p></div>
</div>
```

## 14. Flow diagram (dashed connectors into a selected chip)
Use it to show how things move in the user's domain: requests to approvers, orders to warehouses, patients to doctors.
```html
<div style="position:relative;height:220px;width:100%;max-width:900px;margin:0 auto">
  <svg viewBox="0 0 900 220" style="position:absolute;inset:0;width:100%;height:100%" fill="none" stroke="#cfcfcf" stroke-dasharray="4 4"><path d="M120 40 C300 40 300 110 400 110"/><path d="M120 180 C300 180 300 110 400 110"/><path d="M500 110 C620 110 640 50 780 50"/><path d="M500 110 C620 110 640 170 780 170"/></svg>
  <span style="position:absolute;left:40px;top:22px;font:12px var(--cf-mono);color:#9a9a9a;border:1px dashed #ddd;border-radius:6px;padding:8px 12px;background:#fff">Email request</span>
  <span style="position:absolute;left:40px;top:162px;font:12px var(--cf-mono);color:#9a9a9a;border:1px dashed #ddd;border-radius:6px;padding:8px 12px;background:#fff">Form request</span>
  <div style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);text-align:center">
    <div style="font:12px var(--cf-mono);color:var(--cat-1);margin-bottom:6px">Routing rules</div>
    <span class="cf-select" style="--c:var(--cat-1)">Acme</span>
  </div>
  <span style="position:absolute;right:40px;top:32px;font:12px var(--cf-mono);color:#9a9a9a;border:1px dashed #ddd;border-radius:6px;padding:8px 12px;background:#fff">Budget owner</span>
  <span style="position:absolute;right:40px;top:152px;font:12px var(--cf-mono);color:#9a9a9a;border:1px dashed #ddd;border-radius:6px;padding:8px 12px;background:#fff">Legal</span>
</div>
```

## 15. Pipeline diagram (process or tiers, in dashed boxes)
```html
<div class="cf-grid c2">
  <div class="cf-cell" style="display:flex;flex-direction:column;justify-content:center;padding:40px">
    <h3 class="cf-h4">Every request takes the same path</h3>
    <p class="cf-body" style="margin-top:8px;max-width:410px">Each step is logged, so you always know where a request is and who has it.</p>
  </div>
  <div class="cf-cell" style="padding:40px">
    <div style="border:1px solid var(--cf-line);padding:24px">
      <div style="display:flex;justify-content:space-between;font-size:14px;color:var(--cf-fg-muted)"><span>Request</span><span class="cf-accent-text">Decision</span></div>
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-top:20px">
        <div style="border:1px dashed var(--cf-line-2);height:62px;display:grid;place-items:center;font-size:14px">Submit</div>
        <div style="border:1px dashed var(--cf-line-2);height:62px;display:grid;place-items:center;font-size:14px">Route</div>
        <div style="border:1px dashed var(--cf-line-2);height:62px;display:grid;place-items:center;font-size:14px">Review</div>
        <div style="border:1px dashed var(--cf-accent);color:var(--cf-accent);height:62px;display:grid;place-items:center;font-size:14px">Approve</div>
      </div>
      <p class="cf-small cf-center" style="margin-top:18px">Median time from submit to approve: 6 hours</p>
    </div>
  </div>
</div>
```

## 16. Logo strip / dotted globe
- **Logos:** customer logos in their own colours, ~28px tall, evenly spaced in one row, after a centred 13px grey "And thousands more…". Without real logos, use grey wordmarks (`.cf-logos`).
- **Globe** (only when geography or reach matters to the product): `<div class="cf-globe-well"><!-- CF:GLOBE-AMERICAS --></div>`, or `CF:GLOBE` (Europe/Africa), `CF:GLOBE-ASIA`. `build.py` inlines it and it takes the brand colour. Put it between a centred section head and a 3-up `.cf-grid`.

## 17. Catalogue grid
```html
<div class="cf-grid c3" style="margin:0 40px">
  <div class="cf-cell" style="padding:24px"><h3 class="cf-h4" style="font-size:15px;display:flex;gap:8px;align-items:center"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 5h16v14H4zM4 10h16"/></svg>Templates</h3><p class="cf-body" style="font-size:14px;margin-top:8px">40 ready-made workflows to start from.</p></div>
  <!-- … -->
</div>
```

## 18. CTA panel without ticker
```html
<div class="cf-panel-wrap">
  <section class="cf-panel" style="padding:96px 32px 150px">
    <h2 class="cf-h1">See where your team loses time</h2>
    <p class="cf-lead" style="font-size:16px;margin-top:40px">A free 20-minute workflow review with one of our specialists.</p>
    <div class="cf-actions"><a class="cf-btn cf-btn-white" href="#">Book a review</a></div>
  </section>
</div>
```

## 19. Product UI cell (show the real product, drawn in the house style)
Build a simplified mock of the user's actual screen from hairline elements: a small table, cards, status chips, a mini chart. It is not a screenshot. Keep it calm and grey, with one accent detail.
```html
<div class="cf-cell" style="background:var(--cf-tint);padding:40px">
  <div style="background:#fff;border:1px solid var(--cf-line);border-radius:8px;box-shadow:0 2px 12px rgba(0,0,0,.03);font-size:14px">
    <div style="display:flex;justify-content:space-between;padding:14px 18px;border-bottom:1px solid var(--cf-line)"><b style="font-weight:500">Pending approvals</b><span class="cf-small">This week</span></div>
    <div style="display:grid;grid-template-columns:1fr auto auto;gap:16px;padding:12px 18px;border-bottom:1px solid var(--cf-line)"><span>Laptop purchase · $1,840</span><span class="cf-small">Finance</span><span class="cf-chip" style="color:var(--cf-accent);border-color:color-mix(in oklab,var(--cf-accent) 30%,white)">Waiting</span></div>
    <div style="display:grid;grid-template-columns:1fr auto auto;gap:16px;padding:12px 18px"><span>Q3 campaign brief</span><span class="cf-small">Legal</span><span class="cf-chip">Approved</span></div>
  </div>
</div>
```

## 20. Photo cell (people, places, physical products)
Photos live **inside** grid cells: full-bleed in the cell, square corners, no rounded cards, no overlays, no filters beyond a slight desaturation if colours clash with the accent.
```html
<div class="cf-grid c2">
  <div class="cf-cell" style="padding:0;min-height:420px;background:url(photo.jpg) center/cover"></div>
  <div class="cf-cell" style="display:flex;flex-direction:column;justify-content:flex-end;padding:40px">
    <h3 class="cf-h3">Made for the front desk</h3>
    <p class="cf-body" style="margin-top:12px;max-width:420px">Check-ins, payments and reminders from one tablet.</p>
  </div>
</div>
```

## 21. FAQ
```html
<section class="cf-section">
  <div class="cf-section-head"><h2 class="cf-h2">Questions, answered</h2></div>
  <div class="cf-grid c2">
    <div class="cf-cell"><h3 class="cf-h4">Can approvers decide without an account?</h3><p class="cf-body" style="margin-top:8px">Yes. Approvers can reply from email or chat; only requesters need a seat.</p></div>
    <div class="cf-cell"><h3 class="cf-h4">Where is our data stored?</h3><p class="cf-body" style="margin-top:8px">In the EU or US, your choice, encrypted at rest and in transit.</p></div>
    <!-- 4–8 questions -->
  </div>
</section>
```
