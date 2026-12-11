// "Current date" panel: today's Hijri and Gregorian dates and the matching cell of the open calendar.
(function (App) {
  'use strict';
  const { el, clear } = App.dom;
  const A = App.arabic, Dt = App.dates, Dsc = App.describe;
  const NOT_IN_IMAGE = 'غير موجودة في الصورة';

  function create(root, h) {
    function row(dl, k, vals, none) {
      el('dt', {}, dl, k);
      const dd = el('dd', {}, dl);
      vals = [].concat(vals || []).filter(Boolean);
      if (!vals.length) el('span', { class: 'none' }, dd, none || NOT_IN_IMAGE);
      vals.forEach(v => el('div', {}, dd, v));
    }

    function render(ds, dt) {
      clear(root);
      el('h2', {}, root, 'التاريخ الحالي');
      const ctl = el('div', { class: 'date-ctl' }, root);
      const lab = el('label', {}, ctl, 'التاريخ ');
      const input = el('input', { type: 'date', value: Dt.toISO(dt), 'aria-label': 'اختر تاريخاً' }, lab);
      input.onchange = () => { if (input.value) h.setDate(Dt.parseISO(input.value)); };
      el('button', { type: 'button' }, ctl, 'اليوم').onclick = () => h.setDate(Dt.todayUTC());

      const res = App.engine.findToday(ds, dt);
      const dl = el('dl', { class: 'facts' }, root);
      row(dl, 'التاريخ الهجري', res.hijri ? Dt.formatHijri(res.hijri) + ' (أم القرى)' : '', 'غير متاح في هذا المتصفح');
      row(dl, 'التاريخ الميلادي', Dt.formatGregorian(dt));
      if (!res.entry) return res;
      const info = Dsc(ds, res.entry, res.angle);
      const e = res.entry;

      if (ds.manifest.kind === 'hijri-wheel') {
        row(dl, 'الخانة في التقويم', Dsc.hijriLine(e) + (res.match === 'solar' ? ` (يوافق ${Dsc.gregLine(e)})` : ''));
      } else {
        row(dl, 'الدر', e.category === 'durur'
          ? `${e.text} — ${e.hundredName}، اليوم ${A.toArabicDigits(res.day - e.dayFrom + 1)} من ${A.toArabicDigits(e.dayTo - e.dayFrom + 1)}`
          : 'الأيام الأخيرة من سنة الدرور (خانة بلا اسم)');
      }
      row(dl, 'الموسم', info.season);
      row(dl, 'المنزلة', info.astro);
      row(dl, 'المعلومة الزراعية', info.agri);
      row(dl, 'المعلومة المناخية', info.climate);

      if (res.match === 'solar') {
        const y = ds.meta.calendar.hijriYear;
        el('p', { class: 'muted note' }, root,
          `لا يوجد في البيانات تقويم لسنة ${res.hijri ? A.toArabicDigits(res.hijri.year) + 'هـ' : 'هذا التاريخ'}. ` +
          `عُرضت خانة تقويم ${A.toArabicDigits(y)}هـ التي يقع فيها اليوم نفسه من السنة الشمسية، لأن النجوم والفصول تتبع الشمس؛ التاريخ الهجري فيها لا يخص اليوم.`);
      }
      el('div', { class: 'actions' }, root);
      el('button', { type: 'button' }, root.lastChild, 'اعرضها في التقويم').onclick = () => h.show(e, res.angle);
      return res;
    }

    return { render };
  }

  App.todayPanel = { create };
})(window.App = window.App || {});
