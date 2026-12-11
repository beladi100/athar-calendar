# Athar — التقويم العربي

Open **`التقويم العربي.html`** (Arabic) or **`athar-english.html`** (English) in a browser. See `اقرأني.txt` for the user guide.

## Layout

| Path | What it is |
|---|---|
| `التقويم العربي.html` | Main app (Arabic). Self-contained; embeds the star pages. |
| `athar-english.html` | Generated English build. Do not edit by hand; run `translate\build-english.ps1`. |
| `ibn-omaira-calendar/` | Circular-calendar sub-app, loaded by the main page in an iframe. |
| `ibn-omaira-calendar-en/` | Generated English copy of the sub-app. |
| `pages/` | Sources of the star pages embedded in the app (star clock, star navigation, Omani star navigation). `theme.css` is the shared look; `build.ps1` applies it and re-embeds the pages; `*.offline.html` are its output; `vendor/` holds three.js. |
| `translate/` | English build scripts, `dictionary.tsv`, and `work/` batches. |
| `data/stars/` | Bright-star catalog (HYG subset) and its license. |
| `research/` | Research notes and extracted source text. |
| `THIRD-PARTY-LICENSES.txt` | Licenses for bundled data, fonts and libraries. |

## Look

All pages share the main app's font (embedded Noto "Arabic"), colors (green `#14654e` on paper `#f6f8f5`), and type scale: 18px body, 16px supporting text, 36/25/19px headings, 14px card corners. To change a star page, edit its file in `pages/`, then run:

```powershell
powershell -ExecutionPolicy Bypass -File pages\build.ps1
powershell -ExecutionPolicy Bypass -File translate\build-english.ps1
```

## Speed and browser cache

On the first visit the app decodes the 231k-city list and keeps it in the browser's IndexedDB (`athar-cache`). Later visits read it from there instead of decoding again. Changing the embedded city data invalidates the cache automatically. Settings and favorites are kept in localStorage as before.

## Keep together

The main pages and the two `ibn-omaira-calendar*` folders must stay side by side at the root: the pages link to them by relative path. `translate/` must also stay at the root (its scripts use the parent folder as the project root).

`ibn-omaira-calendar\tools\add-to-site.ps1` writes a `.before-calendars.html` backup next to the main page; delete it once you've checked the result.
