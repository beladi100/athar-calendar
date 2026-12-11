# Shared helpers for the English build of Athar.
# A "phrase" is a maximal run of Arabic text (with the spaces, digits and punctuation inside it).
# Both the extractor and the builder find phrases with the same pattern, so keys always match.

$ErrorActionPreference = 'Stop'
$Utf8 = New-Object Text.UTF8Encoding $false
$Root = Split-Path -Parent $PSScriptRoot

$ArStart = '؀-ۿݐ-ݿﭐ-﷿ﹰ-ﻼ'
$PhraseRx = New-Object Text.RegularExpressions.Regex ("[$ArStart][$ArStart‌-‏\s«»·:\-–—()0-9/.,!%+ ]*")

# Decode \uXXXX escapes of Arabic letters and the punctuation used inside Arabic text,
# so that escaped and literal Arabic are treated the same.
$EscRx = New-Object Text.RegularExpressions.Regex '(?<!\\)\\u(06[0-9A-Fa-f]{2}|00A[BbFf]|00B[Bb7]|00A0|201[34]|200[CcDdEeFf])'
function Expand-ArabicEscapes([string]$s) {
  return $EscRx.Replace($s, { param($m) [string][char][Convert]::ToInt32($m.Groups[1].Value, 16) })
}

function Get-PhraseKey([string]$s) { return ([regex]::Replace($s, '\s+', ' ')).Trim() }

# A phrase made only of Arabic-Indic digits and punctuation needs no dictionary entry.
$DigitsOnlyRx = New-Object Text.RegularExpressions.Regex '^[٠-٩۰-۹،٫٬0-9\s/.,:%+\-–()]+$'
function Convert-Digits([string]$s) {
  $s = [regex]::Replace($s, '[٠-٩]', { param($m) [string]([int][char]$m.Value - 0x0660) })
  $s = [regex]::Replace($s, '[۰-۹]', { param($m) [string]([int][char]$m.Value - 0x06F0) })
  return $s.Replace([string][char]0x060C, ',').Replace([string][char]0x066B, '.').Replace([string][char]0x066C, ',')
}
