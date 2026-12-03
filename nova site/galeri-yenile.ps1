$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$galeriDir = Join-Path $root "galeri"
$listFile = Join-Path $galeriDir "galeri-listesi.js"
$exts = @(".jpg", ".jpeg", ".png", ".webp", ".gif", ".mp4", ".webm", ".mov")

# Mevcut başlık/albüm bilgilerini koru
$existingMap = @{}
if (Test-Path -LiteralPath $listFile) {
  $raw = Get-Content -LiteralPath $listFile -Raw -Encoding UTF8
  if ($raw -match '(?s)window\.NOVA_GALLERY_FILES\s*=\s*(\[.*\])\s*;') {
    try {
      $parsed = $Matches[1] | ConvertFrom-Json
      foreach ($p in $parsed) {
        if ($p.file) { $existingMap[$p.file] = $p }
      }
    } catch {}
  }
}

$files = Get-ChildItem -LiteralPath $galeriDir -File | Where-Object { $exts -contains $_.Extension.ToLower() } | Sort-Object Name

$items = @()
$idx = 1
foreach ($f in $files) {
  $rel = "galeri/$($f.Name)"
  if ($existingMap.ContainsKey($rel)) {
    $ex = $existingMap[$rel]
    $items += [PSCustomObject]@{
      id     = "gal_$idx"
      file   = $rel
      title  = $ex.title
      album  = $ex.album
      branch = $ex.branch
      date   = $ex.date
      type   = $ex.type
    }
  } else {
    $nameLower = $f.BaseName.ToLower()
    $album = "Müsabakalar"
    if ($nameLower -match "antrenman|idman|calisma|gelisim|kort") { $album = "Antrenmanlar" }
    elseif ($nameLower -match "afis|poster|forma|duyuru|kampanya") { $album = "Turnuva Afişleri" }

    $branch = "Kulüp"
    if ($nameLower -match "basket") { $branch = "Basketbol" }
    elseif ($nameLower -match "voley") { $branch = "Voleybol" }
    elseif ($nameLower -match "gymball|gym") { $branch = "GYMball" }
    elseif ($nameLower -match "tenis|kort") { $branch = "Tenis" }

    $isVideo = @(".mp4", ".webm", ".mov") -contains $f.Extension.ToLower()
    $cleanTitle = ($f.BaseName -replace "[-_]+", " ").Trim()
    $cleanTitle = (Get-Culture).TextInfo.ToTitleCase($cleanTitle)

    $items += [PSCustomObject]@{
      id     = "gal_$idx"
      file   = $rel
      title  = $cleanTitle
      album  = $album
      branch = $branch
      date   = $f.LastWriteTime.ToString("dd MMMM yyyy", [CultureInfo]::GetCultureInfo("tr-TR"))
      type   = $(if ($isVideo) { "video" } else { "image" })
    }
  }
  $idx++
}

$json = $items | ConvertTo-Json -Depth 4
if ($items.Count -eq 1) { $json = "[$json]" }
if ($items.Count -eq 0) { $json = "[]" }

$jsContent = "// Otomatik güncellendi ($(Get-Date -Format 'yyyy-MM-dd HH:mm:ss'))`r`nwindow.NOVA_GALLERY_FILES = $json;`r`n"
[IO.File]::WriteAllText($listFile, $jsContent, [Text.UTF8Encoding]::new($false))
Write-Host "Galeri listesi güncellendi! Toplam medya sayısı: $($items.Count)" -ForegroundColor Green
