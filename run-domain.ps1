# run-domain.ps1
# Polls ui-list.csv every N seconds for rows with STATUS = "UI DONE" and runs:
#   1. /generate-domain-logic   — create Pinia controller store
#   2. /connect-domain-and-ui   — wire store to skeleton view
#   3. /rbac-implementation     — add RBAC conditional rendering
#   4. /review-implementation   — verify ACTs are implemented
# Then marks processed rows as DOMAIN DONE.
# Press Ctrl+C to stop polling.

param(
    [string]$CsvPath = "ui-list.csv",
    [int]$PollSeconds = 30
)

if (-not (Test-Path $CsvPath)) {
    Write-Error "File not found: $CsvPath"
    exit 1
}

Write-Host "Polling $CsvPath every ${PollSeconds}s for STATUS = 'UI DONE'. Press Ctrl+C to stop." -ForegroundColor Magenta

while ($true) {
    # Re-read CSV each cycle to pick up external changes
    $rows = Import-Csv $CsvPath
    $found = $false

    foreach ($row in $rows) {
        $screenName = $row.'SCREEN NAME'.Trim()
        $status     = $row.'STATUS'.Trim()

        if ($status -ne 'UI DONE') {
            continue
        }

        $found = $true
        Write-Host ">>> Processing: $screenName" -ForegroundColor Cyan

        # Step 1: Generate domain logic (Pinia controller store)
        Write-Host "    [1/4] generate-domain-logic" -ForegroundColor Yellow
        claude -p "/generate-domain-logic $screenName" --verbose --dangerously-skip-permissions

        if ($LASTEXITCODE -ne 0) {
            $row.'STATUS' = 'ERROR-DOMAIN'
            Write-Host "<<< $screenName failed at generate-domain-logic (exit code $LASTEXITCODE)" -ForegroundColor Red
            $rows | Export-Csv -Path $CsvPath -NoTypeInformation -Encoding UTF8
            continue
        }

        # Step 2: Connect domain and UI
        Write-Host "    [2/4] connect-domain-and-ui" -ForegroundColor Yellow
        claude -p "/connect-domain-and-ui $screenName" --verbose --dangerously-skip-permissions

        if ($LASTEXITCODE -ne 0) {
            $row.'STATUS' = 'ERROR-CONNECT'
            Write-Host "<<< $screenName failed at connect-domain-and-ui (exit code $LASTEXITCODE)" -ForegroundColor Red
            $rows | Export-Csv -Path $CsvPath -NoTypeInformation -Encoding UTF8
            continue
        }

        # Step 3: RBAC implementation
        Write-Host "    [3/4] rbac-implementation" -ForegroundColor Yellow
        claude -p "/rbac-implementation $screenName" --verbose --dangerously-skip-permissions

        if ($LASTEXITCODE -ne 0) {
            $row.'STATUS' = 'ERROR-RBAC'
            Write-Host "<<< $screenName failed at rbac-implementation (exit code $LASTEXITCODE)" -ForegroundColor Red
            $rows | Export-Csv -Path $CsvPath -NoTypeInformation -Encoding UTF8
            continue
        }

        # Step 4: Review implementation
        Write-Host "    [4/4] review-implementation" -ForegroundColor Yellow
        claude -p "/review-implementation $screenName" --verbose --dangerously-skip-permissions

        if ($LASTEXITCODE -ne 0) {
            $row.'STATUS' = 'ERROR-REVIEW'
            Write-Host "<<< $screenName failed at review-implementation (exit code $LASTEXITCODE)" -ForegroundColor Red
            $rows | Export-Csv -Path $CsvPath -NoTypeInformation -Encoding UTF8
            continue
        }

        # All four steps succeeded
        $row.'STATUS' = 'DOMAIN DONE'
        Write-Host "<<< $screenName marked DOMAIN DONE" -ForegroundColor Green

        # Save CSV immediately after each screen
        $rows | Export-Csv -Path $CsvPath -NoTypeInformation -Encoding UTF8
    }

    if (-not $found) {
        Write-Host "[$(Get-Date -Format 'HH:mm:ss')] No rows with STATUS = 'UI DONE'. Waiting ${PollSeconds}s..." -ForegroundColor DarkGray
    }

    Start-Sleep -Seconds $PollSeconds
}
