# ============================================================
# Humble Medical Equipment - Auto Git Commit & Push
# Watches src/ for file changes and auto-commits + pushes
# ============================================================

$repoPath = "d:\Humble Medical Equipment\humblemedical"
$watchPath = Join-Path $repoPath "src"

Write-Host "Watching: $watchPath" -ForegroundColor Cyan
Write-Host "Auto-commit and push to GitHub on every save." -ForegroundColor Cyan
Write-Host "Press Ctrl+C to stop." -ForegroundColor Yellow

$watcher = New-Object System.IO.FileSystemWatcher
$watcher.Path = $watchPath
$watcher.Filter = "*.*"
$watcher.IncludeSubdirectories = $true
$watcher.EnableRaisingEvents = $true
$watcher.NotifyFilter = [System.IO.NotifyFilters]'LastWrite,FileName,DirectoryName'

$script:pending = $false
$script:lastChange = [datetime]::MinValue

$action = {
  $script:pending = $true
  $script:lastChange = [datetime]::Now
  $file = $Event.SourceEventArgs.FullPath
  $short = $file.Replace($watchPath, "").TrimStart("\")
  Write-Host "  Changed: $short" -ForegroundColor DarkGray
}

Register-ObjectEvent $watcher "Changed" -Action $action | Out-Null
Register-ObjectEvent $watcher "Created" -Action $action | Out-Null
Register-ObjectEvent $watcher "Deleted" -Action $action | Out-Null
Register-ObjectEvent $watcher "Renamed" -Action $action | Out-Null

try {
  while ($true) {
    Start-Sleep -Milliseconds 500

    # Debounce: only commit after 2.5 seconds of no further changes
    if ($script:pending -and ([datetime]::Now - $script:lastChange).TotalSeconds -gt 2.5) {
      $script:pending = $false
      $timestamp = Get-Date -Format "yyyy-MM-dd HH:mm:ss"

      # Run all git commands with explicit -C to avoid working-dir issues
      & git -C $repoPath add -A 2>&1 | Out-Null

      $diff = & git -C $repoPath diff --cached --name-only 2>&1
      if ($diff) {
        $changedFiles = ($diff | Select-Object -First 3) -join ", "
        $msg = "Auto-save $timestamp | $changedFiles"
        & git -C $repoPath commit -m $msg 2>&1 | Out-Null
        $pushOut = & git -C $repoPath push 2>&1
        Write-Host "[PUSHED] $timestamp | $changedFiles" -ForegroundColor Green
      }
    }
  }
} finally {
  $watcher.EnableRaisingEvents = $false
  $watcher.Dispose()
  Write-Host "Watcher stopped." -ForegroundColor Yellow
}
