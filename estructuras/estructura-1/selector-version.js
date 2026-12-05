// ===== Selector de versiones (provisional) =====
// Cambia entre las variantes de la sección de precios sin recargar la página.
// Orden circular: v30 → v11 → v6. Para quitarlo, ver el comentario en index.html.
(function () {
  var selector = document.querySelector('[data-selector-version]');
  if (!selector) return;
  var contenedor = selector.parentElement;
  var versiones = Array.prototype.slice.call(contenedor.querySelectorAll(':scope > [data-version]'));
  var etiqueta = selector.querySelector('.selector-version__etiqueta');
  var actual = 0;

  function mostrar(indice) {
    actual = (indice + versiones.length) % versiones.length;
    versiones.forEach(function (seccion, i) { seccion.hidden = i !== actual; });
    etiqueta.textContent = 'Versión ' + versiones[actual].dataset.version.replace('v', '');
  }

  selector.addEventListener('click', function (e) {
    var boton = e.target.closest('button[data-dir]');
    if (boton) mostrar(actual + Number(boton.dataset.dir));
  });

  mostrar(0);
})();
