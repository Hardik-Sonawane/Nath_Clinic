$ErrorActionPreference = 'Stop'
Set-Location 'f:\Aatu_jhatu_devop\Dentist_web1'
Write-Host "Starting npm install..."
& "C:\Program Files\nodejs\npm.cmd" install
Write-Host "npm install exit code: $LASTEXITCODE"
Write-Host "Done!" 
