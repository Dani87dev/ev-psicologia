// ===== Estructuras: páginas completas en columnas, con selector de variante =====

function crearWebs(contenedor, estructuras) {
  estructuras.forEach((versiones, n) => {
    const abrir = versiones.map(registrar);
    let actual = 0;

    const col = document.createElement('div');
    col.className = 'web';
    col.innerHTML = `
      <h3 class="web__nombre">Estructura ${n + 1}</h3>
      <button type="button" class="web__marco"><img alt="" loading="lazy"></button>`;
    const img = col.querySelector('img');
    col.querySelector('.web__marco').addEventListener('click', () => abrir[actual]());

    // El selector va encima de la miniatura. En las que no tienen variante se deja
    // un hueco invisible del mismo alto para que todas las miniaturas empiecen a la misma altura.
    const selector = document.createElement('div');
    selector.className = 'web__selector';
    if (versiones.length > 1) {
      versiones.forEach((_, i) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.textContent = i === 0 ? 'Original' : (versiones.length > 2 ? `Variante ${i}` : 'Variante');
        b.addEventListener('click', () => mostrar(i));
        selector.appendChild(b);
      });
    } else {
      selector.classList.add('web__selector--vacio');
      selector.setAttribute('aria-hidden', 'true');
      selector.innerHTML = '<button type="button" tabindex="-1">Original</button>';
    }
    col.insertBefore(selector, col.querySelector('.web__marco'));

    function mostrar(i) {
      actual = i;
      img.src = versiones[i].mini || versiones[i].src;
      img.alt = versiones[i].nombre;
      selector.querySelectorAll('button').forEach((b, j) => b.setAttribute('aria-pressed', j === i));
    }

    mostrar(0);
    contenedor.appendChild(col);
  });
}
