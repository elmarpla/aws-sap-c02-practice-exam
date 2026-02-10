#!/bin/bash

# Script para iniciar la aplicación de examen práctica en Linux/Mac

cd "$(dirname "$0")"

echo ""
echo "========================================"
echo "  Examen Practica - AWS SAP-C02"
echo "========================================"
echo ""
echo "Iniciando servidor en http://localhost:8000"
echo "Presiona Ctrl+C para detener"
echo ""

python3 server.py
