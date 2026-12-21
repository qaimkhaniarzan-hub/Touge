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

rem --- Start the Perl HTTP server in the background ---
cd /d "%~dp0"
rem We already have /tmp/serve.pl generating responses for this repo
start "TougeServer" cmd /c "perl /tmp/serve.pl 8777"
timeout /t 2 >nul

rem --- Open the game in the default browser ---
start "" "http://localhost:8777/index.html"

rem --- Keep this window alive so the server stays running ---
:keepalive
timeout /t 60 >nul
goto :keepalive