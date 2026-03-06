const canvas = document.getElementById('turtleCanvas');
const ctx = canvas.getContext('2d');
const statsDiv = document.getElementById('stats');

canvas.width = 600;
canvas.height = 600;

// Variables de estado
let currentPos = { x: 150, y: 200 };
let currentAngle = 0; 
const velocidad = 1; // Milisegundos de espera entre trazos (ajústalo a tu gusto)

function toRad(deg) { return deg * (Math.PI / 180); }

// Función para crear una pausa artificial
const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

async function drawLine(longitud) {
    const nextX = currentPos.x + longitud * Math.cos(toRad(currentAngle));
    const nextY = currentPos.y + longitud * Math.sin(toRad(currentAngle));
    
    ctx.beginPath();
    ctx.moveTo(currentPos.x, currentPos.y);
    ctx.lineTo(nextX, nextY);
    ctx.stroke();
    
    currentPos.x = nextX;
    currentPos.y = nextY;

    // Esta es la clave: esperamos un poquito después de cada línea
    if (velocidad > 0) await sleep(velocidad);
}

async function curvaKoch(orden, longitud) {
    if (orden === 0) {
        await drawLine(longitud);
    } else {
        await curvaKoch(orden - 1, longitud / 3);
        currentAngle -= 60;
        await curvaKoch(orden - 1, longitud / 3);
        currentAngle += 120;
        await curvaKoch(orden - 1, longitud / 3);
        currentAngle -= 60;
        await curvaKoch(orden - 1, longitud / 3);
    }
}

async function dibujarCopo() {
    const orden = 4;
    const tamano = 300;
    const colores = ['#00FFFF', '#FF00FF', '#FFFF00'];
    
    const start = performance.now();

    for (let i = 0; i < 3; i++) {
        ctx.strokeStyle = colores[i];
        ctx.lineWidth = 1;
        await curvaKoch(orden, tamano);
        currentAngle += 120; 
    }

    const end = performance.now();
    statsDiv.innerHTML = `Animación completada | Tiempo real: ${((end - start)/1000).toFixed(2)}s`;
}

// Iniciar animación
dibujarCopo();