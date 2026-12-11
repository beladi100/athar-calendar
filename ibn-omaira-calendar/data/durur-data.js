(window.APP_DATASETS = window.APP_DATASETS || {})['durur'] = {
    "id":  "durur",
    "kind":  "solar-wheel",
    "calendar":  {
                     "name":  "تقسيم الدرور",
                     "type":  "حساب فلكي موسمي",
                     "region":  "منطقة الخليج العربي (كما ورد في النص)",
                     "startMonthDay":  "08-15",
                     "schemaVersion":  1,
                     "status":  "structure-approved",
                     "direction":  "يجري الزمن عكس عقارب الساعة على هذه الدائرة"
                 },
    "source":  {
                   "image":  "assets/durur-reference.png",
                   "originalBytes":  "assets/durur-reference.webp",
                   "widthPx":  978,
                   "heightPx":  1249,
                   "method":  "قراءة بصرية لمقاطع مكبّرة ومفرودة قطبياً؛ لم يُستخدم محرك OCR.",
                   "confidenceMeaning":  "تقدير القارئ وليس قياساً إحصائياً."
               },
    "description":  {
                        "text":  "الدرور هو حساب فلكي قديم في منطقة الخليج العربي، يعتمد إلى حساب أيام السنة في شكل عشري يقسمها إلى (٣٦) قسماً، والقسم الواحد يتكون من عشرة أيام يعرف بـ «الدر»، ويبدأ هذا الحساب بطلوع نجم سهيل عند الفجر في منتصف شهر أغسطس من كل عام في (٨/١٥)، ويعرف كل در بالمجموعة العشرية التي ينتمي إليها، فيقال: (العشر والعشرين والثلاثين .. هكذا إلى المائة، ثم تبدأ المائة الثانية) (العشر والعشرين والثلاثين .. إلخ) ... ولقدم الذاكرة الشعبية، وبالتجربة والملاحظة فقد سجلت لنا ما يرتبط بهذا النظام من تغيرات في مظاهرات الطبيعة والحياة. والتقويم أعلاه يجمع الشهور الأجنبية وما يقابلها من الدرور والطوالع والأبراج وضمن أي فصول السنة تقع، بالإضافة إلى رموز تشير إلى المواسم ومظاهر الطقس وتقلبات الجو، بحيث يستطيع القارئ أن يتعرف عليها جميعاً بسهولة ويسر.",
                        "confidence":  0.9,
                        "note":  "منقول من الإطار أسفل الصورة. كلمة «مظاهرات» كما طُبعت."
                    },
    "legend":  [
                   {
                       "key":  "light-rain",
                       "text":  "أمطار خفيفة",
                       "src":  [
                                   763,
                                   1118,
                                   36,
                                   30
                               ]
                   },
                   {
                       "key":  "rain",
                       "text":  "أمطار",
                       "src":  [
                                   770,
                                   1167,
                                   30,
                                   35
                               ]
                   },
                   {
                       "key":  "peak-rain",
                       "text":  "ذروة موسم الأمطار",
                       "src":  [
                                   616,
                                   1116,
                                   24,
                                   32
                               ]
                   },
                   {
                       "key":  "light-continuous-rain",
                       "text":  "أمطار خفيفة ومستمرة",
                       "src":  [
                                   617,
                                   1166,
                                   32,
                                   36
                               ]
                   },
                   {
                       "key":  "warm",
                       "text":  "الجو دافئ",
                       "src":  [
                                   470,
                                   1120,
                                   44,
                                   36
                               ]
                   },
                   {
                       "key":  "small-storm",
                       "text":  "عاصفة صغيرة",
                       "src":  [
                                   478,
                                   1158,
                                   28,
                                   44
                               ]
                   },
                   {
                       "key":  "strong-storm",
                       "text":  "عاصفة قوية والرياح غير متوقعة وغير منتظمة الاتجاه",
                       "src":  [
                                   328,
                                   1118,
                                   46,
                                   40
                               ]
                   },
                   {
                       "key":  "severe-cold",
                       "text":  "برد شديد",
                       "src":  [
                                   338,
                                   1158,
                                   26,
                                   44
                               ]
                   },
                   {
                       "key":  "nw-wind-moderate",
                       "text":  "رياح شمالية غربية متوسطة السرعة",
                       "src":  [
                                   159,
                                   1123,
                                   44,
                                   20
                               ]
                   },
                   {
                       "key":  "n-wind-strong",
                       "text":  "رياح شمالية قوية",
                       "src":  [
                                   160,
                                   1170,
                                   50,
                                   16
                               ]
                   }
               ],
    "geometry":  {
                     "angleConvention":  "درجات باتجاه عقارب الساعة من الساعة 12",
                     "units":  "بكسل الصورة",
                     "center":  {
                                    "cx":  488,
                                    "cy":  439.5
                                },
                     "rings":  [
                                   {
                                       "ring":  1,
                                       "name":  "الفصول",
                                       "r1":  0,
                                       "r2":  87
                                   },
                                   {
                                       "ring":  2,
                                       "name":  "الأبراج",
                                       "r1":  87,
                                       "r2":  150
                                   },
                                   {
                                       "ring":  3,
                                       "name":  "المنازل/الطوالع",
                                       "r1":  150,
                                       "r2":  180
                                   },
                                   {
                                       "ring":  4,
                                       "name":  "مقياس مخطط",
                                       "r1":  180,
                                       "r2":  200
                                   },
                                   {
                                       "ring":  5,
                                       "name":  "الدرور",
                                       "r1":  200,
                                       "r2":  287
                                   },
                                   {
                                       "ring":  6,
                                       "name":  "مقياس الأيام",
                                       "r1":  287,
                                       "r2":  296
                                   },
                                   {
                                       "ring":  7,
                                       "name":  "الشهور الميلادية",
                                       "r1":  296,
                                       "r2":  334.5
                                   },
                                   {
                                       "ring":  8,
                                       "name":  "مقياس الأيام",
                                       "r1":  334.5,
                                       "r2":  346
                                   },
                                   {
                                       "ring":  9,
                                       "name":  "المواسم والرموز",
                                       "r1":  346,
                                       "r2":  419
                                   }
                               ],
                     "boundaries":  [
                                        {
                                            "r":  87,
                                            "cx":  490.1,
                                            "cy":  438.2,
                                            "rx":  86.2,
                                            "ry":  86.9,
                                            "rms":  1.11
                                        },
                                        {
                                            "r":  150,
                                            "cx":  489.1,
                                            "cy":  438.7,
                                            "rx":  148.3,
                                            "ry":  152.5,
                                            "rms":  1.08
                                        },
                                        {
                                            "r":  200,
                                            "cx":  489,
                                            "cy":  439.2,
                                            "rx":  196.7,
                                            "ry":  202.7,
                                            "rms":  1.15
                                        },
                                        {
                                            "r":  287,
                                            "cx":  487.7,
                                            "cy":  438.3,
                                            "rx":  287.1,
                                            "ry":  287,
                                            "rms":  1.25
                                        },
                                        {
                                            "r":  296,
                                            "cx":  487.5,
                                            "cy":  439.1,
                                            "rx":  294.3,
                                            "ry":  298.5,
                                            "rms":  1.43
                                        },
                                        {
                                            "r":  334.5,
                                            "cx":  486.8,
                                            "cy":  439.2,
                                            "rx":  334.6,
                                            "ry":  334.3,
                                            "rms":  1.42
                                        },
                                        {
                                            "r":  346,
                                            "cx":  487.9,
                                            "cy":  439.7,
                                            "rx":  343.4,
                                            "ry":  348,
                                            "rms":  1.61
                                        },
                                        {
                                            "r":  419,
                                            "cx":  487.3,
                                            "cy":  440.5,
                                            "rx":  416.5,
                                            "ry":  421.2,
                                            "rms":  1.27
                                        }
                                    ]
                 },
    "absentFromImage":  [
                            "السنة",
                            "التاريخ الهجري",
                            "تواريخ الطوالع والأبراج",
                            "معنى المثلثات",
                            "حدود أيام كل علامة طقس"
                        ],
  "validation": [
    {"name":"عدد الدرور = 36","ok":true,"detail":"36"},
    {"name":"الدرور + الخانة الفارغة تغطي الدائرة دون فجوة","ok":true,"detail":"37 خطاً"},
    {"name":"أطوال الشهور = 365 يوماً","ok":true,"detail":"365"},
    {"name":"مواضع الدرور المحسوبة من النص تطابق حلقة الشهور المقيسة","ok":true,"detail":"أقصى فرق 1.6° ومتوسطه 1.0° (الدرجة ≈ يوم)"},
    {"name":"عدد المنازل = 28 وعدد الأبراج = 12","ok":true,"detail":"28 / 12"}
  ],
  "entries": [
    {"id":"D1-Q1","ring":1,"section":"seasons","sector":1,"a1":272.2,"a2":2.5,"r1":0,"r2":87,"text":"القيظ / الصيف","lines":["القيظ","الصيف"],"category":"season","confidence":0.97,"status":"clear","fill":"#f2b37b","note":"سطران مطبوعان في الربع. لا تشرح الصورة الفرق بين السطرين."},
    {"id":"D1-Q2","ring":1,"section":"seasons","sector":2,"a1":2.5,"a2":89.6,"r1":0,"r2":87,"text":"الصيف / الربيع","lines":["الصيف","الربيع"],"category":"season","confidence":0.97,"status":"clear","fill":"#acd38f","note":"سطران مطبوعان في الربع. لا تشرح الصورة الفرق بين السطرين."},
    {"id":"D1-Q3","ring":1,"section":"seasons","sector":3,"a1":89.6,"a2":178.5,"r1":0,"r2":87,"text":"الشتاء / الشتاء","lines":["الشتاء","الشتاء"],"category":"season","confidence":0.97,"status":"clear","fill":"#b9cfe9","note":"سطران مطبوعان في الربع. لا تشرح الصورة الفرق بين السطرين."},
    {"id":"D1-Q4","ring":1,"section":"seasons","sector":4,"a1":178.5,"a2":272.2,"r1":0,"r2":87,"text":"الإصفري / الخريف","lines":["الإصفري","الخريف"],"category":"season","confidence":0.97,"status":"clear","fill":"#f2e48e","note":"سطران مطبوعان في الربع. لا تشرح الصورة الفرق بين السطرين."},
    {"id":"D2-Z01","ring":2,"section":"zodiac","sector":1,"a1":60.2,"a2":90.6,"r1":87,"r2":150,"text":"الحمل","category":"astronomical","confidence":0.95,"status":"clear"},
    {"id":"D2-Z02","ring":2,"section":"zodiac","sector":2,"a1":30.2,"a2":60.2,"r1":87,"r2":150,"text":"الثور","category":"astronomical","confidence":0.95,"status":"clear"},
    {"id":"D2-Z03","ring":2,"section":"zodiac","sector":3,"a1":1.8,"a2":30.2,"r1":87,"r2":150,"text":"الجوزاء","category":"astronomical","confidence":0.95,"status":"clear"},
    {"id":"D2-Z04","ring":2,"section":"zodiac","sector":4,"a1":333.4,"a2":1.8,"r1":87,"r2":150,"text":"السرطان","category":"astronomical","confidence":0.95,"status":"clear"},
    {"id":"D2-Z05","ring":2,"section":"zodiac","sector":5,"a1":303.4,"a2":333.4,"r1":87,"r2":150,"text":"الأسد","category":"astronomical","confidence":0.95,"status":"clear"},
    {"id":"D2-Z06","ring":2,"section":"zodiac","sector":6,"a1":272,"a2":303.4,"r1":87,"r2":150,"text":"السنبلة","category":"astronomical","confidence":0.95,"status":"clear"},
    {"id":"D2-Z07","ring":2,"section":"zodiac","sector":7,"a1":239.8,"a2":272,"r1":87,"r2":150,"text":"الميزان","category":"astronomical","confidence":0.95,"status":"clear"},
    {"id":"D2-Z08","ring":2,"section":"zodiac","sector":8,"a1":207.8,"a2":239.8,"r1":87,"r2":150,"text":"العقرب","category":"astronomical","confidence":0.95,"status":"clear"},
    {"id":"D2-Z09","ring":2,"section":"zodiac","sector":9,"a1":178,"a2":207.8,"r1":87,"r2":150,"text":"القوس","category":"astronomical","confidence":0.95,"status":"clear"},
    {"id":"D2-Z10","ring":2,"section":"zodiac","sector":10,"a1":149.2,"a2":178,"r1":87,"r2":150,"text":"الجدي","category":"astronomical","confidence":0.95,"status":"clear"},
    {"id":"D2-Z11","ring":2,"section":"zodiac","sector":11,"a1":120,"a2":149.2,"r1":87,"r2":150,"text":"الدلو","category":"astronomical","confidence":0.95,"status":"clear"},
    {"id":"D2-Z12","ring":2,"section":"zodiac","sector":12,"a1":90.6,"a2":120,"r1":87,"r2":150,"text":"الحوت","category":"astronomical","confidence":0.95,"status":"clear"},
    {"id":"D2-MK1","ring":2,"section":"marker","sector":null,"a1":89.6,"a2":89.6,"r1":87,"r2":110,"text":null,"category":"marker","marker":"triangle","confidence":0.9,"status":"clear","note":"مثلث مطبوع عند حد الحمل والحوت. معناه غير مذكور في الصورة."},
    {"id":"D3-M01","ring":3,"section":"mansions","sector":1,"a1":1.3,"a2":13.3,"r1":150,"r2":180,"text":"الثريا","printed":null,"category":"astronomical","confidence":0.75,"status":"review","note":"النص المطبوع صغير جداً؛ قُرئ بمساعدة الترتيب المعروف للمنازل."},
    {"id":"D3-M02","ring":3,"section":"mansions","sector":2,"a1":349.2,"a2":1.3,"r1":150,"r2":180,"text":"الدبران","printed":null,"category":"astronomical","confidence":0.75,"status":"review","note":"النص المطبوع صغير جداً؛ قُرئ بمساعدة الترتيب المعروف للمنازل."},
    {"id":"D3-M03","ring":3,"section":"mansions","sector":3,"a1":337,"a2":349.2,"r1":150,"r2":180,"text":"الهقعة","printed":null,"category":"astronomical","confidence":0.75,"status":"review","note":"النص المطبوع صغير جداً؛ قُرئ بمساعدة الترتيب المعروف للمنازل."},
    {"id":"D3-M04","ring":3,"section":"mansions","sector":4,"a1":324.5,"a2":337,"r1":150,"r2":180,"text":"الهنعة","printed":null,"category":"astronomical","confidence":0.75,"status":"review","note":"النص المطبوع صغير جداً؛ قُرئ بمساعدة الترتيب المعروف للمنازل."},
    {"id":"D3-M05","ring":3,"section":"mansions","sector":5,"a1":311.6,"a2":324.5,"r1":150,"r2":180,"text":"الذراع","printed":null,"category":"astronomical","confidence":0.75,"status":"review","note":"النص المطبوع صغير جداً؛ قُرئ بمساعدة الترتيب المعروف للمنازل."},
    {"id":"D3-M06","ring":3,"section":"mansions","sector":6,"a1":298.4,"a2":311.6,"r1":150,"r2":180,"text":"النثرة","printed":null,"category":"astronomical","confidence":0.75,"status":"review","note":"النص المطبوع صغير جداً؛ قُرئ بمساعدة الترتيب المعروف للمنازل."},
    {"id":"D3-M07","ring":3,"section":"mansions","sector":7,"a1":285.2,"a2":298.4,"r1":150,"r2":180,"text":"الطرف","printed":null,"category":"astronomical","confidence":0.75,"status":"review","note":"النص المطبوع صغير جداً؛ قُرئ بمساعدة الترتيب المعروف للمنازل."},
    {"id":"D3-M08","ring":3,"section":"mansions","sector":8,"a1":271.8,"a2":285.2,"r1":150,"r2":180,"text":"الجبهة","printed":null,"category":"astronomical","confidence":0.75,"status":"review","note":"النص المطبوع صغير جداً؛ قُرئ بمساعدة الترتيب المعروف للمنازل."},
    {"id":"D3-M09","ring":3,"section":"mansions","sector":9,"a1":258.4,"a2":271.8,"r1":150,"r2":180,"text":"الزبرة","printed":null,"category":"astronomical","confidence":0.75,"status":"review","note":"النص المطبوع صغير جداً؛ قُرئ بمساعدة الترتيب المعروف للمنازل."},
    {"id":"D3-M10","ring":3,"section":"mansions","sector":10,"a1":244.6,"a2":258.4,"r1":150,"r2":180,"text":"الصرفة","printed":null,"category":"astronomical","confidence":0.75,"status":"review","note":"النص المطبوع صغير جداً؛ قُرئ بمساعدة الترتيب المعروف للمنازل."},
    {"id":"D3-M11","ring":3,"section":"mansions","sector":11,"a1":230.8,"a2":244.6,"r1":150,"r2":180,"text":"العواء","printed":null,"category":"astronomical","confidence":0.75,"status":"review","note":"النص المطبوع صغير جداً؛ قُرئ بمساعدة الترتيب المعروف للمنازل."},
    {"id":"D3-M12","ring":3,"section":"mansions","sector":12,"a1":217.2,"a2":230.8,"r1":150,"r2":180,"text":"السماك","printed":null,"category":"astronomical","confidence":0.75,"status":"review","note":"النص المطبوع صغير جداً؛ قُرئ بمساعدة الترتيب المعروف للمنازل."},
    {"id":"D3-M13","ring":3,"section":"mansions","sector":13,"a1":204,"a2":217.2,"r1":150,"r2":180,"text":"الغفر","printed":null,"category":"astronomical","confidence":0.75,"status":"review","note":"النص المطبوع صغير جداً؛ قُرئ بمساعدة الترتيب المعروف للمنازل."},
    {"id":"D3-M14","ring":3,"section":"mansions","sector":14,"a1":191.1,"a2":204,"r1":150,"r2":180,"text":"الزبانا","printed":null,"category":"astronomical","confidence":0.75,"status":"review","note":"النص المطبوع صغير جداً؛ قُرئ بمساعدة الترتيب المعروف للمنازل."},
    {"id":"D3-M15","ring":3,"section":"mansions","sector":15,"a1":178.6,"a2":191.1,"r1":150,"r2":180,"text":"الإكليل","printed":null,"category":"astronomical","confidence":0.75,"status":"review","note":"النص المطبوع صغير جداً؛ قُرئ بمساعدة الترتيب المعروف للمنازل."},
    {"id":"D3-M16","ring":3,"section":"mansions","sector":16,"a1":166.2,"a2":178.6,"r1":150,"r2":180,"text":"القلب","printed":null,"category":"astronomical","confidence":0.75,"status":"review","note":"النص المطبوع صغير جداً؛ قُرئ بمساعدة الترتيب المعروف للمنازل."},
    {"id":"D3-M17","ring":3,"section":"mansions","sector":17,"a1":153.7,"a2":166.2,"r1":150,"r2":180,"text":"الشولة","printed":null,"category":"astronomical","confidence":0.75,"status":"review","note":"النص المطبوع صغير جداً؛ قُرئ بمساعدة الترتيب المعروف للمنازل."},
    {"id":"D3-M18","ring":3,"section":"mansions","sector":18,"a1":141.5,"a2":153.7,"r1":150,"r2":180,"text":"النعائم","printed":null,"category":"astronomical","confidence":0.75,"status":"review","note":"النص المطبوع صغير جداً؛ قُرئ بمساعدة الترتيب المعروف للمنازل."},
    {"id":"D3-M19","ring":3,"section":"mansions","sector":19,"a1":129.1,"a2":141.5,"r1":150,"r2":180,"text":"البلدة","printed":null,"category":"astronomical","confidence":0.75,"status":"review","note":"النص المطبوع صغير جداً؛ قُرئ بمساعدة الترتيب المعروف للمنازل."},
    {"id":"D3-M20","ring":3,"section":"mansions","sector":20,"a1":116.5,"a2":129.1,"r1":150,"r2":180,"text":"سعد الذابح","printed":"الذابح","category":"astronomical","confidence":0.75,"status":"review","note":"النص المطبوع صغير جداً؛ قُرئ بمساعدة الترتيب المعروف للمنازل. المطبوع: «الذابح»."},
    {"id":"D3-M21","ring":3,"section":"mansions","sector":21,"a1":103.8,"a2":116.5,"r1":150,"r2":180,"text":"سعد بلع","printed":"بلع","category":"astronomical","confidence":0.75,"status":"review","note":"النص المطبوع صغير جداً؛ قُرئ بمساعدة الترتيب المعروف للمنازل. المطبوع: «بلع»."},
    {"id":"D3-M22","ring":3,"section":"mansions","sector":22,"a1":90.9,"a2":103.8,"r1":150,"r2":180,"text":"سعد السعود","printed":"سعود","category":"astronomical","confidence":0.75,"status":"review","note":"النص المطبوع صغير جداً؛ قُرئ بمساعدة الترتيب المعروف للمنازل. المطبوع: «سعود»."},
    {"id":"D3-M23","ring":3,"section":"mansions","sector":23,"a1":77.8,"a2":90.9,"r1":150,"r2":180,"text":"سعد الأخبية","printed":"الأخبية","category":"astronomical","confidence":0.75,"status":"review","note":"النص المطبوع صغير جداً؛ قُرئ بمساعدة الترتيب المعروف للمنازل. المطبوع: «الأخبية»."},
    {"id":"D3-M24","ring":3,"section":"mansions","sector":24,"a1":64.4,"a2":77.8,"r1":150,"r2":180,"text":"المقدم","printed":null,"category":"astronomical","confidence":0.75,"status":"review","note":"النص المطبوع صغير جداً؛ قُرئ بمساعدة الترتيب المعروف للمنازل."},
    {"id":"D3-M25","ring":3,"section":"mansions","sector":25,"a1":51,"a2":64.4,"r1":150,"r2":180,"text":"المؤخر","printed":null,"category":"astronomical","confidence":0.75,"status":"review","note":"النص المطبوع صغير جداً؛ قُرئ بمساعدة الترتيب المعروف للمنازل."},
    {"id":"D3-M26","ring":3,"section":"mansions","sector":26,"a1":38,"a2":51,"r1":150,"r2":180,"text":"الرشا","printed":null,"category":"astronomical","confidence":0.75,"status":"review","note":"النص المطبوع صغير جداً؛ قُرئ بمساعدة الترتيب المعروف للمنازل."},
    {"id":"D3-M27","ring":3,"section":"mansions","sector":27,"a1":25.6,"a2":38,"r1":150,"r2":180,"text":"الشرطين","printed":null,"category":"astronomical","confidence":0.75,"status":"review","note":"النص المطبوع صغير جداً؛ قُرئ بمساعدة الترتيب المعروف للمنازل."},
    {"id":"D3-M28","ring":3,"section":"mansions","sector":28,"a1":13.3,"a2":25.6,"r1":150,"r2":180,"text":"البطين","printed":null,"category":"astronomical","confidence":0.75,"status":"review","note":"النص المطبوع صغير جداً؛ قُرئ بمساعدة الترتيب المعروف للمنازل."},
    {"id":"D5-R01","ring":5,"section":"durur","sector":1,"a1":297.7,"a2":307.8,"r1":200,"r2":287,"text":"العشر","hundred":1,"hundredName":"المائة الأولى","dayFrom":1,"dayTo":10,"dateFrom":"15 أغسطس","dateTo":"24 أغسطس","datesSource":"محسوبة من النص التعريفي: يبدأ العشر في 8/15، وكل در عشرة أيام.","category":"durur","confidence":0.95,"status":"clear"},
    {"id":"D5-R02","ring":5,"section":"durur","sector":2,"a1":287.1,"a2":297.7,"r1":200,"r2":287,"text":"العشرين","hundred":1,"hundredName":"المائة الأولى","dayFrom":11,"dayTo":20,"dateFrom":"25 أغسطس","dateTo":"3 سبتمبر","datesSource":"محسوبة من النص التعريفي: يبدأ العشر في 8/15، وكل در عشرة أيام.","category":"durur","confidence":0.95,"status":"clear"},
    {"id":"D5-R03","ring":5,"section":"durur","sector":3,"a1":277.2,"a2":287.1,"r1":200,"r2":287,"text":"الثلاثين","hundred":1,"hundredName":"المائة الأولى","dayFrom":21,"dayTo":30,"dateFrom":"4 سبتمبر","dateTo":"13 سبتمبر","datesSource":"محسوبة من النص التعريفي: يبدأ العشر في 8/15، وكل در عشرة أيام.","category":"durur","confidence":0.95,"status":"clear"},
    {"id":"D5-R04","ring":5,"section":"durur","sector":4,"a1":266.4,"a2":277.2,"r1":200,"r2":287,"text":"الأربعين","hundred":1,"hundredName":"المائة الأولى","dayFrom":31,"dayTo":40,"dateFrom":"14 سبتمبر","dateTo":"23 سبتمبر","datesSource":"محسوبة من النص التعريفي: يبدأ العشر في 8/15، وكل در عشرة أيام.","category":"durur","confidence":0.95,"status":"clear"},
    {"id":"D5-R05","ring":5,"section":"durur","sector":5,"a1":256.2,"a2":266.4,"r1":200,"r2":287,"text":"الخمسين","hundred":1,"hundredName":"المائة الأولى","dayFrom":41,"dayTo":50,"dateFrom":"24 سبتمبر","dateTo":"3 أكتوبر","datesSource":"محسوبة من النص التعريفي: يبدأ العشر في 8/15، وكل در عشرة أيام.","category":"durur","confidence":0.95,"status":"clear"},
    {"id":"D5-R06","ring":5,"section":"durur","sector":6,"a1":245.7,"a2":256.2,"r1":200,"r2":287,"text":"الستين","hundred":1,"hundredName":"المائة الأولى","dayFrom":51,"dayTo":60,"dateFrom":"4 أكتوبر","dateTo":"13 أكتوبر","datesSource":"محسوبة من النص التعريفي: يبدأ العشر في 8/15، وكل در عشرة أيام.","category":"durur","confidence":0.95,"status":"clear"},
    {"id":"D5-R07","ring":5,"section":"durur","sector":7,"a1":235.4,"a2":245.7,"r1":200,"r2":287,"text":"السبعين","hundred":1,"hundredName":"المائة الأولى","dayFrom":61,"dayTo":70,"dateFrom":"14 أكتوبر","dateTo":"23 أكتوبر","datesSource":"محسوبة من النص التعريفي: يبدأ العشر في 8/15، وكل در عشرة أيام.","category":"durur","confidence":0.95,"status":"clear"},
    {"id":"D5-R08","ring":5,"section":"durur","sector":8,"a1":225.2,"a2":235.4,"r1":200,"r2":287,"text":"الثمانين","hundred":1,"hundredName":"المائة الأولى","dayFrom":71,"dayTo":80,"dateFrom":"24 أكتوبر","dateTo":"2 نوفمبر","datesSource":"محسوبة من النص التعريفي: يبدأ العشر في 8/15، وكل در عشرة أيام.","category":"durur","confidence":0.95,"status":"clear"},
    {"id":"D5-R09","ring":5,"section":"durur","sector":9,"a1":215.2,"a2":225.2,"r1":200,"r2":287,"text":"التسعين","hundred":1,"hundredName":"المائة الأولى","dayFrom":81,"dayTo":90,"dateFrom":"3 نوفمبر","dateTo":"12 نوفمبر","datesSource":"محسوبة من النص التعريفي: يبدأ العشر في 8/15، وكل در عشرة أيام.","category":"durur","confidence":0.95,"status":"clear"},
    {"id":"D5-R10","ring":5,"section":"durur","sector":10,"a1":205.1,"a2":215.2,"r1":200,"r2":287,"text":"المائة","hundred":1,"hundredName":"المائة الأولى","dayFrom":91,"dayTo":100,"dateFrom":"13 نوفمبر","dateTo":"22 نوفمبر","datesSource":"محسوبة من النص التعريفي: يبدأ العشر في 8/15، وكل در عشرة أيام.","category":"durur","confidence":0.95,"status":"clear"},
    {"id":"D5-R11","ring":5,"section":"durur","sector":11,"a1":195.3,"a2":205.1,"r1":200,"r2":287,"text":"العشر","hundred":2,"hundredName":"المائة الثانية","dayFrom":101,"dayTo":110,"dateFrom":"23 نوفمبر","dateTo":"2 ديسمبر","datesSource":"محسوبة من النص التعريفي: يبدأ العشر في 8/15، وكل در عشرة أيام.","category":"durur","confidence":0.95,"status":"clear"},
    {"id":"D5-R12","ring":5,"section":"durur","sector":12,"a1":185.6,"a2":195.3,"r1":200,"r2":287,"text":"العشرين","hundred":2,"hundredName":"المائة الثانية","dayFrom":111,"dayTo":120,"dateFrom":"3 ديسمبر","dateTo":"12 ديسمبر","datesSource":"محسوبة من النص التعريفي: يبدأ العشر في 8/15، وكل در عشرة أيام.","category":"durur","confidence":0.95,"status":"clear"},
    {"id":"D5-R13","ring":5,"section":"durur","sector":13,"a1":176,"a2":185.6,"r1":200,"r2":287,"text":"الثلاثين","hundred":2,"hundredName":"المائة الثانية","dayFrom":121,"dayTo":130,"dateFrom":"13 ديسمبر","dateTo":"22 ديسمبر","datesSource":"محسوبة من النص التعريفي: يبدأ العشر في 8/15، وكل در عشرة أيام.","category":"durur","confidence":0.95,"status":"clear"},
    {"id":"D5-R14","ring":5,"section":"durur","sector":14,"a1":166.3,"a2":176,"r1":200,"r2":287,"text":"الأربعين","hundred":2,"hundredName":"المائة الثانية","dayFrom":131,"dayTo":140,"dateFrom":"23 ديسمبر","dateTo":"1 يناير","datesSource":"محسوبة من النص التعريفي: يبدأ العشر في 8/15، وكل در عشرة أيام.","category":"durur","confidence":0.95,"status":"clear"},
    {"id":"D5-R15","ring":5,"section":"durur","sector":15,"a1":156.9,"a2":166.3,"r1":200,"r2":287,"text":"الخمسين","hundred":2,"hundredName":"المائة الثانية","dayFrom":141,"dayTo":150,"dateFrom":"2 يناير","dateTo":"11 يناير","datesSource":"محسوبة من النص التعريفي: يبدأ العشر في 8/15، وكل در عشرة أيام.","category":"durur","confidence":0.95,"status":"clear"},
    {"id":"D5-R16","ring":5,"section":"durur","sector":16,"a1":147.5,"a2":156.9,"r1":200,"r2":287,"text":"الستين","hundred":2,"hundredName":"المائة الثانية","dayFrom":151,"dayTo":160,"dateFrom":"12 يناير","dateTo":"21 يناير","datesSource":"محسوبة من النص التعريفي: يبدأ العشر في 8/15، وكل در عشرة أيام.","category":"durur","confidence":0.95,"status":"clear"},
    {"id":"D5-R17","ring":5,"section":"durur","sector":17,"a1":138.3,"a2":147.5,"r1":200,"r2":287,"text":"السبعين","hundred":2,"hundredName":"المائة الثانية","dayFrom":161,"dayTo":170,"dateFrom":"22 يناير","dateTo":"31 يناير","datesSource":"محسوبة من النص التعريفي: يبدأ العشر في 8/15، وكل در عشرة أيام.","category":"durur","confidence":0.95,"status":"clear"},
    {"id":"D5-R18","ring":5,"section":"durur","sector":18,"a1":128.8,"a2":138.3,"r1":200,"r2":287,"text":"الثمانين","hundred":2,"hundredName":"المائة الثانية","dayFrom":171,"dayTo":180,"dateFrom":"1 فبراير","dateTo":"10 فبراير","datesSource":"محسوبة من النص التعريفي: يبدأ العشر في 8/15، وكل در عشرة أيام.","category":"durur","confidence":0.95,"status":"clear"},
    {"id":"D5-R19","ring":5,"section":"durur","sector":19,"a1":119.3,"a2":128.8,"r1":200,"r2":287,"text":"التسعين","hundred":2,"hundredName":"المائة الثانية","dayFrom":181,"dayTo":190,"dateFrom":"11 فبراير","dateTo":"20 فبراير","datesSource":"محسوبة من النص التعريفي: يبدأ العشر في 8/15، وكل در عشرة أيام.","category":"durur","confidence":0.95,"status":"clear"},
    {"id":"D5-R20","ring":5,"section":"durur","sector":20,"a1":109.5,"a2":119.3,"r1":200,"r2":287,"text":"المائة","hundred":2,"hundredName":"المائة الثانية","dayFrom":191,"dayTo":200,"dateFrom":"21 فبراير","dateTo":"2 مارس","datesSource":"محسوبة من النص التعريفي: يبدأ العشر في 8/15، وكل در عشرة أيام.","category":"durur","confidence":0.95,"status":"clear"},
    {"id":"D5-R21","ring":5,"section":"durur","sector":21,"a1":99.6,"a2":109.5,"r1":200,"r2":287,"text":"العشر","hundred":3,"hundredName":"المائة الثالثة","dayFrom":201,"dayTo":210,"dateFrom":"3 مارس","dateTo":"12 مارس","datesSource":"محسوبة من النص التعريفي: يبدأ العشر في 8/15، وكل در عشرة أيام.","category":"durur","confidence":0.95,"status":"clear"},
    {"id":"D5-R22","ring":5,"section":"durur","sector":22,"a1":89.6,"a2":99.6,"r1":200,"r2":287,"text":"العشرين","hundred":3,"hundredName":"المائة الثالثة","dayFrom":211,"dayTo":220,"dateFrom":"13 مارس","dateTo":"22 مارس","datesSource":"محسوبة من النص التعريفي: يبدأ العشر في 8/15، وكل در عشرة أيام.","category":"durur","confidence":0.95,"status":"clear"},
    {"id":"D5-R23","ring":5,"section":"durur","sector":23,"a1":79.7,"a2":89.6,"r1":200,"r2":287,"text":"الثلاثين","hundred":3,"hundredName":"المائة الثالثة","dayFrom":221,"dayTo":230,"dateFrom":"23 مارس","dateTo":"1 أبريل","datesSource":"محسوبة من النص التعريفي: يبدأ العشر في 8/15، وكل در عشرة أيام.","category":"durur","confidence":0.95,"status":"clear"},
    {"id":"D5-R24","ring":5,"section":"durur","sector":24,"a1":69.5,"a2":79.7,"r1":200,"r2":287,"text":"الأربعين","hundred":3,"hundredName":"المائة الثالثة","dayFrom":231,"dayTo":240,"dateFrom":"2 أبريل","dateTo":"11 أبريل","datesSource":"محسوبة من النص التعريفي: يبدأ العشر في 8/15، وكل در عشرة أيام.","category":"durur","confidence":0.95,"status":"clear"},
    {"id":"D5-R25","ring":5,"section":"durur","sector":25,"a1":59.1,"a2":69.5,"r1":200,"r2":287,"text":"الخمسين","hundred":3,"hundredName":"المائة الثالثة","dayFrom":241,"dayTo":250,"dateFrom":"12 أبريل","dateTo":"21 أبريل","datesSource":"محسوبة من النص التعريفي: يبدأ العشر في 8/15، وكل در عشرة أيام.","category":"durur","confidence":0.95,"status":"clear"},
    {"id":"D5-R26","ring":5,"section":"durur","sector":26,"a1":49,"a2":59.1,"r1":200,"r2":287,"text":"الستين","hundred":3,"hundredName":"المائة الثالثة","dayFrom":251,"dayTo":260,"dateFrom":"22 أبريل","dateTo":"1 مايو","datesSource":"محسوبة من النص التعريفي: يبدأ العشر في 8/15، وكل در عشرة أيام.","category":"durur","confidence":0.95,"status":"clear"},
    {"id":"D5-R27","ring":5,"section":"durur","sector":27,"a1":38.9,"a2":49,"r1":200,"r2":287,"text":"السبعين","hundred":3,"hundredName":"المائة الثالثة","dayFrom":261,"dayTo":270,"dateFrom":"2 مايو","dateTo":"11 مايو","datesSource":"محسوبة من النص التعريفي: يبدأ العشر في 8/15، وكل در عشرة أيام.","category":"durur","confidence":0.95,"status":"clear"},
    {"id":"D5-R28","ring":5,"section":"durur","sector":28,"a1":29.2,"a2":38.9,"r1":200,"r2":287,"text":"الثمانين","hundred":3,"hundredName":"المائة الثالثة","dayFrom":271,"dayTo":280,"dateFrom":"12 مايو","dateTo":"21 مايو","datesSource":"محسوبة من النص التعريفي: يبدأ العشر في 8/15، وكل در عشرة أيام.","category":"durur","confidence":0.95,"status":"clear"},
    {"id":"D5-R29","ring":5,"section":"durur","sector":29,"a1":19.7,"a2":29.2,"r1":200,"r2":287,"text":"التسعين","hundred":3,"hundredName":"المائة الثالثة","dayFrom":281,"dayTo":290,"dateFrom":"22 مايو","dateTo":"31 مايو","datesSource":"محسوبة من النص التعريفي: يبدأ العشر في 8/15، وكل در عشرة أيام.","category":"durur","confidence":0.95,"status":"clear"},
    {"id":"D5-R30","ring":5,"section":"durur","sector":30,"a1":10.1,"a2":19.7,"r1":200,"r2":287,"text":"المائة","hundred":3,"hundredName":"المائة الثالثة","dayFrom":291,"dayTo":300,"dateFrom":"1 يونيو","dateTo":"10 يونيو","datesSource":"محسوبة من النص التعريفي: يبدأ العشر في 8/15، وكل در عشرة أيام.","category":"durur","confidence":0.95,"status":"clear"},
    {"id":"D5-R31","ring":5,"section":"durur","sector":31,"a1":0.9,"a2":10.1,"r1":200,"r2":287,"text":"العشر","hundred":4,"hundredName":"المائة الرابعة","dayFrom":301,"dayTo":310,"dateFrom":"11 يونيو","dateTo":"20 يونيو","datesSource":"محسوبة من النص التعريفي: يبدأ العشر في 8/15، وكل در عشرة أيام.","category":"durur","confidence":0.95,"status":"clear"},
    {"id":"D5-R32","ring":5,"section":"durur","sector":32,"a1":351.6,"a2":0.9,"r1":200,"r2":287,"text":"العشرين","hundred":4,"hundredName":"المائة الرابعة","dayFrom":311,"dayTo":320,"dateFrom":"21 يونيو","dateTo":"30 يونيو","datesSource":"محسوبة من النص التعريفي: يبدأ العشر في 8/15، وكل در عشرة أيام.","category":"durur","confidence":0.95,"status":"clear"},
    {"id":"D5-R33","ring":5,"section":"durur","sector":33,"a1":342,"a2":351.6,"r1":200,"r2":287,"text":"الثلاثين","hundred":4,"hundredName":"المائة الرابعة","dayFrom":321,"dayTo":330,"dateFrom":"1 يوليو","dateTo":"10 يوليو","datesSource":"محسوبة من النص التعريفي: يبدأ العشر في 8/15، وكل در عشرة أيام.","category":"durur","confidence":0.95,"status":"clear"},
    {"id":"D5-R34","ring":5,"section":"durur","sector":34,"a1":332.2,"a2":342,"r1":200,"r2":287,"text":"الأربعين","hundred":4,"hundredName":"المائة الرابعة","dayFrom":331,"dayTo":340,"dateFrom":"11 يوليو","dateTo":"20 يوليو","datesSource":"محسوبة من النص التعريفي: يبدأ العشر في 8/15، وكل در عشرة أيام.","category":"durur","confidence":0.95,"status":"clear"},
    {"id":"D5-R35","ring":5,"section":"durur","sector":35,"a1":322.6,"a2":332.2,"r1":200,"r2":287,"text":"الخمسين","hundred":4,"hundredName":"المائة الرابعة","dayFrom":341,"dayTo":350,"dateFrom":"21 يوليو","dateTo":"30 يوليو","datesSource":"محسوبة من النص التعريفي: يبدأ العشر في 8/15، وكل در عشرة أيام.","category":"durur","confidence":0.95,"status":"clear"},
    {"id":"D5-R36","ring":5,"section":"durur","sector":36,"a1":313.1,"a2":322.6,"r1":200,"r2":287,"text":"الستين","hundred":4,"hundredName":"المائة الرابعة","dayFrom":351,"dayTo":360,"dateFrom":"31 يوليو","dateTo":"9 أغسطس","datesSource":"محسوبة من النص التعريفي: يبدأ العشر في 8/15، وكل در عشرة أيام.","category":"durur","confidence":0.95,"status":"clear"},
    {"id":"D5-GAP","ring":5,"section":"durur","sector":37,"a1":307.8,"a2":313.1,"r1":200,"r2":287,"text":null,"dayFrom":361,"dayTo":365,"dateFrom":"10 أغسطس","dateTo":"14 أغسطس","category":"marker","marker":"fan-lines","fill":"#ffffff","confidence":0.9,"status":"empty","note":"خانة بلا اسم بعرض نحو 5 أيام قبل بداية العشر، تخترقها خطوط مائلة. تفسيرها بأيام السنة الزائدة على 360 استنتاج من الحساب لا نص مطبوع."},
    {"id":"D7-G01","ring":7,"section":"months","sector":1,"a1":139.3,"a2":168.6,"r1":296,"r2":334.5,"text":"يناير","monthNumber":1,"days":31,"category":"month","confidence":0.95,"status":"clear","note":null},
    {"id":"D7-G02","ring":7,"section":"months","sector":2,"a1":112.4,"a2":139.3,"r1":296,"r2":334.5,"text":"فبراير","monthNumber":2,"days":28,"category":"month","confidence":0.95,"status":"clear","note":null},
    {"id":"D7-G03","ring":7,"section":"months","sector":3,"a1":82,"a2":112.4,"r1":296,"r2":334.5,"text":"مارس","monthNumber":3,"days":31,"category":"month","confidence":0.95,"status":"clear","note":null},
    {"id":"D7-G04","ring":7,"section":"months","sector":4,"a1":51,"a2":82,"r1":296,"r2":334.5,"text":"أبريل","monthNumber":4,"days":30,"category":"month","confidence":0.95,"status":"clear","note":null},
    {"id":"D7-G05","ring":7,"section":"months","sector":5,"a1":19.5,"a2":51,"r1":296,"r2":334.5,"text":"مايو","monthNumber":5,"days":31,"category":"month","confidence":0.95,"status":"clear","note":null},
    {"id":"D7-G06","ring":7,"section":"months","sector":6,"a1":352.7,"a2":19.5,"r1":296,"r2":334.5,"text":"يونيو","monthNumber":6,"days":30,"category":"month","confidence":0.95,"status":"clear","note":null},
    {"id":"D7-G07","ring":7,"section":"months","sector":7,"a1":322.2,"a2":352.7,"r1":296,"r2":334.5,"text":"يوليو","monthNumber":7,"days":31,"category":"month","confidence":0.95,"status":"clear","note":null},
    {"id":"D7-G08","ring":7,"section":"months","sector":8,"a1":291.2,"a2":322.2,"r1":296,"r2":334.5,"text":"أغسطس","monthNumber":8,"days":31,"category":"month","confidence":0.95,"status":"clear","note":null},
    {"id":"D7-G09","ring":7,"section":"months","sector":9,"a1":260.2,"a2":291.2,"r1":296,"r2":334.5,"text":"سبتمبر","monthNumber":9,"days":30,"category":"month","confidence":0.95,"status":"clear","note":null},
    {"id":"D7-G10","ring":7,"section":"months","sector":10,"a1":228.7,"a2":260.2,"r1":296,"r2":334.5,"text":"اكتوبر","monthNumber":10,"days":31,"category":"month","confidence":0.95,"status":"clear","note":"مطبوع دون همزة."},
    {"id":"D7-G11","ring":7,"section":"months","sector":11,"a1":198.7,"a2":228.7,"r1":296,"r2":334.5,"text":"نوفمبر","monthNumber":11,"days":30,"category":"month","confidence":0.95,"status":"clear","note":null},
    {"id":"D7-G12","ring":7,"section":"months","sector":12,"a1":168.6,"a2":198.7,"r1":296,"r2":334.5,"text":"ديسمبر","monthNumber":12,"days":31,"category":"month","confidence":0.95,"status":"clear","note":null},
    {"id":"D7-MK1","ring":7,"section":"marker","sector":null,"a1":168.6,"a2":168.6,"r1":296,"r2":334.5,"text":null,"category":"marker","marker":"triangle","confidence":0.9,"status":"clear","note":"مثلث مطبوع على حد ديسمبر ويناير بدل الخط العادي. معناه غير مذكور في الصورة."},
    {"id":"D9-O01","ring":9,"section":"events","sector":1,"a1":341.4,"a2":9.7,"r1":346,"r2":419,"text":null,"labelAngle":null,"symbols":[],"category":"season-event","confidence":0.9,"status":"empty","note":"لا نص ولا رمز في الخانة."},
    {"id":"D9-O02","ring":9,"section":"events","sector":2,"a1":9.7,"a2":19.3,"r1":346,"r2":419,"text":null,"labelAngle":null,"symbols":["nw-wind-moderate"],"category":"season-event","confidence":0.9,"status":"clear","note":null},
    {"id":"D9-O03","ring":9,"section":"events","sector":3,"a1":19.3,"a2":49,"r1":359,"r2":419,"text":"غياب الثريا","labelAngle":null,"symbols":[],"category":"season-event","confidence":0.95,"status":"clear","note":null},
    {"id":"D9-O04","ring":9,"section":"events","sector":4,"a1":49,"a2":59.1,"r1":359,"r2":419,"text":null,"labelAngle":null,"symbols":["strong-storm"],"category":"season-event","confidence":0.9,"status":"clear","note":null},
    {"id":"D9-O05","ring":9,"section":"strip","sector":5,"a1":19.3,"a2":59.1,"r1":346,"r2":359,"text":null,"labelAngle":null,"symbols":[],"category":"season-event","confidence":0.9,"status":"empty","note":"لا نص ولا رمز في الخانة."},
    {"id":"D9-O06","ring":9,"section":"events","sector":6,"a1":59.1,"a2":79.6,"r1":346,"r2":419,"text":null,"labelAngle":null,"symbols":[],"category":"season-event","confidence":0.9,"status":"empty","note":"لا نص ولا رمز في الخانة."},
    {"id":"D9-O07","ring":9,"section":"events","sector":7,"a1":79.6,"a2":89.8,"r1":346,"r2":419,"text":"هبوب","labelAngle":null,"symbols":["nw-wind-moderate","small-storm"],"category":"season-event","confidence":0.6,"status":"review","note":"شكل خطوط الرياح هنا عمودي ورفيع؛ تمييزه عن «رياح شمالية قوية» يحتاج مراجعة."},
    {"id":"D9-O08","ring":9,"section":"events","sector":8,"a1":89.8,"a2":109.4,"r1":346,"r2":419,"text":"المرابا / هبوب النعايات","labelAngle":null,"symbols":["n-wind-strong","warm"],"category":"season-event","confidence":0.5,"status":"unclear","note":"«هبوب النعايات» واضح. الكلمة الأولى صغيرة وتُقرأ «المرابا» دون تأكد."},
    {"id":"D9-O09","ring":9,"section":"events","sector":9,"a1":109.4,"a2":128.7,"r1":346,"r2":419,"text":null,"labelAngle":null,"symbols":[],"category":"season-event","confidence":0.9,"status":"empty","note":"لا نص ولا رمز في الخانة."},
    {"id":"D9-O10","ring":9,"section":"events","sector":10,"a1":128.7,"a2":138.5,"r1":359,"r2":419,"text":null,"labelAngle":null,"symbols":["rain","severe-cold"],"category":"season-event","confidence":0.9,"status":"clear","note":null},
    {"id":"D9-O11","ring":9,"section":"events","sector":11,"a1":138.5,"a2":148,"r1":359,"r2":419,"text":null,"labelAngle":null,"symbols":["warm","light-continuous-rain"],"category":"season-event","confidence":0.9,"status":"clear","note":null},
    {"id":"D9-O12","ring":9,"section":"events","sector":12,"a1":148,"a2":157.6,"r1":359,"r2":419,"text":null,"labelAngle":null,"symbols":["severe-cold","nw-wind-moderate"],"category":"season-event","confidence":0.9,"status":"clear","note":null},
    {"id":"D9-O13","ring":9,"section":"events","sector":13,"a1":157.6,"a2":167,"r1":359,"r2":419,"text":null,"labelAngle":null,"symbols":[],"category":"season-event","confidence":0.9,"status":"empty","note":"لا نص ولا رمز في الخانة."},
    {"id":"D9-O14","ring":9,"section":"events","sector":14,"a1":167,"a2":176.6,"r1":359,"r2":419,"text":"أربعين المربعانية","labelAngle":null,"symbols":["peak-rain"],"category":"season-event","confidence":0.9,"status":"clear","note":null},
    {"id":"D9-O15","ring":9,"section":"events","sector":15,"a1":176.6,"a2":195.8,"r1":359,"r2":419,"text":null,"labelAngle":null,"symbols":["rain"],"category":"season-event","confidence":0.9,"status":"clear","note":null},
    {"id":"D9-O16","ring":9,"section":"events","sector":16,"a1":195.8,"a2":205.6,"r1":359,"r2":419,"text":null,"labelAngle":null,"symbols":[],"category":"season-event","confidence":0.9,"status":"empty","note":"لا نص ولا رمز في الخانة."},
    {"id":"D9-O17","ring":9,"section":"strip","sector":17,"a1":128.7,"a2":205.6,"r1":346,"r2":359,"text":"أمطار الوسمي","labelAngle":174,"symbols":[],"category":"season-event","confidence":0.9,"status":"clear","note":"النص مطبوع في الشريط الرفيع قرب طرفه عند 175° تقريباً، ولا يحدد الشريط بداية الموسم ونهايته صراحة."},
    {"id":"D9-O18","ring":9,"section":"events","sector":18,"a1":205.6,"a2":215.5,"r1":346,"r2":419,"text":null,"labelAngle":null,"symbols":[],"category":"season-event","confidence":0.9,"status":"empty","note":"لا نص ولا رمز في الخانة."},
    {"id":"D9-O19","ring":9,"section":"events","sector":19,"a1":215.5,"a2":226.1,"r1":346,"r2":419,"text":"طرفة الأحيمر","labelAngle":null,"symbols":["strong-storm"],"category":"season-event","confidence":0.85,"status":"clear","note":null},
    {"id":"D9-O20","ring":9,"section":"events","sector":20,"a1":226.1,"a2":245.9,"r1":346,"r2":419,"text":null,"labelAngle":null,"symbols":[],"category":"season-event","confidence":0.9,"status":"empty","note":"لا نص ولا رمز في الخانة."},
    {"id":"D9-O21","ring":9,"section":"events","sector":21,"a1":245.9,"a2":255.8,"r1":346,"r2":419,"text":"الأكيذب","labelAngle":null,"symbols":["small-storm"],"category":"season-event","confidence":0.9,"status":"clear","note":null},
    {"id":"D9-O22","ring":9,"section":"events","sector":22,"a1":255.8,"a2":266.1,"r1":346,"r2":419,"text":null,"labelAngle":null,"symbols":[],"category":"season-event","confidence":0.9,"status":"empty","note":"لا نص ولا رمز في الخانة."},
    {"id":"D9-O23","ring":9,"section":"events","sector":23,"a1":266.1,"a2":276.9,"r1":346,"r2":419,"text":null,"labelAngle":null,"symbols":["n-wind-strong"],"category":"season-event","confidence":0.7,"status":"review","note":"خطوط الرياح داكنة وعريضة كرمز «رياح شمالية قوية»."},
    {"id":"D9-O24","ring":9,"section":"events","sector":24,"a1":276.9,"a2":307.2,"r1":346,"r2":419,"text":"الفراق (ظهور نجم سهيل)","labelAngle":null,"symbols":[],"category":"season-event","confidence":0.95,"status":"clear","note":null},
    {"id":"D9-O25","ring":9,"section":"events","sector":25,"a1":307.2,"a2":331.7,"r1":346,"r2":419,"text":null,"labelAngle":null,"symbols":[],"category":"season-event","confidence":0.9,"status":"empty","note":"لا نص ولا رمز في الخانة."},
    {"id":"D9-O26","ring":9,"section":"events","sector":26,"a1":331.7,"a2":341.4,"r1":346,"r2":419,"text":null,"labelAngle":null,"symbols":["nw-wind-moderate"],"category":"season-event","confidence":0.6,"status":"review","note":"خطوط الرياح بين النمطين؛ نوع الرمز يحتاج مراجعة."}
  ]
}
;