param(
  [string]$BaseUrl = "http://127.0.0.1:5500",
  [string]$ChromePath = "C:\Program Files\Google\Chrome\Application\chrome.exe",
  [string]$BaselineDir = (Join-Path (Split-Path -Parent $PSScriptRoot) "tools\baselines"),
  [switch]$UpdateBaselines,
  [double]$MaxDiffRatio = 0.005,
  [int]$ChannelTolerance = 8
)

$ErrorActionPreference = "Stop"
Add-Type -AssemblyName System.Drawing

if (-not (Test-Path -LiteralPath $ChromePath)) {
  Write-Error "Chrome not found: $ChromePath"
  exit 2
}

$diffCode = @"
using System;
using System.Drawing;
using System.Drawing.Imaging;
using System.Runtime.InteropServices;

public static class ThaiVisualDiff {
  public static long CountDiff(string pathA, string pathB, int tolerance, out int width, out int height) {
    using (var a = new Bitmap(pathA))
    using (var b = new Bitmap(pathB)) {
      width = a.Width;
      height = a.Height;
      if (a.Width != b.Width || a.Height != b.Height) return -1;
      var rect = new Rectangle(0, 0, a.Width, a.Height);
      var da = a.LockBits(rect, ImageLockMode.ReadOnly, PixelFormat.Format32bppArgb);
      var db = b.LockBits(rect, ImageLockMode.ReadOnly, PixelFormat.Format32bppArgb);
      try {
        int stride = da.Stride;
        byte[] ba = new byte[stride * a.Height];
        byte[] bb = new byte[stride * b.Height];
        Marshal.Copy(da.Scan0, ba, 0, ba.Length);
        Marshal.Copy(db.Scan0, bb, 0, bb.Length);
        long diff = 0;
        for (int y = 0; y < a.Height; y++) {
          int row = y * stride;
          for (int x = 0; x < a.Width; x++) {
            int i = row + x * 4;
            if (Math.Abs(ba[i] - bb[i]) > tolerance ||
                Math.Abs(ba[i + 1] - bb[i + 1]) > tolerance ||
                Math.Abs(ba[i + 2] - bb[i + 2]) > tolerance) {
              diff++;
            }
          }
        }
        return diff;
      } finally {
        a.UnlockBits(da);
        b.UnlockBits(db);
      }
    }
  }
}
"@

if (-not ("ThaiVisualDiff" -as [type])) {
  Add-Type -TypeDefinition $diffCode -ReferencedAssemblies System.Drawing
}

New-Item -ItemType Directory -Force -Path $BaselineDir | Out-Null

function Get-Screenshot([string]$Name, [string]$Url, [int]$Width, [int]$Height) {
  $profile = Join-Path $env:TEMP ("kilo-visual-profile-" + [guid]::NewGuid().ToString("N"))
  $shot = Join-Path $env:TEMP ("kilo-visual-" + [guid]::NewGuid().ToString("N") + ".png")
  $arguments = @(
    "--headless=new", "--disable-gpu", "--no-sandbox", "--hide-scrollbars",
    "--force-device-scale-factor=1", "--force-prefers-reduced-motion",
    "--disable-lcd-text", "--run-all-compositor-stages-before-draw",
    "--user-data-dir=$profile", "--window-size=$Width,$Height",
    "--virtual-time-budget=8000", "--screenshot=$shot", $Url
  )
  Start-Process -FilePath $ChromePath -ArgumentList $arguments -Wait -NoNewWindow
  $result = $null
  if (Test-Path -LiteralPath $shot) {
    $result = $shot
  }
  foreach ($path in @($profile)) {
    if (Test-Path -LiteralPath $path) {
      Remove-Item -LiteralPath $path -Recurse -Force -ErrorAction SilentlyContinue
    }
  }
  if (-not $result) {
    Write-Error "Screenshot failed for $Name"
    exit 2
  }
  return $result
}

$scenarios = @(
  @{ Name = "index-desktop"; Url = "$BaseUrl/index.html"; Width = 1280; Height = 900 },
  @{ Name = "index-mobile"; Url = "$BaseUrl/index.html"; Width = 600; Height = 1000 },
  @{ Name = "course-desktop"; Url = "$BaseUrl/course.html?v=15"; Width = 1280; Height = 900 },
  @{ Name = "course-mobile"; Url = "$BaseUrl/course.html?v=15"; Width = 600; Height = 1000 }
)

$failures = @()

foreach ($scenario in $scenarios) {
  $name = $scenario.Name
  $baseline = Join-Path $BaselineDir ($name + ".png")
  $shot = Get-Screenshot $name $scenario.Url $scenario.Width $scenario.Height

  if ($UpdateBaselines -or -not (Test-Path -LiteralPath $baseline)) {
    Copy-Item -LiteralPath $shot -Destination $baseline -Force
    Write-Host "BASELINE $name"
    Remove-Item -LiteralPath $shot -Force -ErrorAction SilentlyContinue
    continue
  }

  $width = 0
  $height = 0
  $diff = [ThaiVisualDiff]::CountDiff($shot, $baseline, $ChannelTolerance, [ref]$width, [ref]$height)
  if ($diff -lt 0) {
    $failures += "$name (size changed)"
    Write-Host "FAIL $name image size changed" -ForegroundColor Red
    continue
  }
  $total = [Math]::Max(1, $width * $height)
  $ratio = $diff / $total
  if ($ratio -gt $MaxDiffRatio) {
    $failures += $name
    Write-Host ("FAIL $name diff={0} ratio={1:P2}" -f $diff, $ratio) -ForegroundColor Red
  } else {
    Write-Host ("PASS {0} diff={1} ratio={2:P3}" -f $name, $diff, $ratio) -ForegroundColor Green
  }
  Remove-Item -LiteralPath $shot -Force -ErrorAction SilentlyContinue
}

if ($failures.Count -gt 0) {
  Write-Host ("Visual regression failed: " + ($failures -join ", ")) -ForegroundColor Red
  exit 1
}

Write-Host "Visual regression passed." -ForegroundColor Green
exit 0
