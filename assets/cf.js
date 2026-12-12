/* cloudflare-design-landing — tiny runtime. Paste inside a <script> tag at the end of the body.
   1) Puts the small square "nodes" on every corner of every .cf-grid cell.
   2) Duplicates .cf-ticker-track content so the marquee loops seamlessly.
   3) Makes .cf-tabs buttons toggle. */
(function () {
  function nodes() {
    document.querySelectorAll('.cf-grid').forEach(function (g) {
      g.querySelectorAll(':scope > .cf-node').forEach(function (n) { n.remove(); });
      var gr = g.getBoundingClientRect(), seen = {};
      g.querySelectorAll(':scope > .cf-cell').forEach(function (c) {
        var r = c.getBoundingClientRect();
        var xs = [r.left - gr.left - 1, r.right - gr.left - 1], ys = [r.top - gr.top - 1, r.bottom - gr.top - 1];
        xs.forEach(function (x) { ys.forEach(function (y) {
          var k = Math.round(x) + ',' + Math.round(y); if (seen[k]) return; seen[k] = 1;
          var n = document.createElement('i'); n.className = 'cf-node';
          n.style.left = (x + 0.5) + 'px'; n.style.top = (y + 0.5) + 'px'; g.appendChild(n);
        }); });
      });
    });
  }
  function tickers() {
    document.querySelectorAll('.cf-ticker-track').forEach(function (t) {
      if (!t.dataset.dup) { t.innerHTML += t.innerHTML; t.dataset.dup = 1; }
    });
  }
  function tabs() {
    document.querySelectorAll('.cf-tabs').forEach(function (g) {
      g.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return;
        g.querySelectorAll('button').forEach(function (x) { x.classList.toggle('on', x === b); });
      });
    });
  }
  function init() { tickers(); tabs(); nodes(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  window.addEventListener('load', nodes);
  window.addEventListener('resize', function () { clearTimeout(window.__cfn); window.__cfn = setTimeout(nodes, 100); });
  if (document.fonts) document.fonts.ready.then(nodes);
})();
