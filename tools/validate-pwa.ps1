param(
  [string]$Root = (Split-Path -Parent $PSScriptRoot)
)

$ErrorActionPreference = "Stop"
$failures = @()

$manifestPath = Join-Path $Root "manifest.webmanifest"
$swPath = Join-Path $Root "sw.js"
$indexPath = Join-Path $Root "index.html"
$coursePath = Join-Path $Root "course.html"
$updatesPath = Join-Path $Root "updates.html"

if (-not (Test-Path -LiteralPath $manifestPath)) {
  $failures += "manifest.webmanifest missing"
} else {
  try {
    $manifest = Get-Content -LiteralPath $manifestPath -Raw -Encoding UTF8 | ConvertFrom-Json
    if (-not $manifest.name) { $failures += "manifest name missing" }
    if (-not $manifest.start_url) { $failures += "manifest start_url missing" }
    if ($manifest.display -ne "standalone") { $failures += "manifest display is not standalone" }
    $icons = @($manifest.icons)
    if ($icons.Count -lt 2) { $failures += "manifest icons fewer than 2" }
    foreach ($icon in $icons) {
      if (-not $icon.src) { $failures += "manifest icon src missing"; continue }
      $iconPath = Join-Path $Root ($icon.src -replace '^\.\/', '')
      if (-not (Test-Path -LiteralPath $iconPath)) {
        $failures += "manifest icon missing: $($icon.src)"
      }
    }
  } catch {
    $failures += "manifest JSON invalid"
  }
}

$precacheCount = 0
if (-not (Test-Path -LiteralPath $swPath)) {
  $failures += "sw.js missing"
} else {
  $sw = Get-Content -LiteralPath $swPath -Raw -Encoding UTF8
  if ($sw -notmatch "CACHE_NAME") { $failures += "sw.js missing CACHE_NAME" }
  if ($sw -notmatch "addEventListener\(`"fetch`"") { $failures += "sw.js missing fetch handler" }
  $match = [regex]::Match($sw, "const PRECACHE = \[(.*?)\];", "Singleline")
  if (-not $match.Success) {
    $failures += "sw.js PRECACHE list missing"
  } else {
    $paths = [regex]::Matches($match.Groups[1].Value, '"([^"]+)"') | ForEach-Object { $_.Groups[1].Value }
    $precacheCount = @($paths).Count
    foreach ($entry in $paths) {
      if ($entry -eq "./") {
        $full = $indexPath
      } else {
        $full = Join-Path $Root ($entry -replace '^\.\/', '')
      }
      if (-not (Test-Path -LiteralPath $full)) {
        $failures += "precache missing: $entry"
      }
    }

    $jsDir = Join-Path $Root "js"
    if (Test-Path -LiteralPath $jsDir) {
      Get-ChildItem -LiteralPath $jsDir -Filter "*.js" | ForEach-Object {
        $entry = "./js/" + $_.Name
        if ($paths -notcontains $entry) {
          $failures += "precache list does not include $entry"
        }
      }
    }
    if ($paths -notcontains "./app.js") {
      $failures += "precache list does not include ./app.js"
    }
    if ($paths -notcontains "./THAI-COLLOQUIAL-RESOURCE.md") {
      $failures += "precache list does not include ./THAI-COLLOQUIAL-RESOURCE.md"
    }
    Get-ChildItem -LiteralPath $Root -Filter "thai-*.js" | ForEach-Object {
      $entry = "./" + $_.Name
      if ($paths -notcontains $entry) {
        $failures += "precache list does not include $entry"
      }
    }
  }
}

foreach ($page in @($indexPath, $coursePath, $updatesPath)) {
  if (-not (Test-Path -LiteralPath $page)) {
    $failures += "page missing: $page"
    continue
  }
  $html = Get-Content -LiteralPath $page -Raw -Encoding UTF8
  if ($html -notmatch 'manifest\.webmanifest') {
    $failures += "$(Split-Path -Leaf $page) missing manifest link"
  }
  if ($html -notmatch 'pwa-register\.js') {
    $failures += "$(Split-Path -Leaf $page) missing pwa-register.js"
  }
}

if ($failures.Count -gt 0) {
  Write-Host "FAIL: " -NoNewline
  Write-Host ($failures -join ", ") -ForegroundColor Red
  exit 1
}

Write-Host ("PWA PASS precache={0}" -f $precacheCount) -ForegroundColor Green
exit 0
