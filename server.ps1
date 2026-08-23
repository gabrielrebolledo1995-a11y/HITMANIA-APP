$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$port = 8765
$stateJson = '{}'
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://+:$port/")
try { $listener.Start() } catch { Write-Host "No se pudo iniciar HITMANIA: $($_.Exception.Message)"; Read-Host; exit }
Start-Process "http://localhost:$port/dashboard.html?v=10.6.0"
Write-Host "HITMANIA esta funcionando. No cierres esta ventana durante el juego."
while ($listener.IsListening) {
  try {
    $context = $listener.GetContext()
    $path = $context.Request.Url.AbsolutePath.TrimStart('/')

    if ($path -eq 'enfocar-spotify') {
      try {
        Start-Process "spotify:"
        $json='{"ok":true}'
        $context.Response.StatusCode=200
      } catch {
        $json='{"ok":false}'
        $context.Response.StatusCode=500
      }
      $bytes=[Text.Encoding]::UTF8.GetBytes($json)
      $context.Response.ContentType='application/json; charset=utf-8'
      $context.Response.Headers.Add('Cache-Control','no-store')
      $context.Response.ContentLength64=$bytes.Length
      $context.Response.OutputStream.Write($bytes,0,$bytes.Length)
      $context.Response.Close(); continue
    }

    if ($path -eq 'abrir-spotify') {
      $query = $context.Request.QueryString['q']
      $directUrl = $context.Request.QueryString['url']
      if (-not [string]::IsNullOrWhiteSpace($directUrl)) {
        $decodedUrl=[System.Uri]::UnescapeDataString($directUrl); $mode='direct'
        Start-Process $decodedUrl
        $json='{"ok":true,"mode":"'+$mode+'"}'; $context.Response.StatusCode=200
      } elseif ([string]::IsNullOrWhiteSpace($query)) { $json='{"ok":false}'; $context.Response.StatusCode=400 }
      else {
        $decoded=[System.Uri]::UnescapeDataString($query); $encoded=[System.Uri]::EscapeDataString($decoded); $mode='app'
        try { Start-Process "spotify:search:$encoded" } catch { $mode='web'; Start-Process ("https://open.spotify.com/search/"+$encoded) }
        $json='{"ok":true,"mode":"'+$mode+'"}'; $context.Response.StatusCode=200
      }
      $bytes=[Text.Encoding]::UTF8.GetBytes($json); $context.Response.ContentType='application/json; charset=utf-8'
      $context.Response.Headers.Add('Cache-Control','no-store'); $context.Response.ContentLength64=$bytes.Length
      $context.Response.OutputStream.Write($bytes,0,$bytes.Length); $context.Response.Close(); continue
    }


    if ($path -eq 'biblioteca-karaoke') {
      $songsRoot = Join-Path $root 'Canciones'
      $items = @()
      if (Test-Path $songsRoot) {
        $audioExts = @('.mp3','.wav','.m4a','.aac','.ogg','.flac')
        Get-ChildItem -Path $songsRoot -File -Recurse | Where-Object { $audioExts -contains $_.Extension.ToLowerInvariant() } | ForEach-Object {
          $audio = $_
          $base = [IO.Path]::GetFileNameWithoutExtension($audio.Name)
          $lrc = Join-Path $audio.DirectoryName ($base + '.lrc')
          if (Test-Path $lrc) {
            $relativeAudio = $audio.FullName.Substring($root.Length).TrimStart('\\','/') -replace '\\','/'
            $relativeLrc = (Get-Item $lrc).FullName.Substring($root.Length).TrimStart('\\','/') -replace '\\','/'
            $relativeDir = $audio.DirectoryName.Substring($songsRoot.Length).TrimStart('\\','/') -replace '\\','/'
            $category = if ([string]::IsNullOrWhiteSpace($relativeDir)) { 'Sin categoría' } else { ($relativeDir -split '/')[0] }
            $artist = ''
            $title = $base
            if ($base -match '^\s*(.+?)\s+-\s+(.+?)\s*$') { $artist=$Matches[1]; $title=$Matches[2] }
            $configPath = Join-Path $audio.DirectoryName ($base + '.karaoke.json')
            $hideStart = 0; $hideEnd = 0
            if (Test-Path $configPath) {
              try {
                $cfg = Get-Content -Raw -Encoding UTF8 $configPath | ConvertFrom-Json
                if ($null -ne $cfg.hideStart) { $hideStart = [double]$cfg.hideStart }
                if ($null -ne $cfg.hideEnd) { $hideEnd = [double]$cfg.hideEnd }
              } catch {}
            }
            $items += [PSCustomObject]@{ title=$title; artist=$artist; category=$category; audio=('/'+$relativeAudio); lrc=('/'+$relativeLrc); hideStart=$hideStart; hideEnd=$hideEnd }
          }
        }
      }
      $json = $items | Sort-Object category,artist,title | ConvertTo-Json -Depth 4 -Compress
      if ($null -eq $json) { $json='[]' }
      if ($items.Count -eq 1) { $json='['+$json+']' }
      $bytes=[Text.Encoding]::UTF8.GetBytes($json)
      $context.Response.StatusCode=200; $context.Response.ContentType='application/json; charset=utf-8'
      $context.Response.Headers.Add('Cache-Control','no-store')
      $context.Response.ContentLength64=$bytes.Length; $context.Response.OutputStream.Write($bytes,0,$bytes.Length); $context.Response.Close(); continue
    }

    if ($path -eq 'karaoke-library') {
      $libraryPath = Join-Path $root 'karaoke-library.json'
      if ($context.Request.HttpMethod -eq 'POST') {
        $reader=New-Object IO.StreamReader($context.Request.InputStream,$context.Request.ContentEncoding)
        $body=$reader.ReadToEnd(); $reader.Close()
        try {
          $parsed = $body | ConvertFrom-Json
          $normalized = $parsed | ConvertTo-Json -Depth 8
          [IO.File]::WriteAllText($libraryPath,$normalized,(New-Object Text.UTF8Encoding($false)))
          $json='{"ok":true}'
          $context.Response.StatusCode=200
        } catch {
          $json='{"ok":false,"error":"invalid_json"}'
          $context.Response.StatusCode=400
        }
      } else {
        if (-not (Test-Path $libraryPath)) { [IO.File]::WriteAllText($libraryPath,'[]',(New-Object Text.UTF8Encoding($false))) }
        $json=[IO.File]::ReadAllText($libraryPath,[Text.Encoding]::UTF8)
        if ([string]::IsNullOrWhiteSpace($json)) { $json='[]' }
        $context.Response.StatusCode=200
      }
      $bytes=[Text.Encoding]::UTF8.GetBytes($json)
      $context.Response.ContentType='application/json; charset=utf-8'
      $context.Response.Headers.Add('Cache-Control','no-store')
      $context.Response.ContentLength64=$bytes.Length
      $context.Response.OutputStream.Write($bytes,0,$bytes.Length)
      $context.Response.Close(); continue
    }

    if ($path -eq 'show-queue') {
      $queuePath = Join-Path $root 'show-queue.json'
      if ($context.Request.HttpMethod -eq 'POST') {
        $reader = New-Object IO.StreamReader($context.Request.InputStream,$context.Request.ContentEncoding)
        $body = $reader.ReadToEnd(); $reader.Close()
        try {
          $trimmed = $body.Trim()
          if (-not ($trimmed.StartsWith('[') -and $trimmed.EndsWith(']'))) { throw 'queue_must_be_array' }
          $null = $trimmed | ConvertFrom-Json
          [IO.File]::WriteAllText($queuePath,$trimmed,(New-Object Text.UTF8Encoding($false)))
          $json = '{"ok":true}'
          $context.Response.StatusCode = 200
        } catch {
          $json = '{"ok":false,"error":"invalid_queue"}'
          $context.Response.StatusCode = 400
        }
      } else {
        if (-not (Test-Path $queuePath)) {
          [IO.File]::WriteAllText($queuePath,'[]',(New-Object Text.UTF8Encoding($false)))
        }
        $json = [IO.File]::ReadAllText($queuePath,[Text.Encoding]::UTF8).Trim()
        if ([string]::IsNullOrWhiteSpace($json) -or -not ($json.StartsWith('[') -and $json.EndsWith(']'))) {
          $json = '[]'
          [IO.File]::WriteAllText($queuePath,$json,(New-Object Text.UTF8Encoding($false)))
        }
        $context.Response.StatusCode = 200
      }
      $bytes = [Text.Encoding]::UTF8.GetBytes($json)
      $context.Response.ContentType = 'application/json; charset=utf-8'
      $context.Response.Headers.Add('Cache-Control','no-store')
      $context.Response.ContentLength64 = $bytes.Length
      $context.Response.OutputStream.Write($bytes,0,$bytes.Length)
      $context.Response.Close(); continue
    }

    if ($path -eq 'karaoke-queue') {
      $queuePath = Join-Path $root 'karaoke-queue.json'
      if ($context.Request.HttpMethod -eq 'POST') {
        $reader = New-Object IO.StreamReader($context.Request.InputStream,$context.Request.ContentEncoding)
        $body = $reader.ReadToEnd(); $reader.Close()
        try {
          $trimmed = $body.Trim()
          if (-not ($trimmed.StartsWith('[') -and $trimmed.EndsWith(']'))) { throw 'queue_must_be_array' }
          $null = $trimmed | ConvertFrom-Json
          [IO.File]::WriteAllText($queuePath,$trimmed,(New-Object Text.UTF8Encoding($false)))
          $json = '{"ok":true}'
          $context.Response.StatusCode = 200
        } catch {
          $json = '{"ok":false,"error":"invalid_karaoke_queue"}'
          $context.Response.StatusCode = 400
        }
      } else {
        if (-not (Test-Path $queuePath)) {
          [IO.File]::WriteAllText($queuePath,'[]',(New-Object Text.UTF8Encoding($false)))
        }
        $json = [IO.File]::ReadAllText($queuePath,[Text.Encoding]::UTF8).Trim()
        if ([string]::IsNullOrWhiteSpace($json) -or -not ($json.StartsWith('[') -and $json.EndsWith(']'))) {
          $json = '[]'
          [IO.File]::WriteAllText($queuePath,$json,(New-Object Text.UTF8Encoding($false)))
        }
        $context.Response.StatusCode = 200
      }
      $bytes = [Text.Encoding]::UTF8.GetBytes($json)
      $context.Response.ContentType = 'application/json; charset=utf-8'
      $context.Response.Headers.Add('Cache-Control','no-store')
      $context.Response.ContentLength64 = $bytes.Length
      $context.Response.OutputStream.Write($bytes,0,$bytes.Length)
      $context.Response.Close(); continue
    }

    if ($path -eq 'configuracion') {
      $configPath = Join-Path $root 'config.json'
      $defaultConfig = [ordered]@{
        version = '10.3.0'
        roundTime = 30
        correctPoints = 1
        errorPoints = -1
        team1 = 'Equipo 1'
        team2 = 'Equipo 2'
        showTimer = $true
        sounds = $true
        animations = $true
      }

      if ($context.Request.HttpMethod -eq 'POST') {
        $reader = New-Object IO.StreamReader($context.Request.InputStream,$context.Request.ContentEncoding)
        $body = $reader.ReadToEnd(); $reader.Close()
        try {
          $parsed = $body | ConvertFrom-Json
          $normalizedObject = [ordered]@{
            version = '10.3.0'
            roundTime = [Math]::Max(5,[Math]::Min(600,[int]$parsed.roundTime))
            correctPoints = [int]$parsed.correctPoints
            errorPoints = [int]$parsed.errorPoints
            team1 = if ([string]::IsNullOrWhiteSpace([string]$parsed.team1)) { 'Equipo 1' } else { [string]$parsed.team1 }
            team2 = if ([string]::IsNullOrWhiteSpace([string]$parsed.team2)) { 'Equipo 2' } else { [string]$parsed.team2 }
            showTimer = [bool]$parsed.showTimer
            sounds = [bool]$parsed.sounds
            animations = [bool]$parsed.animations
          }
          $json = $normalizedObject | ConvertTo-Json -Depth 8
          [IO.File]::WriteAllText($configPath,$json,(New-Object Text.UTF8Encoding($false)))
          $context.Response.StatusCode = 200
        } catch {
          $json = '{"ok":false,"error":"invalid_config"}'
          $context.Response.StatusCode = 400
        }
      } else {
        if (-not (Test-Path $configPath)) {
          $defaultJson = $defaultConfig | ConvertTo-Json -Depth 8
          [IO.File]::WriteAllText($configPath,$defaultJson,(New-Object Text.UTF8Encoding($false)))
        }
        $json = [IO.File]::ReadAllText($configPath,[Text.Encoding]::UTF8)
        if ([string]::IsNullOrWhiteSpace($json)) { $json = $defaultConfig | ConvertTo-Json -Depth 8 }
        $context.Response.StatusCode = 200
      }
      $bytes = [Text.Encoding]::UTF8.GetBytes($json)
      $context.Response.ContentType = 'application/json; charset=utf-8'
      $context.Response.Headers.Add('Cache-Control','no-store')
      $context.Response.ContentLength64 = $bytes.Length
      $context.Response.OutputStream.Write($bytes,0,$bytes.Length)
      $context.Response.Close(); continue
    }

    if ($path -eq 'estado') {
      if ($context.Request.HttpMethod -eq 'POST') {
        $reader=New-Object IO.StreamReader($context.Request.InputStream,$context.Request.ContentEncoding)
        $body=$reader.ReadToEnd(); $reader.Close(); if(-not [string]::IsNullOrWhiteSpace($body)){ $stateJson=$body }
        $json='{"ok":true}'
      } else { $json=$stateJson }
      $bytes=[Text.Encoding]::UTF8.GetBytes($json); $context.Response.StatusCode=200
      $context.Response.ContentType='application/json; charset=utf-8'; $context.Response.Headers.Add('Cache-Control','no-store')
      $context.Response.ContentLength64=$bytes.Length; $context.Response.OutputStream.Write($bytes,0,$bytes.Length); $context.Response.Close(); continue
    }

    if ([string]::IsNullOrWhiteSpace($path)) { $path='dashboard.html' }
    $file=Join-Path $root $path
    if ((Test-Path $file) -and -not (Get-Item $file).PSIsContainer) {
      $bytes=[IO.File]::ReadAllBytes($file); $context.Response.StatusCode=200
      $ext=[IO.Path]::GetExtension($file).ToLowerInvariant()
      if($ext -eq '.html'){$context.Response.ContentType='text/html; charset=utf-8'} elseif($ext -eq '.js'){$context.Response.ContentType='application/javascript; charset=utf-8'} elseif($ext -eq '.css'){$context.Response.ContentType='text/css; charset=utf-8'} else {$context.Response.ContentType='application/octet-stream'}
      $context.Response.Headers.Add('Cache-Control','no-store, no-cache, must-revalidate')
    } else { $bytes=[Text.Encoding]::UTF8.GetBytes('Archivo no encontrado'); $context.Response.StatusCode=404; $context.Response.ContentType='text/plain; charset=utf-8' }
    $context.Response.ContentLength64=$bytes.Length; $context.Response.OutputStream.Write($bytes,0,$bytes.Length); $context.Response.Close()
  } catch { try{$context.Response.Close()}catch{} }
}
