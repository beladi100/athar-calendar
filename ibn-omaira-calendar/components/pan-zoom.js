// Zoom and pan by changing the SVG viewBox: mouse drag, wheel, two-finger pinch and keyboard.
(function (App) {
  'use strict';

  function create(stage, svg) {
    let home = { x: 0, y: 0, w: 100, h: 100 }, vb = { ...home }, dragged = false, anim = 0;
    const set = () => svg.setAttribute('viewBox', `${vb.x} ${vb.y} ${vb.w} ${vb.h}`);

    function toSvg(cx, cy) {
      const m = svg.getScreenCTM();
      if (!m) return { x: 0, y: 0 };
      const p = svg.createSVGPoint();
      p.x = cx; p.y = cy;
      return p.matrixTransform(m.inverse());
    }
    function clamp() {
      vb.x = Math.min(home.x + home.w - vb.w / 2, Math.max(home.x - vb.w / 2, vb.x));
      vb.y = Math.min(home.y + home.h - vb.h / 2, Math.max(home.y - vb.h / 2, vb.y));
    }
    function zoomAt(f, px, py) {
      cancelAnimationFrame(anim);
      const w = Math.min(home.w, Math.max(home.w / 30, vb.w * f));
      if (w >= home.w) { vb = { ...home }; set(); return; }
      const k = w / vb.w;
      if (px === undefined) { px = vb.x + vb.w / 2; py = vb.y + vb.h / 2; }
      vb = { x: px - (px - vb.x) * k, y: py - (py - vb.y) * k, w, h: vb.h * k };
      clamp(); set();
    }
    function animateTo(t) {
      cancelAnimationFrame(anim);
      const s = { ...vb }, t0 = performance.now(), D = 380;
      const step = now => {
        const p = Math.min(1, (now - t0) / D), q = 1 - Math.pow(1 - p, 3);
        vb = { x: s.x + (t.x - s.x) * q, y: s.y + (t.y - s.y) * q, w: s.w + (t.w - s.w) * q, h: s.h + (t.h - s.h) * q };
        set();
        if (p < 1) anim = requestAnimationFrame(step);
      };
      anim = requestAnimationFrame(step);
    }
    function fitTo(b) {
      const ratio = home.h / home.w;
      let w = Math.max(b.w * 2.4, b.h * 2.4 / ratio, home.w / 7);
      w = Math.min(w, home.w);
      const h = w * ratio;
      animateTo({ x: b.x + b.w / 2 - w / 2, y: b.y + b.h / 2 - h / 2, w, h });
    }

    const ptrs = new Map();
    let start = null, lastDist = 0;
    stage.addEventListener('pointerdown', ev => {
      if (ev.button > 0) return;
      ptrs.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
      dragged = false; start = { x: ev.clientX, y: ev.clientY }; lastDist = 0;
      cancelAnimationFrame(anim);
    });
    window.addEventListener('pointermove', ev => {
      const prev = ptrs.get(ev.pointerId);
      if (!prev) return;
      const cur = { x: ev.clientX, y: ev.clientY };
      ptrs.set(ev.pointerId, cur);
      if (ptrs.size === 2) {
        const [a, b] = [...ptrs.values()], d = Math.hypot(a.x - b.x, a.y - b.y);
        const m = toSvg((a.x + b.x) / 2, (a.y + b.y) / 2);
        if (lastDist) zoomAt(lastDist / d, m.x, m.y);
        lastDist = d; dragged = true;
        return;
      }
      if (!dragged && Math.hypot(cur.x - start.x, cur.y - start.y) > 5) dragged = true;
      if (dragged) {
        const p0 = toSvg(prev.x, prev.y), p1 = toSvg(cur.x, cur.y);
        vb.x += p0.x - p1.x; vb.y += p0.y - p1.y;
        clamp(); set();
      }
    });
    const end = ev => {
      if (!ptrs.delete(ev.pointerId)) return;
      lastDist = 0;
      if (!ptrs.size) setTimeout(() => { dragged = false; }, 0);
    };
    window.addEventListener('pointerup', end);
    window.addEventListener('pointercancel', end);
    stage.addEventListener('wheel', ev => {
      ev.preventDefault();
      const p = toSvg(ev.clientX, ev.clientY);
      zoomAt(ev.deltaY < 0 ? 0.85 : 1 / 0.85, p.x, p.y);
    }, { passive: false });
    stage.addEventListener('keydown', ev => {
      const k = ev.key, step = vb.w * 0.08;
      if (k === '+' || k === '=') zoomAt(0.75);
      else if (k === '-') zoomAt(1 / 0.75);
      else if (k === '0') animateTo({ ...home });
      else if (k === 'ArrowLeft') { vb.x -= step; clamp(); set(); }
      else if (k === 'ArrowRight') { vb.x += step; clamp(); set(); }
      else if (k === 'ArrowUp') { vb.y -= step; clamp(); set(); }
      else if (k === 'ArrowDown') { vb.y += step; clamp(); set(); }
      else return;
      ev.preventDefault();
    });

    return {
      setHome(h) { cancelAnimationFrame(anim); home = { ...h }; vb = { ...h }; set(); },
      reset() { animateTo({ ...home }); },
      zoomIn() { zoomAt(0.7); },
      zoomOut() { zoomAt(1 / 0.7); },
      fitTo,
      wasDragged: () => dragged,
      getView: () => ({ ...vb }),
      setView(v) { cancelAnimationFrame(anim); vb = { ...v }; set(); },
      home: () => ({ ...home })
    };
  }

  App.panZoom = { create };
})(window.App = window.App || {});
