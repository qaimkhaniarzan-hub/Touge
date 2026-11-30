@echo off
setlocal
cd /d "%~dp0"
echo Starting FUJI // TOUGE...

set "PY="
py -3 --version >nul 2>&1 && set "PY=py -3"
if not defined PY (
  python --version >nul 2>&1 && set "PY=python"
)
if not defined PY (
  echo Python 3 was not found. Install Python 3 and try again.
  pause
  exit /b 1
)

for /f "tokens=5" %%a in ('netstat -ano ^| findstr /R /C:":8000 .*LISTENING"') do (
  echo Server already running on port 8000.
  start "" "http://127.0.0.1:8000/"
  exit /b 0
)

start "FUJI-TOUGE-SERVER" /min cmd /c "%PY% -m http.server 8000 --bind 127.0.0.1"
ping -n 3 127.0.0.1 >nul
start "" "http://127.0.0.1:8000/"
echo Game launched at http://127.0.0.1:8000/
echo Close the FUJI-TOUGE-SERVER window to stop the server.
