// "Current date" panel: today's Hijri and Gregorian dates and the matching cell of the open calendar.
(function (App) {
  'use strict';
  const { el, clear } = App.dom;
  const A = App.arabic, Dt = App.dates, Dsc = App.describe;
  const NOT_IN_IMAGE = 'Not in the image';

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
      el('h2', {}, root, 'Current date');
      const ctl = el('div', { class: 'date-ctl' }, root);
      const lab = el('label', {}, ctl, 'Date ');
      const input = el('input', { type: 'date', value: Dt.toISO(dt), 'aria-label': 'Choose a date' }, lab);
      input.onchange = () => { if (input.value) h.setDate(Dt.parseISO(input.value)); };
      el('button', { type: 'button' }, ctl, 'Today').onclick = () => h.setDate(Dt.todayUTC());

      const res = App.engine.findToday(ds, dt);
      const dl = el('dl', { class: 'facts' }, root);
      row(dl, 'Hijri date', res.hijri ? Dt.formatHijri(res.hijri) + ' (Umm al-Qura)' : '', 'not available in this browser');
      row(dl, 'Gregorian date', Dt.formatGregorian(dt));
      if (!res.entry) return res;
      const info = Dsc(ds, res.entry, res.angle);
      const e = res.entry;

      if (ds.manifest.kind === 'hijri-wheel') {
        row(dl, 'The cell in the calendar', Dsc.hijriLine(e) + (res.match === 'solar' ? ` (Corresponds to ${Dsc.gregLine(e)})` : ''));
      } else {
        row(dl, 'Durr', e.category === 'durur'
          ? `${e.text} — ${e.hundredName}, day ${A.toArabicDigits(res.day - e.dayFrom + 1)} of ${A.toArabicDigits(e.dayTo - e.dayFrom + 1)}`
          : 'The last days of the durur year (an unnamed cell)');
      }
      row(dl, 'Season', info.season);
      row(dl, 'Mansion', info.astro);
      row(dl, 'Farming note', info.agri);
      row(dl, 'Climate note', info.climate);

      if (res.match === 'solar') {
        const y = ds.meta.calendar.hijriYear;
        el('p', { class: 'muted note' }, root,
          `The data has no calendar for the year ${res.hijri ? A.toArabicDigits(res.hijri.year) + 'AH' : 'this date'}. ` +
          `Showing the cell of the calendar ${A.toArabicDigits(y)} AH where the same day of the solar year falls, because the stars and seasons follow the Sun; the Hijri date in it is not today’s.`);
      }
      el('div', { class: 'actions' }, root);
      el('button', { type: 'button' }, root.lastChild, 'Show it in the calendar').onclick = () => h.show(e, res.angle);
      return res;
    }

    return { render };
  }

  App.todayPanel = { create };
})(window.App = window.App || {});
