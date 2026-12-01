param(
  [string]$BaseUrl = "http://127.0.0.1:5500"
)

$root = Split-Path -Parent $MyInvocation.MyCommand.Path

& (Join-Path $root "run-validation.ps1") -Url "$BaseUrl/tools/validate.html"
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

& (Join-Path $root "run-e2e.ps1") -BaseUrl $BaseUrl
exit $LASTEXITCODE
