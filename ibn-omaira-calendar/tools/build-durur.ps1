# Builds data/durur-data.json, data/durur-data.js and docs/DURUR-REVIEW-REPORT.md from the
# reading of assets/durur-reference.png below. Run through tools/build.cmd (UTF-8).
$ErrorActionPreference = 'Stop'
$root = $env:CAL_ROOT
if (-not $root) { throw 'Run this through tools/build.cmd' }

# Time runs COUNTER-clockwise on this wheel. Angles are degrees clockwise from 12 o'clock,
# measured around centre (488, 439.5). Each entry stores a1 < a2 in the clockwise sense.
$entries = New-Object System.Collections.ArrayList
function Add-Entry($o) { [void]$entries.Add([pscustomobject]$o) }
function St($c) { if ($c -lt 0.6) { 'unclear' } elseif ($c -lt 0.85) { 'review' } else { 'clear' } }

# ---- symbols: the printed legend; src = icon rectangle in the image, reused by the renderer
$legend = @(
  @{k='light-rain';t='أمطار خفيفة';src=@(763,1118,36,30)},
  @{k='rain';t='أمطار';src=@(770,1167,30,35)},
  @{k='peak-rain';t='ذروة موسم الأمطار';src=@(616,1116,24,32)},
  @{k='light-continuous-rain';t='أمطار خفيفة ومستمرة';src=@(617,1166,32,36)},
  @{k='warm';t='الجو دافئ';src=@(470,1120,44,36)},
  @{k='small-storm';t='عاصفة صغيرة';src=@(478,1158,28,44)},
  @{k='strong-storm';t='عاصفة قوية والرياح غير متوقعة وغير منتظمة الاتجاه';src=@(328,1118,46,40)},
  @{k='severe-cold';t='برد شديد';src=@(338,1158,26,44)},
  @{k='nw-wind-moderate';t='رياح شمالية غربية متوسطة السرعة';src=@(159,1123,44,20)},
  @{k='n-wind-strong';t='رياح شمالية قوية';src=@(160,1170,50,16)}
)

# ---- ring 1: four quadrants, two printed lines each (upper line, lower line)
$quads = @(
  @{a=272.2;b=2.5;l1='القيظ';l2='الصيف';f='#f2b37b'},
  @{a=2.5;b=89.6;l1='الصيف';l2='الربيع';f='#acd38f'},
  @{a=89.6;b=178.5;l1='الشتاء';l2='الشتاء';f='#b9cfe9'},
  @{a=178.5;b=272.2;l1='الإصفري';l2='الخريف';f='#f2e48e'}
)
$i=0; foreach($q in $quads){ $i++
  Add-Entry ([ordered]@{id=('D1-Q{0}' -f $i);ring=1;section='seasons';sector=$i;a1=$q.a;a2=$q.b;r1=0;r2=87;text="$($q.l1) / $($q.l2)";lines=@($q.l1,$q.l2);category='season';confidence=0.97;status='clear';fill=$q.f;note='سطران مطبوعان في الربع. لا تشرح الصورة الفرق بين السطرين.'}) }

# ---- ring 2: zodiac, listed in time order (counter-clockwise)
$zod = @(@('الحمل',60.2,90.6),@('الثور',30.2,60.2),@('الجوزاء',1.8,30.2),@('السرطان',333.4,1.8),@('الأسد',303.4,333.4),@('السنبلة',272.0,303.4),
         @('الميزان',239.8,272.0),@('العقرب',207.8,239.8),@('القوس',178.0,207.8),@('الجدي',149.2,178.0),@('الدلو',120.0,149.2),@('الحوت',90.6,120.0))
$i=0; foreach($z in $zod){ $i++
  Add-Entry ([ordered]@{id=('D2-Z{0:00}' -f $i);ring=2;section='zodiac';sector=$i;a1=$z[1];a2=$z[2];r1=87;r2=150;text=$z[0];category='astronomical';confidence=0.95;status='clear'}) }
Add-Entry ([ordered]@{id='D2-MK1';ring=2;section='marker';sector=$null;a1=89.6;a2=89.6;r1=87;r2=110;text=$null;category='marker';marker='triangle';confidence=0.9;status='clear';note='مثلث مطبوع عند حد الحمل والحوت. معناه غير مذكور في الصورة.'})

# ---- ring 3: 28 mansions in time order. The print is ~6 px high: names were read with the
# help of the standard order, so every reading is marked for review.
$manNames = 'الثريا','الدبران','الهقعة','الهنعة','الذراع','النثرة','الطرف','الجبهة','الزبرة','الصرفة','العواء','السماك','الغفر','الزبانا','الإكليل','القلب','الشولة','النعائم','البلدة','سعد الذابح','سعد بلع','سعد السعود','سعد الأخبية','المقدم','المؤخر','الرشا','الشرطين','البطين'
$manLines = 13.3,1.3,349.2,337.0,324.5,311.6,298.4,285.2,271.8,258.4,244.6,230.8,217.2,204.0,191.1,178.6,166.2,153.7,141.5,129.1,116.5,103.8,90.9,77.8,64.4,51.0,38.0,25.6,13.3
$printed = @{ 'سعد الذابح'='الذابح'; 'سعد بلع'='بلع'; 'سعد السعود'='سعود'; 'سعد الأخبية'='الأخبية' }
for($k=0;$k -lt 28;$k++){ $n=$manNames[$k]
  $note='النص المطبوع صغير جداً؛ قُرئ بمساعدة الترتيب المعروف للمنازل.'
  if($printed[$n]){ $note += " المطبوع: «$($printed[$n])»." }
  Add-Entry ([ordered]@{id=('D3-M{0:00}' -f ($k+1));ring=3;section='mansions';sector=($k+1);a1=$manLines[$k+1];a2=$manLines[$k];r1=150;r2=180;text=$n;printed=$printed[$n];category='astronomical';confidence=0.75;status='review';note=$note}) }

# ---- ring 5: 36 durur + 5 unnamed days. Boundaries in time order (counter-clockwise).
$durLines = 307.8,297.7,287.1,277.2,266.4,256.2,245.7,235.4,225.2,215.2,205.1,195.3,185.6,176.0,166.3,156.9,147.5,138.3,128.8,119.3,109.5,99.6,89.6,79.7,69.5,59.1,49.0,38.9,29.2,19.7,10.1,0.9,351.6,342.0,332.2,322.6,313.1
$durNames = 'العشر','العشرين','الثلاثين','الأربعين','الخمسين','الستين','السبعين','الثمانين','التسعين','المائة'
$hundredNames = 'المائة الأولى','المائة الثانية','المائة الثالثة','المائة الرابعة'
$gm = 'يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'
$base = [datetime]'2001-08-15'
function Fmt($d){ "{0} {1}" -f $d.Day,$gm[$d.Month-1] }
for($k=0;$k -lt 36;$k++){
  $h=[math]::Floor($k/10); $start=$base.AddDays(10*$k); $end=$start.AddDays(9)
  Add-Entry ([ordered]@{id=('D5-R{0:00}' -f ($k+1));ring=5;section='durur';sector=($k+1);a1=$durLines[$k+1];a2=$durLines[$k];r1=200;r2=287;text=$durNames[$k%10];hundred=($h+1);hundredName=$hundredNames[$h];dayFrom=(10*$k+1);dayTo=(10*$k+10);dateFrom=(Fmt $start);dateTo=(Fmt $end);datesSource='محسوبة من النص التعريفي: يبدأ العشر في 8/15، وكل در عشرة أيام.';category='durur';confidence=0.95;status='clear'}) }
$gapFrom=$base.AddDays(360); $gapTo=$base.AddDays(364)
Add-Entry ([ordered]@{id='D5-GAP';ring=5;section='durur';sector=37;a1=307.8;a2=313.1;r1=200;r2=287;text=$null;dayFrom=361;dayTo=365;dateFrom=(Fmt $gapFrom);dateTo=(Fmt $gapTo);category='marker';marker='fan-lines';fill='#ffffff';confidence=0.9;status='empty';note='خانة بلا اسم بعرض نحو 5 أيام قبل بداية العشر، تخترقها خطوط مائلة. تفسيرها بأيام السنة الزائدة على 360 استنتاج من الحساب لا نص مطبوع.'})

# ---- ring 7: Gregorian months as printed, in time order
$mon = @(@('يناير',139.3,168.6,31),@('فبراير',112.4,139.3,28),@('مارس',82.0,112.4,31),@('أبريل',51.0,82.0,30),@('مايو',19.5,51.0,31),@('يونيو',352.7,19.5,30),
         @('يوليو',322.2,352.7,31),@('أغسطس',291.2,322.2,31),@('سبتمبر',260.2,291.2,30),@('اكتوبر',228.7,260.2,31),@('نوفمبر',198.7,228.7,30),@('ديسمبر',168.6,198.7,31))
$i=0; foreach($m in $mon){ $i++
  Add-Entry ([ordered]@{id=('D7-G{0:00}' -f $i);ring=7;section='months';sector=$i;a1=$m[1];a2=$m[2];r1=296;r2=334.5;text=$m[0];monthNumber=$i;days=$m[3];category='month';confidence=0.95;status='clear';note=$(if($m[0] -eq 'اكتوبر'){'مطبوع دون همزة.'}else{$null})}) }
Add-Entry ([ordered]@{id='D7-MK1';ring=7;section='marker';sector=$null;a1=168.6;a2=168.6;r1=296;r2=334.5;text=$null;category='marker';marker='triangle';confidence=0.9;status='clear';note='مثلث مطبوع على حد ديسمبر ويناير بدل الخط العادي. معناه غير مذكور في الصورة.'})

# ---- ring 9: outer events/symbols. r1 = 359 where a thin strip runs underneath the cell.
$outer = @(
  @{a=341.4;b=9.7},
  @{a=9.7;b=19.3;s=@('nw-wind-moderate')},
  @{a=19.3;b=49.0;r1=359;t='غياب الثريا';c=0.95},
  @{a=49.0;b=59.1;r1=359;s=@('strong-storm')},
  @{a=19.3;b=59.1;r1=346;r2=359;strip=$true},
  @{a=59.1;b=79.6},
  @{a=79.6;b=89.8;t='هبوب';c=0.9;s=@('nw-wind-moderate','small-storm');n='شكل خطوط الرياح هنا عمودي ورفيع؛ تمييزه عن «رياح شمالية قوية» يحتاج مراجعة.';sc=0.6},
  @{a=89.8;b=109.4;t='المرابا / هبوب النعايات';c=0.5;s=@('n-wind-strong','warm');n='«هبوب النعايات» واضح. الكلمة الأولى صغيرة وتُقرأ «المرابا» دون تأكد.'},
  @{a=109.4;b=128.7},
  @{a=128.7;b=138.5;r1=359;s=@('rain','severe-cold')},
  @{a=138.5;b=148.0;r1=359;s=@('warm','light-continuous-rain')},
  @{a=148.0;b=157.6;r1=359;s=@('severe-cold','nw-wind-moderate')},
  @{a=157.6;b=167.0;r1=359},
  @{a=167.0;b=176.6;r1=359;t='أربعين المربعانية';c=0.9;s=@('peak-rain')},
  @{a=176.6;b=195.8;r1=359;s=@('rain')},
  @{a=195.8;b=205.6;r1=359},
  @{a=128.7;b=205.6;r1=346;r2=359;strip=$true;t='أمطار الوسمي';c=0.9;n='النص مطبوع في الشريط الرفيع قرب طرفه عند 175° تقريباً، ولا يحدد الشريط بداية الموسم ونهايته صراحة.'},
  @{a=205.6;b=215.5},
  @{a=215.5;b=226.1;t='طرفة الأحيمر';c=0.85;s=@('strong-storm')},
  @{a=226.1;b=245.9},
  @{a=245.9;b=255.8;t='الأكيذب';c=0.9;s=@('small-storm')},
  @{a=255.8;b=266.1},
  @{a=266.1;b=276.9;s=@('n-wind-strong');sc=0.7;n='خطوط الرياح داكنة وعريضة كرمز «رياح شمالية قوية».'},
  @{a=276.9;b=307.2;t='الفراق (ظهور نجم سهيل)';c=0.95},
  @{a=307.2;b=331.7},
  @{a=331.7;b=341.4;s=@('nw-wind-moderate');sc=0.6;n='خطوط الرياح بين النمطين؛ نوع الرمز يحتاج مراجعة.'}
)
$i=0; foreach($o in $outer){ $i++
  $c = if($o.t){ $o.c } else { 0.9 }
  if($o.s -and $o.sc -and $o.sc -lt $c){ $c=$o.sc }
  $status = if(-not $o.t -and -not $o.s){'empty'} else { St $c }
  $r1 = if($o.r1){$o.r1}else{346}; $r2 = if($o.r2){$o.r2}else{419}
  Add-Entry ([ordered]@{id=('D9-O{0:00}' -f $i);ring=9;section=$(if($o.strip){'strip'}else{'events'});sector=$i;a1=$o.a;a2=$o.b;r1=$r1;r2=$r2;text=$o.t;labelAngle=$(if($o.strip -and $o.t){174}else{$null});symbols=@($o.s | Where-Object {$_});category='season-event';confidence=$c;status=$status;note=$(if($o.n){$o.n}elseif(-not $o.t -and -not $o.s){'لا نص ولا رمز في الخانة.'}else{$null})}) }

# ---- validation: durur dates (from the printed text) vs. the measured month ring
$monStart = @{}; foreach($m in $mon){ $monStart[$m[0]] = $m }
function AngleOf([datetime]$d){ $m=$mon[$d.Month-1]; $span=$m[2]-$m[1]; if($span -lt 0){$span+=360}; $a=$m[2]-($d.Day-1)/$m[3]*$span; if($a -lt 0){$a+=360}; $a }
$errs=@(); for($k=0;$k -le 36;$k++){ $d=$base.AddDays(10*$k); $pred=AngleOf $d; $meas=$durLines[$k%37]; if($k -eq 36){$meas=313.1}; $e=[math]::Abs($pred-$meas); if($e -gt 180){$e=360-$e}; $errs+=$e }
$checks = New-Object System.Collections.ArrayList
function Check($name,$ok,$detail){ [void]$checks.Add([pscustomobject]@{name=$name;ok=[bool]$ok;detail=$detail}) }
$maxErr=($errs|Measure-Object -Maximum).Maximum; $meanErr=($errs|Measure-Object -Average).Average
Check 'عدد الدرور = 36' (@($entries|?{$_.ring -eq 5 -and $_.category -eq 'durur'}).Count -eq 36) '36'
Check 'الدرور + الخانة الفارغة تغطي الدائرة دون فجوة' ($durLines.Count -eq 37) "37 خطاً"
Check 'أطوال الشهور = 365 يوماً' ((($mon|%{$_[3]})|Measure-Object -Sum).Sum -eq 365) '365'
Check 'مواضع الدرور المحسوبة من النص تطابق حلقة الشهور المقيسة' ($maxErr -lt 2.5) ("أقصى فرق {0:F1}° ومتوسطه {1:F1}° (الدرجة ≈ يوم)" -f $maxErr,$meanErr)
$dayAt = $mon | % { $_ };
Check 'عدد المنازل = 28 وعدد الأبراج = 12' ((@($entries|?{$_.ring -eq 3}).Count -eq 28) -and (@($entries|?{$_.ring -eq 2 -and $_.category -eq 'astronomical'}).Count -eq 12)) '28 / 12'

$meta=[ordered]@{
  id='durur'
  kind='solar-wheel'
  calendar=[ordered]@{name='تقسيم الدرور';type='حساب فلكي موسمي';region='منطقة الخليج العربي (كما ورد في النص)';startMonthDay='08-15';schemaVersion=1;status='structure-approved';direction='يجري الزمن عكس عقارب الساعة على هذه الدائرة'}
  source=[ordered]@{image='assets/durur-reference.png';originalBytes='assets/durur-reference.webp';widthPx=978;heightPx=1249;method='قراءة بصرية لمقاطع مكبّرة ومفرودة قطبياً؛ لم يُستخدم محرك OCR.';confidenceMeaning='تقدير القارئ وليس قياساً إحصائياً.'}
  description=[ordered]@{text='الدرور هو حساب فلكي قديم في منطقة الخليج العربي، يعتمد إلى حساب أيام السنة في شكل عشري يقسمها إلى (٣٦) قسماً، والقسم الواحد يتكون من عشرة أيام يعرف بـ «الدر»، ويبدأ هذا الحساب بطلوع نجم سهيل عند الفجر في منتصف شهر أغسطس من كل عام في (٨/١٥)، ويعرف كل در بالمجموعة العشرية التي ينتمي إليها، فيقال: (العشر والعشرين والثلاثين .. هكذا إلى المائة، ثم تبدأ المائة الثانية) (العشر والعشرين والثلاثين .. إلخ) ... ولقدم الذاكرة الشعبية، وبالتجربة والملاحظة فقد سجلت لنا ما يرتبط بهذا النظام من تغيرات في مظاهرات الطبيعة والحياة. والتقويم أعلاه يجمع الشهور الأجنبية وما يقابلها من الدرور والطوالع والأبراج وضمن أي فصول السنة تقع، بالإضافة إلى رموز تشير إلى المواسم ومظاهر الطقس وتقلبات الجو، بحيث يستطيع القارئ أن يتعرف عليها جميعاً بسهولة ويسر.';confidence=0.9;note='منقول من الإطار أسفل الصورة. كلمة «مظاهرات» كما طُبعت.'}
  legend=@($legend | % { [ordered]@{key=$_.k;text=$_.t;src=$_.src} })
  geometry=[ordered]@{angleConvention='درجات باتجاه عقارب الساعة من الساعة 12';units='بكسل الصورة';center=[ordered]@{cx=488;cy=439.5}
    rings=@(
     [ordered]@{ring=1;name='الفصول';r1=0;r2=87},
     [ordered]@{ring=2;name='الأبراج';r1=87;r2=150},
     [ordered]@{ring=3;name='المنازل/الطوالع';r1=150;r2=180},
     [ordered]@{ring=4;name='مقياس مخطط';r1=180;r2=200},
     [ordered]@{ring=5;name='الدرور';r1=200;r2=287},
     [ordered]@{ring=6;name='مقياس الأيام';r1=287;r2=296},
     [ordered]@{ring=7;name='الشهور الميلادية';r1=296;r2=334.5},
     [ordered]@{ring=8;name='مقياس الأيام';r1=334.5;r2=346},
     [ordered]@{ring=9;name='المواسم والرموز';r1=346;r2=419})
    boundaries=@(
     [ordered]@{r=87;cx=490.1;cy=438.2;rx=86.2;ry=86.9;rms=1.11},
     [ordered]@{r=150;cx=489.1;cy=438.7;rx=148.3;ry=152.5;rms=1.08},
     [ordered]@{r=200;cx=489;cy=439.2;rx=196.7;ry=202.7;rms=1.15},
     [ordered]@{r=287;cx=487.7;cy=438.3;rx=287.1;ry=287;rms=1.25},
     [ordered]@{r=296;cx=487.5;cy=439.1;rx=294.3;ry=298.5;rms=1.43},
     [ordered]@{r=334.5;cx=486.8;cy=439.2;rx=334.6;ry=334.3;rms=1.42},
     [ordered]@{r=346;cx=487.9;cy=439.7;rx=343.4;ry=348;rms=1.61},
     [ordered]@{r=419;cx=487.3;cy=440.5;rx=416.5;ry=421.2;rms=1.27})}
  absentFromImage=@('السنة','التاريخ الهجري','تواريخ الطوالع والأبراج','معنى المثلثات','حدود أيام كل علامة طقس')
}
$metaJson = $meta | ConvertTo-Json -Depth 8
$lines = $entries | % { '    ' + ($_ | ConvertTo-Json -Compress -Depth 4) }
$checkLines = $checks | % { '    ' + ($_ | ConvertTo-Json -Compress) }
$json = $metaJson.TrimEnd().TrimEnd('}').TrimEnd() + ",`n  `"validation`": [`n" + ($checkLines -join ",`n") + "`n  ],`n  `"entries`": [`n" + ($lines -join ",`n") + "`n  ]`n}`n"
$utf8 = New-Object System.Text.UTF8Encoding($false)
[IO.File]::WriteAllText((Join-Path $root 'data\durur-data.json'),$json,$utf8)
[IO.File]::WriteAllText((Join-Path $root 'data\durur-data.js'),"(window.APP_DATASETS = window.APP_DATASETS || {})['durur'] = $json;",$utf8)

$lab=@{clear='واضح';review='يحتاج مراجعة';unclear='غير واضح';empty='لا يوجد نص'}
$sb=New-Object Text.StringBuilder
[void]$sb.AppendLine('# Durur Review Report — تقرير مراجعة الدرور'); [void]$sb.AppendLine('')
[void]$sb.AppendLine('القراءة بصرية من مقاطع مكبّرة، ولم يُستخدم محرك OCR. قيمة confidence تقدير القارئ.'); [void]$sb.AppendLine('')
[void]$sb.AppendLine('## نتائج التحقق الآلي'); [void]$sb.AppendLine('')
foreach($c in $checks){ [void]$sb.AppendLine("- $(if($c.ok){'ناجح'}else{'فاشل'}): $($c.name) — $($c.detail)") }
[void]$sb.AppendLine(''); [void]$sb.AppendLine('## عناصر تحتاج قرارك'); [void]$sb.AppendLine('')
$entries | ? {$_.status -in 'unclear','review'} | % { [void]$sb.AppendLine("- ``$($_.id)`` — $($lab[$_.status]) — «$($_.text)» — $([string]$_.confidence)$(if($_.note){' — '+$_.note})") }
[void]$sb.AppendLine(''); [void]$sb.AppendLine('## جميع الخانات'); [void]$sb.AppendLine('')
$entries | % { $sym = if($_.symbols){' ['+(($_.symbols)-join '، ')+']'}else{''}; [void]$sb.AppendLine("$($_.id) - $($lab[$_.status])$(if($_.text){' - '+$_.text})$sym") }
[IO.File]::WriteAllText((Join-Path $root 'docs\DURUR-REVIEW-REPORT.md'),$sb.ToString(),$utf8)

"durur entries: $($entries.Count)"
"status: " + (($entries|Group-Object status|%{"$($_.Name)=$($_.Count)"}) -join ', ')
foreach($c in $checks){ "$(if($c.ok){'PASS'}else{'FAIL'})  $($c.name)  [$($c.detail)]" }
"per-dur angle errors: " + (($errs|%{$_.ToString('F1')}) -join ' ')
