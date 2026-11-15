@echo off
title SHRIPRA FULL STACK (Frontend + Backend)

start cmd /k "cd /d %~dp0backend && npm install && npm run dev"
start cmd /k "cd /d %~dp0 && npm run dev"

echo ==============================================
echo 🍱 SHRIPRA Full Stack Starting...
echo Backend:  http://localhost:5000/api/health
echo Frontend: http://localhost:5173
echo ==============================================
pause

