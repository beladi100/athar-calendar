// The calendars the app can open. To add a year (for example 1429), add its data file,
// an empty corrections file and one entry here; it can reuse the 'ibn-omaira-wheel' layout.
window.APP_MANIFEST = {
  defaultId: 'ibn-omaira-1448',
  datasets: [
    {
      id: 'ibn-omaira-1448',
      title: 'Ibn Omaira agricultural and climate calendar',
      short: 'Ibn Omaira',
      subtitle: 'This year’s edition: each cell in its place in the solar year (stars and seasons as they are), with its Hijri date, weekday and Gregorian date computed by the Umm al-Qura calendar for 1448 AH. It begins on 1 Muharram 1448 AH (16 June 2026).',
      kind: 'hijri-wheel',
      layout: 'ibn-omaira-wheel',
      data: 'data/calendar-data-1448.js',
      json: 'data/calendar-data-1448.json',
      corrections: 'data/corrections/ibn-omaira-1448.js',
      report: 'docs/OCR-REVIEW-REPORT.md',
      image: 'assets/original-calendar.webp',
      imageSize: [1031, 1053]
    },
    {
      id: 'ibn-omaira-1428',
      title: 'Ibn Omaira agricultural and climate calendar',
      short: 'Ibn Omaira (original)',
      subtitle: 'The original printed edition for 1428 AH, as read from the image.',
      kind: 'hijri-wheel',
      layout: 'ibn-omaira-wheel',
      data: 'data/calendar-data.js',
      json: 'data/calendar-data.json',
      corrections: 'data/corrections/ibn-omaira-1428.js',
      report: 'docs/OCR-REVIEW-REPORT.md',
      image: 'assets/original-calendar.webp',
      imageSize: [1031, 1053]
    },
    {
      id: 'durur',
      title: 'Durur division',
      short: 'Durur',
      subtitle: 'A reckoning in tens that begins with the rising of Suhail on 15 August, valid for every year.',
      kind: 'solar-wheel',
      layout: 'durur-wheel',
      data: 'data/durur-data.js',
      json: 'data/durur-data.json',
      corrections: 'data/corrections/durur.js',
      report: 'docs/DURUR-REVIEW-REPORT.md',
      image: 'assets/durur-reference.webp',
      imageSize: [978, 1249]
    }
  ]
};
