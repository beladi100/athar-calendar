// The sector details window. On wide screens it sits in the sidebar; on phones it is a bottom sheet.
(function (App) {
  'use strict';
  const { el, clear } = App.dom;
  const A = App.arabic;
  const NOT_IN_IMAGE = 'Not in the image';

  function create(root, h) {
    root.classList.add('detail');

    function empty() {
      root.classList.remove('open');
      clear(root);
      el('h2', {}, root, 'Cell details');
      el('p', { class: 'muted' }, root, 'Click any cell in the calendar, or search for it, to show its data.');
    }

    function show(ds, e, angle) {
      const d = App.describe(ds, e, angle);
      clear(root);
      const head = el('div', { class: 'head' }, root);
      const t = el('div', {}, head);
      el('div', { class: 'kicker' }, t, 'Sector name');
      el('h2', { class: 'title' }, t, A.toArabicDigits(d.title));
      el('div', { class: 'muted' }, t, `${d.ring} · ${d.category}`);
      el('button', { class: 'close', type: 'button', 'aria-label': 'Close' }, head, 'Close').onclick = () => { empty(); h.close(); };

      const dl = el('dl', { class: 'facts' }, root);
      [['Date', d.date, 'No date for this cell'], ['Season', d.season, NOT_IN_IMAGE],
        ['Farming note', d.agri, NOT_IN_IMAGE], ['Climate note', d.climate, NOT_IN_IMAGE],
        ['Astronomical note', d.astro, NOT_IN_IMAGE], ['Notes', d.notes, 'None']].forEach(([k, vals, none]) => {
        el('dt', {}, dl, k);
        const dd = el('dd', {}, dl);
        if (!vals.length) el('span', { class: 'none' }, dd, none);
        vals.forEach(v => el('div', {}, dd, v));
      });

      const meta = el('p', { class: 'meta' }, root);
      el('span', { class: 'badge ' + d.status }, meta, d.statusLabel);
      el('span', {}, meta, ` Confidence ${A.toArabicDigits(d.confidence)} · Id `);
      el('bdi', { class: 'mono' }, meta, d.id);
      if (d.corrected) el('p', { class: 'muted' }, root, `edited by hand. Text originally read: “${d.originalText || '—'}»`);

      const act = el('div', { class: 'actions' }, root);
      el('button', { type: 'button' }, act, 'Zoom to the cell').onclick = () => h.zoomTo(e);
      el('a', { class: 'btn', href: `admin/index.html#ds=${encodeURIComponent(ds.id)}&id=${encodeURIComponent(e.id)}` }, act, 'Edit in the admin panel');
      root.classList.add('open');
    }

    empty();
    return { show, empty };
  }

  App.detailPanel = { create };
})(window.App = window.App || {});
