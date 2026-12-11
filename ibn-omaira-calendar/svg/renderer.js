// Generic SVG renderer: paints any dataset from its layout (data/layouts.js).
// Every sector is its own <path data-id>, clickable, with the original image underneath for comparison.
(function (App) {
  'use strict';
  const { svg: S, clear } = App.dom;
  const G = App.geometry, A = App.arabic, E = App.engine;
  const FONT = "Arabic,'Noto Sans Arabic','Segoe UI',Tahoma,sans-serif";
  const INK = '#2b2418', STROKE = '#3a3020';

  function lighten(hex, k) {
    if (!k || !/^#[0-9a-f]{6}$/i.test(hex)) return hex;
    const n = parseInt(hex.slice(1), 16), f = c => Math.round(c + (255 - c) * k);
    return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`;
  }
  const matches = (L, e) => (L.ring === undefined || L.ring === e.ring) &&
    (L.section === undefined || L.section === e.section) && (L.category === undefined || L.category === e.category);
  const f1 = n => n.toFixed(1);

  function render(ds, host, opts) {
    const layout = ds.layout, geo = ds.geometry, base = App.basePath || '';
    const [iw, ih] = ds.manifest.imageSize;
    clear(host);
    host.setAttribute('viewBox', layout.viewBox.join(' '));
    host.classList.remove('lines');

    const defs = S('defs', {}, host);
    const srcId = 'src-' + ds.id, gradId = 'grad-' + ds.id;
    S('image', { id: srcId, href: base + ds.manifest.image, x: 0, y: 0, width: iw, height: ih, preserveAspectRatio: 'none' }, defs);
    const grad = S('radialGradient', { id: gradId, cx: '50%', cy: '50%', r: '55%' }, defs);
    [['0', '#fffbe6'], ['.55', '#ecd28c'], ['1', '#6a3f18']].forEach(([o, c]) => S('stop', { offset: o, 'stop-color': c }, grad));

    const orig = S('use', { href: '#' + srcId, class: 'orig', opacity: 0 }, host);
    const digital = S('g', { class: 'digital', 'font-family': FONT }, host);
    const shapes = S('g', { class: 'shapes' }, digital);
    const labels = S('g', { class: 'labels' }, digital);
    const marks = S('g', { class: 'markers' }, digital);
    const nodes = new Map(), fitList = [];

    function clickable(node, e) {
      node.setAttribute('data-id', e.id);
      node.setAttribute('data-status', e.status);
      node.addEventListener('click', ev => { ev.stopPropagation(); if (opts && opts.onSelect) opts.onSelect(e); });
      nodes.set(e.id, node);
    }
    const seasonOf = a => (ds.entries.find(o => o.ring === 1 && o.fill && G.angleIn(a, o.a1, o.a2)) || {}).fill;
    function fillOf(e, L) {
      if (e.fill) return e.fill;
      if (L.fill === 'entry') return L.fallback || '#ffffff';
      if (L.fill === 'gradient') return `url(#${gradId})`;
      if (L.fill === 'season') return lighten(seasonOf(G.mid(e)) || '#eeeeee', L.lighten || 0);
      return L.fill;
    }

    function text(a, r, s, size, mode, weight, max) {
      const [x, y] = geo.point(a, r);
      const rot = mode === 'radial' ? (a < 180 ? a - 90 : a + 90) : (a > 90 && a < 270 ? a + 180 : a);
      const t = S('text', { x: f1(x), y: f1(y), 'text-anchor': 'middle', 'dominant-baseline': 'central', 'font-size': size.toFixed(2), 'font-weight': weight || 400, fill: INK }, labels);
      if (rot) t.setAttribute('transform', `rotate(${rot.toFixed(2)} ${f1(x)} ${f1(y)})`);
      t.textContent = s;
      if (max) { t.setAttribute('data-max', f1(max)); t.setAttribute('data-size', size.toFixed(2)); fitList.push(t); }
      return t;
    }

    function icon(key, x, y, h) {
      const l = (ds.meta.legend || []).find(v => v.key === key);
      if (!l) return;
      const [sx, sy, sw, sh] = l.src, w = h * sw / sh;
      const s = S('svg', { x: f1(x - w / 2), y: f1(y - h / 2), width: f1(w), height: h, viewBox: `${sx} ${sy} ${sw} ${sh}`, class: 'icon' }, marks);
      S('use', { href: '#' + srcId }, s);
    }

    function eventLabel(e, a, w) {
      const syms = e.symbols || [], r2 = e.r2;
      if (e.text) {
        const parts = e.text.split(/ \/ |(?= \()/).map(p => p.trim()), narrow = w < 12;
        parts.forEach((p, i) => text(a, (syms.length ? r2 - 15 : r2 - 27) - i * 13 + (parts.length - 1) * 6, p, narrow ? 8.5 : 11, narrow ? 'radial' : 'tangent', 600, 0));
      }
      syms.forEach((k, i) => {
        const off = (i - (syms.length - 1) / 2) * Math.min(w / (syms.length + 0.3), 7);
        const [x, y] = geo.point(a + off, e.text ? r2 - 45 : r2 - 33);
        icon(k, x, y, 20);
      });
    }

    function label(e, L) {
      const s = A.toArabicDigits(e.printed || e.text || '');
      const [s1, s2] = G.span(e.a1, e.a2), w = s2 - s1;
      const a = e.labelAngle != null ? e.labelAngle : G.mid(e);
      const rm = (e.r1 + e.r2) / 2, th = e.r2 - e.r1, arc = w * Math.PI / 180 * rm, fit = L.fit !== false;
      if (L.label === 'lines') {
        const lines = e.lines || [e.text || ''];
        const [cx, cy] = w >= 359 ? geo.point(0, 0) : geo.point(a, L.at || rm);
        lines.forEach((ln, i) => {
          const dy = L.offsets ? L.offsets[i] : (i - (lines.length - 1) / 2) * L.size * 1.6;
          const t = S('text', { x: f1(cx), y: f1(cy + dy), 'text-anchor': 'middle', 'dominant-baseline': 'central', 'font-size': L.sizes ? L.sizes[i] : L.size, 'font-weight': L.weight || 700, fill: INK }, labels);
          t.textContent = A.toArabicDigits(ln);
        });
        return;
      }
      if (L.label === 'event') { eventLabel(e, a, w); return; }
      if (!s) return;
      if (L.label === 'tangent') text(a, rm, s, fit ? Math.min(L.size, th * 0.55) : L.size, 'tangent', L.weight, fit ? arc * 0.9 : 0);
      else if (L.label === 'radial') text(a, rm, s, fit ? Math.min(L.size, arc * 0.75) : L.size, 'radial', L.weight, fit ? th * 0.88 : 0);
    }

    function marker(e) {
      const a = G.mid(e), rm = (e.r1 + e.r2) / 2;
      if (e.marker === 'black-bar') {
        const [x, y] = geo.point(a, rm), len = (e.r2 - e.r1) * 0.9;
        S('rect', { x: f1(x - len / 2), y: f1(y - 3), width: f1(len), height: 6, fill: '#111', class: 'mk', transform: `rotate(${f1(a - 90)} ${f1(x)} ${f1(y)})` }, marks);
      } else if (e.marker === 'dot') {
        const [x, y] = geo.point(e.a1, e.r1);
        clickable(S('circle', { cx: f1(x), cy: f1(y), r: 5.5, fill: '#111', class: 'mk dot' }, marks), e);
      } else if (e.marker === 'triangle') {
        const p = [geo.point(e.a1 - 2.2, rm - 8), geo.point(e.a1 + 2.2, rm - 8), geo.point(e.a1, rm + 9)];
        S('path', { d: 'M' + p.map(q => f1(q[0]) + ' ' + f1(q[1])).join('L') + 'Z', fill: 'none', stroke: '#111', 'stroke-width': 1.3, class: 'mk' }, marks);
      } else if (e.marker === 'fan-lines') {
        const [s1, s2] = G.span(e.a1, e.a2);
        [0.25, 0.5, 0.75].forEach(f => {
          const [x1, y1] = geo.point(s1 + (s2 - s1) * f, e.r1 + 6), [x2, y2] = geo.point(e.a2, e.r2 - 4);
          S('line', { x1: f1(x1), y1: f1(y1), x2: f1(x2), y2: f1(y2), stroke: '#333', 'stroke-width': 0.8, class: 'mk' }, marks);
        });
      }
    }

    // paint
    const assigned = new Map();
    ds.entries.forEach(e => { const L = layout.layers.find(l => !l.band && !l.shape && matches(l, e)); if (L) assigned.set(e, L); });
    layout.layers.forEach(L => {
      if (L.shape === 'circle') { S('circle', { cx: L.cx, cy: L.cy, r: L.r, fill: L.fill, class: 'bg' }, shapes); return; }
      if (L.band) { S('path', { d: geo.sectorPath(0, 360, L.band[0], L.band[1]), fill: L.fill, stroke: STROKE, 'stroke-width': 0.7, class: 'band' }, shapes); return; }
      ds.entries.forEach(e => {
        if (assigned.get(e) !== L) return;
        if (L.draw !== 'label' && E.hasArea(e)) {
          clickable(S('path', { d: geo.sectorPath(e.a1, e.a2, e.r1, e.r2), fill: fillOf(e, L), stroke: STROKE, 'stroke-width': 0.7, class: 'sec' }, shapes), e);
        }
        if (L.label) label(e, L);
      });
    });
    ds.entries.forEach(e => { if (e.marker) marker(e); });

    // ---- public API
    function fitLabels() {
      fitList.forEach(t => {
        const size = +t.getAttribute('data-size'), max = +t.getAttribute('data-max');
        t.setAttribute('font-size', size);
        const len = t.getComputedTextLength();
        if (len > max && len > 0) t.setAttribute('font-size', (size * max / len).toFixed(2));
      });
    }
    function setView(mode, v) {
      host.classList.toggle('lines', mode === 'lines');
      orig.setAttribute('opacity', mode === 'original' || mode === 'lines' ? 1 : mode === 'overlay' ? v : 0);
      digital.setAttribute('opacity', mode === 'original' ? 0 : mode === 'overlay' ? 1 - v : 1);
    }
    function setFlags(on) {
      nodes.forEach(n => {
        const s = n.getAttribute('data-status'), hit = on && (s === 'review' || s === 'unclear');
        n.classList.toggle('flag-review', on && s === 'review');
        n.classList.toggle('flag-unclear', on && s === 'unclear');
        if (hit && n.tagName === 'path') shapes.appendChild(n);
      });
    }
    function highlight(id, cls) {
      host.querySelectorAll('.' + cls).forEach(n => n.classList.remove(cls));
      const n = id && nodes.get(id);
      if (!n) return;
      n.classList.add(cls);
      if (n.tagName === 'path') shapes.appendChild(n);
    }
    const bboxOf = id => { const e = ds.byId.get(id); return e ? E.bboxOf(ds, e) : null; };

    return { ds, host, nodes, fitLabels, setView, setFlags, highlight, bboxOf };
  }

  App.renderer = { render };
})(window.App = window.App || {});
