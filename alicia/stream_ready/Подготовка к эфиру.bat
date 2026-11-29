@echo off
chcp 65001 >nul
title Подготовка к эфиру
:: Нужны права администратора (для остановки SysMain) - просим их сами
net session >nul 2>&1
if %errorlevel% neq 0 (
  powershell -NoProfile -Command "Start-Process -FilePath '%~f0' -Verb RunAs"
  exit /b
)

echo [1/5] Чищу временные файлы...
del /f /s /q "%TEMP%\*" >nul 2>&1
for /d %%D in ("%TEMP%\*") do rd /s /q "%%D" >nul 2>&1
del /f /s /q "%WINDIR%\Temp\*" >nul 2>&1
for /d %%D in ("%WINDIR%\Temp\*") do rd /s /q "%%D" >nul 2>&1

echo [2/5] Закрываю Steam и Epic Games...
taskkill /f /im steam.exe >nul 2>&1
taskkill /f /im steamwebhelper.exe >nul 2>&1
taskkill /f /im EpicGamesLauncher.exe >nul 2>&1
taskkill /f /im EpicWebHelper.exe >nul 2>&1

echo [3/5] Останавливаю SysMain (до перезагрузки)...
net stop SysMain >nul 2>&1

echo [4/5] Открываю Монитор ресурсов...
start "" resmon.exe

echo [5/5] Запускаю OBS с высоким приоритетом...
set "OBSDIR=%ProgramFiles%\obs-studio\bin\64bit"
if not exist "%OBSDIR%\obs64.exe" set "OBSDIR=%ProgramFiles(x86)%\obs-studio\bin\64bit"
if not exist "%OBSDIR%\obs64.exe" (
  echo.
  echo OBS не найден по стандартному пути. Запусти OBS сам.
  pause
  exit /b
)
start "" /high /d "%OBSDIR%" obs64.exe
echo.
echo Готово! Удачного эфира :)
timeout /t 4 >nul
