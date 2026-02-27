@echo off
echo ============================================
echo  Nath Dental Care - Backend Dependency Setup
echo ============================================
echo.
echo This will install mongoose and dotenv for MongoDB Atlas.
echo Please wait, this may take 2-5 minutes...
echo.

cd /d "%~dp0"

echo Clearing npm cache...
call npm cache clean --force

echo.
echo Installing dependencies...
call npm install --legacy-peer-deps

echo.
if %ERRORLEVEL% EQU 0 (
    echo ============================================
    echo  SUCCESS! Dependencies installed correctly.
    echo ============================================
    echo.
    echo Next steps:
    echo 1. Open backend/.env and paste your MongoDB Atlas connection string
    echo    MONGODB_URI=mongodb+srv://username:password@cluster.xxxxx.mongodb.net/nath-dental-care
    echo 2. Run: npm run dev
    echo ============================================
) else (
    echo ============================================
    echo  ERROR: npm install failed!
    echo  Please check your internet connection and try again.
    echo ============================================
)
echo.
pause
