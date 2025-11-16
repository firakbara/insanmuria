@echo off
echo ========================================
echo YIMBP Landing Page - Development Server
echo ========================================
echo.

echo Checking Docker database...
docker ps --filter "name=yimbp_db" --format "{{.Names}}: {{.Status}}"
echo.

echo Starting Backend API (Port 3002)...
start cmd /k "cd backend && npm run dev"
timeout /t 3 /nobreak > nul

echo.
echo Starting Frontend (Port 3000)...
start cmd /k "cd frontend && npm run dev"

echo.
echo ========================================
echo Servers are starting...
echo ========================================
echo Backend API:  http://localhost:3002
echo Frontend:     http://localhost:3000
echo Database:     localhost:5432
echo ========================================
echo.
echo Press any key to open browser...
pause > nul

start http://localhost:3000

echo.
echo Development servers are running!
echo Close this window when you're done.
pause
