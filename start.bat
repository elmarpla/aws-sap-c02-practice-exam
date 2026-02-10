@echo off
REM Script para iniciar la aplicación de examen práctica
REM Cambiar a la carpeta examen_practica
cd /d "%~dp0"

echo.
echo ========================================
echo  Examen Practica - AWS SAP-C02
echo ========================================
echo.
echo Iniciando servidor en http://localhost:8000
echo Presiona Ctrl+C para detener
echo.

python server.py

pause
