param(
  [string]$Url = "http://127.0.0.1:5500/tools/validate.html",
  [string]$ChromePath = "C:\Program Files\Google\Chrome\Application\chrome.exe"
)

if (-not (Test-Path -LiteralPath $ChromePath)) {
  Write-Error "Chrome not found: $ChromePath"
  exit 2
}

$tempProfile = Join-Path $env:TEMP ("kilo-chrome-" + [guid]::NewGuid().ToString("N"))
$outFile = Join-Path $env:TEMP ("kilo-validation-" + [guid]::NewGuid().ToString("N") + ".html")
$errFile = Join-Path $env:TEMP ("kilo-validation-" + [guid]::NewGuid().ToString("N") + ".log")
$arguments = @(
  "--headless=new",
  "--disable-gpu",
  "--no-sandbox",
  "--user-data-dir=$tempProfile",
  "--virtual-time-budget=5000",
  "--dump-dom",
  $Url
)
Start-Process -FilePath $ChromePath -ArgumentList $arguments -Wait -NoNewWindow -RedirectStandardOutput $outFile -RedirectStandardError $errFile
$html = if (Test-Path -LiteralPath $outFile) { Get-Content -LiteralPath $outFile -Raw -Encoding UTF8 } else { "" }
foreach ($tempPath in @($tempProfile, $outFile, $errFile)) {
  if (Test-Path -LiteralPath $tempPath) {
    Remove-Item -LiteralPath $tempPath -Recurse -Force -ErrorAction SilentlyContinue
  }
}
if ([string]::IsNullOrWhiteSpace($html)) {
  Write-Error "Chrome returned no DOM. Is Live Server running at $Url?"
  exit 2
}

$checks = @(
  @{ Name = "PASS"; Pattern = 'class="pass">PASS' },
  @{ Name = "missingDictionaryCount=0"; Pattern = "missingDictionaryCount=0" },
  @{ Name = "duplicateIds=0"; Pattern = "duplicateIds=0" },
  @{ Name = "dupeCards=0"; Pattern = "dupeCards=0" },
  @{ Name = "bad fields=0"; Pattern = "badCards=0 badSentences=0 badDialogues=0 badSlang=0" },
  @{ Name = "category groups covered"; Pattern = "unknownGroupCats=0 ungroupedCats=0" },
  @{ Name = "course shared vocab"; Pattern = "missingCourseWords=0" }
)

$failed = @()
foreach ($check in $checks) {
  if ($html -notmatch [regex]::Escape($check.Pattern)) {
    $failed += $check.Name
  }
}

if ($failed.Count -gt 0) {
  Write-Host "FAIL: " -NoNewline
  Write-Host ($failed -join ", ") -ForegroundColor Red
  Write-Host "Open $Url in a browser for details."
  exit 1
}

Write-Host "PASS" -ForegroundColor Green
Write-Host "Thai Workshop data validation passed."
exit 0
