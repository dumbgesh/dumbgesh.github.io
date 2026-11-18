$chrome = "C:\Program Files\Google\Chrome\Application\chrome.exe"
$outDir = "C:\portfolio\docs\screenshots"
$temp1 = Join-Path $env:TEMP "cp_prod1"
$temp2 = Join-Path $env:TEMP "cp_prod2"
$temp3 = Join-Path $env:TEMP "cp_prod3"

New-Item -ItemType Directory -Force -Path $outDir

$p1 = Join-Path $outDir "production-desktop.png"
$p2 = Join-Path $outDir "production-mobile.png"
$p3 = Join-Path $outDir "real-private-desktop.png"

Start-Process -FilePath $chrome -ArgumentList "--headless=new", "--virtual-time-budget=2500", "--user-data-dir=$temp1", "--window-size=1440,2600", "--screenshot=$p1", "http://localhost:3001" -Wait
Start-Process -FilePath $chrome -ArgumentList "--headless=new", "--virtual-time-budget=2500", "--user-data-dir=$temp2", "--window-size=390,3200", "--screenshot=$p2", "http://localhost:3001" -Wait
Start-Process -FilePath $chrome -ArgumentList "--headless=new", "--virtual-time-budget=2500", "--user-data-dir=$temp3", "--window-size=1440,900", "--screenshot=$p3", "http://localhost:3001/real" -Wait

Get-ChildItem -Path $outDir
