// Turns one entry into the facts shown to the reader: date, season, agriculture, climate,
// astronomy and notes. Facts come from the entry itself and from the rings at the same angle.
// Nothing is invented: a missing fact stays empty and the UI says it is not in the image.
(function (App) {
  'use strict';
  const A = App.arabic, Dt = App.dates, G = App.geometry, E = App.engine;

  const MARKS = { 'black-bar': 'Black rectangle', dot: 'Black dot', triangle: 'Triangle', 'fan-lines': 'Hatched cell' };
  const name = e => e.text || ((e.symbols || []).length ? 'Weather symbols without text' : MARKS[e.marker] || 'Cell without text');
  const flag = o => (o.status === 'review' || o.status === 'unclear' ? ' (needs review)' : '');
  const hijriLine = e => `${e.weekday} ${A.toArabicDigits(e.hijriDay)} ${e.hijriMonth} ${A.toArabicDigits(e.hijriYear)} AH`;
  const gregLine = e => (e.gregorian ? Dt.formatGregorian(Dt.parseISO(e.gregorian)) : '');

  function dateLines(ds, e) {
    if (e.category === 'date') return [hijriLine(e), `Corresponds to ${gregLine(e)} (computed, not printed in the original)`];
    if (e.dateFrom) {
      return [`${A.toArabicDigits(e.dateFrom)} – ${A.toArabicDigits(e.dateTo)}`,
        `days ${A.toArabicDigits(e.dayFrom)}–${A.toArabicDigits(e.dayTo)} of the durur year (computed from the introductory text)`];
    }
    if (e.category === 'month' && e.days) return [`${e.text}: ${A.toArabicDigits(e.days)} days`];
    if (!E.hasArea(e)) return [];
    const [s, t] = G.span(e.a1, e.a2);
    if (t - s >= 359) return [];
    if (ds.manifest.kind === 'hijri-wheel') {
      const inside = ds.entries.filter(o => o.category === 'date' && G.angleIn(G.mid(o), e.a1, e.a2)).sort((p, q) => p.dayIndex - q.dayIndex);
      if (!inside.length) return [];
      const f = inside[0], l = inside[inside.length - 1];
      return [`of ${hijriLine(f)} to ${hijriLine(l)}`, `${gregLine(f)} – ${gregLine(l)} (computed)`];
    }
    const from = E.dateAtAngle(ds, t - 0.3), to = E.dateAtAngle(ds, s + 0.3);
    return from && to ? [`${Dt.formatMonthDay(from.month, from.day)} – ${Dt.formatMonthDay(to.month, to.day)} approximately (from the months ring)`] : [];
  }

  function describe(ds, e, angle) {
    const a = angle != null ? angle : G.mid(e);
    const ctx = E.entriesAt(ds, a, ds.layout.contextRings).filter(o => o !== e && o.ring !== e.ring);
    const all = [e].concat(ctx);
    const rn = o => ds.ringNames[o.ring];
    return {
      id: e.id,
      title: name(e),
      ring: rn(e),
      category: E.CATEGORY[e.category] || e.category,
      date: dateLines(ds, e),
      season: all.filter(o => (o.category === 'season' || o.category === 'seasonal-subdivision') && o.text)
        .map(o => (o.category === 'season' ? o.text : `${o.text} (${rn(o)})`) + flag(o)),
      astro: all.filter(o => o.category === 'astronomical' && o.text).map(o => `${rn(o)}: ${o.text}${flag(o)}`),
      climate: all.filter(o => o.category === 'season-event')
        .map(o => [o.text].concat((o.symbols || []).map(k => E.legendText(ds, k))).filter(Boolean).join(' — '))
        .filter(Boolean)
        .concat(all.filter(o => o.climate).map(o => o.climate)),
      agri: all.filter(o => o.agriculture).map(o => o.agriculture),
      notes: [e.note].filter(Boolean),
      status: e.status,
      statusLabel: E.STATUS[e.status] || e.status,
      confidence: e.confidence,
      corrected: e.corrected,
      originalText: e.originalText
    };
  }

  describe.dateLines = dateLines;
  describe.hijriLine = hijriLine;
  describe.gregLine = gregLine;
  describe.entryName = name;
  App.describe = describe;
})(window.App = window.App || {});
