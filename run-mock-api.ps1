# run-mock-api.ps1
# Reads api_list.csv, runs /generate-mock-api for each row without a status,
# then marks processed rows as DONE.

param(
    [string]$CsvPath = "api_list.csv"
)

if (-not (Test-Path $CsvPath)) {
    Write-Error "File not found: $CsvPath"
    exit 1
}

# Read all rows
$rows = Import-Csv $CsvPath

$updated = $false

foreach ($row in $rows) {
    $apiName = $row.'API NAME'.Trim()
    $status  = $row.'STATUS'.Trim()

    if ([string]::IsNullOrEmpty($status)) {
        Write-Host ">>> Processing: $apiName" -ForegroundColor Cyan

        # Call Claude Code in headless mode with the generate-mock-api skill
        claude -p "/generate-mock-api $apiName" --verbose --dangerously-skip-permissions

        if ($LASTEXITCODE -eq 0) {
            $row.'STATUS' = 'DONE'
            Write-Host "<<< $apiName marked DONE" -ForegroundColor Green
        } else {
            $row.'STATUS' = 'ERROR'
            Write-Host "<<< $apiName failed (exit code $LASTEXITCODE)" -ForegroundColor Red
        }

        # Write CSV immediately after each API so progress is saved
        $rows | Export-Csv -Path $CsvPath -NoTypeInformation -Encoding UTF8
        $updated = $true
    } else {
        Write-Host "--- Skipping: $apiName (status: $status)" -ForegroundColor DarkGray
    }
}

if ($updated) {
    Write-Host "`nAll done. CSV updated." -ForegroundColor Yellow
} else {
    Write-Host "`nNo rows to process." -ForegroundColor Yellow
}
