/* Cortina de entrada: la app se muestra al tocar una secuencia de notas por MIDI. Solo se guarda su hash.
   No es seguridad real: el código es público. Sirve para que no la use cualquiera que pase.
   Los parámetros SAL, VUELTAS, PAUSA_MS y MINIMO deben coincidir con los de la página que genera el hash. */
(function (root) {
  'use strict';
  var HASH = '023abf643caa4bd11e217de92653f7622200d671038ecca59eb5a02b2c353f58'; // pega aquí el hash generado (64 caracteres)
  var SAL = 'estudio-piano/puerta/v1', VUELTAS = 600000, PAUSA_MS = 2000, MINIMO = 8, CLAVE = 'estudio-puerta';
  var doc = root.document, html = doc.documentElement, Midi = root.Estudio.Midi;
  var notas = [], reloj = null, abierta = false, comprobando = false, caja, puntos, aviso;

  console.log(atob("YmllbiB2aXN0bw=="));

  function leer() { try { return root.localStorage.getItem(CLAVE); } catch (e) { return null; } }
  function guardar(v) { try { root.localStorage.setItem(CLAVE, v); } catch (e) {} }

  function derivar(texto) {
    var c = root.crypto.subtle, enc = new root.TextEncoder();
    return c.importKey('raw', enc.encode(texto), 'PBKDF2', false, ['deriveBits']).then(function (k) {
      return c.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: enc.encode(SAL), iterations: VUELTAS }, k, 256);
    }).then(function (b) {
      return Array.prototype.map.call(new Uint8Array(b), function (x) { return ('0' + x.toString(16)).slice(-2); }).join('');
    });
  }

  function abrir() {
    abierta = true; root.clearTimeout(reloj); notas = [];
    html.classList.remove('bloqueado');
    if (caja) caja.remove();
  }
  function comprobar() {
    var intento = notas; notas = []; puntos.textContent = '';
    if (intento.length < MINIMO) return;
    comprobando = true; aviso.textContent = 'Comprobando…';
    derivar(intento.join('-')).then(function (h) {
      comprobando = false;
      if (h === HASH) { guardar(HASH); abrir(); } else aviso.textContent = 'No es. Prueba otra vez.';
    }, function () { comprobando = false; aviso.textContent = 'Este navegador no puede comprobar la secuencia (hace falta https).'; });
  }
  function alNota(n) {
    if (abierta || comprobando) return;
    root.clearTimeout(reloj);
    if (notas.length < 64) notas.push(n.n);
    puntos.textContent = new Array(notas.length + 1).join('•');
    aviso.textContent = 'Al terminar, espera un momento.';
    reloj = root.setTimeout(comprobar, PAUSA_MS);
  }

  function elemento(tag, texto, cls) {
    var e = doc.createElement(tag); e.textContent = texto; if (cls) e.className = cls;
    caja.appendChild(e); return e;
  }
  function conectar() {
    Midi.conectar().then(function (n) { aviso.textContent = n.length ? 'Teclado conectado. Toca.' : 'No se detecta el teclado. Revisa el cable.'; },
      function () { aviso.textContent = 'No se pudo usar MIDI. Acepta el permiso en Chrome.'; });
  }
  function cerrar() {
    caja = doc.createElement('main'); caja.className = 'puerta';
    elemento('h1', 'Estudio de piano');
    var boton = elemento('button', 'Conectar teclado', 'btn play'); boton.type = 'button';
    puntos = elemento('div', '', 'puntos');
    aviso = elemento('p', HASH ? '' : 'Falta configurar el hash en js/puerta.js.');
    aviso.setAttribute('role', 'status');
    doc.body.appendChild(caja);
    if (!Midi.soporte()) { boton.disabled = true; aviso.textContent = 'Este navegador no tiene MIDI. Usa Chrome.'; return; }
    boton.addEventListener('click', conectar);
    Midi.alNota(alNota);
  }

  if (HASH && leer() === HASH) abrir(); else cerrar();
})(window);
