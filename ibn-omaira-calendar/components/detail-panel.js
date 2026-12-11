// The sector details window. On wide screens it sits in the sidebar; on phones it is a bottom sheet.
(function (App) {
  'use strict';
  const { el, clear } = App.dom;
  const A = App.arabic;
  const NOT_IN_IMAGE = 'غير موجودة في الصورة';

  function create(root, h) {
    root.classList.add('detail');

    function empty() {
      root.classList.remove('open');
      clear(root);
      el('h2', {}, root, 'تفاصيل الخانة');
      el('p', { class: 'muted' }, root, 'اضغط أي خانة في التقويم، أو ابحث عنها، لعرض بياناتها.');
    }

    function show(ds, e, angle) {
      const d = App.describe(ds, e, angle);
      clear(root);
      const head = el('div', { class: 'head' }, root);
      const t = el('div', {}, head);
      el('div', { class: 'kicker' }, t, 'اسم القطاع');
      el('h2', { class: 'title' }, t, A.toArabicDigits(d.title));
      el('div', { class: 'muted' }, t, `${d.ring} · ${d.category}`);
      el('button', { class: 'close', type: 'button', 'aria-label': 'إغلاق' }, head, 'إغلاق').onclick = () => { empty(); h.close(); };

      const dl = el('dl', { class: 'facts' }, root);
      [['التاريخ', d.date, 'لا يوجد تاريخ لهذه الخانة'], ['الموسم', d.season, NOT_IN_IMAGE],
        ['المعلومة الزراعية', d.agri, NOT_IN_IMAGE], ['المعلومة المناخية', d.climate, NOT_IN_IMAGE],
        ['المعلومة الفلكية', d.astro, NOT_IN_IMAGE], ['الملاحظات', d.notes, 'لا توجد']].forEach(([k, vals, none]) => {
        el('dt', {}, dl, k);
        const dd = el('dd', {}, dl);
        if (!vals.length) el('span', { class: 'none' }, dd, none);
        vals.forEach(v => el('div', {}, dd, v));
      });

      const meta = el('p', { class: 'meta' }, root);
      el('span', { class: 'badge ' + d.status }, meta, d.statusLabel);
      el('span', {}, meta, ` الثقة ${A.toArabicDigits(d.confidence)} · المعرّف `);
      el('bdi', { class: 'mono' }, meta, d.id);
      if (d.corrected) el('p', { class: 'muted' }, root, `عُدّلت يدوياً. النص المقروء أصلاً: «${d.originalText || '—'}»`);

      const act = el('div', { class: 'actions' }, root);
      el('button', { type: 'button' }, act, 'تكبير إلى الخانة').onclick = () => h.zoomTo(e);
      el('a', { class: 'btn', href: `admin/index.html#ds=${encodeURIComponent(ds.id)}&id=${encodeURIComponent(e.id)}` }, act, 'تعديل في لوحة الإدارة');
      root.classList.add('open');
    }

    empty();
    return { show, empty };
  }

  App.detailPanel = { create };
})(window.App = window.App || {});
