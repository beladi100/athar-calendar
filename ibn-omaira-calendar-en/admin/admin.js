// Admin page: edit any cell. Edits form a "corrections" object keyed by entry id that the app
// merges over the extracted data. Saved through tools/serve.ps1, or downloaded when no server runs.
(function (App) {
  'use strict';
  const $ = id => document.getElementById(id);
  const { el, svg: S, clear, download } = App.dom;
  const A = App.arabic, E = App.engine, M = window.APP_MANIFEST, base = App.basePath || '';
  const STATUS_KEYS = ['clear', 'review', 'unclear', 'empty', 'verified'];
  const params = new URLSearchParams(location.hash.slice(1));
  let ds = null, draft = {}, saved = '{}', selected = null;

  const localKey = id => 'ibn-omaira-admin-draft:' + id;
  const readLocal = id => { try { return localStorage.getItem(localKey(id)); } catch (e) { return null; } };
  const writeLocal = () => { try { localStorage.setItem(localKey(ds.id), JSON.stringify(draft)); } catch (e) { /* storage blocked */ } };
  const dropLocal = () => { try { localStorage.removeItem(localKey(ds.id)); } catch (e) { /* storage blocked */ } };
  const dirty = () => JSON.stringify(draft) !== saved;
  const eff = (e, k) => (draft[e.id] && draft[e.id][k] !== undefined ? draft[e.id][k] : e.source[k]);
  function msg(t, kind) { $('msg').textContent = t; $('msg').className = 'msg ' + (kind || ''); }

  M.datasets.forEach(m => $('ds').add(new Option(m.title, m.id)));
  STATUS_KEYS.forEach(k => $('fStatus').add(new Option(E.STATUS[k], k)));
  $('ds').value = params.get('ds') && M.datasets.some(m => m.id === params.get('ds')) ? params.get('ds') : M.defaultId;
  $('ds').onchange = () => {
    if (dirty() && !confirm('There are unsaved edits in this calendar. Do you want to leave them?')) { $('ds').value = ds.id; return; }
    open($('ds').value);
  };
  ['fRing', 'fStatus', 'fChanged'].forEach(id => $(id).addEventListener('change', renderRows));
  $('fText').addEventListener('input', () => { clearTimeout(renderRows.t); renderRows.t = setTimeout(renderRows, 150); });
  $('save').onclick = save;
  $('export').onclick = () => download(`${ds.id}.json`, JSON.stringify(draft, null, 2) + '\n', 'application/json');
  window.addEventListener('beforeunload', ev => { if (ds && dirty()) { ev.preventDefault(); ev.returnValue = ''; } });

  async function open(id) {
    try { ds = await E.load(id); } catch (err) { msg(err.message, 'bad'); return; }
    draft = JSON.parse(JSON.stringify(ds.corrections || {}));
    saved = JSON.stringify(draft);
    msg('');
    const local = readLocal(id);
    if (local && local !== saved) {
      try { draft = JSON.parse(local); msg('Unsaved edits were recovered from this browser. Press “Save” to keep them.', 'warn'); } catch (e) { /* ignore broken draft */ }
    }
    const rs = $('fRing');
    rs.length = 1;
    ds.meta.geometry.rings.forEach(r => rs.add(new Option(`${A.toArabicDigits(r.ring)} — ${r.name}`, r.ring)));
    $('back').href = `../index.html#ds=${encodeURIComponent(ds.id)}`;
    selected = null;
    const want = params.get('id');
    if (want && ds.byId.get(want)) { selected = want; params.delete('id'); }
    renderRows();
    renderEditor();
    updateSave();
    if (selected) { const tr = document.querySelector(`tr[data-id="${CSS.escape(selected)}"]`); if (tr) tr.scrollIntoView({ block: 'center' }); }
  }

  function monthOf(e) {
    if (e.hijriMonth) return `${e.hijriMonth} ${A.toArabicDigits(e.hijriYear)}`;
    if (e.dateFrom) return A.toArabicDigits(`${e.dateFrom} – ${e.dateTo}`);
    return e.category === 'month' ? e.source.text : '—';
  }
  function dayOf(e) {
    if (e.hijriDay) return `${e.weekday} ${A.toArabicDigits(e.hijriDay)}`;
    if (e.dayFrom) return A.toArabicDigits(`${e.dayFrom}–${e.dayTo}`);
    return '—';
  }

  function visible() {
    const ring = $('fRing').value, st = $('fStatus').value, q = A.normalize($('fText').value), ch = $('fChanged').checked;
    return ds.entries.filter(e => (!ring || String(e.ring) === ring) && (!st || eff(e, 'status') === st) && (!ch || draft[e.id]) &&
      (!q || e.search.includes(q) || A.normalize(JSON.stringify(draft[e.id] || '')).includes(q)));
  }

  function renderRows() {
    const tb = $('grid').tBodies[0];
    clear(tb);
    const rows = visible();
    rows.forEach(e => tb.appendChild(row(e)));
    $('count').textContent = `Show ${A.toArabicDigits(rows.length)} of ${A.toArabicDigits(ds.entries.length)}`;
  }

  function control(tag, e, k, attrs, options) {
    const c = el(tag, Object.assign({ 'data-k': k, 'aria-label': k }, attrs));
    if (options) options.forEach(([v, t]) => c.add(new Option(t, v)));
    c.value = k === 'text' ? ((draft[e.id] || {}).text || '') : (eff(e, k) == null ? '' : eff(e, k));
    c.addEventListener(tag === 'select' ? 'change' : 'input', () => setField(e, k, c.value));
    c.addEventListener('focus', () => selectRow(e.id));
    return c;
  }

  function row(e) {
    const tr = el('tr', { 'data-id': e.id, class: [draft[e.id] ? 'changed' : '', selected === e.id ? 'selected' : ''].join(' ').trim() || null });
    el('td', { class: 'mono' }, tr, e.id);
    el('td', {}, tr, A.toArabicDigits(e.ring));
    el('td', {}, tr, monthOf(e));
    el('td', {}, tr, dayOf(e));
    el('td', { class: 'orig' }, tr, e.source.text || '—');
    el('td', {}, tr).appendChild(control('input', e, 'text', { type: 'text', placeholder: e.source.text || 'Corrected text' }));
    el('td', {}, tr).appendChild(control('select', e, 'category', {}, Object.keys(E.CATEGORY).map(k => [k, E.CATEGORY[k]])));
    el('td', {}, tr).appendChild(control('input', e, 'note', { type: 'text', placeholder: 'Note' }));
    el('td', {}, tr).appendChild(control('select', e, 'status', {}, STATUS_KEYS.map(k => [k, E.STATUS[k]])));
    tr.addEventListener('click', () => selectRow(e.id));
    return tr;
  }

  function setField(e, k, v) {
    const orig = e.source[k] == null ? '' : String(e.source[k]);
    const c = Object.assign({}, draft[e.id]);
    if (v === '' || v === orig) delete c[k]; else c[k] = v;
    // A corrected reading of an unclear cell counts as checked unless the status was set by hand.
    if (k === 'text' && c.text && c.status === undefined && (e.source.status === 'unclear' || e.source.status === 'review')) c.status = 'verified';
    if (Object.keys(c).length) draft[e.id] = c; else delete draft[e.id];
    writeLocal();
    updateSave();
    const tr = document.querySelector(`tr[data-id="${CSS.escape(e.id)}"]`);
    if (tr) {
      tr.classList.toggle('changed', !!draft[e.id]);
      const st = tr.querySelector('[data-k=status]');
      if (st && document.activeElement !== st) st.value = eff(e, 'status');
    }
    if (selected === e.id && k !== 'agriculture' && k !== 'climate') renderEditor();
  }

  function selectRow(id) {
    if (selected === id) return;
    selected = id;
    document.querySelectorAll('#grid tr.selected').forEach(t => t.classList.remove('selected'));
    const tr = document.querySelector(`tr[data-id="${CSS.escape(id)}"]`);
    if (tr) tr.classList.add('selected');
    renderEditor();
  }

  function renderEditor() {
    const box = $('editor');
    clear(box);
    if (!selected) {
      el('h2', {}, box, 'Cell details');
      el('p', { class: 'muted' }, box, 'Choose a row in the table to show its position in the original image and edit its extra fields.');
      return;
    }
    const e = ds.byId.get(selected);
    el('h2', {}, box).appendChild(el('bdi', { class: 'mono' }, null, e.id));
    el('p', { class: 'muted' }, box, `${ds.ringNames[e.ring]} · ${E.CATEGORY[eff(e, 'category')] || eff(e, 'category')} · Confidence ${A.toArabicDigits(e.source.confidence)}`);

    // Where this cell sits in the original image.
    const [iw, ih] = ds.manifest.imageSize, b = E.bboxOf(ds, e);
    const pad = Math.max(b.w, b.h) * 0.6 + 20, side = Math.max(b.w, b.h) + pad * 2;
    const vb = [b.x + b.w / 2 - side / 2, b.y + b.h / 2 - side / 2, side, side];
    const crop = S('svg', { viewBox: vb.join(' '), class: 'crop', role: 'img', 'aria-label': 'Position of the cell in the original image' }, box);
    S('image', { href: base + ds.manifest.image, width: iw, height: ih }, crop);
    if (E.hasArea(e)) S('path', { d: ds.geometry.sectorPath(e.a1, e.a2, e.r1, e.r2), fill: 'none', stroke: '#e00000', 'stroke-width': side / 160 }, crop);
    else { const [x, y] = ds.geometry.point(e.a1, e.r1); S('circle', { cx: x, cy: y, r: side / 14, fill: 'none', stroke: '#e00000', 'stroke-width': side / 160 }, crop); }

    const dl = el('dl', { class: 'facts' }, box);
    el('dt', {}, dl, 'Original text'); el('dd', {}, dl, e.source.text || '—');
    el('dt', {}, dl, 'Reading note'); el('dd', {}, dl, e.source.note || '—');
    [['agriculture', 'Farming note'], ['climate', 'Climate note']].forEach(([k, t]) => {
      const lab = el('label', { class: 'field' }, box, t);
      const ta = el('textarea', { rows: 2, placeholder: 'Not in the image' }, lab);
      ta.value = eff(e, k) || '';
      ta.addEventListener('input', () => setField(e, k, ta.value.trim()));
    });
    const act = el('div', { class: 'actions' }, box);
    el('a', { class: 'btn', href: `../index.html#ds=${encodeURIComponent(ds.id)}&id=${encodeURIComponent(e.id)}` }, act, 'Show it in the calendar');
    const undo = el('button', { type: 'button', disabled: !draft[e.id] }, act, 'Discard edits to this cell');
    undo.onclick = () => { delete draft[e.id]; writeLocal(); updateSave(); renderRows(); renderEditor(); };
  }

  function updateSave() {
    const n = Object.keys(draft).length;
    $('save').disabled = !dirty();
    $('save').textContent = dirty() ? 'Save edits' : 'Save';
    $('export').textContent = `Download JSON (${A.toArabicDigits(n)} edited cells)`;
  }

  async function save() {
    const body = JSON.stringify(draft, null, 2) + '\n';
    $('save').disabled = true;
    try {
      const r = await fetch(`${base}api/corrections?id=${encodeURIComponent(ds.id)}`, { method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' }, body });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      saved = JSON.stringify(draft);
      window.APP_CORRECTIONS[ds.id] = JSON.parse(body);
      dropLocal();
      msg(`Saved to data/corrections/${ds.id}.json — Reload the calendar page to see the edits.`, 'ok');
    } catch (err) {
      download(`${ds.id}.json`, body, 'application/json');
      download(`${ds.id}.js`, `(window.APP_CORRECTIONS = window.APP_CORRECTIONS || {})['${ds.id}'] = ${body.trim()};\n`, 'text/javascript');
      msg('Direct saving works only when the page is opened through the local server (tools/serve.ps1). Both files were downloaded; put them in the folder data/corrections/. Edits are saved temporarily in this browser.', 'warn');
    }
    updateSave();
  }

  open($('ds').value);
})(window.App);
