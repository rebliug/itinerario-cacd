@echo off
cd /d "%~dp0"
set "PY=python"
python --version >nul 2>&1 || set "PY=%LOCALAPPDATA%\Programs\Python\Python313\python.exe"
"%PY%" servidor_hd.py --esvaziar
pause
