/* Dibujo de la partitura (mismo motor que el atril). Recibe una pieza y su modelo y pinta el SVG. */
(function (root) {
  'use strict';
  var Estudio = root.Estudio = root.Estudio || {};
  var M = Estudio.Modelo, CLEFS = M.CLEFS, nameOf = M.nameOf;
  var SP = 10;
  var GLYPH = {
    treble: 'M314 801Q300 854 291.0 906.0Q282 958 282 1012Q282 1059 288.5 1100.5Q295 1142 307 1177Q320 1217 341.0 1252.5Q362 1288 385.5 1311.0Q409 1334 427 1334Q451 1334 493 1249Q514 1206 524.0 1156.0Q534 1106 534 1049Q534 978 515.0 907.5Q496 837 459.5 775.0Q423 713 372 666L407 498Q422 500 432.0 501.0Q442 502 447 502Q508 502 556.0 467.5Q604 433 632.5 377.0Q661 321 661 254Q661 177 621.5 115.5Q582 54 503 25Q508 8 532 -117Q538 -147 541.0 -164.5Q544 -182 545.0 -195.0Q546 -208 546 -225Q546 -275 521.5 -314.5Q497 -354 455.5 -376.0Q414 -398 363 -398Q311 -398 271.0 -378.5Q231 -359 208.0 -324.5Q185 -290 185 -245Q185 -197 211.5 -165.0Q238 -133 287 -133Q329 -133 355.5 -163.5Q382 -194 382 -236Q382 -272 357.0 -299.0Q332 -326 292 -326H282Q308 -365 364 -365Q433 -365 472.0 -320.0Q511 -275 511 -205Q511 -188 507.0 -159.5Q503 -131 493 -91Q483 -51 477.5 -25.0Q472 1 470 12Q436 2 390 2Q304 2 222 52Q142 102 96.0 184.0Q50 266 50 361Q50 451 91 530Q132 609 192.5 675.0Q253 741 314 801ZM341 826Q364 838 390.0 870.5Q416 903 440.0 945.0Q464 987 479.0 1029.5Q494 1072 494 1106Q494 1142 483.0 1163.0Q472 1184 445 1184Q421 1184 398.5 1162.0Q376 1140 358.5 1103.5Q341 1067 331.0 1022.0Q321 977 321 930Q321 898 327.5 872.0Q334 846 341 826ZM398 379Q371 373 347.0 353.5Q323 334 308.5 306.5Q294 279 294 248Q294 223 307.0 196.5Q320 170 339 154Q352 142 365 136Q380 129 380 123Q380 120 370 117Q332 126 301.5 151.0Q271 176 253.5 211.5Q236 247 236 287Q236 330 253.5 370.0Q271 410 302.5 442.0Q334 474 374 490L345 641Q229 547 174.5 456.5Q120 366 120 277Q120 212 154.0 156.0Q188 100 247.0 65.5Q306 31 380 31Q400 31 420.5 35.0Q441 39 464 45ZM495 55Q593 97 593 227Q593 270 571.0 305.5Q549 341 512.0 362.0Q475 383 429 383Z',
    bass: 'M50 123Q216 231 288 301Q336 348 373.0 408.5Q410 469 431.5 536.0Q453 603 453 669Q453 728 435.0 773.5Q417 819 383.0 845.0Q349 871 302 871Q284 871 264.5 867.0Q245 863 224 855Q181 839 158.0 813.5Q135 788 135 765Q135 756 143.0 752.0Q151 748 158 748Q168 748 183 752Q190 754 196.5 755.0Q203 756 210 756Q248 756 272.0 733.5Q296 711 296 674Q296 638 266.0 612.0Q236 586 195 586Q146 586 111.0 617.0Q76 648 76 697Q76 756 109.0 802.0Q142 848 198.5 874.0Q255 900 324 900Q400 900 460.0 867.0Q520 834 555.5 776.5Q591 719 591 646Q591 551 538 464Q511 419 476.5 379.0Q442 339 389.0 297.5Q336 256 256.0 208.0Q176 160 57 101ZM687 809Q710 809 726.0 793.0Q742 777 742 754Q742 731 726.0 715.5Q710 700 687 700Q664 700 648.0 715.5Q632 731 632 754Q632 777 648.0 793.0Q664 809 687 809ZM687 589Q710 589 726.0 573.0Q742 557 742 534Q742 511 726.0 495.5Q710 480 687 480Q664 480 648.0 495.5Q632 511 632 534Q632 557 648.0 573.0Q664 589 687 589Z',
    sharp: 'M97 46V189L50 177V277L97 290V486H128V298L195 314V509H226V322L275 333V234L226 220V77L275 89V-14L226 -26V-214H195V-34L128 -52V-247H97V-59L50 -71V32ZM195 70V214L128 197V54Z',
    flat: 'M50 615H81V225Q118 262 165 262Q197 262 223.0 240.5Q249 219 249 178Q249 146 230.0 119.0Q211 92 179 65L110 6Q91 -10 76.0 -25.5Q61 -41 50 -55ZM81 12Q107 40 125.0 63.5Q143 87 153 105Q164 124 169.5 140.0Q175 156 175 170Q175 198 162.0 210.5Q149 223 134 223Q118 223 102.5 211.5Q87 200 81 180Z'
  };
  var piece = null, model = null, mode = 'es', showFing = true, selId = null, scoreEl = null, lastW = 0, onSelect = null;
  var playing = false, activeIds = {};
  var KSTEP = {
    treble: { '#': [38, 35, 39, 36, 33, 37, 34], b: [34, 37, 33, 36, 32, 35, 31] },
    bass: { '#': [24, 21, 25, 22, 19, 23, 20], b: [20, 23, 19, 22, 18, 21, 17] }
  };
  function accMarkup(kind, x, cy, cls) {
    var k = SP / 250 * 1.05;
    if (kind === '#') return '<path class="' + cls + '" d="' + GLYPH.sharp + '" transform="translate(' + x + ' ' + (cy + 131 * k) + ') scale(' + k + ' ' + (-k) + ')"/>';
    if (kind === 'b') return '<path class="' + cls + '" d="' + GLYPH.flat + '" transform="translate(' + x + ' ' + (cy + 280 * k) + ') scale(' + k + ' ' + (-k) + ')"/>';
    return '<path class="' + cls + ' nat" d="M' + (x + 1) + ' ' + (cy - 9) + ' v15 M' + (x + 7) + ' ' + (cy - 6) + ' v15 M' + (x + 1) + ' ' + (cy - 2) + ' l6 -2.5 M' + (x + 1) + ' ' + (cy + 4.5) + ' l6 -2.5" fill="none" stroke-width="1.4"/>';
  }

  /* Datos de dibujo de un acorde: dirección de plumilla, cabezas desplazadas, columnas de alteraciones. */
  function chordLayout(n, clef) {
    var grp = model.chordMap[n.chord], c = CLEFS[clef];
    var lo = grp[0], hi = grp[grp.length - 1];
    var down = n.nv > 1 ? n.voice > 0 : ((lo.step + hi.step) / 2 >= c.mid);
    var disp = {}, i;
    if (!down) { for (i = 1; i < grp.length; i++) if (grp[i].step - grp[i - 1].step === 1 && !disp[grp[i - 1].id]) disp[grp[i].id] = 1; }
    else { for (i = grp.length - 2; i >= 0; i--) if (grp[i + 1].step - grp[i].step === 1 && !disp[grp[i + 1].id]) disp[grp[i].id] = 1; }
    var cols = [], accCol = {};
    for (i = grp.length - 1; i >= 0; i--) {
      if (!grp[i].showAcc) continue;
      var k = 0;
      while (cols[k] !== undefined && cols[k] - grp[i].step < 6) k++;
      cols[k] = grp[i].step; accCol[grp[i].id] = k;
    }
    var any = false;
    grp.forEach(function (g) { if (disp[g.id]) any = true; });
    return { down: down, disp: disp, accCol: accCol, any: any, lo: lo, hi: hi, holder: down ? hi : lo };
  }

  function noteMarkup(n, cx, yBottom, clef) {
    var c = CLEFS[clef];
    var cl = chordLayout(n, clef);
    var cy = yBottom - (n.step - c.bottom) * SP / 2;
    var pos = n.step - c.bottom;
    var hx = cx + (cl.disp[n.id] ? 11.5 : 0);
    var s = '';
    var label = nameOf(n, 'es') + ' ' + n.oct + ', ' + c.hl.toLowerCase() + ', compás ' + (n.mi + 1);
    s += '<g class="note ' + n.hand + '" data-id="' + n.id + '" tabindex="0" role="button" aria-label="' + label + '">';
    s += '<circle class="halo" cx="' + hx + '" cy="' + cy + '" r="14"/>';
    var i;
    if (pos <= -2) { for (i = -2; i >= pos; i -= 2) { var ly = yBottom - i * SP / 2; s += '<line class="ledger" x1="' + (hx - 11) + '" x2="' + (hx + 11) + '" y1="' + ly + '" y2="' + ly + '"/>'; } }
    if (pos >= 10) { for (i = 10; i <= pos; i += 2) { var uy = yBottom - i * SP / 2; s += '<line class="ledger" x1="' + (hx - 11) + '" x2="' + (hx + 11) + '" y1="' + uy + '" y2="' + uy + '"/>'; } }
    if (n.showAcc) {
      var ax = (cl.disp[n.id] ? cx : hx) - 20 - (cl.accCol[n.id] || 0) * 11;
      s += accMarkup(n.showAcc, ax, cy, 'acc');
    }
    var hollow = (n.dur === 'w' || n.dur === 'h');
    if (n.dur === 'w') {
      s += '<ellipse class="head hollow" cx="' + hx + '" cy="' + cy + '" rx="7.4" ry="5"/>';
    } else {
      s += '<ellipse class="head' + (hollow ? ' hollow' : '') + '" cx="' + hx + '" cy="' + cy + '" rx="6.2" ry="4.5" transform="rotate(-20 ' + hx + ' ' + cy + ')"/>';
      if (cl.holder === n) {
        var sx = cl.down ? cx - 5.6 : cx + 5.6;
        var yLo = yBottom - (cl.lo.step - c.bottom) * SP / 2, yHi = yBottom - (cl.hi.step - c.bottom) * SP / 2;
        var ey = cl.down ? yLo + 33 : yHi - 33;
        s += '<line class="stem" x1="' + sx + '" x2="' + sx + '" y1="' + cy + '" y2="' + ey + '"/>';
        if (n.dur === 'e' || n.dur === 's') {
          if (cl.down) s += '<path class="flag" d="M' + sx + ' ' + ey + ' c 0 -8 9 -12 8 -22"/>';
          else s += '<path class="flag" d="M' + sx + ' ' + ey + ' c 0 8 9 12 8 22"/>';
          if (n.dur === 's') {
            if (cl.down) s += '<path class="flag" d="M' + sx + ' ' + (ey - 7) + ' c 0 -8 9 -12 8 -22"/>';
            else s += '<path class="flag" d="M' + sx + ' ' + (ey + 7) + ' c 0 8 9 12 8 22"/>';
          }
        }
      }
    }
    if (n.dotted) {
      var dy = (pos % 2 === 0) ? cy - 4 : cy;
      s += '<circle class="dotc" cx="' + (cx + (cl.any ? 11.5 : 0) + (n.dur === 'w' ? 13 : 12)) + '" cy="' + dy + '" r="1.8"/>';
    }
    if (showFing && n.finger) {
      s += '<text class="fnum ' + n.hand + '" x="' + hx + '" y="' + (cl.down ? cy - 11 : cy + 19) + '">' + n.finger + '</text>';
    }
    s += '<circle cx="' + hx + '" cy="' + cy + '" r="14" fill="transparent"/>';
    s += '</g>';
    return s;
  }

  function restMarkup(n, cx, yTop) {
    var s = '<g class="rest-g">';
    if (n.dur === 'w') s += '<rect class="rest" x="' + (cx - 6) + '" y="' + (yTop + 10) + '" width="12" height="5"/>';
    else if (n.dur === 'h') s += '<rect class="rest" x="' + (cx - 6) + '" y="' + (yTop + 15) + '" width="12" height="5"/>';
    else if (n.dur === 'q') s += '<path class="rest" fill="none" stroke-width="2" d="M' + (cx - 3) + ' ' + (yTop + 8) + ' l6 6 l-6 7 l6 6 q-7 0 -5 7"/>';
    else {
      s += '<circle class="rest" cx="' + (cx - 3) + '" cy="' + (yTop + 15) + '" r="2.4"/><path class="rest" fill="none" stroke-width="1.6" d="M' + (cx - 3) + ' ' + (yTop + 16) + ' q5 2 7 -4 l-6 17"/>';
      if (n.dur === 's') s += '<circle class="rest" cx="' + (cx - 5) + '" cy="' + (yTop + 23) + '" r="2.4"/><path class="rest" fill="none" stroke-width="1.6" d="M' + (cx - 5) + ' ' + (yTop + 24) + ' q5 2 7 -4"/>';
    }
    if (n.dotted) s += '<circle class="rest" cx="' + (cx + 8) + '" cy="' + (yTop + 16) + '" r="1.6"/>';
    return s + '</g>';
  }

  function render() {
    var cw = scoreEl.clientWidth || 800;
    var narrow = cw < 516;
    var keyW = model.keyCount ? model.keyCount * 10 + 8 : 0;
    var L = (narrow ? 76 : 90) + keyW, R = 14;
    var colW = Math.max(narrow ? 112 : 150, model.need || 0);
    var W = Math.max(280, cw - 16);
    var scroll = (W - L - R) < colW;
    if (scroll) W = L + R + colW;
    lastW = scoreEl.clientWidth;
    var per = Math.max(1, Math.floor((W - L - R) / colW));
    var mw = (W - L - R) / per;
    var both = piece.staves.length === 2;
    var hasTop = piece.staves[0] === 'treble';
    var topM = hasTop ? (piece.chords ? 74 : 58) : 30, gap = both ? 66 : 0;
    var botM = piece.staves.indexOf('bass') >= 0 ? 54 : 34;
    var sysH = topM + 40 + (both ? gap + 40 : 0) + botM;
    var systems = Math.ceil(model.measures / per);
    var out = '<svg viewBox="0 0 ' + W + ' ' + (systems * sysH) + '" width="' + W + '" height="' + (systems * sysH) + '"' + (scroll ? ' style="width:' + W + 'px"' : '') + ' role="group" aria-label="Partitura: ' + piece.title + '">';
    function xOf(n) { return (n.mi - curFirst) * mw + L + 18 + (n.beat / model.bpm) * (mw - 36); }
    var curFirst = 0;
    for (var si = 0; si < systems; si++) {
      var y0 = si * sysH + topM;
      var firstM = si * per, lastM = Math.min(model.measures, firstM + per), cnt = lastM - firstM;
      curFirst = firstM;
      var xEnd = L + cnt * mw;
      var tops = {};
      tops[piece.staves[0]] = y0;
      if (both) tops[piece.staves[1]] = y0 + 40 + gap;
      var spanTop = y0, spanBot = (both ? y0 + 40 + gap : y0) + 40;
      /* líneas, claves y armadura */
      piece.staves.forEach(function (clef) {
        var yt = tops[clef], k = SP / 250, j;
        for (j = 0; j < 5; j++) out += '<line class="staffline" x1="6" x2="' + xEnd + '" y1="' + (yt + j * SP) + '" y2="' + (yt + j * SP) + '"/>';
        if (clef === 'treble') out += '<path class="glyph" d="' + GLYPH.treble + '" transform="translate(12 ' + (yt + 40) + ') scale(' + k + ' ' + (-k) + ')"/>';
        else out += '<path class="glyph" d="' + GLYPH.bass + '" transform="translate(12 ' + (yt + SP + 640 * k) + ') scale(' + k + ' ' + (-k) + ')"/>';
        for (j = 0; j < model.keyCount; j++) {
          var kst = KSTEP[clef][model.keyType][j];
          out += accMarkup(model.keyType, 40 + j * 10, yt + 40 - (kst - CLEFS[clef].bottom) * SP / 2, 'glyph');
        }
        if (si === 0) {
          out += '<text class="timesig" x="' + (58 + keyW) + '" y="' + (yt + 19) + '" text-anchor="middle">' + piece.time[0] + '</text>';
          out += '<text class="timesig" x="' + (58 + keyW) + '" y="' + (yt + 39) + '" text-anchor="middle">' + piece.time[1] + '</text>';
        }
      });
      /* unión y compases */
      out += '<line class="bar" x1="6" x2="6" y1="' + spanTop + '" y2="' + spanBot + '"/>';
      if (both) out += '<path d="M6 ' + spanTop + ' q-7 3 -7 10 M6 ' + spanBot + ' q-7 -3 -7 -10" fill="none" class="bar"/><line class="barthick" x1="3" x2="3" y1="' + (spanTop + 8) + '" y2="' + (spanBot - 8) + '" style="stroke-width:3"/>';
      for (var m = 0; m < cnt; m++) {
        var bx = L + (m + 1) * mw;
        var isEnd = (firstM + m + 1) === model.measures;
        if (isEnd) {
          out += '<line class="bar" x1="' + (bx - 5) + '" x2="' + (bx - 5) + '" y1="' + spanTop + '" y2="' + spanBot + '"/>';
          out += '<line class="barthick" x1="' + (bx - 1) + '" x2="' + (bx - 1) + '" y1="' + spanTop + '" y2="' + spanBot + '"/>';
        } else {
          out += '<line class="bar" x1="' + bx + '" x2="' + bx + '" y1="' + spanTop + '" y2="' + spanBot + '"/>';
        }
        if (m > 0 || firstM > 0) {
          /* número de compás al inicio de cada sistema */
        }
      }
      if (firstM > 0) out += '<text class="barnum" x="8" y="' + (y0 - 8) + '">' + (firstM + 1) + '</text>';
      /* notas */
      var names = '', ties = '', lastNX = {};
      model.notes.forEach(function (n) {
        if (n.mi < firstM || n.mi >= lastM) return;
        var yt = tops[n.clef];
        if (yt === undefined) return;
        var cx = xOf(n);
        if (n.rest) { if (!n.hidden) out += restMarkup(n, cx, yt); return; }
        out += noteMarkup(n, cx, yt + 40, n.clef);
        var cl = chordLayout(n, n.clef);
        var lead = (n.hand === 'rh') ? cl.hi : cl.lo;
        if (lead === n) {
          var lx = lastNX[n.hand] = lastNX[n.hand] || [];
          var clash = lx.some(function (v) { return Math.abs(cx - v) < 24; });
          if (!clash) {
            lx.push(cx);
            var ny = n.hand === 'rh' ? (yt - 38) : (yt + 40 + 40);
            names += '<text class="nname ' + n.hand + '" data-nid="' + n.id + '" x="' + cx + '" y="' + ny + '"' + (mode === 'off' ? ' display="none"' : '') + '>' + nameOf(n, mode) + '</text>';
          }
        }
        /* ligaduras */
        var cyN = yt + 40 - (n.step - CLEFS[n.clef].bottom) * SP / 2;
        var above = cl.down;
        var hxN = cx + (cl.disp[n.id] ? 11.5 : 0);
        if (n.tieTo) {
          var tn = n.tieTo, x2 = tn.mi < lastM ? xOf(tn) + (chordLayout(tn, tn.clef).disp[tn.id] ? 11.5 : 0) : xEnd - 4;
          var yy = cyN + (above ? -7 : 7), cc = above ? -13 : 13;
          ties += '<path class="tie ' + n.hand + '" d="M' + (hxN + 7) + ' ' + yy + ' Q' + ((hxN + x2) / 2) + ' ' + (yy + cc) + ' ' + (x2 - 7) + ' ' + yy + '"/>';
        }
        if (n.tiedFrom && n.tiedFrom.mi < firstM) {
          var yy2 = cyN + (above ? -7 : 7), cc2 = above ? -11 : 11;
          ties += '<path class="tie ' + n.hand + '" d="M' + (L + 2) + ' ' + yy2 + ' Q' + ((L + hxN) / 2) + ' ' + (yy2 + cc2) + ' ' + (hxN - 7) + ' ' + yy2 + '"/>';
        }
      });
      out += ties + names;
      if (piece.chords) {
        var cm = piece.chords.split('|');
        for (var cmi = firstM; cmi < lastM; cmi++) {
          var toks = (cm[cmi] || '').trim().split(/\s+/).filter(Boolean);
          for (var ti = 0; ti < toks.length; ti++) {
            var ccx = L + (cmi - firstM) * mw + 18 + (ti / toks.length) * (mw - 36);
            out += '<text class="chord" x="' + ccx + '" y="' + (y0 - 56) + '">' + toks[ti] + '</text>';
          }
        }
      }
    }
    out += '</svg>';
    scoreEl.innerHTML = out;
    paint();
  }

  /* Marca la nota elegida y las notas activas (las que se pintan en realce). */
  function paint() {
    if (!scoreEl) return;
    scoreEl.querySelectorAll('.note').forEach(function (el) {
      var id = el.getAttribute('data-id');
      el.classList.toggle('sel', id === selId);
      el.classList.toggle('playing', !!activeIds[id]);
    });
    scoreEl.querySelectorAll('.nname').forEach(function (el) {
      el.classList.toggle('sel', el.getAttribute('data-nid') === selId);
    });
  }

  function mount(el, cb) {
    scoreEl = el; onSelect = cb || null;
    el.addEventListener('click', function (e) {
      var g = e.target.closest ? e.target.closest('.note') : null;
      if (g) { selId = g.getAttribute('data-id'); paint(); if (onSelect) onSelect(selId); }
    });
    if (root.ResizeObserver) {
      var raf = 0;
      new root.ResizeObserver(function () {
        if (!scoreEl.clientWidth || Math.abs(scoreEl.clientWidth - lastW) < 2) return;
        root.cancelAnimationFrame(raf);
        raf = root.requestAnimationFrame(render);
      }).observe(el);
    }
  }
  function show(p, m) { piece = p; model = m; selId = null; activeIds = {}; render(); }
  function setMode(v) { mode = v; if (model) render(); }
  function setFing(v) { showFing = !!v; if (model) render(); }
  function setActive(ids) { activeIds = ids || {}; paint(); }

  Estudio.Partitura = { mount: mount, show: show, setMode: setMode, setFing: setFing, setActive: setActive, render: render };
})(typeof window !== 'undefined' ? window : globalThis);
