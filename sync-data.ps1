# Validate JSON files and sync them into src/data/bundle-data.js
# Run this script after editing events.json / qte.json / endings.json if you want double-click file:// offline play to reflect your edits too.

$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$dataDir = Join-Path $root 'src\data'

$eventsRaw = Get-Content -Path (Join-Path $dataDir 'events.json') -Raw -Encoding UTF8
$qteRaw = Get-Content -Path (Join-Path $dataDir 'qte.json') -Raw -Encoding UTF8
$endingsRaw = Get-Content -Path (Join-Path $dataDir 'endings.json') -Raw -Encoding UTF8

# Validate JSON syntax via ConvertFrom-Json
$eventsObj = $eventsRaw | ConvertFrom-Json
$qteObj = $qteRaw | ConvertFrom-Json
$endingsObj = $endingsRaw | ConvertFrom-Json

Write-Host "Validated events.json: $($eventsObj.fixedEvents.Count) fixed + $($eventsObj.randomEvents.Count) random events"
Write-Host "Validated qte.json: $($qteObj.Count) QTE items"
Write-Host "Validated endings.json: $($endingsObj.Count) endings"

$bundleContent = @"
// Auto-generated offline fallback bundle from events.json, qte.json, endings.json
// Allows direct file:// double-click play without a web server.
// When hosted over HTTP/HTTPS, app.js fetches the live .json files automatically.
(function (global) {
  global.XIJING_DATA = {
    events: $eventsRaw,
    qte: $qteRaw,
    endings: $endingsRaw
  };
})(window);
"@

$utf8NoBom = New-Object System.Text.UTF8Encoding($false)
[System.IO.File]::WriteAllText((Join-Path $dataDir 'bundle-data.js'), $bundleContent, $utf8NoBom)
Write-Host "Successfully generated src/data/bundle-data.js"
