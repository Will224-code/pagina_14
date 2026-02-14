// ===================================
// Variables Globales
// ===================================
let scene, camera, renderer, model, controls;
let isModelLoaded = false;

// ===================================
// Elementos DOM
// ===================================
const botonVerRegalo = document.getElementById('verRegalo');
const botonVolver = document.getElementById('volverBtn');
const seccionInicio = document.getElementById('inicio');
const seccion3d = document.getElementById('seccion3d');
const loadingScreen = document.getElementById('loading-screen');
const canvasContainer = document.getElementById('canvas-container');

// ===================================
// Eventos de Navegación
// ===================================
botonVerRegalo.addEventListener('click', () => {
    mostrarSeccion3D();
});

botonVolver.addEventListener('click', () => {
    volverInicio();
});

// ===================================
// Funciones de Navegación
// ===================================
function mostrarSeccion3D() {
    // Ocultar sección de inicio
    seccionInicio.classList.remove('active');
    seccionInicio.classList.add('hidden');
    
    // Mostrar sección 3D
    seccion3d.classList.add('active');
    
    // Inicializar Three.js si aún no se ha hecho
    if (!isModelLoaded) {
        setTimeout(() => {
            inicializarThreeJS();
        }, 300);
    }
}

function volverInicio() {
    // Ocultar sección 3D
    seccion3d.classList.remove('active');
    
    // Mostrar sección de inicio
    seccionInicio.classList.remove('hidden');
    seccionInicio.classList.add('active');
}

// ===================================
// Configuración de Three.js
// ===================================
function inicializarThreeJS() {
    // Crear la escena
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x2d1b2e);
    
    // Configurar la cámara
    const aspectRatio = canvasContainer.clientWidth / canvasContainer.clientHeight;
    camera = new THREE.PerspectiveCamera(45, aspectRatio, 0.1, 1000);
    camera.position.set(0, 2, 5);
    camera.lookAt(0, 0, 0);
    
    // Configurar el renderer
    renderer = new THREE.WebGLRenderer({ 
        antialias: true,
        alpha: true 
    });
    renderer.setSize(canvasContainer.clientWidth, canvasContainer.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    canvasContainer.appendChild(renderer.domElement);
    
    // Configurar los controles de órbita
    controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.screenSpacePanning = false;
    controls.minDistance = 2;
    controls.maxDistance = 10;
    controls.maxPolarAngle = Math.PI / 1.5;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 1.5;
    
    // Agregar iluminación
    configurarIluminacion();
    
    // Cargar el modelo 3D
    cargarModelo3D();
    
    // Iniciar el loop de renderizado
    animate();
    
    // Manejar el redimensionamiento de la ventana
    window.addEventListener('resize', onWindowResize, false);
}

// ===================================
// Configuración de Iluminación
// ===================================
function configurarIluminacion() {
    // Luz ambiental suave
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);
    
    // Luz direccional principal (simula el sol)
    const mainLight = new THREE.DirectionalLight(0xffffff, 1.2);
    mainLight.position.set(5, 10, 7.5);
    mainLight.castShadow = true;
    mainLight.shadow.camera.near = 0.5;
    mainLight.shadow.camera.far = 50;
    mainLight.shadow.camera.left = -10;
    mainLight.shadow.camera.right = 10;
    mainLight.shadow.camera.top = 10;
    mainLight.shadow.camera.bottom = -10;
    mainLight.shadow.mapSize.width = 2048;
    mainLight.shadow.mapSize.height = 2048;
    scene.add(mainLight);
    
    // Luz de relleno (desde el lado opuesto)
    const fillLight = new THREE.DirectionalLight(0xffd4e5, 0.5);
    fillLight.position.set(-5, 5, -5);
    scene.add(fillLight);
    
    // Luz de contorno (desde atrás)
    const rimLight = new THREE.DirectionalLight(0xffb3d9, 0.8);
    rimLight.position.set(0, 3, -5);
    scene.add(rimLight);
    
    // Luz puntual de acento (toque romántico)
    const pointLight = new THREE.PointLight(0xff6b9d, 1, 50);
    pointLight.position.set(0, 5, 0);
    scene.add(pointLight);
    
    // Luz hemisférica para suavizar sombras
    const hemiLight = new THREE.HemisphereLight(0xffeef8, 0x4a3550, 0.5);
    scene.add(hemiLight);
}

// ===================================
// Carga del Modelo 3D
// ===================================
function cargarModelo3D() {
    const loader = new THREE.GLTFLoader();
    
    // IMPORTANTE: Coloca tu archivo .glb o .gltf en la carpeta "models"
    // y cambia 'tu_modelo.glb' por el nombre de tu archivo
    const modelPath = './models/tu_modelo.glb';
    
    loader.load(
        modelPath,
        function(gltf) {
            model = gltf.scene;
            
            // Configurar el modelo
            model.traverse((child) => {
                if (child.isMesh) {
                    child.castShadow = true;
                    child.receiveShadow = true;
                    
                    // Mejorar los materiales
                    if (child.material) {
                        child.material.needsUpdate = true;
                    }
                }
            });
            
            // Centrar y escalar el modelo
            const box = new THREE.Box3().setFromObject(model);
            const center = box.getCenter(new THREE.Vector3());
            const size = box.getSize(new THREE.Vector3());
            
            // Ajustar la escala para que el modelo no sea ni muy grande ni muy pequeño
            const maxDim = Math.max(size.x, size.y, size.z);
            const scale = 3 / maxDim;
            model.scale.setScalar(scale);
            
            // Centrar el modelo
            model.position.x = -center.x * scale;
            model.position.y = -center.y * scale;
            model.position.z = -center.z * scale;
            
            // Agregar el modelo a la escena
            scene.add(model);
            
            // Actualizar la cámara para enfocar el modelo
            const newCenter = box.getCenter(new THREE.Vector3());
            controls.target.copy(newCenter);
            
            // Ocultar la pantalla de carga
            isModelLoaded = true;
            hideLoadingScreen();
            
            console.log('Modelo cargado exitosamente!');
        },
        function(xhr) {
            // Progreso de carga
            const percentComplete = (xhr.loaded / xhr.total) * 100;
            console.log(percentComplete.toFixed(2) + '% cargado');
        },
        function(error) {
            console.error('Error al cargar el modelo:', error);
            showErrorMessage();
        }
    );
}

// ===================================
// Funciones de UI
// ===================================
function hideLoadingScreen() {
    setTimeout(() => {
        loadingScreen.classList.add('hidden');
    }, 500);
}

function showErrorMessage() {
    const loadingContent = loadingScreen.querySelector('.loading-content');
    loadingContent.innerHTML = `
        <div style="max-width: 400px; text-align: center;">
            <div style="font-size: 3rem; margin-bottom: 1rem;">😔</div>
            <p style="color: #ffd4e5; font-size: 1.2rem; margin-bottom: 1rem;">
                No se pudo cargar el modelo 3D
            </p>
            <p style="color: #ffb3d9; font-size: 0.95rem; line-height: 1.6;">
                Verifica que el archivo esté en la carpeta "models" 
                y que el nombre en script.js coincida con tu archivo.
            </p>
            <button onclick="volverInicio()" style="
                margin-top: 2rem;
                background: linear-gradient(135deg, #ff6b9d, #ff8bb3);
                color: white;
                border: none;
                padding: 1rem 2rem;
                border-radius: 50px;
                font-size: 1rem;
                cursor: pointer;
            ">
                Volver al inicio
            </button>
        </div>
    `;
}

// ===================================
// Loop de Animación
// ===================================
function animate() {
    requestAnimationFrame(animate);
    
    // Actualizar los controles
    if (controls) {
        controls.update();
    }
    
    // Renderizar la escena
    if (renderer && scene && camera) {
        renderer.render(scene, camera);
    }
}

// ===================================
// Manejo de Redimensionamiento
// ===================================
function onWindowResize() {
    if (!camera || !renderer) return;
    
    const width = canvasContainer.clientWidth;
    const height = canvasContainer.clientHeight;
    
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    
    renderer.setSize(width, height);
}

// ===================================
// Crear corazones flotantes dinámicos
// ===================================
function crearCorazonesFlotantes() {
    const container = document.querySelector('.floating-hearts');
    
    setInterval(() => {
        const heart = document.createElement('div');
        heart.innerHTML = '♥';
        heart.style.cssText = `
            position: absolute;
            font-size: ${Math.random() * 1.5 + 1}rem;
            color: var(--color-accent);
            opacity: 0;
            left: ${Math.random() * 100}%;
            bottom: -10%;
            animation: floatHeart ${10 + Math.random() * 10}s ease-in-out;
            pointer-events: none;
        `;
        
        container.appendChild(heart);
        
        setTimeout(() => {
            heart.remove();
        }, 20000);
    }, 3000);
}

// Inicializar corazones flotantes al cargar la página
window.addEventListener('DOMContentLoaded', () => {
    crearCorazonesFlotantes();
});

// ===================================
// Optimización: Pausar renderizado cuando no es visible
// ===================================
document.addEventListener('visibilitychange', () => {
    if (document.hidden && controls) {
        controls.autoRotate = false;
    } else if (!document.hidden && controls) {
        controls.autoRotate = true;
    }
});
