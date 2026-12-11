# Builds a new year of the Ibn Omaira wheel from the 1428 data (data\calendar-data.json).
# Every day cell keeps its place on the wheel, so the solar rings (seasons, stars, boundary lines)
# stay right. Each cell gets the date of the target year that falls on the same day of the solar
# year: its Gregorian date, weekday and Umm al-Qura Hijri date. The Hijri month frame (ring 6) is
# rebuilt from the new dates, and weekday names in the boundary notes are shifted to match.
#
#   powershell -NoProfile -ExecutionPolicy Bypass -File tools\build-year.ps1 -HijriYear 1448
param([int]$HijriYear = 1448)
$ErrorActionPreference = 'Stop'
$root = Split-Path $PSScriptRoot -Parent
$utf8 = New-Object Text.UTF8Encoding($false)
$src = [IO.File]::ReadAllText((Join-Path $root 'data\calendar-data.json'), $utf8) | ConvertFrom-Json
$id = "ibn-omaira-$HijriYear"

$uq = New-Object Globalization.UmAlQuraCalendar
$AD = { param($n) -join (([string]$n).ToCharArray() | ForEach-Object { if ($_ -match '\d') { [char](0x0660 + [int][string]$_) } else { $_ } }) }
$WD = @('الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت')
$HM = @('محرم','صفر','ربيع الأول','ربيع الثاني','جمادى الأولى','جمادى الثانية','رجب','شعبان','رمضان','شوال','ذو القعدة','ذو الحجة')
$HMshort = @('محرم','صفر','ربيع أول','ربيع ثان','جمادى أول','جمادى ثان','رجب','شعبان','رمضان','شوال','ذو القعدة','ذو الحجة')

$oldStart = [datetime]$src.calendar.gregorianEpoch            # 1 Muharram 1428 = dayIndex 0
$newStart = $uq.ToDateTime($HijriYear, 1, 1, 0, 0, 0, 0)        # 1 Muharram of the target year
# dayIndex (in the old wheel) of the same month-day as the new start
$md = Get-Date -Year $oldStart.Year -Month $newStart.Month -Day $newStart.Day -Hour 0 -Minute 0 -Second 0 -Millisecond 0
if ($md -lt $oldStart) { $md = $md.AddYears(1) }
$k0 = [int](($md.Date - $oldStart.Date).TotalDays) % 364
$newDate = { param($i) $newStart.AddDays((($i - $k0) % 364 + 364) % 364) }
$shift = ((([int]((& $newDate 0) - $oldStart).TotalDays) % 7) + 7) % 7   # same for every cell: 364 = 52 weeks

$dates = @($src.entries | Where-Object category -eq 'date')
$dateErrors = 0
foreach ($e in $dates) {
  $g = & $newDate $e.dayIndex
  $cy = $uq.GetYear($g); $cm = $uq.GetMonth($g); $cd = $uq.GetDayOfMonth($g)
  $w = $WD[[int]$g.DayOfWeek]
  if ($WD[([array]::IndexOf($WD, $e.weekday) + $shift) % 7] -ne $w) { $dateErrors++ }
  $e.hijriYear = $cy; $e.hijriMonthNumber = $cm; $e.hijriMonth = $HM[$cm - 1]; $e.hijriDay = $cd
  $e.weekday = $w; $e.text = "$w $cd"; $e.gregorian = $g.ToString('yyyy-MM-dd'); $e.status = 'clear'; $e.confidence = 1; $e.note = $null
}

# ---- month frame: a month starts at the row of its 1st day (or the next row when the 1st is mid-row)
$rows = @{}; foreach ($e in $dates) { if (-not $rows.ContainsKey([int]$e.row)) { $rows[[int]$e.row] = $e } }
$nRows = [int]($rows.Keys | Measure-Object -Maximum).Maximum
$starts = @()
foreach ($e in ($dates | Where-Object hijriDay -eq 1)) {
  $r = [int]$e.row; if ([int]$e.column -gt 1) { $r = $r % $nRows + 1 }
  $starts += [pscustomobject]@{ row = $r; y = $e.hijriYear; m = $e.hijriMonthNumber }
}
$starts = @($starts | Sort-Object row)
$oldFrames = @($src.entries | Where-Object category -eq 'month')
$fr1 = $oldFrames[0].r1; $fr2 = $oldFrames[0].r2
$frames = @()
for ($k = 0; $k -lt $starts.Count; $k++) {
  $s = $starts[$k]; $n = $starts[($k + 1) % $starts.Count]
  $count = (($n.row - $s.row) + $nRows) % $nRows; if ($count -eq 0) { $count = $nRows }
  $label = $HMshort[$s.m - 1]; if ($s.y -ne $HijriYear) { $label += ' ' + (& $AD $s.y) + 'هـ' }
  $frames += [pscustomobject]@{ id = ''; ring = 6; section = 'month-frame'; sector = 0; row = $null; column = $null
    a1 = $rows[$s.row].a1; a2 = $rows[$n.row].a1; r1 = $fr1; r2 = $fr2; text = $label; category = 'month'
    confidence = 1; status = 'clear'; rows = $count; firstRow = $s.row; note = 'محسوب من تواريخ الخانات اليومية.' }
}
# number frames from the one that holds row 1
$first = 0; for ($k = 0; $k -lt $frames.Count; $k++) { $f = $frames[$k]; $end = $f.firstRow + $f.rows - 1; if (1 -ge $f.firstRow -and 1 -le $end -or ($end -gt $nRows -and 1 -le $end - $nRows)) { $first = $k } }
for ($k = 0; $k -lt $frames.Count; $k++) { $f = $frames[($first + $k) % $frames.Count]; $f.sector = $k + 1; $f.id = 'R6-F' + ($k + 1).ToString('00') }

# ---- weekday names in the printed boundary notes, and the title
$wdRe = '^(' + ($WD -join '|') + ')'
foreach ($e in $src.entries) {
  if ($e.category -eq 'boundary-date' -and $e.text -match $wdRe) {
    $old = $Matches[1]; $nw = $WD[([array]::IndexOf($WD, $old) + $shift) % 7]
    $e.text = $nw + $e.text.Substring($old.Length)
    $e.note = "$($e.note) يوم الأسبوع محسوب لسنة $(& $AD $HijriYear)هـ (المطبوع لسنة ١٤٢٨هـ: $old)."
  }
  if ($e.category -eq 'title') {
    $y = (& $AD $HijriYear)
    $e.text = $e.text -replace '١٤٢٨', $y
    $e.lines = @($e.lines | ForEach-Object { $_ -replace '١٤٢٨', $y })
  }
}

$entries = @($src.entries | Where-Object category -ne 'month') + $frames
$lens = @(); for ($m = 1; $m -le 12; $m++) { $lens += [pscustomobject]@{ number = $m; name = $HM[$m - 1]; days = $uq.GetDaysInMonth($HijriYear, $m) } }
$inYear = @($dates | Where-Object hijriYear -eq $HijriYear).Count
$yearDays = $uq.GetDaysInYear($HijriYear)
$frameRows = ($frames | Measure-Object rows -Sum).Sum
$checks = @(
  [pscustomobject]@{ name = "أول محرم $(& $AD $HijriYear)هـ بتقويم أم القرى"; ok = $true; detail = $newStart.ToString('yyyy-MM-dd') },
  [pscustomobject]@{ name = 'كل الخانات اليومية لها تاريخ'; ok = ($dates.Count -eq 364); detail = "$($dates.Count) خانة" },
  [pscustomobject]@{ name = "أيام سنة $HijriYear كلها في الدائرة"; ok = ($inYear -eq $yearDays); detail = "$inYear من $yearDays" },
  [pscustomobject]@{ name = 'تتابع أيام الأسبوع مثل السنة الأصلية (إزاحة ثابتة)'; ok = ($dateErrors -eq 0); detail = "$dateErrors خطأ، الإزاحة $shift" },
  [pscustomobject]@{ name = 'مجموع صفوف الشهور في الإطار = عدد الصفوف'; ok = ($frameRows -eq $nRows); detail = "$frameRows / $nRows" }
)
$cal = $src.calendar
$cal.hijriYear = $HijriYear
$cal.gregorianEpoch = $newStart.ToString('yyyy-MM-dd')
$cal.gregorianNote = "نسخة سنة $(& $AD $HijriYear)هـ محسوبة من تقويم ١٤٢٨هـ: كل خانة في موضعها الشمسي نفسه (النجوم والفصول لا تتغير)، وتاريخها الهجري ويومها وتاريخها الميلادي بتقويم أم القرى لهذه السنة. إطار الشهور الهجرية أعيد حسابه."
$cal.status = 'computed'
$out = [ordered]@{ id = $id; kind = $src.kind; calendar = $cal; source = $src.source; geometry = $src.geometry; legend = $src.legend
  hijriMonthLengths = $lens; absentFromImage = $src.absentFromImage; validation = $checks; entries = $entries }
if ($null -eq $src.legend) { $out.Remove('legend') }
$json = $out | ConvertTo-Json -Depth 12
[IO.File]::WriteAllText((Join-Path $root "data\calendar-data-$HijriYear.json"), $json, $utf8)
[IO.File]::WriteAllText((Join-Path $root "data\calendar-data-$HijriYear.js"), "(window.APP_DATASETS = window.APP_DATASETS || {})['$id'] = $json;", $utf8)
$cj = Join-Path $root "data\corrections\$id.json"
if (-not (Test-Path $cj)) {
  [IO.File]::WriteAllText($cj, '{}', $utf8)
  [IO.File]::WriteAllText((Join-Path $root "data\corrections\$id.js"), "(window.APP_CORRECTIONS = window.APP_CORRECTIONS || {})['$id'] = {};", $utf8)
}
"1 Muharram $HijriYear = $($newStart.ToString('yyyy-MM-dd')); k0=$k0; weekday shift=$shift"
$checks | ForEach-Object { '{0} {1}: {2}' -f ($(if ($_.ok) { 'OK ' } else { 'BAD' })), $_.name, $_.detail }
$frames | Sort-Object sector | ForEach-Object { '{0} {1} rows={2} from row {3} a={4}-{5}' -f $_.id, $_.text, $_.rows, $_.firstRow, $_.a1, $_.a2 }
