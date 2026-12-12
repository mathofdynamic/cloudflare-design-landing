/* cloudflare-design-landing — dashboard runtime. Paste inside a <script> tag at the end of the body.
   Charts are declared in HTML and drawn here:
     <svg class="spark" data-points="3,5,4,9,2,..."></svg>              area sparkline (bottom of a .d-stat)
     <svg class="spark" data-empty></svg>                                 grey "no data" wave
     <svg class="d-chart" data-points="..." data-type="line|area|bar" data-labels="Dec 11 13:45,Dec 11 18:45,..."></svg>
   Colours come from CSS variables (--d-chart, --d-chart-fill, --d-chart-2, --d-line). */
(function () {
  var NS = 'http://www.w3.org/2000/svg';
  function css(v) { return getComputedStyle(document.documentElement).getPropertyValue(v).trim(); }
  function el(tag, attrs, parent) { var e = document.createElementNS(NS, tag); for (var k in attrs) e.setAttribute(k, attrs[k]); parent && parent.appendChild(e); return e; }
  function pts(s) { return (s || '').split(',').map(Number).filter(function (n) { return !isNaN(n); }); }

  function spark(svg) {
    var w = svg.clientWidth || 300, h = svg.clientHeight || 110; svg.setAttribute('viewBox', '0 0 ' + w + ' ' + h); svg.innerHTML = '';
    if (svg.hasAttribute('data-empty')) {
      var d = 'M0 ' + h * .55; for (var x = 0; x <= w; x += 6) d += ' L' + x + ' ' + (h * .55 + Math.sin(x / 18) * 8 + Math.sin(x / 7) * 3);
      el('path', { d: d, fill: 'none', stroke: css('--d-line-2'), 'stroke-width': 1.2 }, svg);
      el('path', { d: d + ' L' + w + ' ' + h + ' L0 ' + h + 'Z', fill: 'rgba(255,255,255,.015)' }, svg); return;
    }
    var p = pts(svg.dataset.points); if (!p.length) return;
    var max = Math.max.apply(null, p) || 1, step = w / (p.length - 1 || 1), top = 8;
    var line = p.map(function (v, i) { return (i ? 'L' : 'M') + (i * step).toFixed(1) + ' ' + (h - (v / max) * (h - top)).toFixed(1); }).join(' ');
    var quiet = svg.classList.contains('quiet');
    el('path', { d: line + ' L' + w + ' ' + h + ' L0 ' + h + 'Z', fill: quiet ? 'rgba(255,255,255,.025)' : css('--d-chart-fill') }, svg);
    el('path', { d: line, fill: 'none', stroke: quiet ? css('--d-line-2') : css('--d-chart'), 'stroke-width': quiet ? 1 : 1.5, 'stroke-linejoin': 'round' }, svg);
  }

  function chart(svg) {
    var w = svg.clientWidth || 600, h = svg.clientHeight || 220; svg.setAttribute('viewBox', '0 0 ' + w + ' ' + h); svg.innerHTML = '';
    var p = pts(svg.dataset.points); if (!p.length) return;
    var type = svg.dataset.type || 'area', labels = (svg.dataset.labels || '').split(',').filter(Boolean);
    var L = 34, R = 8, T = 8, B = 22, cw = w - L - R, ch = h - T - B;
    var raw = Math.max.apply(null, p) || 1, mag = Math.pow(10, Math.floor(Math.log10(raw))), max = Math.ceil(raw / mag) * mag;
    for (var g = 0; g <= 3; g++) {
      var y = T + ch - (g / 3) * ch;
      el('line', { x1: L, x2: w - R, y1: y, y2: y, stroke: css('--d-line'), 'stroke-width': 1 }, svg);
      var t = el('text', { x: L - 8, y: y + 4, 'text-anchor': 'end', class: 'd-axis' }, svg); t.textContent = Math.round(max * g / 3);
    }
    var step = cw / (p.length - (type === 'bar' ? 0 : 1) || 1);
    if (type === 'bar') {
      p.forEach(function (v, i) { var bh = (v / max) * ch; el('rect', { x: L + i * step + step * .3, y: T + ch - bh, width: Math.max(2, step * .4), height: bh, rx: 1.5, fill: css('--d-chart-2') }, svg); });
    } else {
      var line = p.map(function (v, i) { return (i ? 'L' : 'M') + (L + i * step).toFixed(1) + ' ' + (T + ch - (v / max) * ch).toFixed(1); }).join(' ');
      if (type === 'area') el('path', { d: line + ' L' + (L + cw) + ' ' + (T + ch) + ' L' + L + ' ' + (T + ch) + 'Z', fill: css('--d-chart-fill') }, svg);
      el('path', { d: line, fill: 'none', stroke: css('--d-chart'), 'stroke-width': 1.5, 'stroke-linejoin': 'round' }, svg);
    }
    labels.forEach(function (lb, i) { var t = el('text', { x: L + (i + .5) * (cw / labels.length), y: h - 4, 'text-anchor': 'middle', class: 'd-axis' }, svg); t.textContent = lb; });
  }

  /* Wires for .d-flow diagrams: <svg class="wires" data-links="idA>idB,idC>idB"></svg> inside .d-flow (position:absolute;inset:0).
     Draws rounded right-angle elbows (6px radius) from the right edge of A to the left edge of B, with a small arrowhead. */
  function wires(svg) {
    var box = svg.parentElement.getBoundingClientRect(); svg.setAttribute('viewBox', '0 0 ' + box.width + ' ' + box.height); svg.innerHTML = '';
    var defs = el('defs', {}, svg), m = el('marker', { id: 'dah', viewBox: '0 0 6 6', refX: 5, refY: 3, markerWidth: 6, markerHeight: 6, orient: 'auto' }, defs);
    el('path', { d: 'M0 0 L6 3 L0 6 Z', fill: '#5a5a5a', stroke: 'none' }, m);
    (svg.dataset.links || '').split(',').forEach(function (pair) {
      var p = pair.split('>'), a = document.getElementById(p[0]), b = document.getElementById(p[1]); if (!a || !b) return;
      var ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect();
      var x1 = ra.right - box.left + 4, y1 = Math.min(ra.top + 20, ra.top + ra.height / 2) - box.top, x2 = rb.left - box.left - 6, y2 = Math.min(rb.top + 20, rb.top + rb.height / 2) - box.top, mx = (x1 + x2) / 2, r = Math.min(6, Math.abs(y2 - y1) / 2), dir = y2 > y1 ? 1 : -1;
      var d = Math.abs(y2 - y1) < 1 ? 'M' + x1 + ' ' + y1 + ' H' + x2 : 'M' + x1 + ' ' + y1 + ' H' + (mx - r) + ' Q' + mx + ' ' + y1 + ' ' + mx + ' ' + (y1 + r * dir) + ' V' + (y2 - r * dir) + ' Q' + mx + ' ' + y2 + ' ' + (mx + r) + ' ' + y2 + ' H' + x2;
      el('path', { d: d, 'marker-end': 'url(#dah)' }, svg);
    });
  }

  function draw() { document.querySelectorAll('.d-flow svg.wires').forEach(wires); document.querySelectorAll('svg.spark').forEach(spark); document.querySelectorAll('svg.d-chart').forEach(chart); }
  function segs() { document.querySelectorAll('.d-seg').forEach(function (g) { g.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; g.querySelectorAll('button').forEach(function (x) { x.classList.toggle('on', x === b); }); }); }); }
  function init() { draw(); segs(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  window.addEventListener('resize', function () { clearTimeout(window.__dch); window.__dch = setTimeout(draw, 120); });
})();
