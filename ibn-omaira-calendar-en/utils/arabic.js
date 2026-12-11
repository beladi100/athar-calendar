// Arabic text helpers: digit conversion and search normalisation.
(function (App) {
  'use strict';
  const AR = '0123456789', FA = '0123456789';

  const toArabicDigits = s => String(s == null ? '' : s).replace(/[0-9]/g, d => AR[d]);
  const toLatinDigits = s => String(s == null ? '' : s)
    .replace(/[٠-٩]/g, d => AR.indexOf(d))
    .replace(/[۰-۹]/g, d => FA.indexOf(d));

  // Folds the spelling variants people type differently so «Leo” finds «Leo” and 20 finds 20.
  function normalize(s) {
    return toLatinDigits(s)
      .replace(/[ً-ٰٟـ]/g, '')
      .replace(/[أإآٱ]/g, 'ا')
      .replace(/ى/g, 'ي')
      .replace(/ة/g, 'ه')
      .replace(/ؤ/g, 'و')
      .replace(/ئ/g, 'ي')
      .toLowerCase()
      .replace(/\s+/g, ' ')
      .trim();
  }

  App.arabic = { toArabicDigits, toLatinDigits, normalize };
})(window.App = window.App || {});
