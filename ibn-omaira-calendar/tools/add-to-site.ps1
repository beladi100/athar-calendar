# Adds a "التقاويم الدائرية" tab to the main site (التقويم العربي.html) that shows the calendar app.
# Makes a backup first and refuses to write unless every anchor is found exactly once.
# Run through tools\add-to-site.cmd (reads this file as UTF-8).
$ErrorActionPreference = 'Stop'
$site = Join-Path (Split-Path (Resolve-Path $env:CAL_ROOT).Path -Parent) 'التقويم العربي.html'
$backup = $site -replace '\.html$', '.before-calendars.html'
$utf8 = New-Object System.Text.UTF8Encoding($false)
$t = [IO.File]::ReadAllText($site, [Text.Encoding]::UTF8)

# The site's script keeps Arabic as \uXXXX escapes; do the same so the edit is pure ASCII.
function Esc([string]$s) { -join ($s.ToCharArray() | ForEach-Object { if ([int]$_ -lt 128) { $_ } else { '\u{0:X4}' -f [int]$_ } }) }
$tab   = Esc 'التقاويم الدائرية'
$kick  = Esc 'تقويم ابن عميرة ١٤٢٨هـ وتقسيم الدرور'
$sub   = Esc 'نسخة رقمية تفاعلية من الصورتين الأصليتين: كبّر وابحث واضغط أي خانة لعرض بياناتها.'
$open  = Esc 'فتح في صفحة مستقلة'
$admin = Esc 'لوحة الإدارة'

$view = 'function ibnOmairaView(){re("#view").innerHTML=`<div class="page-heading"><div><div class="eyebrow">' + $kick +
  '</div><h2>' + $tab + '</h2><p class="sub" style="margin:0">' + $sub +
  '</p></div><div class="row"><a class="btn" href="ibn-omaira-calendar/index.html" target="_blank" rel="noopener">' + $open +
  '</a><a class="btn" href="ibn-omaira-calendar/admin/index.html" target="_blank" rel="noopener">' + $admin +
  '</a></div></div><div class="card" style="padding:0;overflow:hidden"><iframe src="ibn-omaira-calendar/index.html" title="' + $tab +
  '" allow="fullscreen" allowfullscreen style="display:block;width:100%;height:max(640px,calc(100vh - 130px));border:0"></iframe></div>`}'

# Each edit: anchor, replacement, and a marker that shows it is already applied.
# The CSP keeps default-src 'none'; frame-src only allows framing local files (the calendar).
$edits = @(
  @('["about","book",', ('["calendars","star","' + $tab + '"],["about","book",'), '"calendars","star"'),
  @('about:r7})[Sr]()', 'about:r7,calendars:ibnOmairaView})[Sr]()', 'calendars:ibnOmairaView'),
  @('function Jo(n){', ($view + 'function Jo(n){'), 'function ibnOmairaView(){'),
  @("form-action 'none'`"", "form-action 'none'; frame-src 'self' file:`"", "frame-src 'self' file:")
)
$todo = @($edits | Where-Object { -not $t.Contains($_[2]) })
if (-not $todo.Count) { 'Already added; nothing to do.'; return }
foreach ($e in $todo) {
  $n = ([regex]::Matches($t, [regex]::Escape($e[0]))).Count
  if ($n -ne 1) { throw "Anchor found $n times, expected 1: $($e[0])" }
}
if (-not (Test-Path $backup)) { Copy-Item $site $backup }
foreach ($e in $todo) { $t = $t.Replace($e[0], $e[1]) }
[IO.File]::WriteAllText($site, $t, $utf8)
"Applied $($todo.Count) edit(s). Backup: $backup"
