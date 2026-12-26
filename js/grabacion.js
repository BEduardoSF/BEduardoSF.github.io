/* Panel de grabación: metrónomo opcional, captura de notas, evaluación contra la pieza y resumen para pegar en el chat. */
(function (root) {
  'use strict';
  var Estudio = root.Estudio = root.Estudio || {};
  var doc = root.document, Ev = Estudio.Evaluador;
  var $ = function (id) { return doc.getElementById(id); };
  var pieza = null, modelo = null, notas = [], grabando = false, ejecucion = null, ultimo = null;

  function msg(t, cls) { var e = $('recMsg'); e.textContent = t; e.className = 'status' + (cls ? ' ' + cls : ''); }
  function guardar(clave, v) { try { root.localStorage.setItem(clave, String(v)); } catch (e) {} }
  function leer(clave) { try { return root.localStorage.getItem(clave); } catch (e) { return null; } }

  /* Se llama cada vez que se elige una pieza. */
  function setPieza(p, m) {
    if (grabando) cancelar(); // cambiar de pieza descarta la grabación en curso
    pieza = p; modelo = m;
    var t = leer('estudio-tempo-' + p.id);
    $('recTempo').value = t && +t >= 20 ? +t : p.tempo;
    var tieneRh = !!p.rh, tieneLh = !!p.lh, sel = $('recMano');
    sel.innerHTML = '';
    if (tieneRh && tieneLh) {
      [['ambas', 'Las dos manos'], ['rh', 'Solo derecha'], ['lh', 'Solo izquierda']].forEach(function (o) { var op = doc.createElement('option'); op.value = o[0]; op.textContent = o[1]; sel.appendChild(op); });
      sel.disabled = false;
    } else {
      var op = doc.createElement('option'); op.value = 'ambas'; op.textContent = tieneRh ? 'Derecha' : 'Izquierda'; sel.appendChild(op); sel.disabled = true;
    }
    $('recSub').value = (m.bpm % 1 !== 0) ? '2' : $('recSub').value;
    $('res').hidden = true; $('sumPanel').hidden = true;
    msg('');
  }

  function empezar() {
    var tempo = Math.min(220, Math.max(20, parseFloat($('recTempo').value) || pieza.tempo));
    $('recTempo').value = tempo; guardar('estudio-tempo-' + pieza.id, tempo);
    var beatMs = 60000 / tempo, metro = $('recMetro').checked, sub = parseInt($('recSub').value, 10) || 2;
    var off = parseFloat($('recOff').value) || 0;
    notas = []; grabando = true; doc.body.classList.add('grabando');
    if (metro) {
      if (!off) { off = Estudio.Metronomo.latenciaMs(); $('recOff').value = off; }
      var m = Estudio.Metronomo.iniciar({ clkMs: beatMs / sub, porCompas: modelo.bpm * sub, sub: sub, conteo: 1 });
      ejecucion = { t0: m.t0, beatMs: beatMs, off: off, metro: true, sub: sub, tempo: tempo };
      msg('Cuenta atrás de un compás. Empieza a tocar en el siguiente tiempo 1.');
    } else {
      ejecucion = { t0: root.performance.now(), beatMs: beatMs, off: 0, metro: false, sub: sub, tempo: tempo };
      msg('Grabando. Toca la pieza varias vueltas seguidas.');
    }
    $('recStart').disabled = true; $('recStop').disabled = false;
    $('stRec').innerHTML = '<span class="rec"></span>Grabando'; $('stRec').className = 'state bad';
    $('res').hidden = true; $('sumPanel').hidden = true;
  }

  function cancelar() {
    grabando = false; Estudio.Metronomo.detener(); doc.body.classList.remove('grabando');
    $('recStop').disabled = true; $('recStart').disabled = false; $('stRec').textContent = 'En espera'; $('stRec').className = 'state';
  }

  function terminar() {
    cancelar();
    if (notas.length < 8) { msg('Se han grabado muy pocas notas (' + notas.length + '). Inténtalo otra vez.', 'bad'); return; }
    var mano = $('recMano').value, run = ejecucion;
    var r = Ev.analizar(modelo, notas, { laps: parseInt($('recLaps').value, 10) || 0, t0: run.t0, beatMs: run.beatMs, off: run.off, metro: run.metro, mano: mano, tempo: run.tempo });
    if (!r) { msg('No hay notas esperadas para esa mano.', 'bad'); return; }
    var meta = { id: pieza.id, titulo: pieza.title, tempo: run.tempo, sub: run.sub, metro: run.metro, off: run.off, mano: mano, fecha: new Date().toLocaleDateString('es-ES') };
    ultimo = { meta: meta, notas: notas.slice(), t0: run.t0, r: r };
    msg('');
    mostrar(r, meta);
    $('res').scrollIntoView({ block: 'nearest' });
  }

  function fila(tbody, vals) { var tr = doc.createElement('tr'); vals.forEach(function (v) { var td = doc.createElement('td'); td.textContent = v; tr.appendChild(td); }); tbody.appendChild(tr); }
  function vaciar(id) { var t = $(id); t.innerHTML = ''; return t; }

  function mostrar(r, meta) {
    var v = $('verdict');
    if (r.pass) { v.textContent = 'Criterio cumplido (desde la vuelta ' + r.from + ')'; v.className = 'verdict ok'; }
    else { v.textContent = r.nLaps < Ev.CRITERIO.vueltasSeguidas ? 'Faltan vueltas: hacen falta ' + Ev.CRITERIO.vueltasSeguidas + ' seguidas' : 'Criterio sin cumplir todavía'; v.className = 'verdict warn'; }
    $('verdictSub').textContent = (r.fusion ? 'Las manos se cruzan en registro: se evalúa todo como una sola línea. ' : '') +
      (r.metro ? 'Con clic: sesgo ' + Ev.fmt(r.general.mean) + ', regularidad ' + Ev.fmtSd(r.general.sd) + ' (positivo = detrás del clic).' : 'Sin clic: la regularidad se mide contra tu propio tempo de cada vuelta.');
    var rows = vaciar('rows');
    r.laps.forEach(function (l) { fila(rows, [l.lap + (l.partial ? ' (incompleta)' : ''), l.errors, l.bpm ? Math.round(l.bpm) + ' bpm' : '–', r.metro ? Ev.fmt(l.mean) : '–', Ev.fmtSd(l.sd), r.metro && l.drift !== null ? Ev.fmt(l.drift) : '–']); });
    var cats = vaciar('cats');
    [['Tiempos fuertes', r.cats.strong], ['A contratiempo', r.cats.offbeat], ['Última del compás', r.cats.last]].concat(r.manos.length > 1 ? [['Otra mano', r.cats.other]] : []).forEach(function (c) {
      fila(cats, [c[0], c[1].n, c[1].n ? Ev.fmt(c[1].mean) : '–', c[1].n ? Ev.fmtSd(c[1].sd) : '–']);
    });
    var bars = vaciar('barsT');
    $('barsWrap').hidden = r.bars.length > 16;
    r.bars.forEach(function (b) { fila(bars, [b.bar, b.n, b.mean === null ? '–' : Ev.fmt(b.mean)]); });
    var worst = vaciar('worstT');
    r.worst.forEach(function (w) { fila(worst, [w.bar, Math.round(w.beat * 2) / 2 + 1, w.name, Ev.fmt(w.rel), w.n]); });
    var vt = r.manos.map(function (h) { var x = r.vel[h]; return (r.fusion ? 'Fuerza' : (h === 'rh' ? 'Derecha' : 'Izquierda')) + ' ' + Math.round(x.mean) + ' (±' + Math.round(x.sd) + ')'; }).join(' · ');
    $('vel').textContent = vt + (r.weakChords.total ? ' · acordes con una nota mucho más floja: ' + r.weakChords.uneven + ' de ' + r.weakChords.total : '');
    $('res').hidden = false;
    $('sum').textContent = Ev.resumen(meta, r); $('sumPanel').hidden = false; $('copied').textContent = '';
  }

  function copiar(texto, ok) {
    function fin(bien) { $('copied').textContent = bien ? ok : 'No se pudo copiar: selecciona el texto y cópialo a mano.'; }
    if (root.navigator.clipboard && root.navigator.clipboard.writeText) root.navigator.clipboard.writeText(texto).then(function () { fin(true); }, function () { fin(false); });
    else fin(false);
  }

  function init() {
    Estudio.Midi.alNota(function (n) { if (grabando) { notas.push(n); msg(notas.length + ' notas grabadas'); } });
    var off = leer('estudio-off');
    if (off !== null) $('recOff').value = off;
    $('recOff').addEventListener('change', function () { guardar('estudio-off', this.value); });
    $('recStart').addEventListener('click', empezar);
    $('recStop').addEventListener('click', terminar);
    $('copy').addEventListener('click', function () { copiar($('sum').textContent, 'Resumen copiado'); });
    $('copyraw').addEventListener('click', function () { if (ultimo) copiar(Ev.datosCrudos(ultimo.meta, ultimo.notas, ultimo.t0), 'Datos copiados'); });
    $('recMetro').addEventListener('change', function () { $('recSub').disabled = $('recOff').disabled = !this.checked;
      doc.querySelectorAll('[data-de="recOff"]').forEach(function (b) { b.disabled = $('recOff').disabled; }); });
  }
  Estudio.Grabacion = { init: init, setPieza: setPieza };
})(typeof window !== 'undefined' ? window : globalThis);
