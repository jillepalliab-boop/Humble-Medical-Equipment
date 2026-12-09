# ============================================================
# Humble Medical Equipment - Auto Git Commit and Push
# Uses a signal file to bridge the event handler runspace gap
# ============================================================

$repo      = "d:\Humble Medical Equipment\humblemedical"
$watchPath = "$repo\src"
$signal    = "$repo\.autopush_signal"

Write-Host "--------------------------------------------" -ForegroundColor Cyan
Write-Host " Auto Git Push - Humble Medical Equipment"   -ForegroundColor Cyan
Write-Host " Watching: $watchPath"                       -ForegroundColor Cyan
Write-Host " Press Ctrl+C to stop."                      -ForegroundColor Yellow
Write-Host "--------------------------------------------" -ForegroundColor Cyan

# Clean up any leftover signal
if (Test-Path $signal) { Remove-Item $signal -Force }

$watcher = New-Object System.IO.FileSystemWatcher $watchPath
$watcher.IncludeSubdirectories = $true
$watcher.EnableRaisingEvents   = $true
$watcher.NotifyFilter = [IO.NotifyFilters]'LastWrite,FileName,DirectoryName'

# Event handler writes a signal file (works across runspaces)
$onChange = {
  $f   = $Event.SourceEventArgs.FullPath
  $sig = "d:\Humble Medical Equipment\humblemedical\.autopush_signal"
  # Write timestamp to signal file
  [System.IO.File]::WriteAllText($sig, [datetime]::Now.ToString("o"))
  $short = $f.Replace("d:\Humble Medical Equipment\humblemedical\src\","")
  Write-Host "  [changed] $short" -ForegroundColor DarkGray
}

Register-ObjectEvent $watcher Changed -Action $onChange | Out-Null
Register-ObjectEvent $watcher Created -Action $onChange | Out-Null
Register-ObjectEvent $watcher Deleted -Action $onChange | Out-Null
Register-ObjectEvent $watcher Renamed -Action $onChange | Out-Null

function TryPush {
  $ts = Get-Date -Format "yyyy-MM-dd HH:mm:ss"

  & git -C $repo add -A 2>&1 | Out-Null

  $staged = & git -C $repo status --porcelain 2>&1
  if (-not $staged) { return }

  $names = ($staged |
    ForEach-Object { $_.Substring([Math]::Min(3,$_.Length)).Trim() } |
    Select-Object -First 3) -join ", "

  $msg = "Auto-save $ts | $names"
  & git -C $repo commit -m $msg 2>&1 | Out-Null

  $pushOut = & git -C $repo push 2>&1
  if ($LASTEXITCODE -eq 0) {
    Write-Host "[PUSHED]  $ts | $names" -ForegroundColor Green
  } else {
    Write-Host "[ERROR]   Push failed. Output: $pushOut" -ForegroundColor Red
  }
}

try {
  $lastSignalTime = [datetime]::MinValue

  while ($true) {
    Start-Sleep -Milliseconds 500

    if (Test-Path $signal) {
      $raw = [System.IO.File]::ReadAllText($signal).Trim()
      try { $signalTime = [datetime]::Parse($raw) } catch { $signalTime = [datetime]::Now }

      # Debounce: act only after 2.5 seconds of quiet
      if (([datetime]::Now - $signalTime).TotalSeconds -gt 2.5) {
        Remove-Item $signal -Force -ErrorAction SilentlyContinue
        TryPush
      }
    }
  }
} finally {
  $watcher.EnableRaisingEvents = $false
  $watcher.Dispose()
  if (Test-Path $signal) { Remove-Item $signal -Force }
  Write-Host "Watcher stopped." -ForegroundColor Yellow
}
