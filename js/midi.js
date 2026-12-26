/* Conexión con el teclado por Web MIDI. Una sola conexión para toda la aplicación. */
(function (root) {
  'use strict';
  var Estudio = root.Estudio = root.Estudio || {};
  var acceso = null, entradas = [], oyentesNota = [], oyentesCambio = [];

  function soporte() { return !!(root.navigator && root.navigator.requestMIDIAccess); }
  function nombres() { return entradas.map(function (i) { return i.name || 'Entrada MIDI'; }); }
  function avisarCambio() { oyentesCambio.forEach(function (fn) { fn(nombres()); }); }

  function alMensaje(e) {
    var d = e.data;
    if (!d || d.length < 3) return;
    if ((d[0] & 0xf0) === 0x90 && d[2] > 0) {
      var nota = { t: e.timeStamp, n: d[1], v: d[2] };
      oyentesNota.forEach(function (fn) { fn(nota); });
    }
  }
  function enlazar() {
    entradas.forEach(function (i) { i.onmidimessage = null; });
    entradas = [];
    acceso.inputs.forEach(function (i) { i.onmidimessage = alMensaje; entradas.push(i); });
    avisarCambio();
  }
  /* Devuelve una promesa; falla con el error de permisos si el navegador no deja usar MIDI. */
  function conectar() {
    return root.navigator.requestMIDIAccess({ sysex: false }).then(function (a) {
      acceso = a; a.onstatechange = enlazar; enlazar(); return nombres();
    });
  }
  Estudio.Midi = {
    soporte: soporte, conectar: conectar, nombres: nombres,
    alNota: function (fn) { oyentesNota.push(fn); },
    alCambio: function (fn) { oyentesCambio.push(fn); }
  };
})(typeof window !== 'undefined' ? window : globalThis);
