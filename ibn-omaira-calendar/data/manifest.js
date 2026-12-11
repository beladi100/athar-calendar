// The calendars the app can open. To add a year (for example 1429), add its data file,
// an empty corrections file and one entry here; it can reuse the 'ibn-omaira-wheel' layout.
window.APP_MANIFEST = {
  defaultId: 'ibn-omaira-1448',
  datasets: [
    {
      id: 'ibn-omaira-1448',
      title: 'تقويم ابن عميرة الزراعي والمناخي',
      short: 'ابن عميرة',
      subtitle: 'نسخة هذه السنة: كل خانة في موضعها من السنة الشمسية (النجوم والفصول كما هي)، وتاريخها الهجري واليوم والتاريخ الميلادي محسوبة بتقويم أم القرى لسنة ١٤٤٨هـ. تبدأ بأول محرم ١٤٤٨هـ (١٦ يونيو ٢٠٢٦م).',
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
      title: 'تقويم ابن عميرة الزراعي والمناخي',
      short: 'ابن عميرة (الأصل)',
      subtitle: 'النسخة الأصلية المطبوعة لسنة ١٤٢٨هـ كما قُرئت من الصورة.',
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
      title: 'تقسيم الدرور',
      short: 'الدرور',
      subtitle: 'حساب عشري يبدأ بطلوع سهيل في ١٥ أغسطس، ويصلح لكل سنة.',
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
