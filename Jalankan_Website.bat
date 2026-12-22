@echo off
title DapurSirkular - Local Web Server
cd /d "%~dp0"
echo Menjalankan server lokal DapurSirkular di http://localhost:8088 ...
start "" "http://localhost:8088"
python -m http.server 8088
