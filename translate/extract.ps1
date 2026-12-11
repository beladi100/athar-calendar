# Writes every Arabic phrase that has no English entry yet to translate\missing.tsv
# (id <TAB> phrase, in reading order), so new Arabic text can be translated and added
# to dictionary.tsv. Usage: powershell -File translate\extract.ps1 [-All]
param([switch]$All)
. "$PSScriptRoot\sources.ps1"

$dictFile = Join-Path $PSScriptRoot 'dictionary.tsv'
$known = New-Object Collections.Hashtable ([StringComparer]::Ordinal)
if (-not $All -and (Test-Path $dictFile)) {
  foreach ($line in [IO.File]::ReadAllLines($dictFile, $Utf8)) { $p = $line.Split("`t"); if ($p.Length -ge 2) { $known[$p[0]] = 1 } }
}
$seen = New-Object Collections.Hashtable ([StringComparer]::Ordinal); $out = New-Object Collections.Generic.List[string]
foreach ($src in Get-SourceTexts) {
  foreach ($m in $PhraseRx.Matches($src.Text)) {
    $k = Get-PhraseKey $m.Value
    if (-not $k -or $seen.ContainsKey($k) -or $known.ContainsKey($k) -or $DigitsOnlyRx.IsMatch($k)) { continue }
    $seen[$k] = 1; $out.Add("$($out.Count + 1)`t$k")
  }
}
[IO.File]::WriteAllLines((Join-Path $PSScriptRoot 'missing.tsv'), $out, $Utf8)
"$($out.Count) phrases need English"
