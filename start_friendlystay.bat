@echo off
title Start Friendlystay Portal
echo ===================================================================
echo     Launching Friendlystay - Chennai & Trichy Real Estate Portal
echo ===================================================================
echo Starting FastAPI Backend (http://127.0.0.1:8000)...
start "Friendlystay Backend" cmd /c "run_backend.bat"

timeout /t 2 /nobreak >nul

echo Starting React Frontend (http://localhost:5173)...
start "Friendlystay Frontend" cmd /c "run_frontend.bat"

echo.
echo Both servers are launching!
echo Local URL:        http://localhost:5173
echo Backend API Docs: http://127.0.0.1:8000/docs
echo.
echo To expose via public subdomain: run start_subdomain.bat
echo Public Subdomain: https://friendlystay-havens.loca.lt
echo ===================================================================
