$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$dataDir = Join-Path $root 'src\data'

$files = @('acts', 'events', 'combat', 'relics', 'qte', 'endings')
$raws = @{}

foreach ($name in $files) {
  $p = Join-Path $dataDir "$name.json"
  $raw = Get-Content -Path $p -Raw -Encoding UTF8
  $null = $raw | ConvertFrom-Json
  $raws[$name] = $raw
  Write-Host "Validated $name.json OK"
}

$bundleContent = @"
// Auto-generated offline fallback bundle for v2.0 Roguelike Tower
(function (global) {
  global.XIJING_DATA = {
    acts: $($raws['acts']),
    events: $($raws['events']),
    combat: $($raws['combat']),
    relics: $($raws['relics']),
    qte: $($raws['qte']),
    endings: $($raws['endings'])
  };
})(window);
"@

$utf8NoBom = New-Object System.Text.UTF8Encoding($false)
[System.IO.File]::WriteAllText((Join-Path $dataDir 'bundle-data.js'), $bundleContent, $utf8NoBom)
Write-Host "Successfully generated src/data/bundle-data.js"
