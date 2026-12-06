# Starts the sound generator behind sfx.isaiahboyd.xyz. Run with -Stop to shut it down.
# The key and tunnel settings live in %USERPROFILE%\.whiplash, outside this repo.
param([switch]$Stop)

$ErrorActionPreference = 'Stop'
$dir = Join-Path $env:USERPROFILE '.whiplash'
$pids = Join-Path $dir 'pids.txt'

if (Test-Path $pids) {
  foreach ($id in Get-Content $pids) {
    $p = Get-Process -Id $id -ErrorAction SilentlyContinue
    if ($p -and $p.ProcessName -in 'node', 'cloudflared') { Stop-Process -Id $id -Force }
  }
  Remove-Item $pids
}
if ($Stop) { Write-Host 'Stopped.'; return }

$audio = Join-Path $env:APPDATA 'Atomic Chat\data\audio'
$env:SFX_KEY = (Get-Content (Join-Path $dir 'key.txt') -Raw).Trim()
$env:SFX_CLI = Join-Path $audio 'backends\v0.9.7-aa5e900f\win-vulkan-x64\audiocpp_cli.exe'
$env:SFX_MODEL = Join-Path $audio 'models\stable-audio-3-small-sfx-q8_0.gguf'

$gateway = Start-Process node -ArgumentList "`"$PSScriptRoot\sfx-gateway.mjs`"" -WindowStyle Hidden -PassThru `
  -RedirectStandardOutput (Join-Path $dir 'gateway.log') -RedirectStandardError (Join-Path $dir 'gateway.err.log')
$tunnel = Start-Process cloudflared -ArgumentList "tunnel --config `"$dir\tunnel.yml`" run" -WindowStyle Hidden -PassThru `
  -RedirectStandardOutput (Join-Path $dir 'tunnel.out.log') -RedirectStandardError (Join-Path $dir 'tunnel.log')

Set-Content $pids @($gateway.Id, $tunnel.Id)
Write-Host 'sfx.isaiahboyd.xyz generator is running. Keep this PC awake.'
