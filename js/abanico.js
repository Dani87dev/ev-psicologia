// ===== Abanico de ventanas de navegador (portadas) =====
// La del centro es la activa; al pulsar una lateral pasa al centro,
// y al pulsar la del centro se abre en grande en el visor.

const DOMINIO = 'mariadeldiegobarquin.com';

function crearAbanico(contenedor, elementos) {
  const n = elementos.length;
  let activa = Math.floor((n - 1) / 2);

  const escena = document.createElement('div');
  escena.className = 'abanico__escena';
  const pestanas = document.createElement('div');
  pestanas.className = 'abanico__pestanas';
  pestanas.setAttribute('role', 'tablist');

  const tarjetas = elementos.map((el, i) => {
    const abrir = registrar(el);
    const num = String(i + 1).padStart(2, '0');

    const tarjeta = document.createElement('button');
    tarjeta.type = 'button';
    tarjeta.className = 'ventana';
    tarjeta.setAttribute('aria-label', `${num} · ${el.etiqueta}`);
    tarjeta.innerHTML = `
      <span class="ventana__barra">
        <span class="ventana__puntos"><i></i><i></i><i></i></span>
        <span class="ventana__url">${DOMINIO}</span>
      </span>
      <img src="${el.mini || el.src}" data-grande="${el.src}" alt="${el.nombre}">`;
    tarjeta.addEventListener('click', () => (i === activa ? abrir() : activar(i)));
    escena.appendChild(tarjeta);

    const pestana = document.createElement('button');
    pestana.type = 'button';
    pestana.setAttribute('role', 'tab');
    pestana.textContent = `${num} · ${el.etiqueta}`;
    pestana.addEventListener('click', () => activar(i));
    pestanas.appendChild(pestana);

    return { tarjeta, pestana };
  });

  function activar(i) {
    activa = (i + n) % n;
    tarjetas.forEach(({ tarjeta, pestana }, j) => {
      // Distancia circular a la activa: con pocas portadas siempre hay una a cada lado
      let d = (j - activa + n) % n;
      if (d > n / 2) d -= n;
      tarjeta.style.setProperty('--d', d);
      tarjeta.style.setProperty('--abs', Math.abs(d));
      tarjeta.classList.toggle('es-activa', d === 0);
      tarjeta.hidden = Math.abs(d) > 2;
      pestana.setAttribute('aria-selected', d === 0);
    });
    // La activa se ve con la imagen grande para que se lea bien
    const img = tarjetas[activa].tarjeta.querySelector('img');
    if (img.dataset.grande) img.src = img.dataset.grande;
  }

  contenedor.append(escena, pestanas);
  activar(activa);

  // Flechas del teclado cuando el visor está cerrado
  document.addEventListener('keydown', e => {
    if (document.getElementById('visor').open) return;
    if (e.key === 'ArrowLeft') activar(activa - 1);
    if (e.key === 'ArrowRight') activar(activa + 1);
  });

  // Deslizar el dedo en el móvil
  let inicioX = null;
  escena.addEventListener('touchstart', e => { inicioX = e.touches[0].clientX; }, { passive: true });
  escena.addEventListener('touchend', e => {
    if (inicioX === null) return;
    const dx = e.changedTouches[0].clientX - inicioX;
    if (Math.abs(dx) > 50) activar(activa + (dx < 0 ? 1 : -1));
    inicioX = null;
  });
}
