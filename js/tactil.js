/* Botones − / + para ajustar números sin abrir el teclado en pantalla. Mantener pulsado repite. */
(function (root) {
  'use strict';
  var doc = root.document;
  var tactil = !!(root.matchMedia && root.matchMedia('(pointer: coarse)').matches);

  function sumar(input, paso) {
    if (input.disabled) return;
    var v = (parseFloat(input.value) || 0) + paso;
    input.value = Math.min(+input.max, Math.max(+input.min, v));
    input.dispatchEvent(new root.Event('change', { bubbles: true }));
  }
  function enlazar(b) {
    var input = doc.getElementById(b.getAttribute('data-de')), paso = +b.getAttribute('data-paso');
    var espera = null, repetido = false;
    function soltar() { root.clearTimeout(espera); espera = null; }
    function repetir() { repetido = true; sumar(input, paso); espera = root.setTimeout(repetir, 90); }
    b.addEventListener('pointerdown', function () { soltar(); repetido = false; espera = root.setTimeout(repetir, 450); });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (e) { b.addEventListener(e, soltar); });
    b.addEventListener('click', function () { if (!repetido) sumar(input, paso); repetido = false; });
    b.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    if (tactil) input.readOnly = true;
  }
  doc.querySelectorAll('[data-paso]').forEach(enlazar);
})(window);
