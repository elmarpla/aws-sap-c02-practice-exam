# 🎯 Guía de Inicio Rápido - Examen Práctica

## 📌 Lo que se creó

Se ha generado una **aplicación web completa** para practicar el examen AWS SAP-C02 con:

- ✅ **490 preguntas** extraídas automáticamente del PDF
- ✅ **Interfaz limpia** mostrando solo: número, pregunta, opciones (A-D) y respuesta correcta
- ✅ **Sin distracciones** - No hay votaciones, comentarios ni distribuciones de votos
- ✅ **Características interactivas** - Seleccionar opciones, navegar, filtrar, ver estadísticas

---

## 🚀 Cómo Iniciar

### En Windows:
```bash
# Opción 1: Doble clic en start.bat
start.bat

# Opción 2: Usar terminal PowerShell
cd e:\proyectos\estudio\examen_practica
python server.py
```

### En Linux/Mac:
```bash
cd ~/path/to/examen_practica
bash start.sh
```

### Luego abre en tu navegador:
```
http://localhost:8000
```

---

## 📂 Ubicación de Archivos

```
e:\proyectos\estudio\
├── examen_practica/              ← Tu aplicación
│   ├── index.html               ← Página principal
│   ├── style.css                ← Estilos
│   ├── script.js                ← Lógica
│   ├── server.py                ← Servidor
│   ├── start.bat                ← Acceso rápido (Windows)
│   ├── start.sh                 ← Acceso rápido (Linux/Mac)
│   ├── README.md                ← Documentación completa
│   ├── QUICKSTART.md            ← Este archivo
│   └── data/
│       └── questions.json       ← 490 preguntas (932KB)
│
├── parser/
│   ├── extract_questions.py     ← Script que extrae preguntas
│   └── [otros archivos]
│
└── data/
    └── pdf_full_es.txt          ← Archivo original del PDF
```

---

## 🎮 Características principales

### 1. **Navegación Simple**
- Botones: Anterior / Siguiente
- Saltar a pregunta específica
- Atajos de teclado (Ctrl + ← / →)

### 2. **Seleccionar Respuestas**
- Haz clic en cualquier opción (A, B, C, D)
- Presiona la letra para seleccionar (A/B/C/D)
- Se guarda automáticamente

### 3. **Ver Respuesta Correcta**
- Botón "Mostrar Respuesta"
- Compara tu respuesta con la correcta
- Aprende el por qué

### 4. **Estadísticas en Tiempo Real**
- Total respondidas
- Respuestas correctas
- Respuestas incorrectas

### 5. **Filtros**
- **Todas**: Las 490 preguntas
- **Respondidas**: Solo las que ya respondiste
- **Pendientes**: Las que faltan por responder

---

## ⌨️ Atajos de Teclado

| Atajo | Función |
|-------|---------|
| A, B, C, D | Seleccionar opción |
| Ctrl + → | Siguiente pregunta |
| Ctrl + ← | Pregunta anterior |
| Enter | Confirmar número de pregunta |

---

## 💾 Almacenamiento de Datos

### ¿Dónde se guardan mis respuestas?
- **LocalStorage del navegador** (en tu computadora)
- Se guardan automáticamente cuando seleccionas una opción
- Persisten aunque cierres el navegador

### ¿Cómo resetear mis respuestas?
```javascript
// En la consola del navegador (F12):
localStorage.clear();
```

Luego recarga la página (F5)

---

## 🔧 Solución de Problemas

### "No puedo acceder a http://localhost:8000"
**Solución**: 
1. Verifica que el servidor está ejecutándose (deberías ver "Servidor iniciado en...")
2. Asegúrate de usar `http://` (no `https://`)
3. Intenta acceder a `http://127.0.0.1:8000`

### "Las preguntas no cargan"
**Solución**:
1. Verifica que `data/questions.json` existe
2. Abre las Developer Tools (F12) → Console
3. Busca mensajes de error rojo
4. Recarga la página (Ctrl + F5)

### "Quiero cambiar el puerto 8000"
**Solución**: Edita `server.py` y cambia:
```python
PORT = 8000  # Cambia este número (ej: 3000, 5000, etc)
```

---

## 📊 Estadísticas Esperadas

Con las 490 preguntas incluidas:

| Métrica | Valor |
|---------|-------|
| Preguntas totales | 490 |
| Opciones por pregunta | 4 (A, B, C, D) |
| Tamaño del JSON | ~932 KB |
| Tiempo típico para completar | 10-15 horas |
| Estimado para pasar examen | 70-80% correcto |

---

## 🎯 Consejos de Estudio

1. **Practica regularmente**
   - 30-50 preguntas por sesión
   - Mejor hacer pocos pero bien, que muchos mal

2. **Enfócate en temas débiles**
   - Usa el filtro "Pendientes"
   - Repite preguntas fallidas

3. **Entiende las respuestas**
   - No solo memorices respuestas
   - Lee por qué es correcta cada respuesta

4. **Simula el examen**
   - Haz bloques de 50 preguntas de una vez
   - Sin pausas largas

5. **Revisa tus errores**
   - Usa "Mostrar Respuesta" para aprender
   - Anota patrones de errores

---

## 🔄 Actualizar Preguntas

Si necesitas agregar más preguntas del PDF:

1. Edita `parser/extract_questions.py` si es necesario
2. Ejecuta: `python parser/extract_questions.py`
3. Borra `data/questions.json` anterior
4. Se generará uno nuevo automáticamente
5. Recarga la aplicación web (F5)

---

## 📝 Notas Técnicas

### Tecnologías usadas:
- **Frontend**: HTML5, CSS3, JavaScript Vanilla
- **Backend**: Python SimpleHTTPServer
- **Datos**: JSON

### Navegadores soportados:
- ✅ Chrome/Chromium (v80+)
- ✅ Firefox (v70+)
- ✅ Safari (v13+)
- ✅ Edge (v80+)

### Sistema operativo:
- ✅ Windows 10/11
- ✅ Linux (cualquier distro)
- ✅ macOS

---

## 📞 ¿Algo más?

La aplicación es completamente funcional y lista para usar. Si necesitas:
- Agregar más preguntas
- Cambiar estilos
- Añadir nuevas características

Todo está comentado en el código y es fácil de modificar.

---

## ✨ ¡Buena suerte en tu examen AWS SAP-C02!

Recuerda:
- Estudia consistentemente
- Practica con esta aplicación
- Entiende los conceptos, no solo memorices
- Descansa antes del examen

---

**Creado**: 27/01/2026
**Preguntas incluidas**: 490
**Estado**: ✅ Listo para usar
