# Builds the English edition of Athar from the Arabic files.
#   athar-english.html          <- the main Arabic page (with its embedded pages)
#   ibn-omaira-calendar-en\     <- ibn-omaira-calendar\
# Run after any change to the Arabic files:
#   powershell -ExecutionPolicy Bypass -File translate\build-english.ps1
# Arabic text with no dictionary entry stays Arabic and is listed at the end;
# run extract.ps1 to collect it for translation.
. "$PSScriptRoot\sources.ps1"

$dict = New-Object 'System.Collections.Generic.Dictionary[string,string]' ([StringComparer]::Ordinal)
foreach ($line in [IO.File]::ReadAllLines((Join-Path $PSScriptRoot 'dictionary.tsv'), $Utf8)) {
  $i = $line.IndexOf("`t"); if ($i -gt 0) { $dict[$line.Substring(0, $i)] = $line.Substring($i + 1) }
}
$script:missing = New-Object Collections.Hashtable ([StringComparer]::Ordinal)

$Weekdays = New-Object Collections.Hashtable ([StringComparer]::Ordinal)
$wdAr = @(0x627,0x644,0x623,0x62D,0x62F), @(0x627,0x644,0x627,0x62B,0x646,0x64A,0x646), @(0x627,0x644,0x62B,0x644,0x627,0x62B,0x627,0x621),
        @(0x627,0x644,0x623,0x631,0x628,0x639,0x627,0x621), @(0x627,0x644,0x62E,0x645,0x64A,0x633), @(0x627,0x644,0x62C,0x645,0x639,0x629), @(0x627,0x644,0x633,0x628,0x62A)
$wdEn = 'Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'
for ($i = 0; $i -lt 7; $i++) { $Weekdays[(-join ($wdAr[$i] | ForEach-Object { [char]$_ }))] = $wdEn[$i] }
$WeekdayNumRx = New-Object Text.RegularExpressions.Regex '^(\S+) ([0-9٠-٩]+)$'

# Characters that would break the JavaScript, JSON or HTML the phrase sits in.
function Protect-Text([string]$s) {
  return $s.Replace("'", [string][char]0x2019).Replace('"', [string][char]0x201D).Replace('`', [string][char]0x2019).Replace('\', '/').Replace('<', [string][char]0x2039).Replace('>', [string][char]0x203A)
}

function Get-English([string]$key) {
  if ($dict.ContainsKey($key)) { return Protect-Text $dict[$key] }
  if ($DigitsOnlyRx.IsMatch($key)) { return (Convert-Digits $key) }
  $m = $WeekdayNumRx.Match($key)
  if ($m.Success -and $Weekdays.ContainsKey($m.Groups[1].Value)) { return $Weekdays[$m.Groups[1].Value] + ' ' + (Convert-Digits $m.Groups[2].Value) }
  $script:missing[$key] = 1
  return $null
}

$UrlRx = New-Object Text.RegularExpressions.Regex 'https?://[^\s"''<>`)\]]+'

function Convert-Text([string]$text) {
  $text = Expand-ArabicEscapes $text
  # A lone "م" is the CE suffix after a year, except as the numbering column heading.
  $text = $text.Replace('<th>' + [char]0x0645 + '</th>', '<th>#</th>')
  # Arabic inside links is part of the address and must stay as it is.
  $urls = $UrlRx.Matches($text); $u = 0
  $text = $PhraseRx.Replace($text, {
    param($m)
    while ($u -lt $urls.Count -and ($urls[$u].Index + $urls[$u].Length) -le $m.Index) { $u++ }
    if ($u -lt $urls.Count -and $urls[$u].Index -le $m.Index) { return $m.Value }
    $start = $m.Index; $end = $m.Index + $m.Length
    # Letters inside a regular-expression class such as [ا-ي] are code, not text.
    if (($start -gt 0 -and $text[$start - 1] -eq '[') -or ($end -lt $text.Length -and $text[$end] -eq ']')) { return $m.Value }
    # A lone letter that fills a whole string literal ('و', "ه") is a letter-normalization value in code.
    if ($m.Length -eq 1 -and $start -gt 0 -and $end -lt $text.Length -and "'""".Contains([string]$text[$start - 1]) -and $text[$end] -eq $text[$start - 1] -and
        $text.Substring([Math]::Max(0, $start - 12), [Math]::Min(12, $start)) -match '/[gimsuy]*,\s*["'']$') { return $m.Value }
    $v = $m.Value
    $lead = $v.Length - $v.TrimStart().Length; $trail = $v.Length - $v.TrimEnd().Length
    $core = $v.Substring($lead, $v.Length - $lead - $trail)
    $en = Get-English (Get-PhraseKey $core)
    if ($null -eq $en) { return $v }
    # An Arabic word used as an unquoted object key ({key:...}) must become a quoted key.
    if ($lead -eq 0 -and $start -gt 0 -and '{,'.Contains([string]$text[$start - 1])) {
      if ($trail -eq 0 -and $end -lt $text.Length -and $text[$end] -eq ':' -and $core -notmatch '\s') { return '"' + $en + '"' }
      # Use the bare word's own translation so lookups by that word still find the key.
      if ($core -match '^[^\s:]+:$') {
        $k = Get-English $core.TrimEnd(':'); if ($null -eq $k) { $k = $en.TrimEnd().TrimEnd(':').TrimEnd() }
        return '"' + $k + '":' + $v.Substring($v.Length - $trail)
      }
    }
    # Arabic suffixes such as AH follow a number or a template value directly; English needs a space.
    if ($lead -eq 0 -and $start -gt 0 -and $en -match '^[A-Za-z]' -and '0123456789}'.Contains([string]$text[$start - 1])) { $en = ' ' + $en }
    return $v.Substring(0, $lead) + $en + $v.Substring($v.Length - $trail)
  })
  # Left-to-right layout and English number and date formats.
  $text = $text.Replace('lang="ar"', 'lang="en"').Replace("lang='ar'", "lang='en'").Replace('dir="rtl"', 'dir="ltr"').Replace("dir='rtl'", "dir='ltr'")
  $text = [regex]::Replace($text, 'direction:\s*rtl', 'direction:ltr')
  $text = [regex]::Replace($text, '(["''])ar-[A-Z]{2}(?=[-"''])', '${1}en-GB')
  $text = [regex]::Replace($text, '(["''])ar(["''])', '${1}en${2}')
  $text = [regex]::Replace($text, '(["''])ar-u-', '${1}en-GB-u-')
  # Arrows point the reading direction: swap them for left-to-right text.
  $text = $text.Replace([string][char]0x2190, [string][char]0xE000).Replace([string][char]0x2192, [string][char]0x2190).Replace([string][char]0xE000, [string][char]0x2192)
  return $text
}

# Main page and the pages embedded in it.
$main = [IO.File]::ReadAllText($MainArabic, $Utf8)
$main = $BlobRx.Replace($main, {
  param($m)
  $html = Convert-Text ($Utf8.GetString([Convert]::FromBase64String($m.Groups[1].Value)))
  return 'var B="' + [Convert]::ToBase64String($Utf8.GetBytes($html)) + '"'
})
$main = Convert-Text $main
# Show each city by its English name (field 2) once the search index, which keeps the Arabic name, is built.
$cityAnchor = '+"|"+r[5].toLowerCase())),'
if ($main.Contains($cityAnchor)) { $main = $main.Replace($cityAnchor, $cityAnchor + '_n.forEach(r=>{if(r[2])r[1]=r[2]}),') }
else { Write-Warning 'City-name patch not applied: the city index code changed.' }
$main = $main.Replace('src="ibn-omaira-calendar/','src="ibn-omaira-calendar-en/').Replace('href="ibn-omaira-calendar/', 'href="ibn-omaira-calendar-en/')
[IO.File]::WriteAllText($MainEnglish, $main, $Utf8)
"Wrote $MainEnglish"

# Calendar sub-app: a translated copy next to the Arabic one.
if (Test-Path $CalEnglish) { Remove-Item $CalEnglish -Recurse -Force }
Copy-Item $CalArabic $CalEnglish -Recurse
foreach ($rel in Get-CalendarTextFiles) {
  $p = Join-Path $CalEnglish $rel
  [IO.File]::WriteAllText($p, (Convert-Text ([IO.File]::ReadAllText($p, $Utf8))), $Utf8)
}
"Wrote $CalEnglish"

if ($script:missing.Count) {
  "$($script:missing.Count) phrases have no English yet (run extract.ps1):"
  $script:missing.Keys | Select-Object -First 40
} else { 'Every Arabic phrase was translated.' }
