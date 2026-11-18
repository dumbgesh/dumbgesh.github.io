$chrome = "C:\Program Files\Google\Chrome\Application\chrome.exe"
$outDir = "C:\portfolio\docs\screenshots"
$temp = Join-Path $env:TEMP "cp_prod_full_8k"

Start-Process -FilePath $chrome -ArgumentList "--headless=new", "--virtual-time-budget=3000", "--user-data-dir=$temp", "--window-size=1440,8000", "--screenshot=$outDir\production-desktop-full.png", "http://localhost:3001" -Wait
Start-Process -FilePath $chrome -ArgumentList "--headless=new", "--virtual-time-budget=3000", "--user-data-dir=$temp", "--window-size=390,9500", "--screenshot=$outDir\production-mobile-full.png", "http://localhost:3001" -Wait

Get-ChildItem -Path $outDir
