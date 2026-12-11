// Calendar engine: loads a dataset, applies manual corrections, and answers questions about it
// (what is at an angle, which cell is today, search). It never touches the DOM except to load files.
(function (App) {
  'use strict';
  const A = App.arabic, Dt = App.dates, G = App.geometry;

  const STATUS = { clear: 'Clear', review: 'Needs review', unclear: 'Unclear', empty: 'No text', verified: 'Verified' };
  const CATEGORY = {
    title: 'Heading', season: 'Season', 'seasonal-subdivision': 'Seasonal division', 'boundary-date': 'Boundary date',
    astronomical: 'Star / mansion / sign', date: 'Daily date', month: 'Month', durur: 'Durr', 'season-event': 'Season / weather',
    marker: 'Mark', agriculture: 'Farming note', climate: 'Climate note'
  };
  // Fields a correction may override; empty strings are ignored.
  const FIELDS = ['text', 'category', 'note', 'status', 'agriculture', 'climate'];
  const NO_CONTEXT = new Set(['marker', 'boundary-date', 'title']);
  const cache = {};

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = src;
      s.onload = resolve;
      s.onerror = () => reject(new Error('Could not load ' + src));
      document.head.appendChild(s);
    });
  }

  async function load(id) {
    if (cache[id]) return cache[id];
    const m = window.APP_MANIFEST.datasets.find(d => d.id === id);
    if (!m) throw new Error('Unknown calendar: ' + id);
    const base = App.basePath || '';
    if (!(window.APP_DATASETS || {})[id]) await loadScript(base + m.data);
    if (m.corrections && !(window.APP_CORRECTIONS || {})[id]) {
      try { await loadScript(base + m.corrections); } catch (e) { /* no corrections yet */ }
    }
    cache[id] = build(m, window.APP_DATASETS[id], (window.APP_CORRECTIONS || {})[id] || {});
    return cache[id];
  }

  function build(m, raw, corrections) {
    const ds = {
      id: m.id, manifest: m, meta: raw, corrections,
      layout: window.APP_LAYOUTS[m.layout],
      geometry: G.makeGeometry(raw.geometry.boundaries),
      ringNames: {}
    };
    raw.geometry.rings.forEach(r => { ds.ringNames[r.ring] = r.name; });
    ds.entries = raw.entries.map(e => {
      const o = Object.assign({}, e, { source: e, originalText: e.text, corrected: false });
      const c = corrections[e.id];
      if (c) {
        FIELDS.forEach(k => { if (c[k] !== undefined && c[k] !== '') o[k] = c[k]; });
        o.corrected = true;
      }
      return o;
    });
    ds.byId = new Map(ds.entries.map(e => [e.id, e]));
    ds.entries.forEach(e => { e.search = A.normalize(searchText(ds, e)); });
    return ds;
  }

  const legendText = (ds, k) => ((ds.meta.legend || []).find(l => l.key === k) || { text: k }).text;

  function searchText(ds, e) {
    return [
      e.text, e.printed, e.originalText, e.note, e.agriculture, e.climate, e.id,
      e.hijriMonth, e.weekday, e.hijriDay && `${e.hijriDay} ${e.hijriMonth} ${e.hijriYear}`,
      e.gregorian && Dt.formatGregorian(Dt.parseISO(e.gregorian)),
      e.dateFrom, e.dateTo, e.hundredName, (e.lines || []).join(' '),
      CATEGORY[e.category], ds.ringNames[e.ring],
      (e.symbols || []).map(k => legendText(ds, k)).join(' ')
    ].filter(Boolean).join(' | ');
  }

  const hasArea = e => { const [a, b] = G.span(e.a1, e.a2); return b - a > 0.01; };

  function entriesAt(ds, angle, rings) {
    return ds.entries.filter(o => (!rings || rings.includes(o.ring)) && !NO_CONTEXT.has(o.category) && hasArea(o) && G.angleIn(angle, o.a1, o.a2));
  }

  function bboxOf(ds, e) {
    if (hasArea(e)) return ds.geometry.bbox(e.a1, e.a2, e.r1, e.r2);
    const [x, y] = ds.geometry.point(e.a1, e.r1);
    return { x: x - 12, y: y - 12, w: 24, h: 24 };
  }

  // ---- solar wheel (time runs counter-clockwise through the month ring)
  const months = ds => ds.entries.filter(e => e.category === 'month' && e.monthNumber);
  function dateAtAngle(ds, a) {
    const m = months(ds).find(x => G.angleIn(a, x.a1, x.a2));
    if (!m) return null;
    const [s, e] = G.span(m.a1, m.a2);
    let x = G.norm(a); if (x < s) x += 360;
    return { month: m.monthNumber, day: Math.min(m.days, Math.floor((e - x) / (e - s) * m.days) + 1) };
  }
  function angleOfDate(ds, month, day) {
    const m = months(ds).find(x => x.monthNumber === month);
    if (!m) return null;
    const [s, e] = G.span(m.a1, m.a2), d = Math.min(day, m.days);
    return G.norm(e - (d - 0.5) / m.days * (e - s));
  }

  // Which cell represents a given date.
  function findToday(ds, dt) {
    const hijri = Dt.toHijri(dt);
    if (ds.manifest.kind === 'hijri-wheel') {
      const days = ds.entries.filter(e => e.category === 'date' && e.gregorian);
      if (hijri) {
        const exact = days.find(e => e.hijriYear === hijri.year && e.hijriMonthNumber === hijri.month && e.hijriDay === hijri.day);
        if (exact) return { match: 'exact', entry: exact, hijri };
      }
      // Stars and seasons follow the sun, so use the same day of the solar year.
      const md = Dt.toISO(dt).slice(5);
      let entry = days.find(e => e.gregorian.slice(5) === md);
      if (!entry) {
        const doy = Dt.dayOfYear(dt);
        entry = days.reduce((b, e) => { const d = Math.abs(Dt.dayOfYear(Dt.parseISO(e.gregorian)) - doy); return !b || d < b.d ? { e, d } : b; }, null).e;
      }
      return { match: 'solar', entry, hijri };
    }
    const [sm, sd] = (ds.meta.calendar.startMonthDay || '08-15').split('-').map(Number);
    let start = new Date(Date.UTC(dt.getUTCFullYear(), sm - 1, sd));
    if (dt < start) start = new Date(Date.UTC(dt.getUTCFullYear() - 1, sm - 1, sd));
    const day = Dt.diffDays(dt, start) + 1;
    const ranged = ds.entries.filter(e => e.ring === 5 && e.dayFrom);
    const entry = ranged.find(e => day >= e.dayFrom && day <= e.dayTo) || ranged.reduce((b, e) => (!b || e.dayTo > b.dayTo ? e : b), null);
    return { match: 'perennial', entry, hijri, day, angle: angleOfDate(ds, dt.getUTCMonth() + 1, dt.getUTCDate()) };
  }

  function search(list, query) {
    const n = A.normalize(query);
    if (!n) return [];
    const out = [];
    list.forEach(ds => ds.entries.forEach(e => {
      if (!e.search.includes(n)) return;
      const t = A.normalize(e.text || '');
      out.push({ ds, e, score: t === n ? 0 : t.startsWith(n) ? 1 : t.includes(n) ? 2 : 3 });
    }));
    out.sort((p, q) => p.score - q.score || (p.e.category === 'date') - (q.e.category === 'date'));
    return out;
  }

  App.engine = { STATUS, CATEGORY, FIELDS, load, entriesAt, bboxOf, hasArea, dateAtAngle, angleOfDate, findToday, search, legendText };
})(window.App = window.App || {});
