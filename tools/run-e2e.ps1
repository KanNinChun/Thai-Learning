param(
  [string]$BaseUrl = "http://127.0.0.1:5500",
  [string]$ChromePath = "C:\Program Files\Google\Chrome\Application\chrome.exe"
)

if (-not (Test-Path -LiteralPath $ChromePath)) {
  Write-Error "Chrome not found: $ChromePath"
  exit 2
}

function Get-Dom([string]$Url, [int]$Budget = 5000) {
  $profile = Join-Path $env:TEMP ("kilo-e2e-profile-" + [guid]::NewGuid().ToString("N"))
  $outFile = Join-Path $env:TEMP ("kilo-e2e-" + [guid]::NewGuid().ToString("N") + ".html")
  $errFile = Join-Path $env:TEMP ("kilo-e2e-" + [guid]::NewGuid().ToString("N") + ".log")
  $arguments = @(
    "--headless=new", "--disable-gpu", "--no-sandbox",
    "--user-data-dir=$profile", "--virtual-time-budget=$Budget",
    "--dump-dom", $Url
  )
  Start-Process -FilePath $ChromePath -ArgumentList $arguments -Wait -NoNewWindow -RedirectStandardOutput $outFile -RedirectStandardError $errFile
  $dom = if (Test-Path -LiteralPath $outFile) { Get-Content -LiteralPath $outFile -Raw -Encoding UTF8 } else { "" }
  foreach ($p in @($profile, $outFile, $errFile)) {
    if (Test-Path -LiteralPath $p) { Remove-Item -LiteralPath $p -Recurse -Force -ErrorAction SilentlyContinue }
  }
  return $dom
}

function Get-PreText([string]$Html) {
  $match = [regex]::Match($Html, '(?s)<pre id="out">(.*?)</pre>')
  if (-not $match.Success) { return "" }
  return [System.Net.WebUtility]::HtmlDecode($match.Groups[1].Value)
}

$failures = @()

$index = Get-Dom "$BaseUrl/index.html"
$indexChecks = @(
  @{ Name = "index footer 962 cards"; Pattern = "962 張單字卡" },
  @{ Name = "index footer 265 sentences"; Pattern = "265 句" },
  @{ Name = "index footer 25 dialogues"; Pattern = "25 篇" },
  @{ Name = "index footer 45 slang"; Pattern = "45 則" },
  @{ Name = "index self-intro"; Pattern = "自我介紹產生器" },
  @{ Name = "index course link"; Pattern = "新手課程" }
)
foreach ($check in $indexChecks) {
  if ($index -notmatch [regex]::Escape($check.Pattern)) { $failures += $check.Name }
}
$groupCount = [regex]::Matches($index, 'data-category-group="').Count
if ($groupCount -ne 8) { $failures += "index category groups ($groupCount != 8)" }

$course = Get-Dom "$BaseUrl/course.html"
$courseChecks = @(
  @{ Name = "course title"; Pattern = "泰語 0 → 日常交流 新手完整課程" },
  @{ Name = "course quiz"; Pattern = "新手測驗" },
  @{ Name = "course version v19"; Pattern = "v19（2026-12-04）" }
)
foreach ($check in $courseChecks) {
  if ($course -notmatch [regex]::Escape($check.Pattern)) { $failures += $check.Name }
}
$speakCount = [regex]::Matches($course, 'class="speak"').Count
if ($speakCount -lt 300) { $failures += "course TTS buttons ($speakCount < 300)" }
$quizCount = [regex]::Matches($course, 'class="quiz-q').Count
if ($quizCount -ne 10) { $failures += "course quiz questions ($quizCount != 10)" }

$courseColloquialSections = [regex]::Matches($course, "data-colloquial-section").Count
$courseColloquialRows = [regex]::Matches($course, "data-colloquial-row").Count
if ($course -notmatch 'id="colloquial-resource"') { $failures += "course colloquial appendix" }
if ($course -notmatch 'id="courseColloquialSearch"') { $failures += "course colloquial search" }
if ($courseColloquialSections -lt 15) { $failures += "course colloquial sections ($courseColloquialSections < 15)" }
if ($courseColloquialRows -lt 200) { $failures += "course colloquial rows ($courseColloquialRows < 200)" }
if ($course -notmatch "已自動略過") { $failures += "course colloquial duplicate skip" }
if ($course -match "Natural English|Romanization|Literal") { $failures += "course colloquial English labels" }

$colloquialUiOut = Get-PreText (Get-Dom "$BaseUrl/tools/colloquial-check.html" 25000)
if (-not $colloquialUiOut -or $colloquialUiOut -match '(?m)^FAIL ' -or $colloquialUiOut -notmatch 'OK duplicates skipped') {
  $failures += "colloquial interaction check"
}

$updates = Get-Dom "$BaseUrl/updates.html" 10000
$updateEntries = [regex]::Matches($updates, "data-update-entry").Count
if ($updates -notmatch "更新記錄") { $failures += "updates page title" }
if ($updateEntries -lt 4) { $failures += "updates page entries ($updateEntries < 4)" }
if ($updates -notmatch "962") { $failures += "updates page totals" }

$uiOut = Get-PreText (Get-Dom "$BaseUrl/tools/ui-check.html" 15000)
if (-not $uiOut -or $uiOut -match '(?m)^FAIL ' -or $uiOut -notmatch 'OK lyrics cards') {
  $failures += "ui interaction check"
}

$cssOut = Get-PreText (Get-Dom "$BaseUrl/tools/css-check.html" 15000)
if (-not $cssOut -or $cssOut -match '(?m)^FAIL ' -or $cssOut -notmatch 'OK course core words present') {
  $failures += "compiled css check"
}

$a11yOut = Get-PreText (Get-Dom "$BaseUrl/tools/a11y-check.html" 25000)
if (-not $a11yOut -or $a11yOut -match '(?m)^FAIL ' -or $a11yOut -notmatch 'a11yErrors=0') {
  $failures += "accessibility check"
}

& (Join-Path $PSScriptRoot "validate-pwa.ps1")
if ($LASTEXITCODE -ne 0) {
  $failures += "pwa manifest/cache"
}

& (Join-Path $PSScriptRoot "visual-check.ps1") -BaseUrl $BaseUrl -ChromePath $ChromePath
if ($LASTEXITCODE -ne 0) {
  $failures += "visual regression"
}

if ($failures.Count -gt 0) {
  Write-Host "FAIL: " -NoNewline
  Write-Host ($failures -join ", ") -ForegroundColor Red
  exit 1
}

Write-Host "PASS" -ForegroundColor Green
Write-Host "E2E smoke test passed: index + course (incl. colloquial appendix) + updates + UI + CSS + accessibility + PWA + visual."
exit 0
