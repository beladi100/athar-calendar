# Adds new translations to dictionary.tsv.
# Input: missing.tsv (id <TAB> Arabic, from extract.ps1) and work\en-*.tsv (id <TAB> English).
# An English value of "(empty)" removes the phrase; "=" keeps the Arabic unchanged (letters used in search code, URL parts).
. "$PSScriptRoot\common.ps1"

$ids = New-Object Collections.Hashtable ([StringComparer]::Ordinal)
foreach ($line in [IO.File]::ReadAllLines((Join-Path $PSScriptRoot 'missing.tsv'), $Utf8)) {
  $p = $line.Split("`t"); if ($p.Length -ge 2) { $ids[$p[0]] = $p[$p.Length - 1] }
}
$dictFile = Join-Path $PSScriptRoot 'dictionary.tsv'
$dict = New-Object Collections.Specialized.OrderedDictionary ([StringComparer]::Ordinal)
if (Test-Path $dictFile) {
  foreach ($line in [IO.File]::ReadAllLines($dictFile, $Utf8)) { $p = $line.Split("`t"); if ($p.Length -ge 2) { $dict[$p[0]] = $p[1] } }
}
$added = 0
foreach ($f in Get-ChildItem (Join-Path $PSScriptRoot 'work') -Filter 'en-*.tsv' | Sort-Object Name) {
  foreach ($line in [IO.File]::ReadAllLines($f.FullName, $Utf8)) {
    $i = $line.IndexOf("`t"); if ($i -lt 1) { continue }
    $id = $line.Substring(0, $i); $en = $line.Substring($i + 1)
    if (-not $ids.ContainsKey($id)) { continue }
    $ar = $ids[$id]
    if ($en -eq '=') { $en = $ar } elseif ($en -eq '(empty)') { $en = '' }
    $dict[$ar] = $en; $added++
  }
}
$out = foreach ($k in $dict.Keys) { "$k`t$($dict[$k])" }
[IO.File]::WriteAllLines($dictFile, [string[]]$out, $Utf8)
"$added translations merged; dictionary has $($dict.Count) entries"

# Archive the merged batch with the id list it refers to, so the next extract.ps1 can reuse ids.
$done = Join-Path $PSScriptRoot ('work\merged\' + (Get-Date -Format 'yyyyMMdd-HHmmss'))
New-Item -ItemType Directory -Force $done | Out-Null
Get-ChildItem (Join-Path $PSScriptRoot 'work') -Filter 'en-*.tsv' | Move-Item -Destination $done
Copy-Item (Join-Path $PSScriptRoot 'missing.tsv') $done
