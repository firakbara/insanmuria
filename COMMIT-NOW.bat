@echo off
echo ========================================
echo Git Commit and Push to GitHub
echo ========================================
echo.

cd /d %~dp0

echo [Step 1/2] Creating commit...
git commit -m "Initial commit: YIMBP Landing Page - Complete implementation

Features:
- Next.js 15 frontend with TypeScript and Tailwind CSS
- Express backend with PostgreSQL database
- 12 sections fully implemented and responsive
- Animated logo with circular spinner and pulsing glow
- Smooth hero shine effect (left to right)
- All images loaded (programs + gallery)
- Solid green brand colors (no AI gradients)
- WhatsApp integration with analytics tracking
- API-driven content (programs, testimonials, settings)

Design:
- Clean, professional look
- Consistent brand colors (solid green #2D6A4F)
- All icons unified to brand-primary
- Simplified donation section (WhatsApp + 2 banks)
- Removed hero stats for cleaner design
- Mobile-first responsive design

Co-authored-by: factory-droid[bot] <138933559+factory-droid[bot]@users.noreply.github.com>"

if %errorlevel% neq 0 (
    echo.
    echo ERROR: Commit failed!
    pause
    exit /b 1
)

echo.
echo [Step 2/2] Pushing to GitHub...
git push -u origin main

if %errorlevel% neq 0 (
    echo.
    echo ERROR: Push failed!
    echo Make sure you have:
    echo 1. GitHub authentication setup (Personal Access Token or SSH)
    echo 2. Internet connection
    echo 3. Repository access permission
    pause
    exit /b 1
)

echo.
echo ========================================
echo SUCCESS! Code pushed to GitHub!
echo ========================================
echo.
echo Repository: https://github.com/firakbara/insanmuria
echo.
pause
