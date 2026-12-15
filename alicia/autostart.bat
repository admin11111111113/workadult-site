@echo off
rem Panel autostart: Chrome PROFILE with the helper extension opens the model panel when the PC starts
set "URL=https://workadult.pro/alicia/"
set "CH=%ProgramFiles%\Google\Chrome\Application\chrome.exe"
if not exist "%CH%" set "CH=%LocalAppData%\Google\Chrome\Application\chrome.exe"
if not exist "%CH%" set "CH=C:\Program Files (x86)\Google\Chrome\Application\chrome.exe"
if not exist "%CH%" goto nochrome
powershell -NoProfile -ExecutionPolicy Bypass -Command "$q=[char]34;$ud=Join-Path $env:LOCALAPPDATA 'Google\Chrome\User Data';$p='';foreach($d in (Get-ChildItem $ud -Directory -EA 0)){foreach($f in 'Secure Preferences','Preferences'){$x=Join-Path $d.FullName $f;if(-not $p -and (Test-Path $x) -and (Select-String -Path $x -Pattern ($q+'path'+$q+':'+$q+'[^'+$q+']*Helper') -Quiet)){$p=$d.Name}}};if(-not $p){Write-Host ' NE NASHLA profil Chrome s Pomoshnikom. Napishi adminu.';exit 2};$a='--profile-directory='+$q+$p+$q+' '+$env:URL;$s=(New-Object -ComObject WScript.Shell).CreateShortcut([Environment]::GetFolderPath('Startup')+'\Model panel.lnk');$s.TargetPath=$env:CH;$s.Arguments=$a;$s.WindowStyle=7;$s.Save();Write-Host (' Profil Chrome s Pomoshnikom: '+$p);if($env:NOSTART -ne '1'){Start-Process $env:CH $a}"
if errorlevel 1 goto fail
echo.
echo  GOTOVO! Teper pri vklyuchenii kompyutera Chrome s panelyu otkroetsya sam (v profile s Pomoshnikom).
echo  Okno mozhno zakryt.
pause
exit /b 0
:nochrome
echo  Ne nashla Chrome. Napishi adminu.
pause
exit /b 1
:fail
echo  Ne poluchilos. Napishi adminu.
pause
exit /b 1
