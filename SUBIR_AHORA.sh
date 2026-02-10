#!/bin/bash

# Script para subir el proyecto a GitHub
# Reemplaza TU_USUARIO con tu nombre de usuario de GitHub

echo "═══════════════════════════════════════════════════════════"
echo "  SUBIENDO PROYECTO A GITHUB"
echo "═══════════════════════════════════════════════════════════"
echo ""

# Solicitar usuario de GitHub
read -p "Ingresa tu usuario de GitHub: " GITHUB_USER

if [ -z "$GITHUB_USER" ]; then
    echo "❌ Error: Debes ingresar un usuario de GitHub"
    exit 1
fi

echo ""
echo "📝 Configurando Git..."

# Configurar git si no está configurado
if [ -z "$(git config --global user.name)" ]; then
    read -p "Ingresa tu nombre completo: " USER_NAME
    git config --global user.name "$USER_NAME"
fi

if [ -z "$(git config --global user.email)" ]; then
    read -p "Ingresa tu email: " USER_EMAIL
    git config --global user.email "$USER_EMAIL"
fi

echo ""
echo "🔗 Conectando con GitHub..."
git remote add origin "https://github.com/$GITHUB_USER/aws-sap-c02-practice-exam.git"

echo ""
echo "📤 Subiendo código a GitHub..."
git branch -M main
git push -u origin main

echo ""
echo "═══════════════════════════════════════════════════════════"
echo "  ✅ ¡PROYECTO SUBIDO EXITOSAMENTE!"
echo "═══════════════════════════════════════════════════════════"
echo ""
echo "🌐 Tu repositorio está en:"
echo "   https://github.com/$GITHUB_USER/aws-sap-c02-practice-exam"
echo ""
echo "📝 Para activar GitHub Pages:"
echo "   1. Ve a: https://github.com/$GITHUB_USER/aws-sap-c02-practice-exam/settings/pages"
echo "   2. En 'Source', selecciona 'main' branch"
echo "   3. Click en 'Save'"
echo ""
echo "🎉 Tu app estará disponible en:"
echo "   https://$GITHUB_USER.github.io/aws-sap-c02-practice-exam/"
echo ""
