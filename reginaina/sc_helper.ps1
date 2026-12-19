# SplitCam-кнопки для панели модели (19.12): панель шлёт http://localhost:4466/start | /stop | /st
# start/stop = глобальная горячая клавиша SplitCam Alt+Shift+S (запасной вариант — клик по GO LIVE в окне).
# Эфир идёт = у процесса SplitCam есть TCP-подключение на порт 1935 (RTMP).
$ErrorActionPreference = 'SilentlyContinue'
$dir = Join-Path $env:LOCALAPPDATA 'WAsc'
New-Item -ItemType Directory -Force $dir | Out-Null
$log = Join-Path $dir 'log.txt'
function L($m) { try { Add-Content -Path $log -Value ((Get-Date -Format 'dd.MM HH:mm:ss') + ' ' + $m) -Encoding UTF8 } catch {} }

# один экземпляр
$mtx = New-Object System.Threading.Mutex($false, 'Global\WA_SplitCam_Helper')
if (-not $mtx.WaitOne(0)) { exit }

Add-Type -TypeDefinition @'
using System; using System.Runtime.InteropServices;
public static class WAK {
  [DllImport("user32.dll")] public static extern void keybd_event(byte vk, byte sc, uint fl, UIntPtr ex);
  [DllImport("user32.dll")] public static extern bool SetCursorPos(int x, int y);
  [DllImport("user32.dll")] public static extern void mouse_event(uint f, int x, int y, uint d, UIntPtr e);
  [DllImport("user32.dll")] public static extern bool GetWindowRect(IntPtr h, out RECT r);
  [DllImport("user32.dll")] public static extern bool ShowWindow(IntPtr h, int c);
  [DllImport("user32.dll")] public static extern bool SetForegroundWindow(IntPtr h);
  [DllImport("user32.dll")] public static extern bool IsIconic(IntPtr h);
  [StructLayout(LayoutKind.Sequential)] public struct RECT { public int L, T, R, B; }
  public static void AltShiftS() {
    keybd_event(0x12, 0x38, 0, UIntPtr.Zero); keybd_event(0x10, 0x2A, 0, UIntPtr.Zero);
    keybd_event(0x53, 0x1F, 0, UIntPtr.Zero); System.Threading.Thread.Sleep(60);
    keybd_event(0x53, 0x1F, 2, UIntPtr.Zero); keybd_event(0x10, 0x2A, 2, UIntPtr.Zero); keybd_event(0x12, 0x38, 2, UIntPtr.Zero);
  }
  public static void Click(int x, int y) { SetCursorPos(x, y); mouse_event(2, 0, 0, 0, UIntPtr.Zero); mouse_event(4, 0, 0, 0, UIntPtr.Zero); }
}
'@

function Get-WaSc { @(Get-Process -Name 'splitcam*' -ErrorAction SilentlyContinue) | Where-Object { $_.MainWindowHandle -ne 0 } | Select-Object -First 1 }
function Get-WaScAll { @(Get-Process -Name '*splitcam*' -ErrorAction SilentlyContinue) }
function IsLive {
  $ids = (Get-WaScAll).Id; if (-not $ids) { return $false }
  $c = Get-NetTCPConnection -State Established -RemotePort 1935 -ErrorAction SilentlyContinue | Where-Object { $ids -contains $_.OwningProcess }
  return [bool]$c
}
$exeFile = Join-Path $dir 'exe.txt'
function RememberExe { $p = Get-WaSc; if ($p -and $p.Path) { Set-Content -Path $exeFile -Value $p.Path -Encoding UTF8 } }
function StartSc {
  if (Get-WaSc) { return $true }
  $exe = $null
  if (Test-Path $exeFile) { $exe = (Get-Content $exeFile -Raw).Trim() }
  if (-not $exe -or -not (Test-Path $exe)) {
    foreach ($c in @("$env:ProgramFiles\SplitCam\SplitCam.exe", "${env:ProgramFiles(x86)}\SplitCam\SplitCam.exe", "$env:LOCALAPPDATA\Programs\SplitCam\SplitCam.exe")) { if (Test-Path $c) { $exe = $c; break } }
  }
  if (-not $exe) { $l = Get-ChildItem "$env:USERPROFILE\Desktop", "$env:PUBLIC\Desktop", "$env:APPDATA\Microsoft\Windows\Start Menu\Programs", "$env:ProgramData\Microsoft\Windows\Start Menu\Programs" -Recurse -Filter 'SplitCam*.lnk' | Select-Object -First 1
    if ($l) { $exe = (New-Object -ComObject WScript.Shell).CreateShortcut($l.FullName).TargetPath } }
  if (-not $exe) { L 'SplitCam не найден'; return $false }
  L "запускаю SplitCam $exe"; Start-Process $exe
  for ($i = 0; $i -lt 40; $i++) { Start-Sleep -Milliseconds 500; if (Get-WaSc) { Start-Sleep 6; return $true } }
  return $false
}
function ClickGoLive {
  $p = Get-WaSc; if (-not $p) { return }
  $h = $p.MainWindowHandle
  if ([WAK]::IsIconic($h)) { [WAK]::ShowWindow($h, 9) | Out-Null; Start-Sleep -Milliseconds 400 }
  [WAK]::SetForegroundWindow($h) | Out-Null; Start-Sleep -Milliseconds 400
  $r = New-Object WAK+RECT; [WAK]::GetWindowRect($h, [ref]$r) | Out-Null
  $x = [int]($r.L + ($r.R - $r.L) * 0.671); $y = [int]($r.T + ($r.B - $r.T) * 0.886)
  L "клик GO LIVE $x,$y"; [WAK]::Click($x, $y)
}
function WaitLive($want, $sec) { for ($i = 0; $i -lt $sec * 2; $i++) { if ((IsLive) -eq $want) { return $true }; Start-Sleep -Milliseconds 500 }; return $false }
function Toggle($want) {
  if ((IsLive) -eq $want) { return 'already' }
  if ($want -and -not (StartSc)) { return 'nosc' }
  RememberExe
  [WAK]::AltShiftS(); L "Alt+Shift+S (хочу live=$want)"
  if (WaitLive $want 12) { return 'ok' }
  ClickGoLive
  if (WaitLive $want 15) { return 'ok-click' }
  return 'fail'
}
function Get-WaSt { $p = Get-WaSc; @{ ok = $true; v = 1; run = [bool]$p; live = (IsLive) } }

$hl = New-Object System.Net.HttpListener
$hl.Prefixes.Add('http://localhost:4466/'); $hl.Prefixes.Add('http://127.0.0.1:4466/')
try { $hl.Start() } catch { $hl = New-Object System.Net.HttpListener; $hl.Prefixes.Add('http://localhost:4466/'); $hl.Start() }
L 'помощник SplitCam запущен'
while ($hl.IsListening) {
  try {
    $ctx = $hl.GetContext(); $q = $ctx.Request; $o = $ctx.Response
    $o.Headers.Add('Access-Control-Allow-Origin', '*')
    $o.Headers.Add('Access-Control-Allow-Private-Network', 'true')
    $o.Headers.Add('Access-Control-Allow-Headers', '*')
    $o.Headers.Add('Access-Control-Allow-Methods', 'GET, OPTIONS')
    $res = $null
    if ($q.HttpMethod -ne 'OPTIONS') {
      switch -regex ($q.Url.AbsolutePath) {
        '^/start' { $r = Toggle $true;  L "start → $r"; $res = Get-WaSt; $res.r = $r }
        '^/stop'  { $r = Toggle $false; L "stop → $r";  $res = Get-WaSt; $res.r = $r }
        default   { $res = Get-WaSt }
      }
    }
    $b = [Text.Encoding]::UTF8.GetBytes($(if ($res) { $res | ConvertTo-Json -Compress } else { '' }))
    $o.ContentType = 'application/json'; $o.OutputStream.Write($b, 0, $b.Length); $o.Close()
  } catch { L ("ошибка: " + $_) }
}
