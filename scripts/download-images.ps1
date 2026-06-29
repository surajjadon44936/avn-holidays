# Downloads curated Unsplash images to public/images
# Run: powershell -ExecutionPolicy Bypass -File scripts/download-images.ps1

$base = Split-Path -Parent $PSScriptRoot
$imgDir = Join-Path $base "public\images"

$downloads = @{
  "hero\kerala-backwaters.jpg" = "https://images.unsplash.com/photo-1587474260587-1365843289858?w=1920&q=80"
  "hero\mysore-palace.jpg" = "https://images.unsplash.com/photo-1593693392534-7dd7414ee6eb?w=1920&q=80"
  "hero\coorg-hills.jpg" = "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=80"
  "hero\andaman-beach.jpg" = "https://images.unsplash.com/photo-1559127328-25978beb9d88?w=1920&q=80"
  "destinations\bangalore.jpg" = "https://images.unsplash.com/photo-1596176530529-780f341b18c1?w=1200&q=80"
  "destinations\mysore.jpg" = "https://images.unsplash.com/photo-1593693392534-7dd7414ee6eb?w=1200&q=80"
  "destinations\coorg.jpg" = "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&q=80"
  "destinations\ooty.jpg" = "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80"
  "destinations\kodaikanal.jpg" = "https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=1200&q=80"
  "destinations\hassan.jpg" = "https://images.unsplash.com/photo-1548013146-724f68d1f3df?w=1200&q=80"
  "destinations\chikmagalur.jpg" = "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200&q=80"
  "destinations\munnar.jpg" = "https://images.unsplash.com/photo-1593693392534-7dd7414ee6eb?w=1200&q=80"
  "destinations\mararikulam.jpg" = "https://images.unsplash.com/photo-1587474260587-1365843289858?w=1200&q=80"
  "destinations\kovalam.jpg" = "https://images.unsplash.com/photo-1519046904214-9b9e63b7b4f5?w=1200&q=80"
  "destinations\thekkady.jpg" = "https://images.unsplash.com/photo-1448375248136-c88216890904?w=1200&q=80"
  "destinations\kumarakom.jpg" = "https://images.unsplash.com/photo-1602216050236-7314ccfa1b0f?w=1200&q=80"
  "destinations\wayanad.jpg" = "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200&q=80"
  "destinations\poovar.jpg" = "https://images.unsplash.com/photo-1559127328-25978beb9d88?w=1200&q=80"
  "destinations\bekal.jpg" = "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=80"
  "destinations\pondicherry.jpg" = "https://images.unsplash.com/photo-1585137139862-1ed7c547fd47?w=1200&q=80"
  "destinations\haridwar.jpg" = "https://images.unsplash.com/photo-1548013146-724f68d1f3df?w=1200&q=80"
  "destinations\darjeeling.jpg" = "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80"
  "destinations\gangtok.jpg" = "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&q=80"
  "destinations\pelling.jpg" = "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80"
  "destinations\port-blair.jpg" = "https://images.unsplash.com/photo-1559127328-25978beb9d88?w=1200&q=80"
  "destinations\havelock.jpg" = "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=80"
  "destinations\neil-island.jpg" = "https://images.unsplash.com/photo-1519046904214-9b9e63b7b4f5?w=1200&q=80"
  "hotels\generic-resort.jpg" = "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1200&q=80"
  "hotels\generic-hotel.jpg" = "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&q=80"
  "hotels\generic-beach-resort.jpg" = "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1200&q=80"
  "hotels\generic-hill-resort.jpg" = "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1200&q=80"
  "hotels\generic-backwater.jpg" = "https://images.unsplash.com/photo-1602216050236-7314ccfa1b0f?w=1200&q=80"
  "packages\andaman.jpg" = "https://images.unsplash.com/photo-1559127328-25978beb9d88?w=1200&q=80"
  "packages\karnataka.jpg" = "https://images.unsplash.com/photo-1593693392534-7dd7414ee6eb?w=1200&q=80"
  "packages\kerala.jpg" = "https://images.unsplash.com/photo-1587474260587-1365843289858?w=1200&q=80"
  "packages\sikkim.jpg" = "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&q=80"
}

foreach ($entry in $downloads.GetEnumerator()) {
  $outPath = Join-Path $imgDir $entry.Key
  $outDir = Split-Path $outPath -Parent
  if (-not (Test-Path $outDir)) { New-Item -ItemType Directory -Force -Path $outDir | Out-Null }
  Write-Host "Downloading $($entry.Key)..."
  try {
    Invoke-WebRequest -Uri $entry.Value -OutFile $outPath -UseBasicParsing
  } catch {
    Write-Warning "Failed: $($entry.Key) - $_"
  }
}

Write-Host "Done."
