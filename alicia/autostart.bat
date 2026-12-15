@echo off
rem Panel autostart: Chrome with the model panel opens itself when the PC starts (helper extension does the rest)
set "URL=https://workadult.pro/alicia/"
set "CH=%ProgramFiles%\Google\Chrome\Application\chrome.exe"
if not exist "%CH%" set "CH=%LocalAppData%\Google\Chrome\Application\chrome.exe"
if not exist "%CH%" set "CH=C:\Program Files (x86)\Google\Chrome\Application\chrome.exe"
if not exist "%CH%" goto nochrome
powershell -NoProfile -ExecutionPolicy Bypass -Command "$s=(New-Object -ComObject WScript.Shell).CreateShortcut([Environment]::GetFolderPath('Startup')+'\Model panel.lnk');$s.TargetPath=$env:CH;$s.Arguments=$env:URL;$s.WindowStyle=7;$s.Save()"
if errorlevel 1 goto fail
start "" "%CH%" "%URL%"
echo.
echo  GOTOVO! Teper pri vklyuchenii kompyutera Chrome s panelyu otkroetsya sam.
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
