@echo off
cd /d "%~dp0"
set "PY=python"
python --version >nul 2>&1 || set "PY=%LOCALAPPDATA%\Programs\Python\Python313\python.exe"
"%PY%" --version >nul 2>&1 || winget install -e --id Python.Python.3.13 --accept-package-agreements --accept-source-agreements
"%PY%" servidor_hd.py
pause
