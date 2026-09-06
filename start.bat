@echo off
title EduRAG Frontend Workspace (Vite + React)

echo ==================================================
echo       EduRAG Frontend Workspace (Vite + React)    
echo ==================================================
echo.

cd /d "%~dp0"

REM Ensure dependencies are installed
if not exist "node_modules\" (
    echo [+] Installing project dependencies via npm...
    call npm install
    if errorlevel 1 (
        echo [!] npm install failed!
        pause
        exit /b %errorlevel%
    )
)

echo [+] Starting EduRAG Frontend Server on http://localhost:3000 ...
echo [+] Network access available on your local IP
echo.

call npm run dev
