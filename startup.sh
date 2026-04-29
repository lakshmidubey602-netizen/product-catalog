#!/bin/bash

# Product Catalog Full-Stack Startup Script for Mac/Linux
# This script starts both backend and frontend servers

echo ""
echo "================================================"
echo " Product Catalog Management System - Startup"
echo "================================================"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "ERROR: Node.js is not installed"
    echo "Please install Node.js from: https://nodejs.org/"
    exit 1
fi

echo "✓ Node.js detected"
node --version

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "ERROR: npm is not installed"
    exit 1
fi

echo "✓ npm detected"
npm --version
echo ""

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "ERROR: package.json not found"
    echo "Please run this script from the project root directory"
    exit 1
fi

echo "================================================"
echo " Starting Backend Server..."
echo "================================================"

# Start backend in background
npm run dev &
BACKEND_PID=$!

sleep 3

echo ""
echo "================================================"
echo " Starting Frontend Server..."
echo "================================================"

# Start frontend in background
cd frontend
npm run dev &
FRONTEND_PID=$!

echo ""
echo "================================================"
echo " ✓ Both servers are starting!"
echo "================================================"
echo ""
echo "Backend:  http://localhost:5000/api"
echo "Frontend: http://localhost:3000"
echo ""
echo "Process IDs:"
echo "  Backend:  $BACKEND_PID"
echo "  Frontend: $FRONTEND_PID"
echo ""
echo "To stop servers, press Ctrl+C"
echo ""

# Wait for both processes
wait $BACKEND_PID $FRONTEND_PID
