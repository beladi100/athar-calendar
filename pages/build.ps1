# Builds the star pages and embeds them in the main app.
#   1. copies theme.css between the /*athar-theme:start*/ and /*athar-theme:end*/ markers of each page
#   2. writes <page>.offline.html: the page wrapped as its own document, with vendor\*.js inlined
#   3. replaces the matching embedded copy (var B="<base64>") in the main app, matched by <title>
#   4. makes the embedded pages use the main app's own font (no second copy of the font in the file)
# Usage: powershell -ExecutionPolicy Bypass -File pages\build.ps1
# Then run translate\build-english.ps1 to refresh the English build.

$ErrorActionPreference = 'Stop'
$Utf8 = New-Object Text.UTF8Encoding $false
$Here = $PSScriptRoot
$Root = Split-Path -Parent $Here
$Main = Join-Path $Root ([string][char]0x0627 + [char]0x0644 + [char]0x062A + [char]0x0642 + [char]0x0648 + [char]0x064A + [char]0x0645 + ' ' + [char]0x0627 + [char]0x0644 + [char]0x0639 + [char]0x0631 + [char]0x0628 + [char]0x064A + '.html')

$Head = '<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>*{box-sizing:border-box}body{margin:0}[hidden]{display:none!important}</style></head><body>'
$Pages = @(
  @{ File = 'star-clock.html';            Open = $Head },
  @{ File = 'star-navigation.html';       Open = '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body style="margin:0"><!--START-->' },
  @{ File = 'omani-star-navigation.html'; Open = $Head }
)

$theme = [IO.File]::ReadAllText((Join-Path $Here 'theme.css'), $Utf8).Trim()
$markRx = New-Object Text.RegularExpressions.Regex '/\*athar-theme:start\*/[\s\S]*?/\*athar-theme:end\*/'
$built = @{}

foreach ($p in $Pages) {
  $path = Join-Path $Here $p.File
  $src = [IO.File]::ReadAllText($path, $Utf8)
  if (-not $markRx.IsMatch($src)) { throw "$($p.File): theme markers not found" }
  $src = $markRx.Replace($src, { param($m) "/*athar-theme:start*/`n$theme`n/*athar-theme:end*/" }, 1)
  [IO.File]::WriteAllText($path, $src, $Utf8)

  $doc = $src
  foreach ($m in [regex]::Matches($src, '<script src="vendor/([\w.-]+)"></script>')) {
    $js = [IO.File]::ReadAllText((Join-Path $Here "vendor\$($m.Groups[1].Value)"), $Utf8)
    $doc = $doc.Replace($m.Value, "<script>`n$js`n</script>")
  }
  $doc = $p.Open + $doc.TrimEnd() + "`n</body></html>"
  $offline = Join-Path $Here ($p.File -replace '\.html$', '.offline.html')
  [IO.File]::WriteAllText($offline, $doc, $Utf8)
  $title = [regex]::Match($doc, '<title>([^<]*)</title>').Groups[1].Value
  # Embedded copies use the main page's font (atharFont below); the app's CSP blocks font files anyway.
  $emb = [regex]::Replace($doc, '@font-face\{font-family:Arabic;src:url\("\.\./[^}]*\}\r?\n?', '')
  # In a srcdoc frame, "#topic" links would otherwise resolve against the main app's URL and reload the app inside the frame.
  $keepHash = '<script>document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[href^=''#'']");if(!a||a.getAttribute("href").length<2)return;e.preventDefault();location.hash=a.getAttribute("href")})</script>'
  $built[$title] = ([regex]'</head>').Replace($emb, "$keepHash</head>", 1)
  "built  $($p.File) -> $(Split-Path -Leaf $offline)  ($([math]::Round($doc.Length/1KB)) KB)"
}

# Embed in the main app.
$html = [IO.File]::ReadAllText($Main, $Utf8)
$replaced = 0
$html = [regex]::Replace($html, 'var B="([A-Za-z0-9+/=]{1000,})"', {
  param($m)
  $old = $Utf8.GetString([Convert]::FromBase64String($m.Groups[1].Value))
  $title = [regex]::Match($old, '<title>([^<]*)</title>').Groups[1].Value
  if ($built.ContainsKey($title)) { $script:replaced++; return 'var B="' + [Convert]::ToBase64String($Utf8.GetBytes($built[$title])) + '"' }
  return $m.Value
})
if ($replaced -ne $Pages.Count) { throw "embedded $replaced of $($Pages.Count) pages; main file not written" }

# Embedded pages borrow the main page's @font-face (Arabic) instead of carrying their own copy.
$fontFn = '<script>window.atharFont=function(h){var c=window.__atharFontCss;if(c===undefined){c="";try{for(var i=0;i<document.styleSheets.length&&!c;i++){var r=document.styleSheets[i].cssRules;for(var j=0;j<r.length;j++){if(r[j].type===5&&/Arabic/.test(r[j].style.getPropertyValue("font-family"))){c=r[j].cssText;break}}}}catch(e){}window.__atharFontCss=c}return c?h+"<style>"+c+"</style>":h};</script>'
if ($html -notmatch 'window\.atharFont=') {
  $at = $html.IndexOf('<script id="star-clock-loader">')
  if ($at -lt 0) { throw 'star-clock loader not found' }
  $html = $html.Insert($at, $fontFn)
}
$html = $html.Replace('html=new TextDecoder("utf-8").decode(u)}return html}', 'html=atharFont(new TextDecoder("utf-8").decode(u))}return html}')
# Frames start on the app's paper color instead of the old night color.
$html = $html.Replace('border-radius:12px;background:#060a16', 'border-radius:12px;background:#f6f8f5').Replace('border-radius:12px;background:#0a0f1e', 'border-radius:12px;background:#f6f8f5')

[IO.File]::WriteAllText($Main, $html, $Utf8)
"embedded $replaced pages in $(Split-Path -Leaf $Main)  ($([math]::Round((Get-Item $Main).Length/1MB,1)) MB)"
