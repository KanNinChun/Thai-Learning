param(
  [string]$Version = "v3.4.17"
)

$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$projectRoot = Split-Path -Parent $root
$cacheDir = Join-Path $root ".cache"
$cli = Join-Path $cacheDir "tailwindcss.exe"
$input = Join-Path $projectRoot "assets\tailwind.input.css"
$output = Join-Path $projectRoot "assets\tailwind.css"
$config = Join-Path $projectRoot "tailwind.config.js"

if (-not (Test-Path -LiteralPath $input)) {
  Write-Error "Missing input CSS: $input"
  exit 2
}

if (-not (Test-Path -LiteralPath $cli)) {
  New-Item -ItemType Directory -Force -Path $cacheDir | Out-Null
  $url = "https://github.com/tailwindlabs/tailwindcss/releases/download/$Version/tailwindcss-windows-x64.exe"
  Write-Host "Downloading Tailwind CLI $Version ..."
  Invoke-WebRequest -Uri $url -OutFile $cli -UseBasicParsing -TimeoutSec 180
}

$env:BROWSERSLIST_IGNORE_OLD_DATA = "1"
$previousErrorAction = $ErrorActionPreference
$ErrorActionPreference = "Continue"
& $cli -i $input -o $output --config $config --minify
$exitCode = $LASTEXITCODE
$ErrorActionPreference = $previousErrorAction
if ($exitCode -ne 0) { exit $exitCode }

$size = (Get-Item -LiteralPath $output).Length
Write-Host "Built $output ($size bytes)"
