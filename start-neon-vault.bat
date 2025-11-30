@echo off
title Neon Vault Starter
echo =======================================
echo     Starting Neon Vault Project...
echo =======================================
echo.

:: Start MongoDB service (safe if already running)
echo Starting MongoDB service...
net start MongoDB >nul 2>&1
echo MongoDB service running.
echo.

:: Start Backend
echo Starting backend server...
start cmd /k "cd server && npm run dev"
echo Backend started.
echo.

:: Start Frontend
echo Starting frontend...
start cmd /k "cd client && npm run dev"
echo Frontend started.
echo.

:: Open browser automatically
echo Opening app in your browser...
start http://localhost:5173
echo.

echo =======================================
echo       Neon Vault is now running!
echo =======================================
pause
