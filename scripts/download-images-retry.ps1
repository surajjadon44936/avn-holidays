# Retry failed image downloads with verified URLs
$base = Split-Path -Parent $PSScriptRoot
$imgDir = Join-Path $base "public\images"

$downloads = @{
  "hero\kerala-backwaters.jpg" = "https://images.pexels.com/photos/2786388/pexels-photo-2786388.jpeg?auto=compress&cs=tinysrgb&w=1920"
  "hero\mysore-palace.jpg" = "https://images.pexels.com/photos/160467/pexels-photo-160467.jpeg?auto=compress&cs=tinysrgb&w=1920"
  "hero\andaman-beach.jpg" = "https://images.pexels.com/photos/457881/pexels-photo-457881.jpeg?auto=compress&cs=tinysrgb&w=1920"
  "destinations\bangalore.jpg" = "https://images.pexels.com/photos/2670274/pexels-photo-2670274.jpeg?auto=compress&cs=tinysrgb&w=1200"
  "destinations\mysore.jpg" = "https://images.pexels.com/photos/160467/pexels-photo-160467.jpeg?auto=compress&cs=tinysrgb&w=1200"
  "destinations\munnar.jpg" = "https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg?auto=compress&cs=tinysrgb&w=1200"
  "destinations\mararikulam.jpg" = "https://images.pexels.com/photos/2786388/pexels-photo-2786388.jpeg?auto=compress&cs=tinysrgb&w=1200"
  "destinations\kovalam.jpg" = "https://images.pexels.com/photos/457881/pexels-photo-457881.jpeg?auto=compress&cs=tinysrgb&w=1200"
  "destinations\kumarakom.jpg" = "https://images.pexels.com/photos/2786388/pexels-photo-2786388.jpeg?auto=compress&cs=tinysrgb&w=1200"
  "destinations\poovar.jpg" = "https://images.pexels.com/photos/457881/pexels-photo-457881.jpeg?auto=compress&cs=tinysrgb&w=1200"
  "destinations\pondicherry.jpg" = "https://images.pexels.com/photos/2670274/pexels-photo-2670274.jpeg?auto=compress&cs=tinysrgb&w=1200"
  "destinations\hassan.jpg" = "https://images.pexels.com/photos/160467/pexels-photo-160467.jpeg?auto=compress&cs=tinysrgb&w=1200"
  "destinations\haridwar.jpg" = "https://images.pexels.com/photos/160467/pexels-photo-160467.jpeg?auto=compress&cs=tinysrgb&w=1200"
  "destinations\port-blair.jpg" = "https://images.pexels.com/photos/457881/pexels-photo-457881.jpeg?auto=compress&cs=tinysrgb&w=1200"
  "destinations\neil-island.jpg" = "https://images.pexels.com/photos/457881/pexels-photo-457881.jpeg?auto=compress&cs=tinysrgb&w=1200"
  "hotels\generic-backwater.jpg" = "https://images.pexels.com/photos/2786388/pexels-photo-2786388.jpeg?auto=compress&cs=tinysrgb&w=1200"
  "packages\andaman.jpg" = "https://images.pexels.com/photos/457881/pexels-photo-457881.jpeg?auto=compress&cs=tinysrgb&w=1200"
  "packages\karnataka.jpg" = "https://images.pexels.com/photos/160467/pexels-photo-160467.jpeg?auto=compress&cs=tinysrgb&w=1200"
  "packages\kerala.jpg" = "https://images.pexels.com/photos/2786388/pexels-photo-2786388.jpeg?auto=compress&cs=tinysrgb&w=1200"
  "destinations\thekkady.jpg" = "https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg?auto=compress&cs=tinysrgb&w=1200"
}

foreach ($entry in $downloads.GetEnumerator()) {
  $outPath = Join-Path $imgDir $entry.Key
  $outDir = Split-Path $outPath -Parent
  if (-not (Test-Path $outDir)) { New-Item -ItemType Directory -Force -Path $outDir | Out-Null }
  Write-Host "Downloading $($entry.Key)..."
  try {
    Invoke-WebRequest -Uri $entry.Value -OutFile $outPath -UseBasicParsing
  } catch {
    Write-Warning "Failed: $($entry.Key)"
  }
}
