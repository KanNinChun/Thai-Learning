param(
  [string]$OutDir = (Join-Path (Split-Path -Parent $PSScriptRoot) "assets")
)

$ErrorActionPreference = "Stop"
Add-Type -AssemblyName System.Drawing
New-Item -ItemType Directory -Force -Path $OutDir | Out-Null

$glyph = [string][char]0x0E01
$fontName = "Tahoma"

function New-AppIcon([int]$Size, [string]$Path) {
  $bitmap = New-Object System.Drawing.Bitmap($Size, $Size)
  $graphics = [System.Drawing.Graphics]::FromImage($bitmap)
  try {
    $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
    $graphics.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit
    $graphics.Clear([System.Drawing.Color]::FromArgb(13, 148, 136))

    $font = New-Object System.Drawing.Font(
      $fontName,
      [single]($Size * 0.56),
      [System.Drawing.FontStyle]::Bold,
      [System.Drawing.GraphicsUnit]::Pixel
    )
    try {
      $brush = [System.Drawing.Brushes]::White
      $format = New-Object System.Drawing.StringFormat
      $format.Alignment = [System.Drawing.StringAlignment]::Center
      $format.LineAlignment = [System.Drawing.StringAlignment]::Center
      $rect = New-Object System.Drawing.RectangleF(0, 0, $Size, $Size)
      $graphics.DrawString($glyph, $font, $brush, $rect, $format)
    } finally {
      $font.Dispose()
    }
  } finally {
    $graphics.Dispose()
  }
  $bitmap.Save($Path, [System.Drawing.Imaging.ImageFormat]::Png)
  $bitmap.Dispose()
  Write-Host "Wrote $Path"
}

New-AppIcon 192 (Join-Path $OutDir "icon-192.png")
New-AppIcon 512 (Join-Path $OutDir "icon-512.png")
