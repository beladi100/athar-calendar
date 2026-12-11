@echo off
rem Runs the data builders as UTF-8 so their Arabic text survives Windows PowerShell 5.1.
set "CAL_ROOT=%~dp0.."
powershell -NoProfile -ExecutionPolicy Bypass -Command "iex ([IO.File]::ReadAllText('%~dp0build-data.ps1',[Text.Encoding]::UTF8))"
if errorlevel 1 exit /b 1
powershell -NoProfile -ExecutionPolicy Bypass -Command "iex ([IO.File]::ReadAllText('%~dp0build-durur.ps1',[Text.Encoding]::UTF8))"
