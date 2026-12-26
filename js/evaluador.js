/* Evaluador genérico: compara lo que tocas (notas MIDI con su momento y fuerza) con cualquier pieza del catálogo.
   Sin DOM, para poder probarlo en node. Entrada: modelo de la pieza + eventos [{t ms, n nota MIDI, v fuerza}].
   Desvío = momento tocado - momento esperado. Positivo = detrás del clic; negativo = por delante. */
(function (root) {
  'use strict';
  var Estudio = root.Estudio = root.Estudio || {};
  var NOMBRES = ['Do', 'Do♯', 'Re', 'Re♯', 'Mi', 'Fa', 'Fa♯', 'Sol', 'Sol♯', 'La', 'La♯', 'Si'];
  var CRITERIO = { sd: 40, sesgo: 30, fallosPorVuelta: 1, vueltasSeguidas: 3, tempoMin: 0.95 };

  function nombre(m) { return NOMBRES[m % 12] + (Math.floor(m / 12) - 1); }
  function mean(a) { return a.length ? a.reduce(function (x, y) { return x + y; }, 0) / a.length : 0; }
  function sd(a) { var m = mean(a); return a.length ? Math.sqrt(mean(a.map(function (x) { return (x - m) * (x - m); }))) : 0; }
  function stat(a) { return { n: a.length, mean: a.length ? mean(a) : null, sd: a.length ? sd(a) : null }; }
  function regress(pts) { // [[x, y]] -> { slope, a } o null
    var n = pts.length, sx = 0, sy = 0, sxx = 0, sxy = 0, i;
    if (n < 4) return null;
    for (i = 0; i < n; i++) { sx += pts[i][0]; sy += pts[i][1]; sxx += pts[i][0] * pts[i][0]; sxy += pts[i][0] * pts[i][1]; }
    var d = n * sxx - sx * sx; if (!d) return null;
    var b = (n * sxy - sx * sy) / d; return { slope: b, a: (sy - b * sx) / n };
  }

  /* Notas esperadas por mano: una entrada por instante (acorde = varias notas). Las ligaduras no se vuelven a tocar. */
  function esperado(model) {
    var out = { rh: [], lh: [] }, tmp = { rh: {}, lh: {} };
    model.notes.forEach(function (n) {
      if (n.rest || n.tiedFrom) return;
      var key = n.mi + '@' + n.beat, o = tmp[n.hand][key];
      if (!o) o = tmp[n.hand][key] = { mi: n.mi, enCompas: n.beat, beat: n.mi * model.bpm + n.beat, set: [] };
      if (o.set.indexOf(n.midi) < 0) o.set.push(n.midi);
    });
    ['rh', 'lh'].forEach(function (h) {
      var list = Object.keys(tmp[h]).map(function (k) { return tmp[h][k]; }).sort(function (a, b) { return a.beat - b.beat; });
      list.forEach(function (e, i) {
        e.set.sort(function (a, b) { return a - b; });
        e.idx = i; e.bar = e.mi + 1; e.strong = e.enCompas % 1 === 0;
        e.last = !list[i + 1] || list[i + 1].mi !== e.mi;
      });
      out[h] = list;
    });
    return out;
  }

  /* Punto de corte entre manos: notas por encima son derecha. */
  function corte(ex) {
    if (!ex.rh.length || !ex.lh.length) return 59.5;
    var maxL = Math.max.apply(null, [].concat.apply([], ex.lh.map(function (e) { return e.set; })));
    var minR = Math.min.apply(null, [].concat.apply([], ex.rh.map(function (e) { return e.set; })));
    return maxL < minR ? (maxL + minR) / 2 : 59.5;
  }

  /* ¿Se solapan los registros de las manos? Entonces no se pueden separar por altura. */
  function solapan(ex) {
    if (!ex.rh.length || !ex.lh.length) return false;
    var maxL = Math.max.apply(null, [].concat.apply([], ex.lh.map(function (e) { return e.set; })));
    var minR = Math.min.apply(null, [].concat.apply([], ex.rh.map(function (e) { return e.set; })));
    return maxL >= minR;
  }
  /* Une las dos manos en una sola línea de instantes (unión de notas con el mismo pulso). */
  function fusionar(ex) {
    var map = {};
    ex.rh.concat(ex.lh).forEach(function (e) {
      var o = map[e.beat];
      if (!o) o = map[e.beat] = { mi: e.mi, enCompas: e.enCompas, beat: e.beat, set: [] };
      e.set.forEach(function (n) { if (o.set.indexOf(n) < 0) o.set.push(n); });
    });
    var list = Object.keys(map).map(function (k) { return map[k]; }).sort(function (a, b) { return a.beat - b.beat; });
    list.forEach(function (e, i) {
      e.set.sort(function (a, b) { return a - b; });
      e.idx = i; e.bar = e.mi + 1; e.strong = e.enCompas % 1 === 0;
      e.last = !list[i + 1] || list[i + 1].mi !== e.mi;
    });
    return { rh: list, lh: [] };
  }

  /* Alineación por distancia de edición (inserciones, omisiones y sustituciones). */
  function align(E, Pl, eq) {
    var n = E.length, m = Pl.length, D = [], i, j, EPS = 1e-9;
    function del(k) { return 1 + 0.001 * (n - k) / n; } // saltar una esperada temprana cuesta algo más: lo no tocado queda al final
    for (i = 0; i <= n; i++) D.push(new Array(m + 1));
    D[0][0] = 0;
    for (i = 1; i <= n; i++) D[i][0] = D[i - 1][0] + del(i) + 1;
    for (j = 1; j <= m; j++) D[0][j] = j;
    for (i = 1; i <= n; i++) for (j = 1; j <= m; j++) {
      var c = eq(E[i - 1], Pl[j - 1]) ? 0 : 1;
      D[i][j] = Math.min(D[i - 1][j - 1] + c, D[i - 1][j] + del(i), D[i][j - 1] + 1);
    }
    var ops = []; i = n; j = m;
    while (i > 0 || j > 0) {
      var same = i > 0 && j > 0 && eq(E[i - 1], Pl[j - 1]);
      if (i > 0 && j > 0 && Math.abs(D[i][j] - (D[i - 1][j - 1] + (same ? 0 : 1))) < EPS) {
        ops.push({ t: same ? 'ok' : 'wrong', e: i - 1, p: j - 1 }); i--; j--;
      } else if (i > 0 && Math.abs(D[i][j] - (D[i - 1][j] + (j === 0 ? del(i) + 1 : del(i)))) < EPS) { ops.push({ t: 'missing', e: i - 1, p: -1 }); i--; }
      else { ops.push({ t: 'extra', e: Math.min(i, n - 1), p: j - 1 }); j--; }
    }
    return ops.reverse();
  }

  function agrupar(ev, gapMs) {
    var out = [], cur = null;
    ev.forEach(function (x) {
      if (cur && x.t - cur.last <= gapMs) { cur.s.push(x.n); cur.last = x.t; cur.v.push(x.v); }
      else { cur = { t: x.t, last: x.t, s: [x.n], v: [x.v] }; out.push(cur); }
    });
    out.forEach(function (c) { c.s.sort(function (a, b) { return a - b; }); });
    return out;
  }
  function mismoConjunto(a, b) { return a.length === b.length && a.every(function (v, i) { return v === b[i]; }); }
  function distanciaMin(list) {
    var d = Infinity, i; for (i = 1; i < list.length; i++) { var x = list[i].beat - list[i - 1].beat; if (x > 1e-9 && x < d) d = x; }
    return d;
  }

  /* opt: { laps (0 = automático), t0 (ms del pulso 0), beatMs (duración de la negra), off (retraso del sonido, ms),
            metro (¿había clic?), mano ('ambas' | 'rh' | 'lh'), tempo (objetivo, negra por minuto) } */
  function analizar(model, ev, opt) {
    var ex = esperado(model), g, k, fusion = false;
    if ((opt.mano || 'ambas') === 'ambas' && solapan(ex)) { ex = fusionar(ex); fusion = true; }
    var manos = opt.mano === 'rh' ? ['rh'] : opt.mano === 'lh' ? ['lh'] : ['rh', 'lh'].filter(function (h) { return ex[h].length; });
    manos = manos.filter(function (h) { return ex[h].length; });
    if (!manos.length) return null;
    var principal = manos[0], cut = corte(ex), beatMs = opt.beatMs, metro = !!opt.metro;
    var t0 = (opt.t0 || 0) + (opt.off || 0);
    var usados = metro ? ev.filter(function (x) { return x.t >= t0 - beatMs; }) : ev.slice();
    var tocado = { rh: [], lh: [] };
    usados.forEach(function (x) { tocado[manos.length === 1 ? manos[0] : (x.n > cut ? 'rh' : 'lh')].push(x); });

    var grupos = {};
    manos.forEach(function (h) {
      var dm = distanciaMin(ex[h]), gap = isFinite(dm) ? Math.min(130, 0.4 * dm * beatMs) : 130;
      grupos[h] = agrupar(tocado[h], gap);
    });
    var laps = opt.laps || Math.max(1, Math.round(grupos[principal].length / ex[principal].length));
    var porVuelta = model.measures * model.bpm;

    var lapsOut = [];
    for (g = 0; g < laps; g++) lapsOut.push({ lap: g + 1, errors: 0, unplayed: 0, pts: [], recs: [], barFirst: {} });
    var recs = [];
    manos.forEach(function (h) {
      var E = [];
      for (g = 0; g < laps; g++) ex[h].forEach(function (e) { E.push({ lap: g, e: e }); });
      var ops = align(E, grupos[h], function (x, p) { return mismoConjunto(x.e.set, p.s); });
      var lastReal = -1; ops.forEach(function (o, i) { if (o.t !== 'missing') lastReal = i; });
      ops.forEach(function (o, i) {
        var x = E[o.e], L2 = lapsOut[x.lap];
        if (o.t === 'ok') {
          var p = grupos[h][o.p];
          var r = { hand: h, lap: x.lap, idx: x.e.idx, bar: x.e.bar, beat: x.e.beat, strong: x.e.strong, last: x.e.last, set: x.e.set, t: p.t,
            spread: p.v.length > 1 ? Math.max.apply(null, p.v) - Math.min.apply(null, p.v) : null, dev: null };
          if (metro) r.dev = p.t - (t0 + (x.lap * porVuelta + x.e.beat) * beatMs);
          recs.push(r); L2.recs.push(r); L2.pts.push([x.e.beat, p.t]);
          if (h === principal && (L2.barFirst[x.e.bar] === undefined)) L2.barFirst[x.e.bar] = { beat: x.e.beat, t: p.t };
        } else if (o.t === 'missing' && i > lastReal) L2.unplayed++;
        else L2.errors++;
      });
    });

    lapsOut.forEach(function (L2) {
      var r = regress(L2.pts);
      L2.bpm = r ? 60000 / r.slope : null;
      if (!metro) { // sin clic: desvío = residuo respecto a tu propia recta de tiempo
        L2.recs.forEach(function (x) { x.dev = r ? x.t - (r.a + r.slope * x.beat) : null; });
      }
      var devs = L2.recs.filter(function (x) { return x.dev !== null; }).map(function (x) { return x.dev; });
      L2.mean = devs.length ? mean(devs) : null; L2.sd = devs.length ? sd(devs) : null;
      var dr = metro ? regress(L2.recs.map(function (x) { return [x.beat, x.dev]; })) : null;
      L2.drift = dr ? dr.slope * porVuelta : null;
      L2.partial = L2.unplayed > 0;
      L2.barBpm = [];
      for (var b = 1; b < model.measures; b++) {
        var a1 = L2.barFirst[b], a2 = L2.barFirst[b + 1];
        L2.barBpm.push(a1 && a2 && a2.t > a1.t ? (a2.beat - a1.beat) * 60000 / (a2.t - a1.t) : null);
      }
      delete L2.barFirst;
    });

    var devsAll = recs.filter(function (x) { return x.dev !== null; });
    var main = devsAll.filter(function (x) { return x.hand === principal; });
    var otra = devsAll.filter(function (x) { return x.hand !== principal; });
    var general = stat(devsAll.map(function (x) { return x.dev; })), generalMain = stat(main.map(function (x) { return x.dev; }));
    var cats = {
      strong: stat(main.filter(function (x) { return x.strong; }).map(function (x) { return x.dev; })),
      offbeat: stat(main.filter(function (x) { return !x.strong; }).map(function (x) { return x.dev; })),
      last: stat(main.filter(function (x) { return x.last; }).map(function (x) { return x.dev; })),
      other: stat(otra.map(function (x) { return x.dev; }))
    };
    var bars = [];
    for (k = 1; k <= model.measures; k++) {
      var bd = main.filter(function (x) { return x.bar === k; }).map(function (x) { return x.dev; });
      bars.push({ bar: k, n: bd.length, mean: bd.length ? mean(bd) : null });
    }
    var byIdx = {};
    main.forEach(function (x) { (byIdx[x.idx] = byIdx[x.idx] || { bar: x.bar, beat: x.beat - (x.bar - 1) * model.bpm, set: x.set, d: [] }).d.push(x.dev); });
    var worst = Object.keys(byIdx).map(function (key) {
      var o = byIdx[key], m = mean(o.d); return { bar: o.bar, beat: o.beat, name: o.set.map(nombre).join('+'), mean: m, rel: m - generalMain.mean, n: o.d.length };
    }).sort(function (a, b) { return Math.abs(b.rel) - Math.abs(a.rel); }).slice(0, 6);

    var vel = {};
    manos.forEach(function (h) {
      var vv = tocado[h].map(function (x) { return x.v; });
      vel[h] = { n: vv.length, mean: mean(vv), sd: sd(vv), low: vv.filter(function (x) { return x < 40; }).length };
    });
    var chords = recs.filter(function (x) { return x.spread !== null; });
    var weakChords = { total: chords.length, uneven: chords.filter(function (x) { return x.spread >= 25; }).length };

    /* Criterio: 3 vueltas seguidas, completas, con ≤1 fallo y (con clic) buen ritmo o (sin clic) tempo cercano al objetivo. */
    var pass = false, from = null, cleanLaps = lapsOut.map(function (L2) { return !L2.partial && L2.errors <= CRITERIO.fallosPorVuelta; });
    for (g = 0; g + CRITERIO.vueltasSeguidas - 1 < laps; g++) {
      var w = lapsOut.slice(g, g + CRITERIO.vueltasSeguidas);
      if (!w.every(function (x, i) { return cleanLaps[g + i]; })) continue;
      var okR = metro ? w.every(function (x) { return x.sd !== null && x.sd <= CRITERIO.sd && Math.abs(x.mean) <= CRITERIO.sesgo; })
        : (opt.tempo ? w.every(function (x) { return x.bpm !== null && x.bpm >= opt.tempo * CRITERIO.tempoMin; }) : true);
      if (okR) { pass = true; from = g + 1; break; }
    }
    return {
      laps: lapsOut, nLaps: laps, fusion: fusion, manos: manos, principal: principal, general: general, cats: cats, bars: bars, worst: worst,
      vel: vel, weakChords: weakChords, pass: pass, from: from, metro: metro,
      errorsTotal: lapsOut.reduce(function (s, x) { return s + x.errors; }, 0)
    };
  }

  function fmt(x) { return x === null || x === undefined ? '–' : (x > 0 ? '+' : '') + Math.round(x) + ' ms'; }
  function fmtSd(x) { return x === null || x === undefined ? '–' : '±' + Math.round(x) + ' ms'; }
  var NOMBRE_MANO = { rh: 'derecha', lh: 'izquierda' };

  function resumen(meta, r) {
    var L = [];
    if (r.fusion) L.push('Aviso: las manos se cruzan en registro; se evalúa todo como una sola línea (no se separa derecha de izquierda).');
    L.push('Estudio · ' + meta.titulo + ' · ' + r.nLaps + ' vueltas · mano ' + r.manos.map(function (h) { return NOMBRE_MANO[h]; }).join(' y ') + ' · objetivo ♩ = ' + meta.tempo + ' · ' +
      (r.metro ? 'con metrónomo (clic por ' + (meta.sub === 2 ? 'corchea' : 'negra') + ')' : 'sin metrónomo') + (meta.fecha ? ' · ' + meta.fecha : ''));
    L.push('Criterio (' + CRITERIO.vueltasSeguidas + ' vueltas seguidas con ≤' + CRITERIO.fallosPorVuelta + ' fallo' + (r.metro ? ', regularidad ≤ ±' + CRITERIO.sd + ' ms y sesgo ≤ ' + CRITERIO.sesgo + ' ms' : ', tempo ≥ ' + Math.round(meta.tempo * CRITERIO.tempoMin)) + '): ' + (r.pass ? 'CUMPLIDO desde la vuelta ' + r.from : (r.nLaps < CRITERIO.vueltasSeguidas ? 'faltan vueltas (hacen falta ' + CRITERIO.vueltasSeguidas + ')' : 'NO cumplido')));
    r.laps.forEach(function (l) {
      L.push('Vuelta ' + l.lap + (l.partial ? ' (incompleta)' : '') + ': ' + l.errors + ' fallos, tempo ' + (l.bpm ? Math.round(l.bpm) + ' bpm' : 's/d') +
        (r.metro ? ', sesgo ' + fmt(l.mean) + ', regularidad ' + fmtSd(l.sd) + ', deriva ' + (l.drift === null ? 's/d' : fmt(l.drift) + ' por vuelta') : ', regularidad ' + fmtSd(l.sd)));
    });
    L.push('Notas en tiempo fuerte: ' + fmt(r.cats.strong.mean) + ' ' + fmtSd(r.cats.strong.sd) + ' (' + r.cats.strong.n + ')');
    L.push('Notas a contratiempo: ' + fmt(r.cats.offbeat.mean) + ' ' + fmtSd(r.cats.offbeat.sd) + ' (' + r.cats.offbeat.n + ')');
    L.push('Última nota del compás: ' + fmt(r.cats.last.mean) + ' ' + fmtSd(r.cats.last.sd) + ' (' + r.cats.last.n + ')');
    if (r.manos.length > 1) L.push('Otra mano (' + NOMBRE_MANO[r.manos[1]] + '): ' + fmt(r.cats.other.mean) + ' ' + fmtSd(r.cats.other.sd) + ' (' + r.cats.other.n + ')');
    if (r.bars.length <= 16) L.push('Por compás (1 a ' + r.bars.length + '): ' + r.bars.map(function (b) { return b.mean === null ? '-' : Math.round(b.mean); }).join(' '));
    if (r.laps[0].barBpm.length && r.laps[0].barBpm.length <= 16) r.laps.forEach(function (l) { L.push('Tempo por compás, vuelta ' + l.lap + ': ' + l.barBpm.map(function (x) { return x === null ? '-' : Math.round(x); }).join(' ')); });
    if (r.worst.length) L.push('Notas más fuera de tu media: ' + r.worst.map(function (w) { return 'c' + w.bar + ' pulso ' + (Math.round(w.beat * 2) / 2 + 1) + ' ' + w.name + ' ' + fmt(w.rel); }).join('; '));
    r.manos.forEach(function (h) {
      var v = r.vel[h];
      L.push('Fuerza ' + (r.fusion ? 'de todas las notas' : NOMBRE_MANO[h]) + ': media ' + Math.round(v.mean) + ' (±' + Math.round(v.sd) + '), ' + v.low + ' de ' + v.n + ' notas por debajo de 40');
    });
    if (r.weakChords.total) L.push('Acordes con una nota mucho más floja que otra: ' + r.weakChords.uneven + ' de ' + r.weakChords.total);
    return L.join('\n');
  }

  function datosCrudos(meta, ev, t0) {
    return 'RAW3 pieza=' + meta.id + ' tempo=' + meta.tempo + ' metro=' + (meta.metro ? 1 : 0) + ' sub=' + meta.sub + ' off=' + meta.off + ' mano=' + meta.mano + ' ; ' +
      ev.map(function (e) { return Math.round(e.t - t0) + ',' + e.n + ',' + e.v; }).join(';');
  }

  Estudio.Evaluador = { analizar: analizar, resumen: resumen, datosCrudos: datosCrudos, esperado: esperado, nombre: nombre, CRITERIO: CRITERIO, fmt: fmt, fmtSd: fmtSd };
})(typeof window !== 'undefined' ? window : globalThis);
