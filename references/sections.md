# Section patterns

Copy these blocks into the page. They assume `cf.css` + `cf.js` are inlined. Everything except header, orange panels, `.cf-sep`, testimonial, and footer goes **inside `<div class="cf-frame">`**. Use the icon SVGs as-is or swap in any Lucide icon (24×24 viewBox, `stroke="currentColor" stroke-width="1.5" fill="none"`).

Contents: 1 Light product hero · 2 Feature grid 3×2 · 3 Centred statement · 4 "You can use X to" grid · 5 Testimonial band · 6 Steps + code · 7 Terminal / install block · 8 Pricing table card · 9 Directory list ("primitives") · 10 Solution hero + text grid · 11 Two-column form page · 12 Pricing page head + tabs · 13 Stats row · 14 Diagram: node flow · 15 Visitor-traffic tier diagram · 16 Logo strip · 17 Catalogue grid (icon + inline title) · 18 CTA panel without ticker

---

## 1. Light product hero (top of every product page)
Pick the chip colour by category: `--c: var(--cat-compute)` (compute/serverless), `--cat-ai`, `--cat-storage` (databases, storage), `--cat-media` (video, images), `--cat-security`, `--cat-sase` (zero trust, networking), or `class="cf-select neutral"` for core/network products.
```html
<section class="cf-hero">
  <div class="cf-hero-art">
    <span class="cf-select" style="--c:var(--cat-storage)">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/></svg>
      Ledger DB
    </span>
  </div>
  <h1 class="cf-h1">The easiest way to add<br>SQL to your application</h1>
  <p class="cf-lead">Ledger is a serverless SQL database with point-in-time recovery, global read replicas, and zero connection management.</p>
  <div class="cf-actions">
    <a class="cf-btn cf-btn-primary" href="#">Start building for free</a>
    <a class="cf-btn cf-btn-secondary" href="#">View docs</a>
  </div>
</section>
```
Optional, for richer heroes: put a node-flow diagram (pattern 14) around the chip instead of the plain dotted patch.

## 2. Feature grid, 3×2 (directly under a product hero)
```html
<section style="padding-top:0">
  <div class="cf-grid c3">
    <div class="cf-cell cf-feature">
      <svg class="cf-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M9 2h6"/></svg>
      <h3 class="cf-h4">Only pay for what you use</h3>
      <p class="cf-body">Pay only for execution time, not idle time spent waiting on I/O.</p>
    </div>
    <!-- 5 more cells, same anatomy -->
  </div>
</section>
```
Product pages put the grid straight after the hero with no section header. Card titles here are 16px (`style="font-size:16px"`), the homepage uses 18px. Use 3 or 6 cells (never 4 or 5 in a 3-column grid; for 4 use `c4` or `c2`).

## 3. Centred statement (breathing section between grids)
```html
<section class="cf-section">
  <div class="cf-section-head">
    <h2 class="cf-h2">Ledger gives you an ultra-fast, fully automatable foundation for your data</h2>
    <p class="cf-lead" style="font-size:16px;color:var(--cf-fg-muted);max-width:700px">Queries are answered from the replica closest to the user, minimising latency.<br><br>With instant branching and automatic backups, teams ship schema changes without fear.</p>
  </div>
</section>
```

## 4. "You can use X to:" grid (left intro cell + use-case cells)
```html
<section class="cf-section">
  <div class="cf-grid c3">
    <div class="cf-cell span-row">
      <span class="cf-tag"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M8 6l-6 6 6 6M16 6l6 6-6 6"/></svg>Workers</span>
      <h3 class="cf-h3" style="margin-top:20px">You can use Workers to:</h3>
      <p class="cf-body" style="margin-top:20px">See real-world examples from teams like yours.</p>
      <a class="cf-btn cf-btn-secondary sm" style="margin-top:28px" href="#">See more</a>
    </div>
    <div class="cf-cell"><h3 class="cf-h4" style="font-size:16px">Build scalable APIs</h3><p class="cf-body" style="margin-top:6px">Handle billions of requests with automatic scaling. No load balancers, no capacity planning.</p></div>
    <div class="cf-cell"><h3 class="cf-h4" style="font-size:16px">Deploy complete web apps</h3><p class="cf-body" style="margin-top:6px">Ship React, Vue, or Next.js apps with integrated backend logic and storage.</p></div>
    <div class="cf-cell"><h3 class="cf-h4" style="font-size:16px">Run functions at the edge</h3><p class="cf-body" style="margin-top:6px">Handle authentication, rate limiting, and routing near your users.</p></div>
    <div class="cf-cell"><h3 class="cf-h4" style="font-size:16px">Run background jobs</h3><p class="cf-body" style="margin-top:6px">Process webhooks and scheduled tasks with built-in queues and cron.</p></div>
  </div>
</section>
```

## 5. Testimonial band (between two full-bleed dashed separators, OUTSIDE the frame)
Close the frame before it and open a new `.cf-frame` after it.
```html
</div><!-- close cf-frame -->
<div class="cf-band" style="margin-top:96px">
<div class="cf-sep"></div>
<section class="cf-quote">
  <div>
    <blockquote>"Their clear documentation and developer-first platform helped us go from concept to production in under a day."</blockquote>
    <div class="who"><span class="avatar">JR</span><span>Jordan Reyes<br>SVP Engineering</span></div><!-- avatar: add style="background-image:url(photo.jpg)" when you have one -->
  </div>
  <div class="brand"><span class="logo"><svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M4 8v8M8 6v12M12 5v14M16 6v12M20 8v8"/></svg></span>Fathom</div>
</section>
<div class="cf-sep"></div>
</div>
<div class="cf-frame"><!-- reopen -->
```
A case-study variant: same layout without quotation marks, blockquote text is a one-sentence result ("X moved all zones to us — cutting lookup time to 11ms…"), no `.who` line.

## 6. Steps + code (feature tabs on the right, code window on hatched cell on the left)
```html
<section class="cf-section">
  <div class="cf-section-head">
    <h2 class="cf-h2">Hello World to full-stack on a single platform</h2>
    <p class="cf-lead">Connect to any resource you need — database, storage, AI — with a simple binding.</p>
  </div>
  <div class="cf-grid" style="grid-template-columns:2fr 1fr">
    <div class="cf-cell hatch" style="padding:24px 80px">
      <div class="cf-code" style="min-height:440px">
        <div class="tabs"><span class="on">index.ts</span><span>todos.ts</span><span>ai.ts</span></div>
<pre><span class="ln">01</span><span class="k">export default</span> {
<span class="ln">02</span>  <span class="k">async</span> <span class="f">fetch</span>(request, env) {
<span class="ln">03</span>    <span class="k">const</span> stmt = env.DB.<span class="f">prepare</span>(<span class="s">'SELECT * FROM comments LIMIT 3'</span>);
<span class="ln">04</span>    <span class="k">const</span> { results } = <span class="k">await</span> stmt.<span class="f">all</span>();
<span class="ln">05</span>    <span class="k">return</span> Response.<span class="f">json</span>(results);
<span class="ln">06</span>  },
<span class="ln">07</span>};</pre>
      </div>
    </div>
    <div class="cf-cell" style="padding:0">
      <div class="cf-steps">
        <div class="on"><h3 class="cf-h4">Access data from SQL</h3><p class="cf-body">Query your database straight from your function, with no connection pool.</p></div>
        <div><h3 class="cf-h4">Persist state in KV</h3><p class="cf-body">Store sessions and flags close to every user.</p></div>
        <div style="border-bottom:0"><h3 class="cf-h4">Generate images with AI</h3><p class="cf-body">Run models on the same network as your code.</p></div>
      </div>
    </div>
  </div>
</section>
```

## 7. Terminal / install block
```html
<section class="cf-section" style="max-width:660px;margin:0 auto">
  <h3 class="cf-h4" style="font-size:18px">Deploy with confidence, even on Fridays</h3>
  <p class="cf-body" style="margin-top:20px">Go from localhost to global in seconds</p>
  <div class="cf-code" style="margin-top:24px">
    <div class="tabs" style="padding-bottom:12px;border-bottom:1px solid var(--cf-line)"><span class="on">npm</span><span>pnpm</span><span>yarn</span></div>
    <pre style="padding:18px 20px;background:var(--cf-bg-2)"><span style="color:#c4c4c4">$</span> npm create nimbus@latest</pre>
  </div>
</section>
```

## 8. Pricing table card (product page)
```html
<section class="cf-section">
  <div class="cf-section-head"><h2 class="cf-h2">Workers pricing</h2><p class="cf-lead" style="font-size:16px">Serverless functions that run everywhere. <a href="#" style="text-decoration:underline">View pricing details</a></p></div>
  <div style="margin:0 64px;border:1px solid var(--cf-line);border-radius:8px;padding:8px 24px;box-shadow:0 0 0 4px #fafafa">
    <table class="cf-table">
      <tr><th>Component</th><th>Free</th><th>Paid</th></tr>
      <tr><td><span class="dc"></span>Requests</td><td>100k / day</td><td>$0.30 / million requests</td></tr>
      <tr><td style="border:0"><span class="dc"></span>CPU time</td><td style="border:0">10 ms / request</td><td style="border:0">$0.02 / million CPU ms</td></tr>
    </table>
  </div>
</section>
```

## 9. Directory list ("Powerful primitives, seamlessly integrated")
The closing section of product pages: a **dense** directory, 6 categories in two rows of three cells, 4–8 items per category, each item = grey icon + name + one-line description. Don't shrink it to one row of three short lists.
```html
<section class="cf-section">
  <div class="cf-section-head">
    <h2 class="cf-h2">Powerful primitives, seamlessly integrated</h2>
    <p class="cf-lead">Built on systems powering millions of apps. Enterprise-grade reliability, security, and performance are standard.</p>
  </div>
  <div class="cf-grid c3">
    <div class="cf-cell" style="padding:40px">
      <div class="cf-list-cat">Compute</div>
      <div class="cf-list">
        <a href="#"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M8 6l-6 6 6 6M16 6l6 6-6 6"/></svg><span class="t">Functions</span><span class="d">Global serverless functions</span></a>
        <a href="#"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/></svg><span class="t">Containers</span><span class="d">Any language, anywhere</span></a>
        <!-- 3–7 items per column -->
      </div>
    </div>
    <div class="cf-cell" style="padding:40px"><div class="cf-list-cat">Storage</div><div class="cf-list"><!-- … --></div></div>
    <div class="cf-cell" style="padding:40px"><div class="cf-list-cat">AI</div><div class="cf-list"><!-- … --></div></div>
  </div>
</section>
```

## 10. Solution hero + text-only grid
```html
<section class="cf-hero" style="padding-top:64px">
  <span class="cf-tag sans"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 3l1.9 5.8L20 10l-5 3.6L16.5 20 12 16.5 7.5 20 9 13.6 4 10l6.1-1.2z"/></svg>Nimbus AI</span>
  <h1 class="cf-h1" style="font-size:48px;margin-top:72px">Build and deploy AI agents and applications on one cloud</h1>
  <p class="cf-lead" style="font-size:16px">The infrastructure to scale AI at every step — store training data, run inference — on the same network.</p>
</section>
<div class="cf-grid c3">
  <div class="cf-cell"><h3 class="cf-h4" style="font-size:16px">Run serverless inference on GPUs</h3><p class="cf-body" style="margin-top:8px;font-size:15px">Ship models that respond in &lt;100 ms worldwide.</p></div>
  <div class="cf-cell"><h3 class="cf-h4" style="font-size:16px">Build agents & MCP servers</h3><p class="cf-body" style="margin-top:8px;font-size:15px">Coordinate tools, schedule tasks, and reason toward goals.</p></div>
  <div class="cf-cell"><h3 class="cf-h4" style="font-size:16px">Store your training data</h3><p class="cf-body" style="margin-top:8px;font-size:15px">Egress-free, multi-cloud access to GPUs.</p></div>
</div>
```

## 11. Two-column form page (resource / waitlist / contact sales)
```html
<section class="cf-two" style="display:grid;grid-template-columns:1fr 1fr;gap:96px;padding:96px 32px 160px">
  <div>
    <p class="cf-eyebrow">Holiday readiness 2026</p>
    <h1 class="cf-h1" style="margin-top:24px">Your holiday checklist has a new line item: AI agents</h1>
    <p class="cf-body" style="margin-top:32px;max-width:470px">The Internet is being hit harder and faster than ever. Most attacks are over in under 10 minutes, too fast for any human to respond.</p>
    <ul class="cf-iconlist" style="margin-top:32px">
      <li><span class="ib"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 17l6-6 4 4 8-8M15 7h6v6"/></svg></span><div><h3 class="cf-h4">Survive the surge</h3><p class="cf-body">Absorb multi-terabit floods at the edge and hold peak traffic.</p></div></li>
      <li><span class="ib"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 4h18l-7 8v6l-4 2v-8z"/></svg></span><div><h3 class="cf-h4">Sort good bots from bad</h3><p class="cf-body">Block scalpers and scrapers while verifying trusted agents.</p></div></li>
    </ul>
  </div>
  <div>
    <h2 class="cf-h3">See where you stand<br>before peak season hits.</h2>
    <form class="cf-form" style="margin-top:28px">
      <div><label>First name <i>*</i></label><input class="cf-input"></div>
      <div><label>Last name <i>*</i></label><input class="cf-input"></div>
      <div><label>Email <i>*</i></label><input class="cf-input" type="email"></div>
      <div><label>Company <i>*</i></label><input class="cf-input"></div>
      <div class="full"><label>Job title <i>*</i></label><input class="cf-input"></div>
      <div class="full"><label>Country <i>*</i></label><select class="cf-input"><option></option></select></div>
      <div class="full"><button class="cf-btn cf-btn-primary" type="submit">Get the report</button></div>
      <p class="full cf-fineprint">By submitting this form, you agree to receive information about our products and events. You can unsubscribe at any time. <a href="#">Privacy Policy</a></p>
    </form>
  </div>
</section>
```

## 12. Pricing page head + segmented tabs + plan grid
```html
<section class="cf-hero" style="padding:96px 32px 64px">
  <h1 class="cf-h1">Scale predictably</h1>
  <p class="cf-lead" style="font-size:16px;margin-top:16px;color:var(--cf-fg-muted)">Pay only for what you use. Simple, transparent pricing for every product.</p>
  <div class="cf-tabs" style="margin-top:40px"><button class="on">Network & CDN</button><button>Zero Trust</button><button>Compute & Storage</button></div>
</section>
<div class="cf-grid c4"><!-- 4 `.cf-cell.cf-plan` cells: see template-home pricing section; on the pricing page use full-width secondary buttons: style="width:100%" --></div>
```

## 13. Stats row
```html
<div class="cf-grid c4">
  <div class="cf-cell"><div class="cf-h3">335+</div><p class="cf-body" style="margin-top:10px">cities in 125 countries</p></div>
  <div class="cf-cell"><div class="cf-h3">50ms</div><p class="cf-body" style="margin-top:10px">from 95% of Internet users</p></div>
  <div class="cf-cell"><div class="cf-h3">449 Tbps</div><p class="cf-body" style="margin-top:10px">network capacity</p></div>
  <div class="cf-cell"><div class="cf-h3 cf-accent-text">20%</div><p class="cf-body" style="margin-top:10px">of all websites</p></div>
</div>
```

## 14. Diagram: node flow (dashed connectors into a selected chip)
```html
<div style="position:relative;height:220px;width:100%;max-width:900px;margin:0 auto">
  <svg viewBox="0 0 900 220" style="position:absolute;inset:0;width:100%;height:100%" fill="none" stroke="#cfcfcf" stroke-dasharray="4 4"><path d="M120 40 C300 40 300 110 400 110"/><path d="M120 180 C300 180 300 110 400 110"/><path d="M500 110 C620 110 640 50 780 50"/><path d="M500 110 C620 110 640 170 780 170"/></svg>
  <span style="position:absolute;left:40px;top:22px;font:12px var(--cf-mono);color:#b5b5b5;border:1px dashed #ddd;border-radius:6px;padding:8px 12px;background:#fff">POST /order</span>
  <span style="position:absolute;left:40px;top:162px;font:12px var(--cf-mono);color:#b5b5b5;border:1px dashed #ddd;border-radius:6px;padding:8px 12px;background:#fff">GET /cart</span>
  <div style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);text-align:center">
    <div style="font:12px var(--cf-mono);color:var(--cat-compute);margin-bottom:6px">Functions</div>
    <span class="cf-select" style="--c:var(--cat-compute);height:64px;gap:8px;padding:0 10px">
      <span style="width:44px;height:44px;border:1px dashed var(--cat-compute);border-radius:4px;display:grid;place-items:center">⟨⟩</span>
      <span style="width:44px;height:44px;border:1px dashed var(--cat-compute);border-radius:4px;display:grid;place-items:center">⟨⟩</span>
      <span style="width:44px;height:44px;border:1px dashed var(--cat-compute);border-radius:4px;display:grid;place-items:center">⟨⟩</span>
    </span>
  </div>
</div>
```

## 15. Visitor-traffic tier diagram (horizontal pipeline of dashed boxes)
```html
<div class="cf-grid c2">
  <div class="cf-cell" style="display:flex;flex-direction:column;justify-content:center;padding:40px">
    <h3 class="cf-h4">Pay for clean traffic</h3>
    <p class="cf-body" style="margin-top:8px;max-width:410px">One stack of security and performance for every site. You only pay for the depth your site needs.</p>
  </div>
  <div class="cf-cell" style="padding:40px 40px">
    <div style="border:1px solid var(--cf-line);padding:24px">
      <div style="display:flex;justify-content:space-between;font-size:14px;color:var(--cf-fg-muted)"><span>Visitor traffic</span><span class="cf-accent-text">Your site</span></div>
      <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:12px;margin-top:20px">
        <div style="border:1px dashed var(--cf-line-2);height:62px;display:grid;place-items:center;font-size:14px">CDN</div>
        <div style="border:1px dashed var(--cf-line-2);height:62px;display:grid;place-items:center;font-size:14px">DDoS</div>
        <div style="border:1px dashed var(--cf-line-2);height:62px;display:grid;place-items:center;font-size:14px">SSL</div>
        <div style="border:1px dashed var(--cf-line-2);height:62px;display:grid;place-items:center;font-size:14px">WAF</div>
        <div style="border:1px dashed var(--cf-line-2);height:62px;display:grid;place-items:center;font-size:14px">Bot</div>
      </div>
      <p class="cf-small cf-center" style="margin-top:18px">Same protection at every tier — paid plans add depth</p>
    </div>
  </div>
</div>
```

## 16a. Dotted globe (network / "everywhere" statements)
```html
<div class="cf-globe-well"><!-- CF:GLOBE-AMERICAS --></div>   <!-- or CF:GLOBE (Europe/Africa), CF:GLOBE-ASIA; build.py inlines it -->
```
Place it between a centred section head and a 3-up `.cf-grid` (the grid butts onto the bottom of the well).

## 16. Logo strip
Customer logos in their own colours, ~28px tall, evenly spaced in one row, preceded by a centred 13px grey "And thousands more…". If you have no real logos, use grey wordmarks (`.cf-logos`).

## 17. Catalogue grid (icon + inline title, used on solution pages)
```html
<div class="cf-grid c3" style="margin:0 40px">
  <div class="cf-cell" style="padding:24px"><h3 class="cf-h4" style="font-size:15px;display:flex;gap:8px;align-items:center"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 3l1.9 5.8L20 10l-5 3.6L16.5 20 12 16.5 7.5 20 9 13.6 4 10l6.1-1.2z"/></svg>Model catalog</h3><p class="cf-body" style="font-size:14px;margin-top:8px">Access open models and fine-tuned variants across 190+ locations.</p></div>
  <!-- … -->
</div>
```

## 18. CTA panel without ticker (resource pages, mid-page)
```html
<div class="cf-panel-wrap">
  <section class="cf-panel" style="padding:96px 32px 150px">
    <h2 class="cf-h1">How customers find you is changing</h2>
    <p class="cf-lead" style="font-size:16px;margin-top:40px">Take the readiness assessment to see where to fix the gaps first.</p>
    <div class="cf-actions"><a class="cf-btn cf-btn-white" href="#">Take the assessment</a></div>
  </section>
</div>
```
