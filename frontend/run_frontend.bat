@REM Darubini Travels - Frontend Startup Script
@REM Run this file to start the React dev server

@echo off
cd /d "%~dp0"

echo Starting Darubini Travels Frontend...
echo.

if exist node_modules (
    echo Dependencies already installed.
) else (
    echo Installing dependencies...
    call npm install
    if errorlevel 1 (
        echo Failed to install dependencies
        exit /b 1
    )
)

echo.
echo ======================================
echo Darubini Travels Frontend
echo ======================================
echo.
echo Frontend URL: http://localhost:5173
echo Backend URL: http://localhost:8000
echo.
echo Make sure backend is running!
echo.
echo Server starting on http://localhost:5173
echo Press Ctrl+C to stop...
echo.

call npm run dev
