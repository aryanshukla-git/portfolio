@echo off
cd /d "%~dp0VoiceStudio"
echo Starting VoiceStudio backend on http://localhost:3900 ...
uv run --no-sync uvicorn backend.main:app --host 127.0.0.1 --port 3900
pause
