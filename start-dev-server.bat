@echo off
REM Angular Bootstrap Tabs - Start Development Server
REM This script starts the Angular development server without needing VS Code

echo ======================================
echo   Angular Bootstrap Tabs - Dev Server
echo ======================================
echo.

cd /d "%~dp0"

REM Check if node_modules exists
if not exist "node_modules" (
    echo Installing dependencies...
    call npm install
    if errorlevel 1 (
        echo Failed to install dependencies!
        pause
        exit /b 1
    )
)

REM Start the development server
echo Starting Angular development server...
echo Server will be available at: http://localhost:5802
echo.
echo Press Ctrl+C to stop the server
echo.

call npm start

REM Keep window open if there's an error
if errorlevel 1 (
    echo.
    echo Server stopped with an error!
    pause
)