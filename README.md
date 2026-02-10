# 🧪 AWS SAP-C02 Practice Exam

Una aplicación web interactiva para practicar el examen de certificación **AWS Certified Solutions Architect - Professional (SAP-C02)**.

![AWS SAP-C02](https://img.shields.io/badge/AWS-SAP--C02-orange?style=for-the-badge&logo=amazon-aws)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

## ✨ Características

### 🎯 Modo Examen
- 490 preguntas de práctica en español
- Interfaz interactiva de quiz
- Seguimiento de progreso en tiempo real
- Validación de respuestas
- Navegación entre preguntas
- Filtros por preguntas respondidas/pendientes
- Estadísticas de rendimiento
- Atajos de teclado

### 📚 Modo Estudio (Nuevo)
- Visualización de todas las preguntas con respuestas correctas
- **Búsqueda en tiempo real** por texto
- Búsqueda en preguntas y respuestas
- Contador de resultados
- Formato claro y fácil de leer

## 🚀 Cómo Usar

### Opción 1: Acceso Directo
Simplemente abre `index.html` en tu navegador web.

### Opción 2: Servidor Local (Recomendado)

#### Usando Python 3:
```bash
python3 -m http.server 8000
```

#### Usando Python 2:
```bash
python -m SimpleHTTPServer 8000
```

#### Usando el script incluido:

**En Windows:**
```bash
start.bat
```

**En macOS/Linux:**
```bash
./start.sh
```

Luego abre `http://localhost:8000` en tu navegador.

## 📖 Guía de Uso

### Modo Examen
1. Selecciona **"Modo Examen"** en la parte superior
2. Lee la pregunta y selecciona una opción
3. Usa **"Mostrar Respuesta"** para verificar tu respuesta
4. Navega con los botones **Anterior/Siguiente**
5. Salta a preguntas específicas usando el campo de navegación
6. Usa los filtros para ver preguntas respondidas o pendientes

### Modo Estudio
1. Selecciona **"Modo Estudio"** en la parte superior
2. Usa el **campo de búsqueda** para encontrar temas específicos
3. Revisa las preguntas con sus respuestas correctas

### Ejemplos de Búsqueda
- `"Route 53"` - Preguntas sobre DNS
- `"Lambda"` - Preguntas sobre funciones serverless
- `"VPC"` - Preguntas sobre redes
- `"S3"` - Preguntas sobre almacenamiento
- `"DynamoDB"` - Preguntas sobre bases de datos NoSQL

## ⌨️ Atajos de Teclado

- `Ctrl/Cmd + →` - Siguiente pregunta
- `Ctrl/Cmd + ←` - Pregunta anterior
- `A, B, C, D` - Seleccionar opción

## 📁 Estructura del Proyecto

```
.
├── index.html              # Página principal
├── script.js               # Lógica de la aplicación
├── style.css               # Estilos
├── data/
│   └── questions.json      # Base de datos de preguntas
├── questions_answers.csv   # CSV con preguntas y respuestas
├── start.sh               # Script de inicio (Unix)
├── start.bat              # Script de inicio (Windows)
├── server.py              # Servidor Python alternativo
├── README.md              # Este archivo
├── QUICKSTART.md          # Guía rápida
├── RESUMEN.md             # Resumen en español
└── FUNCIONALIDADES.md     # Documentación de funcionalidades
```

## 🛠️ Tecnologías Utilizadas

- **HTML5** - Estructura
- **CSS3** - Estilos y diseño responsivo
- **JavaScript (Vanilla)** - Lógica de la aplicación
- **JSON** - Almacenamiento de datos

## 📊 Estadísticas

- **490 preguntas** de práctica
- **Modo Examen** interactivo
- **Modo Estudio** con búsqueda
- **Búsqueda en tiempo real**
- **Diseño responsivo**

## 🎨 Características de Diseño

- Interfaz moderna y limpia
- Diseño responsivo (móvil, tablet, desktop)
- Tema de colores profesional
- Animaciones suaves
- Experiencia de usuario optimizada

## 📝 Archivos Adicionales

- `questions_answers.csv` - Exportación de preguntas y respuestas en formato CSV
- `FUNCIONALIDADES.md` - Documentación detallada de las funcionalidades
- `QUICKSTART.md` - Guía de inicio rápido
- `RESUMEN.md` - Resumen del proyecto en español

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor:
1. Haz un Fork del proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto es solo para fines educativos.

## 🎓 Sobre AWS SAP-C02

El examen AWS Certified Solutions Architect - Professional valida la capacidad de diseñar, implementar y evaluar aplicaciones en AWS. Este simulador te ayuda a prepararte con preguntas de práctica.

## 📧 Contacto

Si tienes preguntas o sugerencias, no dudes en abrir un issue en GitHub.

---

⭐ Si este proyecto te ayuda en tu preparación, considera darle una estrella en GitHub!
