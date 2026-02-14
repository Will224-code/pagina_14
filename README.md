# 💝 Página Web Romántica con Modelo 3D - Guía Completa

## 📋 Descripción
Esta es una página web romántica y moderna creada especialmente para el 14 de febrero. Incluye animaciones suaves, una sección de mensaje personalizado y un visor 3D interactivo para mostrar un modelo de Blender.

---

## 📁 Estructura de Archivos

Tu proyecto debe tener la siguiente estructura:

```
mi-proyecto-romantico/
│
├── index.html          # Estructura HTML principal
├── styles.css          # Estilos y animaciones
├── script.js           # Lógica de JavaScript y Three.js
│
└── models/             # 📦 ¡CREA ESTA CARPETA!
    └── tu_modelo.glb   # Tu archivo de Blender exportado
```

---

## 🚀 Instrucciones de Instalación

### Paso 1: Preparar los Archivos
1. Crea una carpeta nueva para tu proyecto (ejemplo: `mi-proyecto-romantico`)
2. Coloca los 3 archivos principales en esa carpeta:
   - `index.html`
   - `styles.css`
   - `script.js`

### Paso 2: Crear la Carpeta de Modelos
1. Dentro de la carpeta de tu proyecto, crea una carpeta llamada **exactamente** `models`
2. Esta carpeta contendrá tu modelo 3D de Blender

### Paso 3: Exportar tu Modelo desde Blender

#### Opción 1: Exportar como GLB (Recomendado)
1. Abre tu proyecto en Blender
2. Ve a: **File > Export > glTF 2.0 (.glb/.gltf)**
3. En las opciones de exportación:
   - **Format**: Selecciona **GLB Binary (.glb)**
   - **Include**: Marca ✓ Selected Objects (si solo quieres exportar ciertos objetos)
   - **Transform**: 
     - ✓ +Y Up (para orientación correcta)
   - **Geometry**:
     - ✓ Apply Modifiers
     - ✓ UVs
     - ✓ Normals
     - ✓ Vertex Colors (si usas)
   - **Materials**: ✓ Export materials
   - **Compression**: Puedes activarlo para reducir tamaño
4. Navega a la carpeta `models` de tu proyecto
5. Dale un nombre a tu archivo (ejemplo: `regalo_amor.glb`)
6. Haz clic en **Export glTF 2.0**

#### Opción 2: Exportar como GLTF
Si prefieres GLTF (más archivos pero más editable):
1. Sigue los mismos pasos anteriores
2. En **Format**, selecciona **glTF Separate (.gltf + .bin + textures)**
3. Esto creará múltiples archivos en la carpeta `models`

### Paso 4: Configurar el Nombre del Archivo en el Código

Abre el archivo `script.js` y busca esta línea (aproximadamente en la línea 127):

```javascript
const modelPath = './models/tu_modelo.glb';
```

**Cambia `tu_modelo.glb` por el nombre EXACTO de tu archivo.**

Ejemplos:
- Si tu archivo se llama `regalo_amor.glb`:
  ```javascript
  const modelPath = './models/regalo_amor.glb';
  ```

- Si usaste GLTF en lugar de GLB:
  ```javascript
  const modelPath = './models/tu_modelo.gltf';
  ```

⚠️ **IMPORTANTE**: 
- El nombre debe coincidir EXACTAMENTE (incluyendo mayúsculas/minúsculas)
- Incluye la extensión correcta (.glb o .gltf)
- No uses espacios en el nombre del archivo

---

## 🌐 Cómo Abrir la Página Web

### Opción 1: Usar un Servidor Local (Recomendado)

**¿Por qué usar un servidor?**
Los navegadores modernos bloquean la carga de archivos 3D desde el sistema de archivos local por seguridad. Un servidor local soluciona esto.

#### Con Python (si lo tienes instalado):
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

Luego abre tu navegador y ve a: `http://localhost:8000`

#### Con Node.js (si lo tienes instalado):
```bash
# Instalar live-server globalmente
npm install -g live-server

# Ejecutar en la carpeta del proyecto
live-server
```

#### Con Visual Studio Code:
1. Instala la extensión "Live Server"
2. Haz clic derecho en `index.html`
3. Selecciona "Open with Live Server"

### Opción 2: Usar un Hosting Gratuito

Puedes subir tu proyecto a servicios gratuitos como:
- **Netlify** (arrastra y suelta la carpeta)
- **GitHub Pages**
- **Vercel**
- **Surge.sh**

---

## 🎨 Personalización

### Cambiar los Textos
Edita el archivo `index.html`:

```html
<!-- Línea ~22: Título principal -->
<h1 class="title">Para Mi Noviecita</h1>

<!-- Línea ~23: Fecha -->
<div class="subtitle">14 de Febrero, 2026</div>

<!-- Líneas ~26-35: Mensajes románticos -->
<p class="intro-text">
    Aquí puedes cambiar el mensaje...
</p>
```

### Cambiar los Colores
Edita las variables CSS al inicio de `styles.css`:

```css
:root {
    --color-primary: #ffb3d9;      /* Rosa pastel */
    --color-secondary: #ffd4e5;    /* Rosa claro */
    --color-accent: #ff6b9d;       /* Rosa intenso */
    --color-dark: #2d1b2e;         /* Púrpura oscuro */
    --color-light: #fff5f8;        /* Rosa muy claro */
}
```

### Ajustar la Cámara del Modelo 3D
En `script.js`, línea ~47:

```javascript
camera.position.set(0, 2, 5); // (x, y, z)
// Aumenta el último número para alejar la cámara
// Cambia el segundo número para altura
```

### Cambiar la Velocidad de Rotación Automática
En `script.js`, línea ~65:

```javascript
controls.autoRotateSpeed = 1.5; // Aumenta para más rápido
```

---

## 🔧 Solución de Problemas

### El modelo 3D no se carga
1. **Verifica la consola del navegador** (F12 > Console)
2. **Comprueba**:
   - ✓ Que la carpeta `models` existe
   - ✓ Que el nombre del archivo en `script.js` es correcto
   - ✓ Que estás usando un servidor local
   - ✓ Que el archivo .glb no está corrupto

### El modelo se ve muy grande o muy pequeño
El código ajusta automáticamente el tamaño, pero si necesitas ajuste manual, edita en `script.js` (línea ~162):

```javascript
const scale = 3 / maxDim; // Cambia el 3 por otro número
```

### El modelo está muy oscuro
Aumenta la intensidad de las luces en `script.js`:

```javascript
// Línea ~77
const ambientLight = new THREE.AmbientLight(0xffffff, 0.8); // Aumenta 0.6 a 0.8

// Línea ~81
const mainLight = new THREE.DirectionalLight(0xffffff, 1.5); // Aumenta 1.2 a 1.5
```

### Las animaciones van lentas
En navegadores lentos, desactiva la rotación automática editando en `script.js`:

```javascript
// Línea ~64
controls.autoRotate = false; // Cambia true a false
```

---

## 📱 Responsive Design
La página está optimizada para:
- ✅ Móviles (320px+)
- ✅ Tablets (768px+)
- ✅ Desktop (1024px+)

---

## 🎯 Características Principales

### Sección de Inicio
- ✨ Corazones flotantes animados
- 💝 Mensaje personalizado romántico
- 🎨 Diseño glassmorphism moderno
- 📱 100% responsive

### Visor 3D
- 🔄 Rotación con mouse/dedo
- 🔍 Zoom con scroll
- 💡 Sistema de iluminación profesional (5 luces)
- 🎭 Sombras suaves
- ⚡ Rotación automática
- 📦 Carga con pantalla de progreso

### Animaciones
- 🌊 Transiciones suaves
- 💫 Efectos de entrada escalonados
- ❤️ Botón con efecto de latido
- ✨ Degradados animados

---

## 🎁 Consejos para el Modelo 3D

### Optimización
- **Polígonos**: Mantén el modelo entre 10k-50k triángulos para buena performance
- **Texturas**: Usa texturas de máximo 2048x2048px
- **Materiales**: Los materiales PBR se ven mejor

### Recomendaciones de Diseño
- Crea algo significativo: corazón 3D, nombre en 3D, objeto especial
- Usa colores románticos: rosas, rojos, dorados
- Agrega detalles como texto grabado o patrones

### Formato Recomendado
- **GLB** es mejor para web (un solo archivo)
- **GLTF** si necesitas editar texturas después

---

## 💻 Tecnologías Utilizadas
- HTML5
- CSS3 (Animaciones Keyframes, Grid, Flexbox)
- JavaScript (ES6+)
- Three.js r128
- GLTFLoader
- OrbitControls

---

## 📝 Notas Finales

### Checklist Antes de Mostrar
- [ ] ¿El modelo carga correctamente?
- [ ] ¿Las animaciones funcionan suaves?
- [ ] ¿Los textos están personalizados?
- [ ] ¿Se ve bien en móvil?
- [ ] ¿El servidor local está corriendo?

### Tips Románticos
- Envíale el link con un mensaje bonito
- Pruébalo antes en diferentes dispositivos
- Considera agregar música de fondo (requiere interacción del usuario)
- Puedes hacer un video screen recording mostrando la web

---

## 🆘 Contacto y Soporte

Si tienes problemas:
1. Revisa la consola del navegador (F12)
2. Verifica que todos los archivos estén en su lugar
3. Asegúrate de usar un servidor local
4. Comprueba que el modelo GLB no está corrupto

---

## ❤️ ¡Disfruta tu regalo!

Esta página fue creada con mucho amor y atención al detalle. 
Espero que tu noviecita aprecie este gesto especial.

**¡Feliz Día de San Valentín! 💕**

---

**Última actualización**: Febrero 2026
**Versión**: 1.0
