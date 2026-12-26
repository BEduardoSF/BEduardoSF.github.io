/* Metrónomo con Web Audio. Acento en el primer clic de cada compás; clic medio en cada negra. */
(function (root) {
  'use strict';
  var Estudio = root.Estudio = root.Estudio || {};
  var actx = null, timer = null;

  function contexto() {
    if (!actx) actx = new (root.AudioContext || root.webkitAudioContext)();
    return actx;
  }
  /* Retraso aproximado de la salida de audio, en ms (el clic se oye algo después de programarlo). */
  function latenciaMs() {
    var c = contexto();
    return Math.round(((c.outputLatency || 0) + (c.baseLatency || 0)) * 1000);
  }
  function sonar(c, cuando, tipo) {
    var o = c.createOscillator(), g = c.createGain();
    o.frequency.value = tipo === 'acento' ? 1500 : (tipo === 'negra' ? 1100 : 800);
    var vol = tipo === 'acento' ? 0.9 : (tipo === 'negra' ? 0.6 : 0.3);
    g.gain.setValueAtTime(0.0001, cuando);
    g.gain.exponentialRampToValueAtTime(vol, cuando + 0.002);
    g.gain.exponentialRampToValueAtTime(0.0001, cuando + 0.05);
    o.connect(g); g.connect(c.destination); o.start(cuando); o.stop(cuando + 0.06);
  }

  /* o: { clkMs (ms entre clics), porCompas (clics por compás, puede ser decimal), sub (clics por negra), conteo (compases de cuenta atrás) }
     Devuelve { t0 (momento del primer pulso de la pieza, en la escala de performance.now()) }. */
  function iniciar(o) {
    var c = contexto();
    if (c.state === 'suspended') c.resume();
    detener();
    var retraso = 0.35, p0 = root.performance.now(), c0 = c.currentTime, sig = 0, porCompas = o.porCompas;
    function cae(i) { return Math.floor(i / porCompas + 1e-9); }
    function tipo(i) {
      if (i === 0 || cae(i) !== cae(i - 1)) return 'acento';
      return i % o.sub === 0 ? 'negra' : 'corchea';
    }
    timer = root.setInterval(function () {
      var limite = c.currentTime + 0.15;
      while (c0 + retraso + sig * o.clkMs / 1000 < limite) { sonar(c, c0 + retraso + sig * o.clkMs / 1000, tipo(sig)); sig++; }
    }, 25);
    return { t0: p0 + retraso * 1000 + (o.conteo || 1) * porCompas * o.clkMs };
  }
  function detener() { if (timer) { root.clearInterval(timer); timer = null; } }

  Estudio.Metronomo = { iniciar: iniciar, detener: detener, latenciaMs: latenciaMs };
})(typeof window !== 'undefined' ? window : globalThis);
