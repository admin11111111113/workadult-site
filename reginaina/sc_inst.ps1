# 19.12 установка помощника SplitCam (кнопки Эфир/Стоп панели): iex (iwr -useb https://workadult.pro/reginaina/sc_inst.ps1).Content
$d = Join-Path $env:LOCALAPPDATA 'WAsc'; New-Item -ItemType Directory -Force $d | Out-Null
[Net.ServicePointManager]::SecurityProtocol = 'Tls12'
Invoke-WebRequest -UseBasicParsing ('https://workadult.pro/reginaina/sc_helper.ps1?t=' + (Get-Random)) -OutFile "$d\sc.ps1"
$v = 'CreateObject("WScript.Shell").Run "powershell -NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File ""' + "$d\sc.ps1" + '""", 0, False'
Set-Content -Path "$d\sc.vbs" -Value $v -Encoding ASCII
Copy-Item "$d\sc.vbs" (Join-Path ([Environment]::GetFolderPath('Startup')) 'SplitCam knopki.vbs') -Force
Get-CimInstance Win32_Process -Filter "Name='powershell.exe'" | Where-Object { $_.CommandLine -match 'WAsc\\sc\.ps1' } | ForEach-Object { Stop-Process $_.ProcessId -Force }
Start-Process wscript.exe -ArgumentList "`"$d\sc.vbs`""
Start-Sleep 6
try { 'HELPER: ' + (Invoke-WebRequest -UseBasicParsing http://localhost:4466/st -TimeoutSec 20).Content } catch { 'HELPER ERROR: ' + $_ }
Get-Content "$d\log.txt" -Tail 3 -ErrorAction SilentlyContinue
'GOTOVO - okno mozhno zakryt'
