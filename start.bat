@echo off
title Translator
cd /d "%~dp0"
start "" /min node server.js
timeout /t 1 /nobreak >nul
start "" chrome --app=http://127.0.0.1:4817/
