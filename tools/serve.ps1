param(
  [int]$Port = 5500,
  [switch]$NoBrowser,
  [int]$MaxPort = 5510
)

$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot
$browserOpened = $false

$mime = @{
  ".html" = "text/html; charset=utf-8"
  ".htm"  = "text/html; charset=utf-8"
  ".js"   = "text/javascript; charset=utf-8"
  ".mjs"  = "text/javascript; charset=utf-8"
  ".css"  = "text/css; charset=utf-8"
  ".json" = "application/json; charset=utf-8"
  ".md" = "text/markdown; charset=utf-8"
  ".webmanifest" = "application/manifest+json; charset=utf-8"
  ".svg"  = "image/svg+xml"
  ".png"  = "image/png"
  ".jpg"  = "image/jpeg"
  ".jpeg" = "image/jpeg"
  ".gif"  = "image/gif"
  ".ico"  = "image/x-icon"
  ".webp" = "image/webp"
  ".woff" = "font/woff"
  ".woff2" = "font/woff2"
  ".ttf"  = "font/ttf"
  ".txt"  = "text/plain; charset=utf-8"
  ".map"  = "application/json; charset=utf-8"
  ".zip"  = "application/zip"
}

function Get-FreePort([int]$Start, [int]$End) {
  for ($candidate = $Start; $candidate -le $End; $candidate++) {
    $listener = New-Object System.Net.HttpListener
    $listener.Prefixes.Add("http://127.0.0.1:$candidate/")
    try {
      $listener.Start()
      $listener.Stop()
      $listener.Close()
      return $candidate
    } catch {
      $listener.Close()
    }
  }
  return $null
}

$Port = Get-FreePort $Port $MaxPort
if (-not $Port) {
  Write-Error "No free port between $Port and $MaxPort."
  exit 2
}

$listener = New-Object System.Net.HttpListener
$prefix = "http://127.0.0.1:$Port/"
$listener.Prefixes.Add($prefix)
$listener.Start()

Write-Host "Thai Workshop dev server"
Write-Host "  Root: $root"
Write-Host "  URL:  $prefix"
Write-Host "  Press Ctrl+C to stop."
Write-Host ""

if (-not $NoBrowser) {
  Start-Process "$prefix" | Out-Null
  $browserOpened = $true
}

try {
  while ($listener.IsListening) {
    $context = $listener.GetContext()
    $request = $context.Request
    $response = $context.Response

    try {
      if ($request.HttpMethod -ne "GET" -and $request.HttpMethod -ne "HEAD") {
        $response.StatusCode = 405
        $response.AddHeader("Allow", "GET, HEAD")
        $response.Close()
        continue
      }

      $urlPath = [Uri]::UnescapeDataString($request.Url.AbsolutePath)
      $relative = $urlPath.TrimStart("/")
      if ([string]::IsNullOrWhiteSpace($relative)) { $relative = "index.html" }

      $fullPath = [System.IO.Path]::GetFullPath((Join-Path $root $relative))
      $rootFull = [System.IO.Path]::GetFullPath($root).TrimEnd("\") + "\"
      if (-not $fullPath.StartsWith($rootFull, [StringComparison]::OrdinalIgnoreCase)) {
        $response.StatusCode = 403
        $response.Close()
        continue
      }

      if (Test-Path -LiteralPath $fullPath -PathType Container) {
        $fullPath = Join-Path $fullPath "index.html"
      }

      if (-not (Test-Path -LiteralPath $fullPath -PathType Leaf)) {
        $response.StatusCode = 404
        $body = [Text.Encoding]::UTF8.GetBytes("404 Not Found")
        $response.ContentType = "text/plain; charset=utf-8"
        $response.ContentLength64 = $body.Length
        if ($request.HttpMethod -ne "HEAD") { $response.OutputStream.Write($body, 0, $body.Length) }
        $response.Close()
        continue
      }

      $extension = [System.IO.Path]::GetExtension($fullPath).ToLowerInvariant()
      $contentType = if ($mime.ContainsKey($extension)) { $mime[$extension] } else { "application/octet-stream" }
      $bytes = [System.IO.File]::ReadAllBytes($fullPath)

      $response.ContentType = $contentType
      $response.ContentLength64 = $bytes.Length
      $response.AddHeader("Cache-Control", "no-store, no-cache, must-revalidate")
      if ($request.HttpMethod -ne "HEAD") {
        $response.OutputStream.Write($bytes, 0, $bytes.Length)
      }
      $response.Close()
    } catch {
      try {
        $response.StatusCode = 500
        $response.Close()
      } catch {}
    }
  }
} finally {
  if ($listener.IsListening) { $listener.Stop() }
  $listener.Close()
  if ($browserOpened) {
    Write-Host "Server stopped."
  }
}
