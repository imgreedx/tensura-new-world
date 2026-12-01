@echo off
title Aggiorna Tensura New World
set "DIR=%APPDATA%\TensuraUpdater"
if not exist "%DIR%" mkdir "%DIR%"
powershell -NoProfile -ExecutionPolicy Bypass -Command "try { [Net.ServicePointManager]::SecurityProtocol = 'Tls12'; Invoke-WebRequest -UseBasicParsing -Uri 'https://raw.githubusercontent.com/imgreedx/tensura-new-world/main/AggiornaTensura.ps1' -OutFile ($env:APPDATA + '\TensuraUpdater\AggiornaTensura.nuovo.ps1'); Move-Item -Force ($env:APPDATA + '\TensuraUpdater\AggiornaTensura.nuovo.ps1') ($env:APPDATA + '\TensuraUpdater\AggiornaTensura.ps1') } catch { }"
if not exist "%DIR%\AggiornaTensura.ps1" if exist "%~dp0AggiornaTensura.ps1" copy /y "%~dp0AggiornaTensura.ps1" "%DIR%\AggiornaTensura.ps1" >nul
if not exist "%DIR%\AggiornaTensura.ps1" (
  echo Non riesco a scaricare il programma di aggiornamento. Controlla la connessione e riprova.
  pause
  exit /b 1
)
powershell -NoProfile -ExecutionPolicy Bypass -File "%DIR%\AggiornaTensura.ps1"
