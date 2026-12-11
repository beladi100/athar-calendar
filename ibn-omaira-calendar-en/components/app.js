// UI layer: wires the engine, renderer and components to the page.
(function (App) {
  'use strict';
  const $ = id => document.getElementById(id);
  const { el, svg: S, clear } = App.dom;
  const A = App.arabic, Dt = App.dates, E = App.engine, M = window.APP_MANIFEST;

  const state = { list: [], ds: null, r: null, view: 'digital', opacity: 0.5, flags: false, date: Dt.todayUTC() };
  const stage = $('stage'), wheel = $('wheel'), card = $('stageCard');
  const pz = App.panZoom.create(stage, wheel);
  const detail = App.detailPanel.create($('detail'), {
    zoomTo: e => zoomTo(e),
    close: () => { state.r.highlight(null, 'sel'); setHash(null); }
  });
  const today = App.todayPanel.create($('today'), {
    show: (e, angle) => pick(state.ds, e, { angle, zoom: true }),
    setDate: dt => { state.date = dt; refreshToday(); }
  });
  App.searchBox.create($('q'), $('results'), { datasets: () => state.list, onPick: (ds, e) => pick(ds, e, { zoom: true }) });

  function toast(msg) {
    const t = $('toast');
    t.textContent = msg; t.hidden = false;
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => { t.hidden = true; }, 5000);
  }
  const yearLabel = ds => (ds.meta.calendar.hijriYear ? A.toArabicDigits(ds.meta.calendar.hijriYear) + 'AH' : '');

  function open(ds) {
    if (state.ds === ds) return;
    state.ds = ds;
    const r = state.r = App.renderer.render(ds, wheel, { onSelect: e => { if (!pz.wasDragged()) pick(ds, e); } });
    const vb = ds.layout.viewBox;
    stage.style.aspectRatio = `${vb[2]} / ${vb[3]}`;
    pz.setHome({ x: vb[0], y: vb[1], w: vb[2], h: vb[3] });
    applyView();
    r.setFlags(state.flags);
    r.fitLabels();
    if (document.fonts) document.fonts.ready.then(() => { if (state.r === r) r.fitLabels(); });
    document.querySelectorAll('#tabs [role=tab]').forEach(b => b.setAttribute('aria-selected', String(b.dataset.id === ds.id)));
    const title = `${ds.manifest.title} ${yearLabel(ds)}`.trim();
    $('title').textContent = title;
    document.title = title;
    $('subtitle').textContent = ds.manifest.subtitle || 'An interactive digital version of the original image.';
    renderLegend(ds);
    renderSource(ds);
    detail.empty();
    refreshToday();
    setHash(null);
  }

  function pick(ds, e, opt) {
    opt = opt || {};
    open(ds);
    state.r.highlight(e.id, 'sel');
    detail.show(ds, e, opt.angle);
    if (opt.zoom) zoomTo(e);
    setHash(e);
  }
  function zoomTo(e) { const b = state.r.bboxOf(e.id); if (b) pz.fitTo(b); }
  function setHash(e) {
    const h = `#ds=${encodeURIComponent(state.ds.id)}` + (e ? `&id=${encodeURIComponent(e.id)}` : '');
    history.replaceState(null, '', h);
    $('adminLink').href = 'admin/index.html' + h;
  }
  function refreshToday() {
    const res = today.render(state.ds, state.date);
    state.r.highlight(res && res.entry ? res.entry.id : null, 'today');
  }

  function applyView() {
    state.r.setView(state.view, state.opacity);
    document.querySelectorAll('[data-view]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.view === state.view)));
    $('opacityBox').hidden = state.view !== 'overlay';
    $('opv').textContent = A.toArabicDigits(Math.round(state.opacity * 100)) + '%';
  }

  function renderLegend(ds) {
    const L = ds.meta.legend || [], box = $('legend');
    $('legendCard').hidden = !L.length;
    clear(box);
    const [iw, ih] = ds.manifest.imageSize;
    L.forEach(l => {
      const row = el('div', { class: 'legend-row' }, box);
      const s = S('svg', { viewBox: l.src.join(' '), 'aria-hidden': 'true' }, row);
      S('image', { href: ds.manifest.image, width: iw, height: ih }, s);
      el('span', {}, row, l.text);
    });
  }

  function renderSource(ds) {
    const box = $('sourceCard'), m = ds.manifest, meta = ds.meta;
    clear(box);
    el('h2', {}, box, 'Source and review');
    el('p', {}, box, meta.source.method);
    const counts = {};
    ds.entries.forEach(e => { counts[e.status] = (counts[e.status] || 0) + 1; });
    const ul = el('ul', { class: 'counts' }, box);
    Object.keys(E.STATUS).forEach(k => { if (counts[k]) el('li', {}, ul).append(el('span', { class: 'badge ' + k }, null, E.STATUS[k]), ' ' + A.toArabicDigits(counts[k])); });
    const v = meta.validation || [], ok = v.filter(c => c.ok).length;
    el('p', {}, box, `Automatic check: passed ${A.toArabicDigits(ok)} of ${A.toArabicDigits(v.length)} tests.`);
    if ((meta.absentFromImage || []).length) el('p', { class: 'muted' }, box, 'Not in the image: ' + meta.absentFromImage.join(', ') + '.');
    const links = el('p', { class: 'links' }, box);
    el('a', { href: m.report, target: '_blank', rel: 'noopener' }, links, 'Review report');
    el('a', { href: m.json, target: '_blank', rel: 'noopener' }, links, 'Data file JSON');
    el('a', { href: m.image, target: '_blank', rel: 'noopener' }, links, 'Original image');
  }

  function setBig(on) {
    card.classList.toggle('big', on);
    document.body.classList.toggle('big-open', on);
    $('big').textContent = on ? 'Exit large view' : 'Large view';
    $('big').setAttribute('aria-pressed', String(on));
    const root = document.documentElement;
    if (on && root.requestFullscreen && !document.fullscreenElement) root.requestFullscreen().catch(() => {});
    if (!on && document.fullscreenElement) document.exitFullscreen().catch(() => {});
  }

  // ---- toolbar
  $('zin').onclick = () => pz.zoomIn();
  $('zout').onclick = () => pz.zoomOut();
  $('zreset').onclick = () => pz.reset();
  $('big').onclick = () => setBig(!card.classList.contains('big'));
  document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement && card.classList.contains('big')) setBig(false); });
  document.addEventListener('keydown', ev => { if (ev.key === 'Escape' && card.classList.contains('big') && !document.fullscreenElement) setBig(false); });
  document.querySelectorAll('[data-view]').forEach(b => b.addEventListener('click', () => { state.view = b.dataset.view; applyView(); }));
  $('opacity').addEventListener('input', ev => { state.opacity = ev.target.value / 100; applyView(); });
  $('flags').addEventListener('change', ev => { state.flags = ev.target.checked; state.r.setFlags(state.flags); });
  $('print').onclick = () => window.print();
  $('dl').onclick = async () => {
    const res = await App.exporter.downloadSVG(state.r);
    toast(res.embedded ? 'Downloaded file SVG.' : 'Downloaded SVG without the symbol images; open the app through the local server to include them.');
  };
  let printView = null;
  window.addEventListener('beforeprint', () => { printView = pz.getView(); pz.setView(pz.home()); });
  window.addEventListener('afterprint', () => { if (printView) pz.setView(printView); printView = null; });

  function parseHash() { const p = new URLSearchParams(location.hash.slice(1)); return { ds: p.get('ds'), id: p.get('id') }; }

  async function init() {
    const results = await Promise.allSettled(M.datasets.map(m => E.load(m.id)));
    results.forEach((r, i) => { if (r.status === 'rejected') toast(`Could not load “${M.datasets[i].title}»`); });
    state.list = results.filter(r => r.status === 'fulfilled').map(r => r.value);
    if (!state.list.length) { $('title').textContent = 'Could not load the calendar data'; return; }
    const tabs = $('tabs');
    state.list.forEach(ds => {
      const b = el('button', { type: 'button', role: 'tab', 'data-id': ds.id, 'aria-selected': 'false' }, tabs, `${ds.manifest.short} ${yearLabel(ds)}`.trim());
      b.onclick = () => open(ds);
    });
    followHash();
    window.addEventListener('hashchange', followHash);
  }
  function followHash() {
    const h = parseHash();
    const ds = state.list.find(d => d.id === h.ds) || state.ds || state.list.find(d => d.id === M.defaultId) || state.list[0];
    open(ds);
    const e = h.id && ds.byId.get(h.id);
    if (e) pick(ds, e, { zoom: true });
  }
  init();
})(window.App = window.App || {});
