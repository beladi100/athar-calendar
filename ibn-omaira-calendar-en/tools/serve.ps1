# Local development server (no Node or Python needed). Serves the project and lets the admin
# page save corrections: POST /api/corrections?id=<dataset> writes data/corrections/<id>.json and .js.
param([int]$Port = 8770, [string]$Root = '', [string]$StartPage = '/index.html')
$root = if ($Root) { (Resolve-Path $Root).Path } else { (Resolve-Path (Join-Path $PSScriptRoot '..')).Path }
$homePage = $StartPage
$types = @{ '.html'='text/html; charset=utf-8'; '.js'='text/javascript; charset=utf-8'; '.json'='application/json; charset=utf-8'; '.css'='text/css; charset=utf-8'; '.png'='image/png'; '.webp'='image/webp'; '.svg'='image/svg+xml'; '.md'='text/plain; charset=utf-8'; '.ttf'='font/ttf' }
$utf8 = New-Object System.Text.UTF8Encoding($false)
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$Port/")
$listener.Start()
Write-Host "Serving $root at http://localhost:$Port/"

function Send($ctx, [int]$code, [string]$text, [string]$type = 'application/json; charset=utf-8') {
  $ctx.Response.StatusCode = $code
  $ctx.Response.ContentType = $type
  $b = $utf8.GetBytes($text)
  $ctx.Response.OutputStream.Write($b, 0, $b.Length)
}

while ($listener.IsListening) {
  $ctx = $listener.GetContext()
  try {
    $req = $ctx.Request
    $rel = [Uri]::UnescapeDataString($req.Url.AbsolutePath).TrimStart('/')
    if ($req.HttpMethod -eq 'POST' -and $rel -eq 'api/corrections') {
      $origin = $req.Headers['Origin']
      $id = $req.QueryString['id']
      if ($origin -and $origin -ne "http://localhost:$Port") { Send $ctx 403 '{"ok":false,"error":"origin"}' }
      elseif ($id -notmatch '^[a-z0-9-]{1,40}$') { Send $ctx 400 '{"ok":false,"error":"id"}' }
      elseif ($req.ContentLength64 -gt 5MB) { Send $ctx 413 '{"ok":false,"error":"size"}' }
      else {
        $body = (New-Object IO.StreamReader($req.InputStream, [Text.Encoding]::UTF8)).ReadToEnd()
        $valid = $true
        try { $parsed = $body | ConvertFrom-Json; if ($parsed -isnot [pscustomobject]) { $valid = $false } } catch { $valid = $false }
        if (-not $valid) { Send $ctx 400 '{"ok":false,"error":"json"}' }
        else {
          $dir = Join-Path $root 'data\corrections'
          New-Item -ItemType Directory -Force $dir | Out-Null
          $json = Join-Path $dir "$id.json"
          if (Test-Path $json) { Copy-Item $json "$json.bak" -Force }
          [IO.File]::WriteAllText($json, $body, $utf8)
          [IO.File]::WriteAllText((Join-Path $dir "$id.js"), "(window.APP_CORRECTIONS = window.APP_CORRECTIONS || {})['$id'] = $($body.Trim());`n", $utf8)
          Send $ctx 200 '{"ok":true}'
        }
      }
      continue
    }
    if (-not $rel) { $ctx.Response.Redirect($homePage); continue }
    $path = [IO.Path]::GetFullPath((Join-Path $root $rel))
    if ($path.StartsWith($root) -and (Test-Path $path -PathType Leaf)) {
      $bytes = [IO.File]::ReadAllBytes($path)
      $type = $types[[IO.Path]::GetExtension($path).ToLower()]
      if ($type) { $ctx.Response.ContentType = $type }
      $ctx.Response.Headers['Cache-Control'] = 'no-cache'
      $ctx.Response.OutputStream.Write($bytes, 0, $bytes.Length)
    } else { $ctx.Response.StatusCode = 404 }
  } catch { $ctx.Response.StatusCode = 500 } finally { $ctx.Response.Close() }
}
