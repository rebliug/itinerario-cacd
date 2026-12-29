@echo off
cd /d "%~dp0"
where python >nul 2>nul || (
  echo Instalando o Python...
  winget install -e --id Python.Python.3.12 --accept-source-agreements --accept-package-agreements --silent
  set "PATH=%LOCALAPPDATA%\Programs\Python\Python312;%LOCALAPPDATA%\Programs\Python\Python312\Scripts;%PATH%"
)
python sexta.py %*
pause
