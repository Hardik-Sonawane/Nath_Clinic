@echo off
title SmileCare Website Setup
echo ====================================
echo   SmileCare Dental Website Setup
echo ====================================
echo.
echo Installing npm packages...
npm install
if %ERRORLEVEL% neq 0 (
    echo.
    echo ERROR: npm install failed! Make sure Node.js is installed.
    pause
    exit /b 1
)
echo.
echo Starting development server...
echo Open http://localhost:3000 in your browser
echo.
npm run dev
pause
