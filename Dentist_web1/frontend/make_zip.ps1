$sourceDir = "f:\Aatu_jhatu_devop\Dentist_web1"
$zipPath = "f:\Aatu_jhatu_devop\Dentist_web1.zip"
$tmpDir = "$env:TEMP\Dentist_web1_zip"

# Clean up tmp if exists
if (Test-Path $tmpDir) { Remove-Item $tmpDir -Recurse -Force }

# Copy source excluding node_modules and .next
robocopy $sourceDir $tmpDir /E /XD "node_modules" ".next" /XF "*.log" | Out-Null

# Create zip
if (Test-Path $zipPath) { Remove-Item $zipPath -Force }
Compress-Archive -Path "$tmpDir\*" -DestinationPath $zipPath

# Cleanup
Remove-Item $tmpDir -Recurse -Force

Write-Host "ZIP created at: $zipPath"
