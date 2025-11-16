@echo off
echo ========================================
echo YIMBP Landing Page - Quick Start
echo ========================================
echo.

echo [1/3] Stopping existing servers...
taskkill /F /IM node.exe 2>nul
timeout /t 2 /nobreak >nul

echo.
echo [2/3] Starting Backend Server (Port 3002)...
start "YIMBP Backend" cmd /k "cd /d %~dp0backend && npm run dev"
timeout /t 3 /nobreak >nul

echo.
echo [3/3] Starting Frontend Server (Port 3000)...
start "YIMBP Frontend" cmd /k "cd /d %~dp0frontend && npm run dev"

echo.
echo ========================================
echo Servers are starting...
echo ========================================
echo.
echo Backend:  http://localhost:3002
echo Frontend: http://localhost:3000
echo.
echo Wait 10-15 seconds then open browser!
echo Press any key to open browser...
pause >nul

start http://localhost:3000

echo.
echo Done! Check the terminal windows for status.
pause
