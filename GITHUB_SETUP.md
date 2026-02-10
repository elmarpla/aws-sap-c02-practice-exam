# 📤 Instrucciones para Subir a GitHub

## Paso 1: Crear el Repositorio en GitHub

1. Ve a [GitHub](https://github.com)
2. Haz clic en el botón **"+"** en la esquina superior derecha
3. Selecciona **"New repository"**
4. Configura el repositorio:
   - **Repository name**: `aws-sap-c02-practice-exam` (o el nombre que prefieras)
   - **Description**: "Aplicación web interactiva para practicar el examen AWS SAP-C02 con modo estudio y búsqueda"
   - **Visibility**: Elige Public o Private
   - **NO marques** "Initialize this repository with a README" (ya tenemos uno)
5. Haz clic en **"Create repository"**

## Paso 2: Conectar tu Repositorio Local con GitHub

Después de crear el repositorio, GitHub te mostrará instrucciones. Usa estas:

### Si es tu primera vez configurando Git:
```bash
git config --global user.name "Tu Nombre"
git config --global user.email "tu-email@ejemplo.com"
```

### Conectar con el repositorio remoto:
```bash
# Reemplaza 'tu-usuario' con tu nombre de usuario de GitHub
git remote add origin https://github.com/tu-usuario/aws-sap-c02-practice-exam.git

# O si usas SSH:
git remote add origin git@github.com:tu-usuario/aws-sap-c02-practice-exam.git
```

### Verificar la conexión:
```bash
git remote -v
```

## Paso 3: Subir el Código

```bash
# Asegúrate de estar en la rama main
git branch -M main

# Sube el código a GitHub
git push -u origin main
```

## Paso 4: Verificar

1. Ve a tu repositorio en GitHub
2. Deberías ver todos los archivos subidos
3. El README.md se mostrará automáticamente en la página principal

## 🎉 ¡Listo!

Tu proyecto ahora está en GitHub. Puedes:
- Compartir el enlace con otros
- Clonar el repositorio en otras máquinas
- Colaborar con otros desarrolladores
- Usar GitHub Pages para hospedar la aplicación

## 🌐 Opcional: Activar GitHub Pages

Para que tu aplicación esté disponible en línea:

1. Ve a tu repositorio en GitHub
2. Haz clic en **"Settings"**
3. En el menú lateral, haz clic en **"Pages"**
4. En **"Source"**, selecciona **"main"** branch
5. Haz clic en **"Save"**
6. Espera unos minutos y tu aplicación estará disponible en:
   `https://tu-usuario.github.io/aws-sap-c02-practice-exam/`

## 📝 Comandos Útiles para el Futuro

### Hacer cambios y subirlos:
```bash
# Ver el estado de los archivos
git status

# Agregar archivos modificados
git add .

# Hacer commit
git commit -m "Descripción de los cambios"

# Subir a GitHub
git push
```

### Actualizar desde GitHub:
```bash
git pull
```

### Ver el historial:
```bash
git log --oneline
```

## 🔐 Autenticación

Si GitHub te pide autenticación:

### Opción 1: Personal Access Token (Recomendado)
1. Ve a GitHub → Settings → Developer settings → Personal access tokens
2. Genera un nuevo token con permisos de "repo"
3. Usa el token como contraseña cuando Git te lo pida

### Opción 2: SSH Keys
1. Genera una clave SSH: `ssh-keygen -t ed25519 -C "tu-email@ejemplo.com"`
2. Agrega la clave a GitHub: Settings → SSH and GPG keys
3. Usa la URL SSH en lugar de HTTPS

## ❓ Problemas Comunes

### Error: "remote origin already exists"
```bash
git remote remove origin
git remote add origin https://github.com/tu-usuario/aws-sap-c02-practice-exam.git
```

### Error: "failed to push some refs"
```bash
git pull origin main --rebase
git push origin main
```

### Cambiar la URL del repositorio remoto:
```bash
git remote set-url origin https://github.com/tu-usuario/nuevo-nombre.git
```

---

¿Necesitas ayuda? Abre un issue en el repositorio o consulta la [documentación de GitHub](https://docs.github.com).
