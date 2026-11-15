@echo off
title SHRIPRA Backend Server
cd /d %~dp0backend
echo Installing backend dependencies if needed...
call npm install
echo Starting backend server on port 5000...
npm run dev
pause

