@echo off
title ZOHATEC - Local Server (keep this window open)
cd /d "%~dp0"
set PY=
where py >nul 2>nul && set PY=py
if not defined PY (
  where python >nul 2>nul && set PY=python
)
if not defined PY (
  echo.
  echo  Python was not found on this PC.
  echo  1. Install Python from:  https://www.python.org/downloads/
  echo     ^(during install, tick "Add Python to PATH"^)
  echo  2. Then double-click start-server.bat again.
  echo  Alternative: VS Code with the "Live Server" extension.
  echo.
  pause
  exit /b
)
echo.
echo  =====================================================
echo   ZOHATEC site is starting at:  http://localhost:8000/
echo   A browser window will open automatically in 2 seconds.
echo   Keep this window open while you browse the site.
echo   To stop the server: close this window.
echo  =====================================================
echo.
start "" cmd /c "timeout /t 2 >nul & start http://localhost:8000/"
%PY% -m http.server 8000 --bind 127.0.0.1
