/* Modelo de una pieza: convierte el texto de la pieza en notas con compás, pulso, duración, mano y digitación. */
(function (root) {
  'use strict';
  var Estudio = root.Estudio = root.Estudio || {};

  var SP = 10;
  var SEMI = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  var LET = { C: 0, D: 1, E: 2, F: 3, G: 4, A: 5, B: 6 };
  var ES = ['Do', 'Re', 'Mi', 'Fa', 'Sol', 'La', 'Si'];
  var EN = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];
  var DURV = { w: 4, h: 2, q: 1, e: 0.5, s: 0.25 };
  var DURN = { w: 'Redonda', h: 'Blanca', q: 'Negra', e: 'Corchea', s: 'Semicorchea' };
  var CLEFS = {
    treble: { bottom: 30, mid: 34, hand: 'rh', hl: 'Mano derecha', cl: 'clave de Sol' },
    bass: { bottom: 18, mid: 22, hand: 'lh', hl: 'Mano izquierda', cl: 'clave de Fa' }
  };
  var KEYHINT = {
    C: 'Tecla blanca justo a la izquierda del grupo de 2 negras',
    D: 'Tecla blanca en medio del grupo de 2 negras',
    E: 'Tecla blanca justo a la derecha del grupo de 2 negras',
    F: 'Tecla blanca justo a la izquierda del grupo de 3 negras',
    G: 'Tecla blanca entre la 1.ª y la 2.ª negra del grupo de 3',
    A: 'Tecla blanca entre la 2.ª y la 3.ª negra del grupo de 3',
    B: 'Tecla blanca justo a la derecha del grupo de 3 negras'
  };

  /* ---------- modelo ---------- */
  /* Armadura: 'b5' = cinco bemoles, '#2' = dos sostenidos. */
  var ORD_F = ['B', 'E', 'A', 'D', 'G', 'C', 'F'], ORD_S = ['F', 'C', 'G', 'D', 'A', 'E', 'B'];
  function keyMap(k) {
    var m = {};
    if (!k) return m;
    var cnt = parseInt(k.slice(1), 10), ord = k.charAt(0) === 'b' ? ORD_F : ORD_S;
    for (var i = 0; i < cnt; i++) m[ord[i]] = k.charAt(0) === 'b' ? -1 : 1;
    return m;
  }
  var PITCH_RE = /^([A-G])([#b]?)(\d)$/;

  /* Una voz: compases separados por |. Fichas: nota 'C4q', acorde 'C4+E4+G4q', silencio 'rq',
     espacio invisible 'xq'; punto 'q.'; ligadura '~' al final (une con la misma nota de la ficha siguiente). */
  function parseVoice(str, hand, clef, vi, nv) {
    var out = [], pend = {};
    var prefix = hand + (vi ? (vi + 1) : '');
    str.split('|').forEach(function (ms, mi) {
      var beat = 0;
      ms.trim().split(/\s+/).filter(Boolean).forEach(function (tok, ti) {
        var id = prefix + '-' + mi + '-' + ti;
        var r = /^([rx])([whqes])(\.?)$/.exec(tok);
        if (r) {
          var rd = DURV[r[2]] * (r[3] ? 1.5 : 1);
          out.push({ id: id, hand: hand, clef: clef, voice: vi, nv: nv, mi: mi, beat: beat, dur: r[2], dotted: !!r[3], durv: rd, rest: true, hidden: r[1] === 'x' });
          beat += rd; pend = {};
          return;
        }
        var c = /^((?:[A-G][#b]?\d\+)*[A-G][#b]?\d)([whqes])(\.?)(~?)$/.exec(tok);
        if (!c) return;
        var d = DURV[c[2]] * (c[3] ? 1.5 : 1), np = {};
        c[1].split('+').forEach(function (ps, pi) {
          var n = PITCH_RE.exec(ps), oct = parseInt(n[3], 10), acc = n[2];
          var alt = acc === '#' ? 1 : acc === 'b' ? -1 : 0;
          var note = {
            id: pi ? id + '-' + pi : id, chord: id, ci: pi, hand: hand, clef: clef, voice: vi, nv: nv, mi: mi, beat: beat,
            dur: c[2], dotted: !!c[3], durv: d, rest: false, letter: n[1], acc: acc, alt: alt, oct: oct,
            step: oct * 7 + LET[n[1]], midi: (oct + 1) * 12 + SEMI[n[1]] + alt, tie: !!c[4]
          };
          if (pend[note.midi]) { note.tiedFrom = pend[note.midi]; pend[note.midi].tieTo = note; }
          if (c[4]) np[note.midi] = note;
          out.push(note);
        });
        pend = np; beat += d;
      });
    });
    return out;
  }

  function parseHand(p, hand, clef) {
    var voices = [p[hand], p[hand + '2'], p[hand + '3'], p[hand + '4']].filter(Boolean);
    var out = [];
    voices.forEach(function (s, vi) { out = out.concat(parseVoice(s, hand, clef, vi, voices.length)); });
    return out;
  }

  /* Digitación: p.fing = { rh: '5 4 | 3 2', lh: '2 5 | 2 5' }. Un número (1-5) o - por cada nota suelta de la voz principal, compases separados por |. */
  var FINGN = ['', 'pulgar', 'índice', 'corazón', 'anular', 'meñique'];
  function applyFingering(p, notes) {
    if (!p.fing) return;
    ['rh', 'lh'].forEach(function (hand) {
      var str = p.fing[hand];
      if (!str) return;
      str.split('|').forEach(function (ms, mi) {
        var toks = ms.trim().split(/\s+/).filter(Boolean);
        var list = notes.filter(function (n) { return n.hand === hand && n.voice === 0 && !n.rest && n.ci === 0 && n.mi === mi; });
        if (toks.length !== list.length) {
          try { console.warn('Digitación de ' + p.id + ' ' + hand + ' compás ' + (mi + 1) + ': ' + toks.length + ' números para ' + list.length + ' notas'); } catch (e) {}
          return;
        }
        list.forEach(function (n, k) { var f = parseInt(toks[k], 10); if (f >= 1 && f <= 5) n.finger = f; });
      });
    });
  }

  function buildModel(p) {
    var notes = [];
    if (p.rh) notes = notes.concat(parseHand(p, 'rh', 'treble'));
    if (p.lh) notes = notes.concat(parseHand(p, 'lh', 'bass'));
    applyFingering(p, notes);
    var count = 0;
    notes.forEach(function (n) { if (n.mi + 1 > count) count = n.mi + 1; });
    var km = keyMap(p.key);
    ['treble', 'bass'].forEach(function (clef) {
      var list = notes.filter(function (n) { return !n.rest && n.clef === clef; }).sort(function (a, b) { return (a.mi - b.mi) || (a.beat - b.beat); });
      var mem = {}, curM = -1;
      list.forEach(function (n) {
        if (n.mi !== curM) { mem = {}; curM = n.mi; }
        var k = n.letter + n.oct, exp = (k in mem) ? mem[k] : (km[n.letter] || 0);
        n.showAcc = (n.alt !== exp && !n.tiedFrom) ? (n.alt === 1 ? '#' : n.alt === -1 ? 'b' : 'n') : '';
        mem[k] = n.alt;
      });
    });
    var chordMap = {};
    notes.forEach(function (n) { if (!n.rest) (chordMap[n.chord] = chordMap[n.chord] || []).push(n); });
    Object.keys(chordMap).forEach(function (k) { chordMap[k].sort(function (a, b) { return a.step - b.step || a.midi - b.midi; }); });
    notes.forEach(function (n) {
      if (n.rest || n.tiedFrom) return;
      var tot = n.durv, c = n;
      while (c.tieTo) { c = c.tieTo; tot += c.durv; }
      n.playDur = tot;
    });
    var playable = notes.filter(function (n) { return !n.rest; }).sort(function (a, b) {
      return (a.mi - b.mi) || (a.beat - b.beat) || (a.hand === b.hand ? (a.voice - b.voice || a.step - b.step) : (a.hand === 'rh' ? -1 : 1));
    });
    var minD = 4;
    notes.forEach(function (n) { if (!n.hidden && n.durv < minD) minD = n.durv; });
    var bpmv = p.time[0] * 4 / p.time[1];
    var kc = p.key ? parseInt(p.key.slice(1), 10) : 0;
    return { notes: notes, measures: count, playable: playable, bpm: bpmv, need: 36 + Math.ceil(bpmv / minD) * 15, chordMap: chordMap, keyCount: kc, keyType: p.key ? p.key.charAt(0) : '' };
  }

  /* ---------- helpers de nombre y posición ---------- */
  function nameOf(n, mode) {
    var i = LET[n.letter];
    var base = mode === 'en' ? EN[i] : ES[i];
    return base + (n.acc === '#' ? '♯' : n.acc === 'b' ? '♭' : '');
  }
  function posText(pos) {
    if (pos < 0) {
      if (pos === -1) return 'Espacio justo debajo del pentagrama';
      if (pos % 2 === 0) return 'Línea adicional ' + (-pos / 2) + ' bajo el pentagrama';
      return 'Espacio entre líneas adicionales, bajo el pentagrama';
    }
    if (pos <= 8) {
      if (pos % 2 === 0) return 'Línea ' + (pos / 2 + 1) + ' del pentagrama (contando desde abajo)';
      return 'Espacio ' + ((pos + 1) / 2) + ' del pentagrama (contando desde abajo)';
    }
    if (pos === 9) return 'Espacio justo encima del pentagrama';
    if (pos % 2 === 0) return 'Línea adicional ' + ((pos - 8) / 2) + ' sobre el pentagrama';
    return 'Espacio entre líneas adicionales, sobre el pentagrama';
  }
  function freq(m) { return 440 * Math.pow(2, (m - 69) / 12); }
  Estudio.Modelo = { buildModel: buildModel, nameOf: nameOf, posText: posText, CLEFS: CLEFS, DURV: DURV, LET: LET };
})(typeof window !== 'undefined' ? window : globalThis);
