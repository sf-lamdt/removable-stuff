# run-skeleton-ui.ps1
# Reads ui-list.csv, runs /generate-skeleton-ui for each row without a status,
# then marks processed rows as UI DONE.

param(
    [string]$CsvPath = "ui-list.csv"
)

if (-not (Test-Path $CsvPath)) {
    Write-Error "File not found: $CsvPath"
    exit 1
}

# Read all rows
$rows = Import-Csv $CsvPath

$updated = $false

foreach ($row in $rows) {
    $screenName = $row.'SCREEN NAME'.Trim()
    $designUrl  = $row.'DESIGN URL'.Trim()
    $status     = $row.'STATUS'.Trim()

    if ([string]::IsNullOrEmpty($status)) {
        if ([string]::IsNullOrEmpty($designUrl)) {
            Write-Host "--- Skipping: $screenName (no DESIGN URL)" -ForegroundColor DarkGray
            continue
        }

        Write-Host ">>> Processing: $screenName" -ForegroundColor Cyan

        # Call Claude Code in headless mode with the generate-skeleton-ui skill
        claude -p "/generate-skeleton-ui $designUrl $screenName" --verbose --dangerously-skip-permissions

        if ($LASTEXITCODE -eq 0) {
            $row.'STATUS' = 'UI DONE'
            Write-Host "<<< $screenName marked UI DONE" -ForegroundColor Green
        } else {
            $row.'STATUS' = 'ERROR'
            Write-Host "<<< $screenName failed (exit code $LASTEXITCODE)" -ForegroundColor Red
        }

        # Write CSV immediately after each screen so progress is saved
        $rows | Export-Csv -Path $CsvPath -NoTypeInformation -Encoding UTF8
        $updated = $true
    } else {
        Write-Host "--- Skipping: $screenName (status: $status)" -ForegroundColor DarkGray
    }
}

if ($updated) {
    Write-Host "`nAll done. CSV updated." -ForegroundColor Yellow
} else {
    Write-Host "`nNo rows to process." -ForegroundColor Yellow
}
