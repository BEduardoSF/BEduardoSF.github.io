/* Mantiene la pantalla encendida mientras la app está a la vista (Wake Lock). */
(function (root) {
  'use strict';
  var doc = root.document, bloqueo = null, pidiendo = false;

  function pedir() {
    if (!root.navigator.wakeLock || bloqueo || pidiendo || doc.visibilityState !== 'visible') return;
    pidiendo = true;
    root.navigator.wakeLock.request('screen').then(function (b) {
      pidiendo = false; bloqueo = b;
      b.addEventListener('release', function () { bloqueo = null; });
    }, function () { pidiendo = false; }); // p. ej. con batería baja: se reintenta en el siguiente toque
  }
  doc.addEventListener('visibilitychange', pedir); // el sistema lo suelta al ocultar la página
  doc.addEventListener('pointerdown', pedir);
  pedir();
})(window);
