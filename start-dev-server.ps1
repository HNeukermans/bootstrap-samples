#!/usr/bin/env pwsh
# Angular Bootstrap Tabs - Start Development Server
# This script starts the Angular development server without needing VS Code

Write-Host "======================================" -ForegroundColor Cyan
Write-Host "  Angular Bootstrap Tabs - Dev Server" -ForegroundColor Cyan
Write-Host "======================================" -ForegroundColor Cyan
Write-Host ""

# Change to the project directory
$scriptPath = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $scriptPath

# Check if node_modules exists
if (-not (Test-Path "node_modules")) {
    Write-Host "Installing dependencies..." -ForegroundColor Yellow
    npm install
    if ($LASTEXITCODE -ne 0) {
        Write-Host "Failed to install dependencies!" -ForegroundColor Red
        Read-Host "Press Enter to exit"
        exit 1
    }
}

# Start the development server
Write-Host "Starting Angular development server..." -ForegroundColor Green
Write-Host "Server will be available at: http://localhost:5802" -ForegroundColor Green
Write-Host ""
Write-Host "Press Ctrl+C to stop the server" -ForegroundColor Yellow
Write-Host ""

npm start

# This will keep the window open if there's an error
if ($LASTEXITCODE -ne 0) {
    Write-Host ""
    Write-Host "Server stopped with an error!" -ForegroundColor Red
    Read-Host "Press Enter to exit"
}