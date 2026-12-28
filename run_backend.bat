@echo off
title Friendlystay Backend - FastAPI
echo ========================================================
echo        Starting Friendlystay Backend (FastAPI)
echo        Port: http://127.0.0.1:8000
echo        Docs: http://127.0.0.1:8000/docs
echo ========================================================
set PATH=C:\Users\Dell\AppData\Local\Programs\Python\Python312;C:\Users\Dell\AppData\Local\Programs\Python\Python312\Scripts;%PATH%
cd /d "c:\Users\Dell\realestate website"
python -m uvicorn backend.main:app --host 127.0.0.1 --port 8000 --reload
pause
