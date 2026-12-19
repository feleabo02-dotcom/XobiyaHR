@echo off
cd C:\Users\dell\Documents\Feleke\XobiyaHR\backend
echo Starting Xobiya ERP FastAPI Server...
python -m uvicorn fastapi.main:app --port 8000 --reload
pause