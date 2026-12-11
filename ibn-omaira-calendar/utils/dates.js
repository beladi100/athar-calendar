// Date helpers. All dates are UTC midnight so day arithmetic never shifts with time zones.
(function (App) {
  'use strict';
  const A = App.arabic;
  const HIJRI_MONTHS = ['محرم', 'صفر', 'ربيع الأول', 'ربيع الثاني', 'جمادى الأولى', 'جمادى الثانية', 'رجب', 'شعبان', 'رمضان', 'شوال', 'ذو القعدة', 'ذو الحجة'];
  const GREG_MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  const WEEKDAYS = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
  const DAY = 864e5;

  const parseISO = s => { const [y, m, d] = s.split('-').map(Number); return new Date(Date.UTC(y, m - 1, d)); };
  const pad = n => String(n).padStart(2, '0');
  const toISO = dt => `${dt.getUTCFullYear()}-${pad(dt.getUTCMonth() + 1)}-${pad(dt.getUTCDate())}`;
  const addDays = (dt, n) => new Date(dt.getTime() + n * DAY);
  const diffDays = (a, b) => Math.round((a - b) / DAY);
  const dayOfYear = dt => diffDays(dt, new Date(Date.UTC(dt.getUTCFullYear(), 0, 1))) + 1;
  const todayUTC = () => { const n = new Date(); return new Date(Date.UTC(n.getFullYear(), n.getMonth(), n.getDate())); };

  // Umm al-Qura through the browser; null when the browser lacks it.
  let hijriFmt = null;
  try {
    hijriFmt = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', { timeZone: 'UTC', day: 'numeric', month: 'numeric', year: 'numeric' });
    if (hijriFmt.resolvedOptions().calendar !== 'islamic-umalqura') hijriFmt = null;
  } catch (e) { hijriFmt = null; }

  function toHijri(dt) {
    if (!hijriFmt) return null;
    const p = {};
    hijriFmt.formatToParts(dt).forEach(x => { p[x.type] = x.value; });
    return { year: parseInt(p.year, 10), month: parseInt(p.month, 10), day: parseInt(p.day, 10) };
  }

  const formatHijri = h => `${A.toArabicDigits(h.day)} ${HIJRI_MONTHS[h.month - 1]} ${A.toArabicDigits(h.year)}هـ`;
  const formatGregorian = dt => `${A.toArabicDigits(dt.getUTCDate())} ${GREG_MONTHS[dt.getUTCMonth()]} ${A.toArabicDigits(dt.getUTCFullYear())}م`;
  const formatMonthDay = (month, day) => `${A.toArabicDigits(day)} ${GREG_MONTHS[month - 1]}`;
  const weekdayOf = dt => WEEKDAYS[dt.getUTCDay()];

  App.dates = { HIJRI_MONTHS, GREG_MONTHS, WEEKDAYS, parseISO, toISO, addDays, diffDays, dayOfYear, todayUTC, toHijri, formatHijri, formatGregorian, formatMonthDay, weekdayOf };
})(window.App = window.App || {});
