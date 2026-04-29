@echo off
REM Product Catalog Full-Stack Startup Script for Windows
REM This script starts both backend and frontend servers

echo.
echo ================================================
echo  Product Catalog Management System - Startup
echo ================================================
echo.

REM Check if Node.js is installed
node --version > nul 2>&1
if errorlevel 1 (
    echo ERROR: Node.js is not installed or not in PATH
    echo Please install Node.js from: https://nodejs.org/
    pause
    exit /b 1
)

echo ✓ Node.js detected
node --version

REM Check if npm is installed
npm --version > nul 2>&1
if errorlevel 1 (
    echo ERROR: npm is not installed
    pause
    exit /b 1
)

echo ✓ npm detected
npm --version
echo.

REM Check if we're in the right directory
if not exist "package.json" (
    echo ERROR: package.json not found
    echo Please run this script from the project root directory
    pause
    exit /b 1
)

echo ================================================
echo  Starting Backend Server...
echo ================================================
REM Start backend in a new window
start "Product Catalog - Backend (Port 5000)" cmd /k "npm run dev"

timeout /t 3 /nobreak

echo.
echo ================================================
echo  Starting Frontend Server...
echo ================================================
REM Start frontend in a new window
start "Product Catalog - Frontend (Port 3000)" cmd /k "cd frontend && npm run dev"

echo.
echo ================================================
echo  ✓ Both servers are starting!
echo ================================================
echo.
echo Backend:  http://localhost:5000/api
echo Frontend: http://localhost:3000
echo.
echo Check the terminal windows for startup messages.
echo Press Ctrl+C in each window to stop the servers.
echo.
pause
