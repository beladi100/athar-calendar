// Visual layouts: how each kind of wheel is painted. The text lives in the data files;
// this file only holds colours, label directions and sizes, so a new year can reuse a layout.
//
// Layers paint in order. An entry is drawn by the first layer whose ring/section/category match.
//   fill:  '#hex' | 'entry' (entry.fill, else fallback) | 'season' (colour of the ring-1 quarter, lightened) | 'gradient'
//   label: 'tangent' (along the arc) | 'radial' (along the radius) | 'lines' (stacked lines) | 'event' (text + legend icons)
//   draw:  'label' draws only the label, no clickable sector
//   fit:   false keeps the size instead of shrinking it to the cell
window.APP_LAYOUTS = {
  'ibn-omaira-wheel': {
    viewBox: [0, 0, 1031, 1053],
    contextRings: [2, 3, 4],
    layers: [
      { shape: 'circle', cx: 510.4, cy: 528.5, r: 520, fill: '#efd24f' },
      { ring: 6, fill: '#fbf8e4', label: 'tangent', size: 19, weight: 700 },
      { ring: 5, fill: '#f6e9f3', label: 'radial', size: 11 },
      { ring: 4, category: 'astronomical', fill: 'entry', fallback: '#eef4d9', label: 'radial', size: 15, weight: 700 },
      { ring: 3, fill: 'entry', label: 'tangent', size: 17, weight: 700 },
      { ring: 2, section: 'seasons', fill: '#f4f6df', label: 'tangent', size: 22, weight: 700 },
      { ring: 2, section: 'season-boundary', draw: 'label', label: 'radial', size: 7, fit: false },
      { ring: 1, fill: 'gradient', label: 'lines', offsets: [-40, -9, 22, 46], sizes: [21, 31, 15, 22], weight: 700 }
    ]
  },
  'durur-wheel': {
    viewBox: [62, 14, 852, 852],
    contextRings: [1, 2, 3, 5, 9],
    layers: [
      { band: [346, 419], fill: '#fbfaf3' },
      { ring: 9, section: 'events', fill: 'season', lighten: 0.72, label: 'event' },
      { ring: 9, section: 'strip', fill: 'season', lighten: 0.6, label: 'tangent', size: 7, fit: false },
      { band: [334.5, 346], fill: '#f6f1e2' },
      { ring: 7, category: 'month', fill: 'season', lighten: 0.45, label: 'tangent', size: 14, weight: 700 },
      { band: [287, 296], fill: '#f6f1e2' },
      { ring: 5, fill: 'season', lighten: 0.25, label: 'radial', size: 12, weight: 600 },
      { band: [180, 200], fill: '#8a6a48' },
      { ring: 3, fill: 'season', lighten: 0.2, label: 'tangent', size: 7.5, weight: 600 },
      { ring: 2, category: 'astronomical', fill: 'season', label: 'radial', size: 15, weight: 700 },
      { ring: 1, fill: 'entry', label: 'lines', at: 48, offsets: [-13, 15], size: 17, weight: 700 }
    ]
  }
};
