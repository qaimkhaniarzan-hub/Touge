@echo off
rem ==========================================================================
rem  Touge — Endless Descent Launcher
rem  Starts a local HTTP server using Perl and opens the game in browser.
rem ==========================================================================

rem --- Kill any existing server on port 8777 (best-effort) ---
for /f "tokens=5" %%A in ('netstat -ano ^| findstr :8777 ^| findstr LISTENING') do (
    taskkill //F //PID %%A 2>nul
)
timeout /t 1 >nul

rem --- Start a small local HTTP server (Node, then Python fallback) in the background ---
cd /d "%~dp0"
set "TOUGE_PORT=8777"
set "TOUGE_SRV="
where node >nul 2>nul
if not errorlevel 1 if exist "%~dp0serve.cjs" set "TOUGE_SRV=node serve.cjs"
if not defined TOUGE_SRV (
  where python >nul 2>nul
  if not errorlevel 1 set "TOUGE_SRV=python -m http.server"
)
if not defined TOUGE_SRV (
  where py >nul 2>nul
  if not errorlevel 1 set "TOUGE_SRV=py -m http.server"
)
if defined TOUGE_SRV (
  start "TougeServer" cmd /c "%TOUGE_SRV% %TOUGE_PORT%"
) else (
  echo No Node.js or Python found on PATH - serve this folder with any static HTTP server on port %TOUGE_PORT%.
)
timeout /t 2 >nul

rem --- Open the game in the default browser ---
start "" "http://localhost:8777/index.html"

rem --- Keep this window alive so the server stays running ---
:keepalive
timeout /t 60 >nul
goto :keepalive