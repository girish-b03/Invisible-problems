@echo off
title Invisible Problems — AI Accessibility Auditor
setlocal enabledelayedexpansion

echo =================================================================
echo  Invisible Problems -- AI-Powered Accessibility Auditor
echo =================================================================
echo.

:: Ensure Node and Git are in PATH for this session if installed in standard paths
set "PATH=C:\Program Files\nodejs;C:\Program Files\Git\cmd;%LOCALAPPDATA%\Programs\Python\Python314;%LOCALAPPDATA%\Programs\Python\Python313;%LOCALAPPDATA%\Programs\Python\Python312;%LOCALAPPDATA%\Programs\Python\Python311;%PATH%"

:: Check for py or python
where py >nul 2>nul
if %ERRORLEVEL% equ 0 (
    set "PY_CMD=py"
) else (
    where python >nul 2>nul
    if %ERRORLEVEL% equ 0 (
        set "PY_CMD=python"
    ) else (
        echo [ERROR] Python was not found. Please install Python 3.10+ from python.org
        pause
        exit /b 1
    )
)

:: Run the unified Python runner
%PY_CMD% "%~dp0run.py"

pause
