/* Arranque: pestañas de etapas y piezas, ajustes de la partitura y conexión del teclado. */
(function (root) {
  'use strict';
  var E = root.Estudio, doc = root.document, $ = function (id) { return doc.getElementById(id); };
  var lista = E.Piezas.lista, etapas = E.Piezas.etapas, pendientes = E.Piezas.pendientes;
  var actual = 0, etapaActual = 0, modo = 'es', verDigitacion = true;
  function leer(k) { try { return root.localStorage.getItem(k); } catch (e) { return null; } }
  function guardar(k, v) { try { root.localStorage.setItem(k, v); } catch (e) {} }
  if (['es', 'en', 'off'].indexOf(leer('estudio-names')) >= 0) modo = leer('estudio-names');
  if (leer('estudio-fing') === 'off') verDigitacion = false;

  function hayEtapa(n) { return lista.some(function (p) { return p.stage === n; }); }
  function primeraDe(n) { for (var k = 0; k < lista.length; k++) if (lista[k].stage === n) return k; return -1; }

  function pintarEtapas() {
    var el = $('stageTabs'); el.innerHTML = '';
    etapas.forEach(function (st) {
      var tiene = hayEtapa(st.n), b = doc.createElement('button');
      b.type = 'button'; b.className = 'tab stage' + (tiene ? '' : ' pend'); b.setAttribute('role', 'tab');
      b.setAttribute('aria-selected', st.n === etapaActual ? 'true' : 'false');
      b.textContent = st.n + ' · ' + st.name;
      b.addEventListener('click', function () { if (tiene) cargar(primeraDe(st.n)); else mostrarPendiente(st.n); });
      el.appendChild(b);
    });
  }
  function pintarPiezas() {
    var el = $('pieceTabs'); el.innerHTML = '';
    lista.forEach(function (p, i) {
      if (p.stage !== etapaActual) return;
      var b = doc.createElement('button');
      b.type = 'button'; b.className = 'tab'; b.setAttribute('role', 'tab'); b.setAttribute('data-i', i);
      b.textContent = p.title;
      b.addEventListener('click', function () { cargar(i); });
      el.appendChild(b);
    });
  }
  function mostrarPendiente(n) {
    etapaActual = n; pintarEtapas(); $('pieceTabs').hidden = true;
    var nota = $('pendNote'); nota.hidden = false; nota.textContent = pendientes[n] || '';
  }
  function sincronizarPestanas(i) {
    var p = lista[i];
    if (etapaActual !== p.stage || $('pieceTabs').hidden) { etapaActual = p.stage; pintarEtapas(); pintarPiezas(); }
    $('pieceTabs').hidden = false; $('pendNote').hidden = true;
    doc.querySelectorAll('#pieceTabs .tab').forEach(function (t) { t.setAttribute('aria-selected', +t.getAttribute('data-i') === i ? 'true' : 'false'); });
    doc.querySelectorAll('.tabrow [aria-selected="true"]').forEach(function (t) { t.scrollIntoView({ block: 'nearest', inline: 'nearest' }); });
  }

  function notasAlAzar(pool) {
    var out = [], prev = -1, prev2 = -1;
    for (var k = 0; k < 16; k++) {
      var j;
      do { j = Math.floor(Math.random() * pool.length); } while (j === prev || (prev2 >= 0 && Math.abs(j - prev) > 5 && Math.random() < 0.5) || (j === prev2 && Math.random() < 0.6));
      out.push(pool[j] + 'q'); prev2 = prev; prev = j;
    }
    return [0, 4, 8, 12].map(function (a) { return out.slice(a, a + 4).join(' '); }).join(' | ');
  }

  function consejoDigitacion(p) {
    var el = $('pFing');
    if (p && p.fing && p.ftip && verDigitacion) { el.textContent = p.ftip; el.hidden = false; } else el.hidden = true;
  }

  function cargar(i) {
    actual = i;
    var p = lista[i];
    if (p.random) {
      if (p.random === 'treble') p.rh = notasAlAzar(['C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4', 'C5', 'D5', 'E5', 'F5', 'G5']);
      else p.lh = notasAlAzar(['G2', 'A2', 'B2', 'C3', 'D3', 'E3', 'F3', 'G3', 'A3', 'B3', 'C4']);
      if (modo !== 'off') { modo = 'off'; marcarNombres(); E.Partitura.setMode('off'); }
    }
    var modelo = E.Modelo.buildModel(p);
    $('pTitle').textContent = p.title; $('pMeta').textContent = p.meta; $('pTip').textContent = p.tip;
    $('fingBtn').hidden = !p.fing; consejoDigitacion(p);
    sincronizarPestanas(i);
    E.Partitura.show(p, modelo);
    E.Grabacion.setPieza(p, modelo);
  }

  function marcarNombres() {
    $('names').querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-mode') === modo ? 'true' : 'false'); });
  }

  function conectarTeclado() {
    E.Midi.conectar().catch(function (err) {
        $('stPerm').textContent = 'No concedido'; $('stPerm').className = 'state bad';
        $('detail').textContent = 'Error: ' + (err && err.name || 'desconocido') + '. Abre la página en Chrome y acepta el permiso MIDI.';
      });
  }

  function init() {
    E.Partitura.mount($('score'));
    E.Partitura.setMode(modo); E.Partitura.setFing(verDigitacion);
    marcarNombres();
    $('names').querySelectorAll('button').forEach(function (b) {
      b.addEventListener('click', function () { modo = b.getAttribute('data-mode'); guardar('estudio-names', modo); marcarNombres(); E.Partitura.setMode(modo); });
    });
    var fb = $('fingBtn'); fb.setAttribute('aria-pressed', verDigitacion ? 'true' : 'false');
    fb.addEventListener('click', function () {
      verDigitacion = !verDigitacion; fb.setAttribute('aria-pressed', verDigitacion ? 'true' : 'false');
      guardar('estudio-fing', verDigitacion ? 'on' : 'off'); consejoDigitacion(lista[actual]); E.Partitura.setFing(verDigitacion);
    });
    if (!E.Midi.soporte()) { $('connect').disabled = true; $('stPerm').textContent = 'Sin soporte MIDI (usa Chrome o Edge)'; $('stPerm').className = 'state bad'; }
    $('connect').addEventListener('click', conectarTeclado);
    E.Midi.alCambio(function (nombres) {
      $('stPerm').textContent = 'Concedido'; $('stPerm').className = 'state ok'; // solo se avisa con el permiso dado
      if (nombres.length) { $('stDev').textContent = nombres.join(', '); $('stDev').className = 'state ok'; $('detail').textContent = ''; $('recStart').disabled = doc.body.classList.contains('grabando'); }
      else { $('stDev').textContent = 'No se detecta'; $('stDev').className = 'state warn'; $('recStart').disabled = true; $('detail').textContent = 'No hay entradas MIDI. Comprueba el cable y que el teclado esté encendido, y pulsa de nuevo «Conectar teclado».'; }
    });
    E.Grabacion.init();
    var ultima = leer('estudio-pieza'), i0 = ultima ? lista.map(function (p) { return p.id; }).indexOf(ultima) : -1;
    cargar(i0 >= 0 ? i0 : 0);
    $('pieceTabs').addEventListener('click', function () { guardar('estudio-pieza', lista[actual].id); });
    $('stageTabs').addEventListener('click', function () { guardar('estudio-pieza', lista[actual].id); });
  }
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', init); else init();
})(typeof window !== 'undefined' ? window : globalThis);
