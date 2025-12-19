# Script to run both Backend and Frontend for OS Project

Write-Host "Starting OS Concept Simulator..." -ForegroundColor Cyan

# 1. Start Backend
Write-Host "Launching Backend (FastAPI)..." -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd backend; if (Test-Path venv) { .\venv\Scripts\activate }; uvicorn main:app --reload --port 8000"

# 2. Start Frontend
Write-Host "Launching Frontend (React/Vite)..." -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd frontend; npm run dev"

Write-Host "Both servers are starting in separate windows." -ForegroundColor Yellow
Write-Host "Backend will be at: http://localhost:8000"
Write-Host "Frontend will be at: http://localhost:5173"
