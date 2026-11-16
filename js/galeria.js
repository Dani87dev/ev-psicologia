// ===== Galería con visor ampliado (logos y estructuras) =====
// Cada página llama a crearGaleria(contenedor, elementos), donde cada elemento es
// { src: 'ruta/imagen.jpg', mini: 'ruta/miniatura.jpg' (opcional), nombre: 'V1' }

const TODOS = [];
let actual = 0;

const visor = document.getElementById('visor');
const visorImg = document.getElementById('visor-img');
const visorNombre = document.getElementById('visor-nombre');

const mostrar = i => {
  actual = (i + TODOS.length) % TODOS.length;
  const { src, nombre } = TODOS[actual];
  visor.classList.remove('visor--largo');
  visorImg.src = src;
  visorImg.alt = nombre;
  visorNombre.textContent = nombre;
  if (visorImg.complete && visorImg.naturalWidth) comprobarLargo();
  visor.scrollTop = 0;
};

// Las páginas web completas son muy altas: se ven a lo ancho y se recorren con scroll
const comprobarLargo = () => {
  visor.classList.toggle('visor--largo', visorImg.naturalHeight > visorImg.naturalWidth * 1.5);
};
visorImg.addEventListener('load', comprobarLargo);

// Añade un elemento al visor y devuelve una función que lo abre
function registrar(el) {
  const i = TODOS.push(el) - 1;
  return () => { mostrar(i); visor.showModal(); };
}

function crearGaleria(contenedor, elementos, clase = '') {
  elementos.forEach(el => {
    const abrir = registrar(el);
    const boton = document.createElement('button');
    boton.type = 'button';
    boton.className = `logo ${clase}`;
    boton.innerHTML = `
      <span class="logo__marco"><img src="${el.mini || el.src}" alt="${el.nombre}" loading="lazy"></span>
      <span class="logo__nombre">${el.nombre}</span>`;
    boton.addEventListener('click', abrir);
    contenedor.appendChild(boton);
  });
}

document.getElementById('visor-cerrar').addEventListener('click', () => visor.close());
document.getElementById('visor-ant').addEventListener('click', () => mostrar(actual - 1));
document.getElementById('visor-sig').addEventListener('click', () => mostrar(actual + 1));

// Cerrar al pulsar fuera de la imagen
visor.addEventListener('click', e => {
  if (e.target === visor || e.target.tagName === 'FIGURE') visor.close();
});

// Flechas del teclado
document.addEventListener('keydown', e => {
  if (!visor.open) return;
  if (e.key === 'ArrowLeft') mostrar(actual - 1);
  if (e.key === 'ArrowRight') mostrar(actual + 1);
});

// Deslizar el dedo en el móvil
let inicioX = null, inicioY = null;
visor.addEventListener('touchstart', e => {
  inicioX = e.touches[0].clientX; inicioY = e.touches[0].clientY;
}, { passive: true });
visor.addEventListener('touchend', e => {
  if (inicioX === null) return;
  const dx = e.changedTouches[0].clientX - inicioX;
  const dy = e.changedTouches[0].clientY - inicioY;
  if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) mostrar(actual + (dx < 0 ? 1 : -1));
  inicioX = null;
});
