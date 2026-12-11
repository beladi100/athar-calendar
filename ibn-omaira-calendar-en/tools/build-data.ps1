# Builds data/calendar-data.json, data/calendar-data.js and docs/OCR-REVIEW-REPORT.md
# from the hand transcription below, and validates that transcription.
# PowerShell 5.1 reads scripts without BOM as ANSI, so run it through tools/build.cmd.
$ErrorActionPreference = 'Stop'
$root = $env:CAL_ROOT
if (-not $root) { throw 'Run this through tools/build.cmd' }

$weekdays = @{ s='السبت'; A='الأحد'; M='الاثنين'; T='الثلاثاء'; W='الأربعاء'; H='الخميس'; F='الجمعة' }
$weekOrder = 's','A','M','T','W','H','F'

# Measured radial lines of the daily ring (degrees clockwise from 12 o'clock, centre 515.5,525.5).
$L = 359.5,2.6,5.8,8.7,11.7,14.5,17.3,20.2,23.0,26.0,28.8,31.7,34.7,37.8,40.8,44.0,46.5,49.0,51.3,53.4,55.7,58.4,61.7,64.8,67.9,70.8,73.8,76.6,79.5,82.5,85.1,87.7,90.6,93.3,96.2,99.5,102.9,106.1,109.5,112.7,115.7,118.8,121.7,124.7,127.6,130.8,133.5,136.5,139.4,142.4,145.4,148.4,151.2,154.0,157.3,160.3,163.5,166.9,170.3,173.6,176.8,179.5,182.6,185.4,188.3,191.2,194.2,197.1,200.0,202.6,205.5,208.6,211.4,214.2,217.0,219.9,223.0,225.9,228.3,230.7,233.1,235.5,237.7,240.9,243.9,246.9,249.9,252.6,255.7,258.9,261.8,264.4,267.5,270.5,273.1,275.6,278.8,281.6,285.1,288.2,291.3,294.7,298.0,300.9,304.1,307.1,310.5,313.5,316.6,319.5,322.3,324.9,328.0,331.2,334.2,337.3,340.6,343.8,347.1,350.0,353.3,356.6,359.5

# Transcription read visually from unwrapped crops: rows clockwise from 359.5 deg, each row = outer|middle|inner column.
$transcription = @'
2A 3M 4T|5W 6H 7F|8s 9A 10M|11T 12W 13H|14F 15s 16A|17M 18T 19W|20H 21F 22s|23A 24M 25T|26W 27H 28F|29s 1A 2M
3T 4W 5H|6F 7s 8A|9M 10T 11W|12H 13F 14s|15A 16M 17T|18W 19H 20F|21s 22A 23M|24T 25W 26H|27F 28s BAR|29A 30M 1T
2W 3H 4F|5s 6A 7M|8T 9W 10H|11F 12s 13A|14M 15T 16W|17H 18F 19s|20A 21M 22T|23W 24H 25F|26s 27A 28M|29T 30W 1H
2F 3s 4A|5M 6T 7W|8H 9F 10s|11A 12M 13T|14W 15H 16F|17s 18A 19M|20T 21W 22H|23F 24s 25A|26M 27T 28W|29H 30F 1s
2A 3M 4T|5W 6H 7F|8s 9A 10M|11T 12W 13H|14F 15s 16A|17M 18T 19W|20H 21F 22s|23A 24M 25T|26W 27H 28F|29s 1A 2M
3T 4W 5H|6F 7s 8A|9M 10T 11W|12H 13F 14s|15A 16M 17T|18W 19H 20F|21s 22A 23M|24T 25W 26H|27F 28s 29A|30M 1T 2W
3H 4F 5s|6A 7M 8T|9W 10H 11F|12s 13A 14M|15T 16W 17H|18F 19s 20A|21M 22T 23W|24H 25F 26s|27A 28M 29T|30W 1H 2F
3s 4A 5M|6T 7W 8H|9F 1s 2A
3M 4T 5W|6H 7F 8s|9A 10M 11T|12W 13H 14F|15s 16A 17M|18T 19W 20H|21F 22s BAR|23A 24M 25T|26W 27H 28F|29s 30A 1M
2T 3W 4H|5F 6s 7A|8M 9T 10W|11H 12F 13s|14A 15M 16T|17W 18H 19F|20s 21A 22M|23T 24W 25H|26F 27s 28A|29M 1T 2W
3H 4F 5s|6A 7M 8T|9W 10H 11F|12s 13A 14M|15T 16W 17H|18F 19s 20A|21M 22T 23W|24H 25F 26s|27A 28M 29T
1W 2H 3F|4s 5A 6M|7T 8W 9H|10F 11s 12A|13M 14T 15W|16H 17F 18s|19A 20M 21T|22W 23H 24F|25s 26A 27M|28T 29W 30H
1F 2s 3A|4M 5T 6W|7H 8F 9s|10A 11M 12T|13W 14H 15F|16s 17A 18M|19T 20W 21H|22F 23s 24A|25M 26T 27W|28H 29F 1s
'@

# Hijri month sequence as it runs clockwise from the 359.5 deg line (the wheel opens mid-Jumada II).
$hijriSeq = @(
  @{m='جمادى الثانية';n=6;y=1428}, @{m='رجب';n=7;y=1428}, @{m='شعبان';n=8;y=1428}, @{m='رمضان';n=9;y=1428},
  @{m='شوال';n=10;y=1428}, @{m='ذو القعدة';n=11;y=1428}, @{m='ذو الحجة';n=12;y=1428}, @{m='محرم';n=1;y=1429},
  @{m='محرم';n=1;y=1428}, @{m='صفر';n=2;y=1428}, @{m='ربيع الأول';n=3;y=1428}, @{m='ربيع الثاني';n=4;y=1428},
  @{m='جمادى الأولى';n=5;y=1428}, @{m='جمادى الثانية';n=6;y=1428}
)

# Outer frame: label exactly as printed, angular range, rows covered.
$frame = @(
  @{t='جمادى ثان';a1=359.5;a2=28.8;rows=10}, @{t='رجب';a1=28.8;a2=55.7;rows=10}, @{t='شعبان';a1=55.7;a2=85.1;rows=10},
  @{t='رمضان';a1=85.1;a2=115.7;rows=10}, @{t='شوال';a1=115.7;a2=145.4;rows=10}, @{t='ذو القعدة';a1=145.4;a2=176.8;rows=10},
  @{t='ذو الحجة';a1=176.8;a2=205.5;rows=10}, @{t='محرم ١٤٢٩هـ';a1=205.5;a2=214.2;rows=3}, @{t='محرم';a1=214.2;a2=240.9;rows=10},
  @{t='صفر';a1=240.9;a2=270.5;rows=10}, @{t='ربيع أول';a1=270.5;a2=298.0;rows=9}, @{t='ربيع ثان';a1=298.0;a2=328.0;rows=10},
  @{t='جمادى أول';a1=328.0;a2=359.5;rows=10}
)

# Mansion/star ring: 15 names repeated in each half. u = reading is not certain.
$starNames = @(
  @{t='المرزم';c=0.8}, @{t='الذراع';c=0.9}, @{t='النثرة';c=0.9}, @{t='الطرف';c=0.95}, @{t='الجبهة';c=0.9},
  @{t='الزبرة';c=0.9}, @{t='العطف';c=0.8}, @{t='السماك';c=0.7},
  @{t='غير مقروء';c=0.3;cand='يشبه «السماك» بصيغة مختلفة؛ يظهر نقط أعلى الحرف وأسفله'},
  @{t='العقرب';c=0.85}, @{t='العقيرب';c=0.85}, @{t='الكف';c=0.95}, @{t='الثريا';c=0.95}, @{t='التويبع';c=0.75}, @{t='الجوزاء';c=0.85}
)
$starRows = 4,4,4,4,5,4,4,4,4,4,4,4,4,4,4
$tints = @{ 'الطرف'='#cfe5d6'; 'الكف'='#d3e39a'; 'الثريا'='#d3e39a' }

$entries = New-Object System.Collections.ArrayList
function Add-Entry($o) { [void]$entries.Add([pscustomobject]$o) }

# ---- ring 1
Add-Entry ([ordered]@{id='R1-C01';ring=1;section='center';sector=1;row=$null;column=$null;a1=0;a2=360;r1=0;r2=80;text='تقويم ابن عميرة الزراعي والمناخي ١٤٢٨هـ';lines=@('تقويم','ابن عميرة','الزراعي والمناخي','١٤٢٨هـ');category='title';confidence=0.97;status='clear';note='يقرأ النص المطبوع «ابن عميرة» بالميم.'})

# ---- ring 2: seasons
$seasons = @(@('القيظ',314.2,16.5),@('الخريف',16.5,76.3),@('الشتاء',76.3,135.8),@('الربيع',135.8,255.7),@('الصيف',255.7,314.2))
$i=0; foreach($x in $seasons){ $i++; Add-Entry ([ordered]@{id=('R2-S{0:00}' -f $i);ring=2;section='seasons';sector=$i;row=$null;column=$null;a1=$x[1];a2=$x[2];r1=80;r2=133.5;text=$x[0];category='season';confidence=0.97;status='clear';note=$null}) }

# ---- ring 3: coloured band
$bands = @(
 @{t='الكنة';a=314.2;b=346.7;c=0.9;f='#e8a94a'},
 @{t=$null;a=346.7;b=16.5;c=0.9;f='#e07a35'},
 @{t='الغب';a=16.5;b=47.6;c=0.8;f='#e6b64c'},
 @{t='الخص';a=47.6;b=76.3;c=0.75;f='#dcd54f'},
 @{t=$null;a=76.3;b=135.8;c=0.9;f='#dfe84e'},
 @{t='غير مقروء';a=135.8;b=179.6;c=0.3;f='#6fa8c9';n='نص صغير بخطين يقطعه أثر طيّة الورق؛ الجزء الأخير يشبه «السود». مقطع المراجعة: docs/review-crops/ring3-135-180.png'},
 @{t='الأسدية';a=179.6;b=216.9;c=0.55;f='#6ca6cd';n='قراءة غير مؤكدة بسبب أثر طيّة الورق.'},
 @{t='الذكور';a=216.9;b=255.7;c=0.85;f='#6ca6cd'},
 @{t=$null;a=255.7;b=314.2;c=0.9;f='#b6dc55'}
)
$i=0; foreach($x in $bands){ $i++; $st = if($x.t -eq $null){'empty'} elseif($x.c -lt 0.6){'unclear'} elseif($x.c -lt 0.85){'review'} else {'clear'}
 Add-Entry ([ordered]@{id=('R3-B{0:00}' -f $i);ring=3;section='coloured-band';sector=$i;row=$null;column=$null;a1=$x.a;a2=$x.b;r1=133.5;r2=185.5;text=$x.t;category='seasonal-subdivision';confidence=$x.c;status=$st;fill=$x.f;note=$(if($x.n){$x.n}elseif($x.t -eq $null){'لا يظهر نص داخل هذا القطاع.'}else{$null})}) }

# ---- boundary captions printed either side of the five season lines (rings 2-3)
$caps = @(
 @(16.5,'الأربعاء ٦ من الذراع','الخميس ٧ من الذراع','W','H','الذراع',1),
 @(76.3,'الثلاثاء ٦ من العطف','الأربعاء ٧ من العطف','T','W','العطف',1),
 @(135.8,'السبت ٦ من الكف','الأحد ٧ من الكف','s','A','الكف',1),
 @(255.7,'الثلاثاء ٦ من العطف','الأربعاء ٧ من العطف','T','W','العطف',2),
 @(314.2,'السبت ٦ من الكف','الأحد ٧ من الكف','s','A','الكف',2)
)
$i=0; foreach($x in $caps){ $i++
 Add-Entry ([ordered]@{id=('R2-B{0:00}a' -f $i);ring=2;section='season-boundary';sector=$i;row=$null;column=1;a1=$x[0]-2;a2=$x[0];r1=80;r2=185.5;text=$x[1];category='boundary-date';confidence=0.8;status='review';note='تعليق مطبوع قبل خط الفصل.'})
 Add-Entry ([ordered]@{id=('R2-B{0:00}b' -f $i);ring=2;section='season-boundary';sector=$i;row=$null;column=2;a1=$x[0];a2=$x[0]+2;r1=80;r2=185.5;text=$x[2];category='boundary-date';confidence=0.8;status='review';note='تعليق مطبوع بعد خط الفصل.'}) }

# ---- ring 4: 30 star sectors, starting at المرزم on the top line
$starRowIndex=0; $sector=0; $rowStar=@{}
foreach($half in 1,2){ for($k=0;$k -lt 15;$k++){ $sector++; $s=$starNames[$k]; $n=$starRows[$k]
  $a1=$L[$starRowIndex]; $a2=$L[$starRowIndex+$n]
  for($r=$starRowIndex;$r -lt $starRowIndex+$n;$r++){ $rowStar[$r]=$sector }
  $st= if($s.c -lt 0.6){'unclear'} elseif($s.c -lt 0.85){'review'} else {'clear'}
  Add-Entry ([ordered]@{id=('R4-M{0:00}' -f $sector);ring=4;section=('half-'+$half);sector=$sector;row=$null;column=$null;a1=$a1;a2=$a2;r1=185.5;r2=246.7;text=$s.t;category='astronomical';confidence=$s.c;status=$st;fill=$tints[$s.t];rows=$n;firstRow=($starRowIndex+1);note=$s.cand})
  $starRowIndex+=$n } }

# ---- ring 5: daily cells
$rowsTxt = (($transcription -split "`r?`n") | Where-Object {$_.Trim()}) -join '|'
$rows = $rowsTxt -split '\|'
$cols = @(@{c=1;r1=381;r2=453.4},@{c=2;r1=316;r2=381},@{c=3;r1=246.7;r2=316})
# Cells where the print is visibly blurred or crossed by a line/crease in the crops.
$lowConf = @{ '1428-1-4'='الرقم مطموس ويشبه ٣؛ يؤيد التسلسل قراءته ٤.'; '1428-1-28'='مطموس بأثر طباعة.'; '1428-12-11'='يقطعه خط.'; '1428-12-14'='مطموس بأثر طباعة.'; '1428-6-16'='يقطعه خط.'; '1428-7-26'='مطموس جزئياً.'; '1428-2-11'='قريب من أثر طيّة الورق.' }
$errors = New-Object System.Collections.ArrayList
$seqIdx=0; $prevDay=$null; $prevW=$null; $total=0; $dayRows=@()
for($r=0;$r -lt $rows.Count;$r++){
  $tok = $rows[$r].Trim() -split '\s+'
  if($tok.Count -ne 3){ [void]$errors.Add("row $($r+1) has $($tok.Count) cells") }
  for($c=0;$c -lt 3;$c++){
    $id = 'R5-{0:000}-{1}' -f ($r+1),($c+1)
    if($tok[$c] -eq 'BAR'){
      Add-Entry ([ordered]@{id=$id;ring=5;section='daily';sector=$rowStar[$r];row=($r+1);column=($c+1);a1=$L[$r];a2=$L[$r+1];r1=$cols[$c].r1;r2=$cols[$c].r2;text=$null;category='marker';confidence=0.97;status='clear';marker='black-bar';note='مستطيل أسود يحل محل خانة يوم. معناه غير مذكور في الصورة.'})
      continue }
    if($tok[$c] -notmatch '^(\d+)([sAMTWHF])$'){ [void]$errors.Add("bad token $($tok[$c])"); continue }
    $d=[int]$Matches[1]; $w=$Matches[2]
    if($prevDay -ne $null -and $d -eq 1){ $seqIdx++ } elseif($prevDay -ne $null -and $d -ne $prevDay+1){ [void]$errors.Add("day jump $prevDay -> $d at $id") }
    if($prevW -ne $null){ $exp=$weekOrder[($weekOrder.IndexOf($prevW)+1)%7]; if($exp -cne $w -and -not ($prevDay -eq 9 -and $hijriSeq[$seqIdx].y -eq 1428 -and $seqIdx -eq 8)){ [void]$errors.Add("weekday break at $id : $prevW -> $w") } }
    $h=$hijriSeq[$seqIdx]; $key="$($h.y)-$($h.n)-$d"; $conf=0.95; $status='clear'; $note=$null
    if($lowConf.ContainsKey($key)){ $conf=0.7; $status='review'; $note=$lowConf[$key] }
    Add-Entry ([ordered]@{id=$id;ring=5;section='daily';sector=$rowStar[$r];row=($r+1);column=($c+1);a1=$L[$r];a2=$L[$r+1];r1=$cols[$c].r1;r2=$cols[$c].r2;text=("{0} {1}" -f $weekdays[$w],$d);category='date';confidence=$conf;status=$status;hijriYear=$h.y;hijriMonthNumber=$h.n;hijriMonth=$h.m;hijriDay=$d;weekday=$weekdays[$w];note=$note})
    $prevDay=$d; $prevW=$w; $total++
  }
}

# ---- ring 6: month frame
$i=0; $rowCursor=0; foreach($f in $frame){ $i++
  $note=$null; if($f.t -eq 'ذو الحجة'){ $note='يعلو الاسم رمز صغير يشبه الكعبة.' }
  Add-Entry ([ordered]@{id=('R6-F{0:00}' -f $i);ring=6;section='month-frame';sector=$i;row=$null;column=$null;a1=$f.a1;a2=$f.a2;r1=453.4;r2=500;text=$f.t;category='month';confidence=0.95;status='clear';rows=$f.rows;firstRow=($rowCursor+1);note=$note})
  $rowCursor+=$f.rows }

# ---- symbols
Add-Entry ([ordered]@{id='MK-D1';ring=4;section='marker';sector=4;row=$null;column=$null;a1=44.3;a2=44.3;r1=197.7;r2=197.7;text=$null;category='marker';confidence=0.97;status='clear';marker='dot';note='نقطة سوداء داخل قطاع الطرف. معناها غير مذكور في الصورة.'})
Add-Entry ([ordered]@{id='MK-D2';ring=4;section='marker';sector=19;row=$null;column=$null;a1=223.0;a2=223.0;r1=197;r2=197;text=$null;category='marker';confidence=0.97;status='clear';marker='dot';note='نقطة سوداء داخل قطاع الطرف في النصف الثاني. معناها غير مذكور في الصورة.'})

# ---- validation
$checks = New-Object System.Collections.ArrayList
function Check($name,$ok,$detail){ [void]$checks.Add([pscustomobject]@{name=$name;ok=[bool]$ok;detail=$detail}) }
$cells=$entries | Where-Object {$_.ring -eq 5}
$days=$cells | Where-Object {$_.category -eq 'date'}
Check 'عدد الصفوف = عدد الخطوط الشعاعية المقيسة' ($rows.Count -eq ($L.Count-1)) "$($rows.Count) صفاً / $($L.Count-1) خطاً"
Check 'مجموع صفوف الشهور في الإطار = عدد الصفوف' ((($frame|ForEach-Object{$_.rows})|Measure-Object -Sum).Sum -eq $rows.Count) "$(($frame|ForEach-Object{$_.rows}|Measure-Object -Sum).Sum)"
Check 'مجموع صفوف المنازل = عدد الصفوف' ($starRowIndex -eq $rows.Count) "$starRowIndex"
Check 'تسلسل الأيام وأيام الأسبوع دون انقطاع' ($errors.Count -eq 0) "$($errors.Count) خطأ"
$y28=@($days|Where-Object {$_.hijriYear -eq 1428}).Count; $y29=@($days|Where-Object {$_.hijriYear -eq 1429}).Count
Check 'خانات السنة 1428 + محرم 1429 + المستطيلان = كل الخانات' (($y28+$y29+2) -eq @($cells).Count) "$y28 + $y29 + 2 = $(@($cells).Count)"
# The five printed season captions must agree with the daily ring, computed independently.
$capResults=@()
foreach($x in $caps){
  $sec = $entries | Where-Object {$_.ring -eq 4 -and $_.note -ne 'x' -and $_.text -eq $x[5]} | Select-Object -Index ($x[6]-1)
  $inSec = @($days | Where-Object {$_.sector -eq $sec.sector} | Sort-Object row,column)
  $d6=$inSec[5]; $d7=$inSec[6]
  $ok = ($d6.weekday -eq $weekdays[$x[3]]) -and ($d7.weekday -eq $weekdays[$x[4]])
  Check ("التعليق «$($x[1])» يطابق الخانة اليومية") $ok "اليوم 6=$($d6.text) ($($d6.hijriMonth))، اليوم 7=$($d7.text)"
}

# ---- output
$months=@{}; foreach($d in $days){ $k="$($d.hijriYear)-$($d.hijriMonthNumber)"; if(-not $months[$k] -or $d.hijriDay -gt $months[$k]){$months[$k]=$d.hijriDay} }
$monthLens = foreach($n in 1..12){ [ordered]@{number=$n;name=($hijriSeq|Where-Object {$_.n -eq $n}|Select-Object -First 1).m;days=$months["1428-$n"]} }

# ---- Gregorian dates are NOT printed. 1 Muharram 1428 is printed as a Saturday = 20 Jan 2007;
# each cell then follows the printed sequence. Umm al-Qura (.NET) is an independent check.
$epoch = [datetime]'2007-01-20'
$cum=@{}; $acc=0; foreach($n in 1..12){ $cum[$n]=$acc; $acc+=$months["1428-$n"] }
$dowName = 'الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'
$uq = New-Object System.Globalization.UmAlQuraCalendar
$uqMatch=0; $uqMiss=@(); $wdMiss=0
foreach($d in $days){
  $idx = if($d.hijriYear -eq 1429){ $acc + $d.hijriDay - 1 } else { $cum[$d.hijriMonthNumber] + $d.hijriDay - 1 }
  $g = $epoch.AddDays($idx)
  $d | Add-Member -NotePropertyName dayIndex -NotePropertyValue $idx
  $d | Add-Member -NotePropertyName gregorian -NotePropertyValue $g.ToString('yyyy-MM-dd')
  if($dowName[[int]$g.DayOfWeek] -ne $d.weekday){ $wdMiss++ }
  $tag = "$($d.hijriDay)/$($d.hijriMonthNumber)/$($d.hijriYear)"
  try { $u=$uq.ToDateTime($d.hijriYear,$d.hijriMonthNumber,$d.hijriDay,0,0,0,0); if($u.Date -eq $g.Date){$uqMatch++}else{$uqMiss+=$tag} } catch { $uqMiss+=$tag }
}
Check 'يوم الأسبوع المطبوع يطابق التاريخ الميلادي المحسوب' ($wdMiss -eq 0) "$wdMiss اختلاف"
Check 'التواريخ تطابق تقويم أم القرى (تحقق مستقل)' ($uqMiss.Count -eq 0) ("$uqMatch من $(@($days).Count)" + $(if($uqMiss.Count){'؛ يختلف: ' + (($uqMiss | Select-Object -First 6) -join '، ')}else{''}))

$meta=[ordered]@{
  id='ibn-omaira-1428'
  kind='hijri-wheel'
  calendar=[ordered]@{name='تقويم ابن عميرة';nameNote='المطبوع في المركز «ابن عميرة».';type='زراعي ومناخي';hijriYear=1428;gregorianEpoch='2007-01-20';gregorianNote='التاريخ الميلادي غير مطبوع في الصورة؛ حُسب من يوم الأسبوع المطبوع لأول محرم ١٤٢٨ (السبت) مع تتابع الخانات.';schemaVersion=1;status='structure-approved'}
  source=[ordered]@{image='assets/original-calendar.png';originalBytes='assets/original-calendar.webp';widthPx=1031;heightPx=1053;method='قراءة بصرية لمقاطع مكبّرة ومفرودة قطبياً؛ لم يُستخدم محرك OCR لعدم توفره على الجهاز.';confidenceMeaning='تقدير القارئ وليس قياساً إحصائياً.'}
  geometry=[ordered]@{angleConvention='درجات باتجاه عقارب الساعة من الساعة 12';units='بكسل الصورة الأصلية';center=[ordered]@{cx=515.5;cy=525.5}
    rings=@(
     [ordered]@{ring=1;name='المركز';r1=0;r2=80},
     [ordered]@{ring=2;name='الفصول';r1=80;r2=133.5},
     [ordered]@{ring=3;name='الشريط الملوّن';r1=133.5;r2=185.5},
     [ordered]@{ring=4;name='النجوم/المنازل';r1=185.5;r2=246.7},
     [ordered]@{ring=5;name='الأيام';r1=246.7;r2=453.4},
     [ordered]@{ring=6;name='إطار الشهور';r1=453.4;r2=500})
    boundariesNote='r اسم منطقي للحد؛ موضعه الفعلي قطع ناقص مقيس لأن الورقة الممسوحة ليست دائرية تماماً. rms بالبكسل.'
    boundaries=@(
     [ordered]@{r=80;cx=517.2;cy=527.8;rx=80.2;ry=79.3;rms=0.82},
     [ordered]@{r=133.5;cx=516.5;cy=528.1;rx=134.1;ry=136.2;rms=1.3},
     [ordered]@{r=185.5;cx=516.6;cy=528.1;rx=183.8;ry=188;rms=1.42},
     [ordered]@{r=246.7;cx=516.4;cy=524.7;rx=247.3;ry=252;rms=1.05},
     [ordered]@{r=316;cx=514.9;cy=525.4;rx=313.8;ry=312.7;rms=1.32},
     [ordered]@{r=381;cx=514.8;cy=525.5;rx=380.9;ry=381.7;rms=1.37},
     [ordered]@{r=453.4;cx=514.2;cy=525.8;rx=451.7;ry=460.2;rms=1.42},
     [ordered]@{r=500;cx=515.7;cy=524.4;rx=496.8;ry=508.3;rms=1.41})
    borderYellow=[ordered]@{r1=500;r2=520;cx=510.4;cy=528.5}}
  hijriMonthLengths=@($monthLens)
  absentFromImage=@('التاريخ الميلادي','نص زراعي لكل يوم','نص مناخي لكل يوم','مفتاح يشرح النقطتين والمستطيلين والألوان')
}
$metaJson = $meta | ConvertTo-Json -Depth 8
$lines = $entries | ForEach-Object { '    ' + ($_ | ConvertTo-Json -Compress -Depth 4) }
$checkLines = $checks | ForEach-Object { '    ' + ($_ | ConvertTo-Json -Compress) }
$json = $metaJson.TrimEnd().TrimEnd('}').TrimEnd() + ",`n  `"validation`": [`n" + ($checkLines -join ",`n") + "`n  ],`n  `"entries`": [`n" + ($lines -join ",`n") + "`n  ]`n}`n"
$utf8 = New-Object System.Text.UTF8Encoding($false)
New-Item -ItemType Directory -Force (Join-Path $root 'data'),(Join-Path $root 'docs') | Out-Null
[IO.File]::WriteAllText((Join-Path $root 'data\calendar-data.json'),$json,$utf8)
[IO.File]::WriteAllText((Join-Path $root 'data\calendar-data.js'),"(window.APP_DATASETS = window.APP_DATASETS || {})['ibn-omaira-1428'] = $json;",$utf8)

# ---- review report
$lab=@{clear='واضح';review='يحتاج مراجعة';unclear='غير واضح';empty='لا يوجد نص'}
$sb=New-Object Text.StringBuilder
[void]$sb.AppendLine('# OCR Review Report — تقرير مراجعة القراءة'); [void]$sb.AppendLine('')
[void]$sb.AppendLine('القراءة بصرية من مقاطع مكبّرة، ولم يُستخدم محرك OCR. قيمة confidence تقدير القارئ.'); [void]$sb.AppendLine('')
[void]$sb.AppendLine('## نتائج التحقق الآلي'); [void]$sb.AppendLine('')
foreach($c in $checks){ [void]$sb.AppendLine("- $(if($c.ok){'ناجح'}else{'فاشل'}): $($c.name) — $($c.detail)") }
[void]$sb.AppendLine(''); [void]$sb.AppendLine('## عناصر تحتاج قرارك'); [void]$sb.AppendLine('')
$entries | Where-Object {$_.status -in 'unclear','review'} | ForEach-Object { [void]$sb.AppendLine("- ``$($_.id)`` — $($lab[$_.status]) — «$($_.text)» — $([string]$_.confidence)$(if($_.note){' — '+$_.note})") }
[void]$sb.AppendLine(''); [void]$sb.AppendLine('## جميع الخانات'); [void]$sb.AppendLine('')
$entries | ForEach-Object { [void]$sb.AppendLine("$($_.id) - $($lab[$_.status])$(if($_.text){' - '+$_.text})") }
[IO.File]::WriteAllText((Join-Path $root 'docs\OCR-REVIEW-REPORT.md'),$sb.ToString(),$utf8)

"entries: $($entries.Count)"
$summary=$entries|Group-Object status|ForEach-Object{"$($_.Name)=$($_.Count)"}; "status: $($summary -join ', ')"
"months: " + (($monthLens|ForEach-Object{"$($_.number):$($_.days)"}) -join ' ') + "  total=$y28 plus1429=$y29"
foreach($c in $checks){ "$(if($c.ok){'PASS'}else{'FAIL'})  $($c.name)  [$($c.detail)]" }
if($errors.Count){ $errors | ForEach-Object { "ERR $_" } }
