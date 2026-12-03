param(
  [int]$Port = 8090,
  [switch]$OpenBrowser
)

$ErrorActionPreference = "Stop"
Add-Type -AssemblyName System.Net.Http

$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$dataDir = Join-Path $root "data"
$galeriDir = Join-Path $root "galeri"
$newsJsonPath = Join-Path $dataDir "haberler.json"
$newsJsPath = Join-Path $dataDir "haberler-store.js"
$authJsonPath = Join-Path $dataDir "admin-auth.json"
$authJsPath = Join-Path $dataDir "admin-auth-store.js"

New-Item -ItemType Directory -Force -Path $dataDir, $galeriDir | Out-Null

$httpClient = [System.Net.Http.HttpClient]::new()
$httpClient.Timeout = [TimeSpan]::FromSeconds(8)
$httpClient.DefaultRequestHeaders.UserAgent.ParseAdd("Mozilla/5.0 (Windows NT 10.0; Win64; x64)")

$mimeTypes = @{
  ".html" = "text/html; charset=utf-8"
  ".css"  = "text/css; charset=utf-8"
  ".js"   = "application/javascript; charset=utf-8"
  ".json" = "application/json; charset=utf-8"
  ".jpg"  = "image/jpeg"
  ".jpeg" = "image/jpeg"
  ".png"  = "image/png"
  ".webp" = "image/webp"
  ".gif"  = "image/gif"
  ".svg"  = "image/svg+xml"
  ".ico"  = "image/x-icon"
  ".mp3"  = "audio/mpeg"
  ".mp4"  = "video/mp4"
  ".webm" = "video/webm"
}

function Send-Json($res, [int]$statusCode, $obj) {
  $res.StatusCode = $statusCode
  $res.ContentType = "application/json; charset=utf-8"
  $res.Headers["Access-Control-Allow-Origin"] = "*"
  $res.Headers["Cache-Control"] = "no-store, no-cache, must-revalidate"
  $json = $obj | ConvertTo-Json -Depth 10
  $bytes = [Text.UTF8Encoding]::new($false).GetBytes($json)
  $res.ContentLength64 = $bytes.Length
  $res.OutputStream.Write($bytes, 0, $bytes.Length)
  $res.OutputStream.Close()
}

function Polish-ClubEnglish([string]$text) {
  if ([string]::IsNullOrWhiteSpace($text)) { return "" }
  $t = $text
  $t = $t -replace '(?i)Prime Nova Spor Kulübü', 'Prime Nova Sports Club'
  $t = $t -replace '(?i)\bPrime Nova SK\b', 'Prime Nova SC'
  $t = $t -replace '(?i)Final Okulları Spor Salonu', 'Final Schools Sports Hall'
  $t = $t -replace '(?i)Final Okulları Kort Alanı', 'Final Schools Tennis Courts'
  $t = $t -replace '(?i)Final Okulları', 'Final Schools'
  $t = $t -replace '(?i)\bGymball\b', 'GYMball'
  $t = $t -replace '(?i)#ZirveBizim', '#WeOwnThePeak'
  return $t.Trim()
}

function Translate-TrToEnText([string]$trText) {
  if ([string]::IsNullOrWhiteSpace($trText)) { return "" }
  # Pre-normalize club names so neural translator handles surrounding grammar naturally
  $prepped = $trText -replace 'Final Okulları Spor Salonu', 'Final Schools Sports Hall' `
                     -replace 'Final Okulları Kort Alanı', 'Final Schools Tennis Courts' `
                     -replace 'Final Okulları', 'Final Schools' `
                     -replace 'Prime Nova SK', 'Prime Nova SC'

  $encoded = [Uri]::EscapeDataString($prepped)
  $apiUrl = "https://translate.googleapis.com/translate_a/single?client=gtx&sl=tr&tl=en&dt=t&q=$encoded"
  $bytes = $httpClient.GetByteArrayAsync($apiUrl).GetAwaiter().GetResult()
  $rawJson = [Text.Encoding]::UTF8.GetString($bytes)
  $parsed = $rawJson | ConvertFrom-Json
  $sb = [System.Text.StringBuilder]::new()
  foreach ($seg in $parsed[0]) {
    if ($null -ne $seg[0]) { [void]$sb.Append([string]$seg[0]) }
  }
  return (Polish-ClubEnglish $sb.ToString())
}

function Save-NewsToDisk([string]$rawArrayJson) {
  $nowIso = (Get-Date).ToUniversalTime().ToString("yyyy-MM-ddTHH:mm:ss.fffZ")
  $utf8NoBom = [Text.UTF8Encoding]::new($false)
  [IO.File]::WriteAllText($newsJsonPath, $rawArrayJson, $utf8NoBom)
  $jsOut = "// Prime Nova CMS — Canlı Haber Deposu (Otomatik Güncellendi: $nowIso)`r`n" +
           "window.NOVA_LIVE_STORE_META = { updatedAt: `"$nowIso`" };`r`n" +
           "window.NOVA_LIVE_NEWS = $rawArrayJson;`r`n"
  [IO.File]::WriteAllText($newsJsPath, $jsOut, $utf8NoBom)
  return $nowIso
}

function Save-AuthToDisk($authObj) {
  $utf8NoBom = [Text.UTF8Encoding]::new($false)
  $jsonStr = $authObj | ConvertTo-Json -Depth 5
  [IO.File]::WriteAllText($authJsonPath, $jsonStr, $utf8NoBom)
  $jsStr = "// Prime Nova CMS — Şifrelenmiş (SHA-256) Yönetici Kimlik Deposu`r`nwindow.NOVA_ADMIN_AUTH_STORE = $jsonStr;`r`n"
  [IO.File]::WriteAllText($authJsPath, $jsStr, $utf8NoBom)
}

$listener = [System.Net.HttpListener]::new()
$urlPrefix = "http://localhost:$Port/"
$listener.Prefixes.Add($urlPrefix)
$listener.Start()

Write-Host "==========================================================" -ForegroundColor Cyan
Write-Host "  PRIME NOVA STRAPI-STYLE CANLI CMS SUNUCUSU AKTİF" -ForegroundColor Green
Write-Host "  Web Sitesi   : http://localhost:$Port/index.html" -ForegroundColor White
Write-Host "  Admin Paneli : http://localhost:$Port/admin.html" -ForegroundColor Yellow
Write-Host "  Canlı API    : http://localhost:$Port/api/news (+ /api/translate)" -ForegroundColor Gray
Write-Host "==========================================================" -ForegroundColor Cyan

if ($OpenBrowser) {
  Start-Process "http://localhost:$Port/admin.html"
}

try {
  while ($listener.IsListening) {
    $ctx = $listener.GetContext()
    $req = $ctx.Request
    $res = $ctx.Response

    $res.Headers["Access-Control-Allow-Origin"] = "*"
    $res.Headers["Access-Control-Allow-Methods"] = "GET, POST, PUT, DELETE, OPTIONS"
    $res.Headers["Access-Control-Allow-Headers"] = "Content-Type, Authorization"

    if ($req.HttpMethod -eq "OPTIONS") {
      $res.StatusCode = 204
      $res.OutputStream.Close()
      continue
    }

    $localPath = [Uri]::UnescapeDataString($req.Url.AbsolutePath)

    try {
      # 1. API: Health Check
      if ($localPath -eq "/api/health") {
        Send-Json $res 200 @{ ok = $true; mode = "live-disk-api"; updatedAt = (Get-Item $newsJsonPath).LastWriteTimeUtc.ToString("o") }
        continue
      }

      # 1b. API: Auth
      if ($localPath -eq "/api/auth" -and $req.HttpMethod -eq "GET") {
        $authData = Get-Content -LiteralPath $authJsonPath -Raw -Encoding UTF8 | ConvertFrom-Json
        Send-Json $res 200 @{ ok = $true; auth = $authData }
        continue
      }

      if ($localPath -eq "/api/auth" -and $req.HttpMethod -eq "POST") {
        $reader = [IO.StreamReader]::new($req.InputStream, [Text.Encoding]::UTF8)
        $body = $reader.ReadToEnd()
        $reader.Close()
        $payload = $body | ConvertFrom-Json

        $currentStored = Get-Content -LiteralPath $authJsonPath -Raw -Encoding UTF8 | ConvertFrom-Json
        if ($payload.currentPasswordHash -ne $currentStored.passwordHash) {
          Send-Json $res 403 @{ ok = $false; error = "Mevcut şifre doğrulanamadı." }
          continue
        }

        $nowIso = (Get-Date).ToUniversalTime().ToString("yyyy-MM-ddTHH:mm:ss.fffZ")
        $newAuth = [ordered]@{
          username           = [string]$payload.newUsername
          salt               = [string]$payload.newSalt
          passwordHash       = [string]$payload.newPasswordHash
          mustChangePassword = $false
          updatedAt          = $nowIso
        }
        Save-AuthToDisk $newAuth
        Send-Json $res 200 @{ ok = $true; auth = $newAuth }
        continue
      }

      # 1c. API: Otomatik Türkçe -> İngilizce Haber Çeviri Servisi (POST /api/translate)
      if ($localPath -eq "/api/translate" -and $req.HttpMethod -eq "POST") {
        $reader = [IO.StreamReader]::new($req.InputStream, [Text.Encoding]::UTF8)
        $body = $reader.ReadToEnd()
        $reader.Close()
        $payload = $body | ConvertFrom-Json

        $titleEn   = Translate-TrToEnText ([string]$payload.title)
        $summaryEn = Translate-TrToEnText ([string]$payload.summary)

        # İçeriği paragraf ve Markdown yapısını koruyarak çevir
        $paragraphs = ([string]$payload.content) -split "(`r?`n)"
        $translatedParts = @()
        foreach ($part in $paragraphs) {
          if ($part -match "^`r?`n$" -or [string]::IsNullOrWhiteSpace($part)) {
            $translatedParts += $part
          } elseif ($part -match '^(#{2,3}\s+|>\s+|-\s+|•\s+)(.*)$') {
            $prefix = $Matches[1]
            $inner  = Translate-TrToEnText $Matches[2]
            $translatedParts += ($prefix + $inner)
          } else {
            $translatedParts += (Translate-TrToEnText $part)
          }
        }
        $contentEn = ($translatedParts -join "")
        $authorEn  = Translate-TrToEnText ([string]$payload.author)

        Send-Json $res 200 @{
          ok = $true
          translated = @{
            titleEn   = $titleEn
            summaryEn = $summaryEn
            contentEn = $contentEn
            authorEn  = $authorEn
          }
        }
        continue
      }

      # 2. API: GET /api/news
      if ($localPath -eq "/api/news" -and $req.HttpMethod -eq "GET") {
        $raw = if (Test-Path -LiteralPath $newsJsonPath) { Get-Content -LiteralPath $newsJsonPath -Raw -Encoding UTF8 } else { "[]" }
        $parsed = $raw | ConvertFrom-Json
        if ($null -eq $parsed) { $parsed = @() }
        elseif ($parsed -isnot [System.Array]) { $parsed = @($parsed) }
        Send-Json $res 200 @{ ok = $true; data = $parsed; total = $parsed.Count }
        continue
      }

      # 3. API: POST /api/news
      if ($localPath -eq "/api/news" -and ($req.HttpMethod -eq "POST" -or $req.HttpMethod -eq "PUT")) {
        $reader = [IO.StreamReader]::new($req.InputStream, [Text.Encoding]::UTF8)
        $body = $reader.ReadToEnd()
        $reader.Close()

        $payload = $body | ConvertFrom-Json
        $items = if ($null -ne $payload.data) { $payload.data } else { $payload }
        if ($null -eq $items) { $items = @() }
        elseif ($items -isnot [System.Array]) { $items = @($items) }

        $normalizedJson = ConvertTo-Json -InputObject @($items) -Depth 10
        if ($items.Count -eq 1) { $normalizedJson = "[" + ($items[0] | ConvertTo-Json -Depth 10) + "]" }
        if ($items.Count -eq 0) { $normalizedJson = "[]" }

        $ts = Save-NewsToDisk $normalizedJson
        Send-Json $res 200 @{ ok = $true; savedCount = $items.Count; updatedAt = $ts }
        continue
      }

      # 4. API: GET /api/media
      if ($localPath -eq "/api/media" -and $req.HttpMethod -eq "GET") {
        $exts = @(".jpg", ".jpeg", ".png", ".webp", ".gif", ".mp4", ".webm")
        $mediaList = @()
        foreach ($f in (Get-ChildItem -LiteralPath $galeriDir -File | Where-Object { $exts -contains $_.Extension.ToLower() } | Sort-Object LastWriteTime -Descending)) {
          $mediaList += @{
            name = $f.Name
            url  = "galeri/$($f.Name)"
            size = $f.Length
            date = $f.LastWriteTime.ToString("dd.MM.yyyy HH:mm")
          }
        }
        $mediaList += @{ name = "nova-logo.jpg"; url = "assets/img/nova-logo.jpg"; size = 48295; date = "Kulüp Arması" }
        Send-Json $res 200 @{ ok = $true; data = $mediaList }
        continue
      }

      # 5. API: POST /api/upload
      if ($localPath -eq "/api/upload" -and $req.HttpMethod -eq "POST") {
        $reader = [IO.StreamReader]::new($req.InputStream, [Text.Encoding]::UTF8)
        $body = $reader.ReadToEnd()
        $reader.Close()
        $payload = $body | ConvertFrom-Json

        $origName = if ($payload.filename) { $payload.filename } else { "haber-gorsel.jpg" }
        $ext = [IO.Path]::GetExtension($origName).ToLower()
        if (@(".jpg", ".jpeg", ".png", ".webp", ".gif", ".mp4", ".webm") -notcontains $ext) { $ext = ".jpg" }
        $base = ([IO.Path]::GetFileNameWithoutExtension($origName) -replace '[^a-zA-Z0-9_-]', '-').Trim('-')
        if (-not $base) { $base = "haber" }
        $finalName = "$base-$(Get-Date -Format 'yyyyMMdd-HHmmss')$ext"
        $savePath = Join-Path $galeriDir $finalName

        $b64 = $payload.base64 -replace '^data:[^;]+;base64,', ''
        [IO.File]::WriteAllBytes($savePath, [Convert]::FromBase64String($b64))

        $refreshScript = Join-Path $root "galeri-yenile.ps1"
        if (Test-Path -LiteralPath $refreshScript) {
          & powershell -NoProfile -ExecutionPolicy Bypass -File $refreshScript | Out-Null
        }

        Send-Json $res 200 @{ ok = $true; url = "galeri/$finalName"; name = $finalName }
        continue
      }

      # 6. Statik Dosya Sunumu
      if ($localPath -eq "/") { $localPath = "/index.html" }
      $relPath = $localPath.TrimStart('/').Replace('/', [IO.Path]::DirectorySeparatorChar)
      $fullFile = [IO.Path]::GetFullPath((Join-Path $root $relPath))

      if (-not $fullFile.StartsWith($root, [StringComparison]::OrdinalIgnoreCase) -or -not (Test-Path -LiteralPath $fullFile -PathType Leaf)) {
        $res.StatusCode = 404
        $msg = [Text.Encoding]::UTF8.GetBytes("404 Not Found")
        $res.OutputStream.Write($msg, 0, $msg.Length)
        $res.OutputStream.Close()
        continue
      }

      $fileExt = [IO.Path]::GetExtension($fullFile).ToLower()
      $res.ContentType = if ($mimeTypes.ContainsKey($fileExt)) { $mimeTypes[$fileExt] } else { "application/octet-stream" }
      if ($fileExt -in @(".json", ".html", ".js")) {
        $res.Headers["Cache-Control"] = "no-store, no-cache, must-revalidate"
      }

      $fileBytes = [IO.File]::ReadAllBytes($fullFile)
      $res.StatusCode = 200
      $res.ContentLength64 = $fileBytes.Length
      $res.OutputStream.Write($fileBytes, 0, $fileBytes.Length)
      $res.OutputStream.Close()
    } catch {
      try {
        Send-Json $res 500 @{ ok = $false; error = $_.Exception.Message }
      } catch {}
    }
  }
} finally {
  $listener.Stop()
  $listener.Close()
}
