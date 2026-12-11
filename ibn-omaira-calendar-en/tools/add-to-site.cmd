@echo off
rem Adds the circular-calendars tab to the main site file. Safe to run twice.
set "CAL_ROOT=%~dp0.."
powershell -NoProfile -ExecutionPolicy Bypass -Command "iex ([IO.File]::ReadAllText('%~dp0add-to-site.ps1',[Text.Encoding]::UTF8))"
