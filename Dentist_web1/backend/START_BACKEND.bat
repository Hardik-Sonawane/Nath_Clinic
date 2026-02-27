@echo off
title Nath Dental Care Backend Server
echo.
echo ========================================
echo   Nath Dental Care - Backend Server
echo   Database: MongoDB Atlas
echo ========================================
echo.
cd /d "%~dp0"
echo Starting server...
echo Press Ctrl+C to stop the server.
echo.
node src/index.js
echo.
echo Server stopped.
pause
