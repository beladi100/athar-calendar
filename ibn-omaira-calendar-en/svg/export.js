// Saves the digital wheel as a standalone vector SVG file.
(function (App) {
  'use strict';
  const XLINK = 'http://www.w3.org/1999/xlink';

  async function toDataURL(url) {
    const r = await fetch(url);
    if (!r.ok) throw new Error(String(r.status));
    const blob = await r.blob();
    return new Promise((resolve, reject) => {
      const fr = new FileReader();
      fr.onload = () => resolve(fr.result);
      fr.onerror = reject;
      fr.readAsDataURL(blob);
    });
  }

  async function downloadSVG(r) {
    const ds = r.ds, vb = ds.layout.viewBox, svg = r.host.cloneNode(true);
    svg.setAttribute('xmlns', App.dom.NS);
    svg.setAttribute('xmlns:xlink', XLINK);
    svg.setAttribute('viewBox', vb.join(' '));
    svg.setAttribute('width', vb[2] * 2);
    svg.setAttribute('height', vb[3] * 2);
    svg.removeAttribute('class');
    svg.removeAttribute('style');
    svg.querySelectorAll('.orig').forEach(n => n.remove());
    svg.querySelectorAll('.sel,.today,.flag-review,.flag-unclear').forEach(n => n.classList.remove('sel', 'today', 'flag-review', 'flag-unclear'));
    svg.querySelector('.digital').setAttribute('opacity', 1);
    const title = document.createElementNS(App.dom.NS, 'title');
    title.textContent = `${ds.manifest.title} — Digital version`;
    svg.insertBefore(title, svg.firstChild);

    // The legend icons crop the source image; embed it once so the file stands alone.
    let embedded = true;
    const img = svg.querySelector('defs image');
    if (img && !svg.querySelector('.icon')) img.remove();
    else if (img) {
      try {
        const url = await toDataURL(img.getAttribute('href'));
        img.setAttribute('href', url);
        img.setAttributeNS(XLINK, 'xlink:href', url);
      } catch (e) {
        svg.querySelectorAll('.icon').forEach(n => n.remove());
        img.remove();
        embedded = false;
      }
    }
    svg.querySelectorAll('use').forEach(u => u.setAttributeNS(XLINK, 'xlink:href', u.getAttribute('href')));

    const text = '<?xml version="1.0" encoding="UTF-8"?>\n' + new XMLSerializer().serializeToString(svg);
    App.dom.download(`${ds.id}.svg`, text, 'image/svg+xml');
    return { embedded };
  }

  App.exporter = { downloadSVG };
})(window.App = window.App || {});
