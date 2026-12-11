// Arabic search box over every loaded calendar, with keyboard navigation.
(function (App) {
  'use strict';
  const { el, clear } = App.dom;
  const A = App.arabic, MAX = 60;

  function create(input, list, opt) {
    let items = [], active = -1, timer = 0;

    function close() { list.hidden = true; input.setAttribute('aria-expanded', 'false'); active = -1; }
    function mark() {
      [...list.querySelectorAll('[role=option]')].forEach((li, i) => li.setAttribute('aria-selected', i === active));
      const cur = list.querySelector('[aria-selected=true]');
      if (cur) cur.scrollIntoView({ block: 'nearest' });
    }
    function choose(i) { const r = items[i]; if (!r) return; close(); input.blur(); opt.onPick(r.ds, r.e); }

    function run() {
      const q = input.value.trim(), n = A.normalize(q);
      if (!n || (n.length < 2 && !/\d/.test(n))) { close(); return; }
      const res = App.engine.search(opt.datasets(), q);
      items = res.slice(0, MAX); active = -1;
      clear(list);
      if (!items.length) el('li', { class: 'empty' }, list, 'No results');
      else if (res.length > MAX) el('li', { class: 'empty' }, list, `First ${A.toArabicDigits(MAX)} of ${A.toArabicDigits(res.length)} results; type a more specific word.`);
      items.forEach((r, i) => {
        const li = el('li', { role: 'option', id: 'opt-' + i }, list);
        el('span', { class: 'main' }, li, A.toArabicDigits(App.describe.entryName(r.e)));
        const date = App.describe.dateLines(r.ds, r.e)[0];
        el('span', { class: 'sub' }, li, [r.ds.manifest.short, r.ds.ringNames[r.e.ring], date].filter(Boolean).join(' · '));
        li.addEventListener('mousedown', ev => { ev.preventDefault(); choose(i); });
      });
      list.hidden = false;
      input.setAttribute('aria-expanded', 'true');
    }

    input.setAttribute('role', 'combobox');
    input.setAttribute('aria-controls', list.id);
    input.setAttribute('aria-expanded', 'false');
    input.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(run, 120); });
    input.addEventListener('focus', () => { if (input.value.trim()) run(); });
    input.addEventListener('blur', () => setTimeout(close, 150));
    input.addEventListener('keydown', ev => {
      if (ev.key === 'ArrowDown' || ev.key === 'ArrowUp') {
        if (list.hidden) run();
        if (!items.length) return;
        active = (active + (ev.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
        mark(); ev.preventDefault();
      } else if (ev.key === 'Enter') { if (items.length) { choose(active >= 0 ? active : 0); ev.preventDefault(); } }
      else if (ev.key === 'Escape') close();
    });
  }

  App.searchBox = { create };
})(window.App = window.App || {});
