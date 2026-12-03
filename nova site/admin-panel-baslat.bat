@echo off
chcp 65001 >nul
title Prime Nova Strapi CMS Sunucusu
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0cms-server.ps1" -Port 8090 -OpenBrowser
pause
