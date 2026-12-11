# Lists every text source of the Arabic app that the English build translates.
. "$PSScriptRoot\common.ps1"

$MainArabic = Join-Path $Root ([string][char]0x0627 + [char]0x0644 + [char]0x062A + [char]0x0642 + [char]0x0648 + [char]0x064A + [char]0x0645 + ' ' + [char]0x0627 + [char]0x0644 + [char]0x0639 + [char]0x0631 + [char]0x0628 + [char]0x064A + '.html')
$MainEnglish = Join-Path $Root 'athar-english.html'
$CalArabic = Join-Path $Root 'ibn-omaira-calendar'
$CalEnglish = Join-Path $Root 'ibn-omaira-calendar-en'
$BlobRx = New-Object Text.RegularExpressions.Regex 'var B="([A-Za-z0-9+/=]{1000,})"'

# Files of the calendar sub-app that hold text to translate (paths relative to its folder).
function Get-CalendarTextFiles {
  Get-ChildItem $CalArabic -Recurse -File -Include *.html, *.js, *.css, *.json |
    Where-Object { $_.FullName -notmatch '\\(docs|tools)\\' } |
    ForEach-Object { $_.FullName.Substring($CalArabic.Length + 1) }
}

# Every text in reading order: the main page, the pages embedded in it, then the calendar files.
function Get-SourceTexts {
  $main = Expand-ArabicEscapes ([IO.File]::ReadAllText($MainArabic, $Utf8))
  $list = New-Object Collections.Generic.List[object]
  $list.Add([pscustomobject]@{ Name = 'main'; Text = $main })
  $i = 0
  foreach ($m in $BlobRx.Matches($main)) {
    $html = $Utf8.GetString([Convert]::FromBase64String($m.Groups[1].Value))
    $list.Add([pscustomobject]@{ Name = "embedded$i"; Text = (Expand-ArabicEscapes $html) }); $i++
  }
  foreach ($rel in Get-CalendarTextFiles) {
    $list.Add([pscustomobject]@{ Name = "calendar\$rel"; Text = (Expand-ArabicEscapes ([IO.File]::ReadAllText((Join-Path $CalArabic $rel), $Utf8))) })
  }
  return $list
}
