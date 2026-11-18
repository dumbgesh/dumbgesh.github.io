$chrome = "C:\Program Files\Google\Chrome\Application\chrome.exe"
$outDir = "C:\portfolio\docs\screenshots"
$temp = Join-Path $env:TEMP "cp_prod_lower"

# Scroll down to #writings and capture
Start-Process -FilePath $chrome -ArgumentList "--headless=new", "--virtual-time-budget=2000", "--user-data-dir=$temp", "--window-size=1440,1600", "--screenshot=$outDir\production-desktop-lower.png", "http://localhost:3001#writings" -Wait

Get-ChildItem -Path $outDir
