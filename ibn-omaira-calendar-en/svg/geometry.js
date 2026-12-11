// Wheel geometry. Angles are degrees clockwise from 12 o'clock; radii are logical ring radii.
// The scanned sheets are not perfect circles, so each ring line is a measured ellipse and
// positions between two lines are interpolated.
(function (App) {
  'use strict';

  const norm = a => ((a % 360) + 360) % 360;
  // [start, end] with end >= start; a wrapping sector (end < start) gets end + 360.
  function span(a1, a2) { let b = a2; if (b < a1) b += 360; return [a1, b]; }
  const mid = e => { const [a, b] = span(e.a1, e.a2); return norm((a + b) / 2); };
  function angleIn(a, a1, a2) {
    const [s, e] = span(a1, a2);
    if (e - s >= 360) return true;
    const x = norm(a), s0 = norm(s), e0 = s0 + (e - s);
    return (x >= s0 && x < e0) || (x + 360 >= s0 && x + 360 < e0);
  }

  function makeGeometry(boundaries) {
    const B = boundaries.slice().sort((p, q) => p.r - q.r);
    function ellipseAt(r) {
      if (r <= B[0].r) { const k = r / B[0].r; return { cx: B[0].cx, cy: B[0].cy, rx: B[0].rx * k, ry: B[0].ry * k }; }
      let i = B.findIndex(b => b.r >= r);
      if (i < 0) i = B.length - 1;
      const p = B[i - 1], q = B[i], k = (r - p.r) / (q.r - p.r), mix = n => p[n] + (q[n] - p[n]) * k;
      return { cx: mix('cx'), cy: mix('cy'), rx: mix('rx'), ry: mix('ry') };
    }
    function point(a, r) {
      const t = a * Math.PI / 180, e = ellipseAt(r);
      return [e.cx + Math.sin(t) * e.rx, e.cy - Math.cos(t) * e.ry];
    }
    function sectorPoints(a1, a2, r1, r2) {
      const [s, e] = span(a1, a2), n = Math.max(2, Math.ceil((e - s) / 1.5)), pts = [];
      for (let i = 0; i <= n; i++) pts.push(point(s + (e - s) * i / n, r2));
      for (let i = n; i >= 0; i--) pts.push(point(s + (e - s) * i / n, r1));
      return pts;
    }
    const sectorPath = (a1, a2, r1, r2) =>
      'M' + sectorPoints(a1, a2, r1, r2).map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L') + 'Z';
    function bbox(a1, a2, r1, r2) {
      const pts = sectorPoints(a1, a2, r1, r2), xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
      const x = Math.min(...xs), y = Math.min(...ys);
      return { x, y, w: Math.max(...xs) - x, h: Math.max(...ys) - y };
    }
    return { ellipseAt, point, sectorPoints, sectorPath, bbox };
  }

  App.geometry = { norm, span, mid, angleIn, makeGeometry };
})(window.App = window.App || {});
