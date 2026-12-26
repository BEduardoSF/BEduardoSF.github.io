/* Catálogo de piezas. Datos puros (sin lógica): para añadir una pieza se añade un objeto a PIEZAS.
   Formato de cada pieza: ver el comentario del propio atril (notas separadas por espacios, compases por |). */
(function (root) {
  'use strict';
  var Estudio = root.Estudio = root.Estudio || {};
  var PIEZAS = [
    {
      id: 'oda', title: 'Oda a la alegría', meta: 'Beethoven · versión fácil · 4/4',
      time: [4, 4], tempo: 60, staves: ['treble', 'bass'],
      tip: 'La que ya te sale. Derecha con la melodía; izquierda con un Do largo y el Sol final. Mira dónde caen los Do en cada pentagrama.',
      rh: 'E4q E4q F4q G4q | G4q F4q E4q D4q | C4q C4q D4q E4q | E4q. D4e D4h | E4q E4q F4q G4q | G4q F4q E4q D4q | C4q C4q D4q E4q | D4q. C4e C4h',
      lh: 'C3w | C3w | C3w | C3h G2h | C3w | C3w | C3w | G2h C3h'
    },
    {
      id: 'canon', title: 'Canon en Do', meta: 'Pachelbel · versión fácil, bajada a Do mayor · 4/4',
      time: [4, 4], tempo: 60, staves: ['treble', 'bass'],
      chords: 'Do Sol | Lam Mim | Fa Do | Fa Sol',
      tip: 'Empieza solo con la izquierda: son 4 compases que se repiten sin parar y cada acorde dura 2 pulsos. Cuando te salgan sin mirar, añade la derecha, que baja y sube de nota en nota.',
      rh: 'E5h D5h | C5h B4h | A4h G4h | A4h B4h',
      lh: 'C3h G2h | A2h E2h | F2h C3h | F2h G2h',
      fing: { rh: '5 4 | 3 2 | 2 1 | 2 3', lh: '2 5 | 2 5 | 5 1 | 5 4' },
      ftip: 'Derecha: en el compás 3 la mano se desplaza una tecla hacia la izquierda, así que el 2 pasa de Si a La. Izquierda: el meñique (5) toca la nota grave de cada pareja; la aguda va con el 2 si hay una cuarta (Do–Sol, La–Mi), con el 1 si hay una quinta (Fa–Do) y con el 4 en Fa–Sol.'
    },
    {
      id: 'canon2', title: 'Canon en Do · nivel 2', meta: 'Arreglo propio sobre la base del Canon · 4/4',
      time: [4, 4], tempo: 56, staves: ['treble', 'bass'],
      chords: 'Do Sol | Lam Mim | Fa Do | Fa Sol',
      tip: 'Misma melodía de la derecha, pero la izquierda ya no sostiene el acorde: lo toca en arpegio de corcheas (fundamental, tercera, quinta, tercera). Dos corcheas por pulso, cuatro notas por acorde.',
      rh: 'E5h D5h | C5h B4h | A4h G4h | A4h B4h',
      lh: 'C3e E3e G3e E3e G2e B2e D3e B2e | A2e C3e E3e C3e E2e G2e B2e G2e | F2e A2e C3e A2e C3e E3e G3e E3e | F2e A2e C3e A2e G2e B2e D3e B2e',
      fing: { rh: '5 4 | 3 2 | 2 1 | 2 3', lh: '5 3 1 3 5 3 1 3 | 5 3 1 3 5 3 1 3 | 5 3 1 3 5 3 1 3 | 5 3 1 3 5 3 1 3' },
      ftip: 'Derecha igual que en el nivel 1. Izquierda: cada grupo de cuatro corcheas es 5-3-1-3: la fundamental con el meñique, la tercera con el corazón, la quinta con el pulgar y otra vez la tercera.'
    },
    {
      id: 'canon3', title: 'Canon en Do · nivel 3', meta: 'Arreglo propio sobre la base del Canon · 4/4',
      time: [4, 4], tempo: 52, staves: ['treble', 'bass'],
      chords: 'Do Sol | Lam Mim | Fa Do | Fa Sol',
      tip: 'Arpegios en la izquierda y la derecha en negras: cada nota larga se parte en dos y baja por grados. Este arreglo es mío, en el espíritu de las variaciones del Canon; las notas de la derecha no son literalmente las de Pachelbel.',
      rh: 'E5q D5q D5q C5q | C5q B4q B4q A4q | A4q G4q G4q F4q | A4q G4q B4q C5q',
      lh: 'C3e E3e G3e E3e G2e B2e D3e B2e | A2e C3e E3e C3e E2e G2e B2e G2e | F2e A2e C3e A2e C3e E3e G3e E3e | F2e A2e C3e A2e G2e B2e D3e B2e',
      fing: { rh: '5 4 4 3 | 3 2 2 1 | 3 2 2 1 | 3 2 4 5', lh: '5 3 1 3 5 3 1 3 | 5 3 1 3 5 3 1 3 | 5 3 1 3 5 3 1 3 | 5 3 1 3 5 3 1 3' },
      ftip: 'Derecha: en los compases 1 y 2 el pulgar está en La. Al empezar el compás 3 la mano cambia de posición (el pulgar pasa a Fa): el La se repite, ahora con el 3. Izquierda: 5-3-1-3 en cada grupo.'
    },
    {
      id: 'docentral', title: 'Do central en las dos claves', meta: 'Ejercicio · 4/4',
      time: [4, 4], tempo: 50, staves: ['treble', 'bass'],
      tip: 'La misma tecla, el Do central, se escribe distinto según la clave: bajo el pentagrama de arriba y sobre el de abajo.',
      rh: 'C4h D4h | E4h F4h | G4w',
      lh: 'C4h B3h | A3h G3h | F3w'
    },
    {
      id: 'sol', title: 'Clave de Sol: líneas y espacios', meta: 'Ejercicio · 4/4',
      time: [4, 4], tempo: 60, staves: ['treble'],
      tip: 'Primero las cinco líneas, luego los cuatro espacios y al final del Do central hacia arriba. Es el pentagrama de tu mano derecha.',
      rh: 'E4q G4q B4q D5q | F5h F4q A4q | C5q E5q C5h | C4q D4q E4q F4q | G4q A4q B4q C5q'
    },
    {
      id: 'fa', title: 'Clave de Fa: líneas y espacios', meta: 'Ejercicio · 4/4',
      time: [4, 4], tempo: 60, staves: ['bass'],
      tip: 'Es el pentagrama de tu mano izquierda. Fíjate en que las líneas y los espacios no tienen los mismos nombres que en la clave de Sol.',
      lh: 'G2q B2q D3q F3q | A3h A2q C3q | E3q G3q E3h | C3q D3q E3q F3q | G3q A3q B3q C4q'
    },
    {
      id: 'faq', title: 'Lectura de Fa · tanda aleatoria', meta: 'Ejercicio · solo leer, sin teclado · clave de Fa · 4/4',
      time: [4, 4], tempo: 60, staves: ['bass'], random: 'bass',
      tip: 'Modo solo lectura, sin teclado. Los nombres están ocultos: di cada nota en voz alta, de izquierda a derecha, y luego toca la nota en la partitura para ver su nombre y comprobarlo. Pulsa «Nueva tanda» para otras 16 notas. Ayuda: líneas Sol Si Re Fa La (de abajo a arriba), espacios La Do Mi Sol, y el Fa es la segunda línea desde arriba.',
      lh: 'G2q B2q D3q F3q | A3q C3q E3q G3q | E3q C3q A2q F3q | D3q B2q G2q C4q'
    },
    {
      id: 'solq', title: 'Lectura de Sol · tanda aleatoria', meta: 'Ejercicio · solo leer, sin teclado · clave de Sol · 4/4',
      time: [4, 4], tempo: 60, staves: ['treble'], random: 'treble',
      tip: 'Modo solo lectura, sin teclado. Los nombres están ocultos: di cada nota en voz alta, de izquierda a derecha, y luego toca la nota en la partitura para ver su nombre y comprobarlo. Pulsa «Nueva tanda» para otras 16 notas. Ayuda: líneas Mi Sol Si Re Fa (de abajo a arriba), espacios Fa La Do Mi, y el Do central está en una línea adicional bajo el pentagrama.',
      rh: 'E4q G4q B4q D5q | F5q A4q C5q E5q | C5q A4q F4q D5q | B4q G4q E4q C5q'
    },
    {
      id: 'lec1', title: 'Lectura 1 · mano derecha', meta: 'Ejercicio · posición de Do · 4/4',
      time: [4, 4], tempo: 60, staves: ['treble'],
      tip: 'Antes de tocar, nombra cada nota en voz alta y palmea el ritmo. La mano queda fija en posición de Do (cinco dedos sobre Do-Sol), sin saltos. Prueba con los nombres ocultos.',
      rh: 'C4q D4q E4q F4q | G4h E4h | F4q E4q D4q C4q | D4h C4h',
      fing: { rh: '1 2 3 4 | 5 3 | 4 3 2 1 | 2 1' },
      ftip: 'Posición de Do fija: pulgar (1) en Do, meñique (5) en Sol. No hay saltos; cada dedo tiene su tecla.'
    },
    {
      id: 'lec2', title: 'Lectura 2 · mano izquierda', meta: 'Ejercicio · posición de Do · 4/4',
      time: [4, 4], tempo: 60, staves: ['bass'],
      tip: 'Igual que la anterior, pero en clave de Fa: meñique en Do, pulgar en Sol. Recuerda que los nombres de líneas y espacios cambian respecto a la clave de Sol.',
      lh: 'G3q F3q E3q D3q | C3h E3h | D3q E3q F3q D3q | C3w',
      fing: { lh: '1 2 3 4 | 5 3 | 4 3 2 4 | 5' },
      ftip: 'Posición de Do en la izquierda: meñique (5) en Do y pulgar (1) en Sol. Se cuentan al revés que en la derecha.'
    },
    {
      id: 'lec3', title: 'Lectura 3 · dos manos', meta: 'Ejercicio · dos manos · 4/4',
      time: [4, 4], tempo: 56, staves: ['treble', 'bass'],
      tip: 'Lee primero la derecha, luego la izquierda y al final las dos juntas. Fíjate en que la izquierda se mueve más despacio: dos pulsos por nota mientras la derecha toca una por pulso.',
      rh: 'C4q E4q G4q E4q | F4q A4q G4h | E4q G4q C5q G4q | F4q D4q C4h',
      lh: 'C3w | F2h C3h | C3h E3h | G2h C3h',
      fing: { rh: '1 3 5 3 | 1 3 2 | 1 2 5 2 | 4 2 1', lh: '5 | 5 1 | 5 3 | 5 2' },
      ftip: 'Derecha: compás 1 en posición de Do (1-3-5-3); compás 2 en posición de Fa (1-3-2); el arpegio Mi-Sol-Do del compás 3 va con 1-2-5-2; en el compás 4 vuelves a la posición de Do. Izquierda: meñique en la nota grave de cada pareja.'
    },
    {
      id: 'esc-sol', title: 'Escala de Sol mayor', meta: 'Ejercicio · una octava, subiendo y bajando · 4/4',
      time: [4, 4], tempo: 60, staves: ['treble', 'bass'],
      tip: 'Un solo sostenido: Fa♯. Digitación al subir: derecha 1-2-3-1-2-3-4-5, izquierda 5-4-3-2-1-3-2-1; al bajar, la misma secuencia al revés. Primero cada mano sola, después juntas.',
      rh: 'G4q A4q B4q C5q | D5q E5q F#5q G5q | G5q F#5q E5q D5q | C5q B4q A4q G4q',
      lh: 'G2q A2q B2q C3q | D3q E3q F#3q G3q | G3q F#3q E3q D3q | C3q B2q A2q G2q',
      fing: { rh: '1 2 3 1 | 2 3 4 5 | 5 4 3 2 | 1 3 2 1', lh: '5 4 3 2 | 1 3 2 1 | 1 2 3 1 | 2 3 4 5' },
      ftip: 'Derecha: al subir, el pulgar pasa por debajo del 3; al bajar, el 3 pasa por encima del pulgar. Izquierda: al subir, el 3 pasa por encima del pulgar; al bajar, el pulgar pasa por debajo del 3.'
    },
    {
      id: 'esc-fa', title: 'Escala de Fa mayor', meta: 'Ejercicio · una octava, subiendo y bajando · 4/4',
      time: [4, 4], tempo: 60, staves: ['treble', 'bass'],
      tip: 'Un solo bemol: Si♭. Derecha 1-2-3-4-1-2-3-4: el pulgar no toca el Si♭, lo toca el cuarto dedo. Izquierda 5-4-3-2-1-3-2-1. Al bajar, la misma secuencia al revés.',
      rh: 'F4q G4q A4q Bb4q | C5q D5q E5q F5q | F5q E5q D5q C5q | Bb4q A4q G4q F4q',
      lh: 'F2q G2q A2q Bb2q | C3q D3q E3q F3q | F3q E3q D3q C3q | Bb2q A2q G2q F2q',
      fing: { rh: '1 2 3 4 | 1 2 3 4 | 4 3 2 1 | 4 3 2 1', lh: '5 4 3 2 | 1 3 2 1 | 1 2 3 1 | 2 3 4 5' },
      ftip: 'Derecha: el Si♭ lo toca el 4, no el pulgar, y el pulgar pasa por debajo después del 4. Izquierda: igual que en Sol mayor.'
    },
    {
      id: 'esc-re', title: 'Escala de Re mayor', meta: 'Ejercicio · una octava, subiendo y bajando · 4/4',
      time: [4, 4], tempo: 60, staves: ['treble', 'bass'],
      tip: 'Dos sostenidos: Fa♯ y Do♯, las mismas teclas negras del Canon en Re. Misma digitación que la escala de Do en las dos manos.',
      rh: 'D4q E4q F#4q G4q | A4q B4q C#5q D5q | D5q C#5q B4q A4q | G4q F#4q E4q D4q',
      lh: 'D3q E3q F#3q G3q | A3q B3q C#4q D4q | D4q C#4q B3q A3q | G3q F#3q E3q D3q',
      fing: { rh: '1 2 3 1 | 2 3 4 5 | 5 4 3 2 | 1 3 2 1', lh: '5 4 3 2 | 1 3 2 1 | 1 2 3 1 | 2 3 4 5' },
      ftip: 'Misma digitación que en Sol mayor. Las teclas negras (Fa♯ y Do♯) caen bajo dedos largos: el 3 y el 4 en la derecha, el 3 y el 2 en la izquierda.'
    },
    {
      id: 'canonre1', title: 'Canon en Re · nivel 1', meta: 'Pachelbel · versión fácil · 4/4',
      time: [4, 4], tempo: 60, staves: ['treble', 'bass'],
      chords: 'Re La | Sim Fa#m | Sol Re | Sol La',
      tip: 'Es el Canon que ya conoces, un tono más arriba: la progresión es la misma y solo aparecen dos teclas negras, Fa♯ y Do♯. Empieza con la izquierda sola y fíjate en cuándo toca una negra.',
      rh: 'F#5h E5h | D5h C#5h | B4h A4h | B4h C#5h',
      lh: 'D3h A2h | B2h F#2h | G2h D3h | G2h A2h',
      fing: { rh: '5 4 | 3 2 | 2 1 | 2 3', lh: '2 5 | 2 5 | 5 1 | 5 4' },
      ftip: 'Misma digitación que el Canon en Do. El meñique de la derecha toca el Fa♯, una tecla negra, en el borde de la mano: mantenla relajada.'
    },
    {
      id: 'canonre2', title: 'Canon en Re · nivel 2', meta: 'Arreglo propio sobre la base del Canon · 4/4',
      time: [4, 4], tempo: 56, staves: ['treble', 'bass'],
      chords: 'Re La | Sim Fa#m | Sol Re | Sol La',
      tip: 'Los arpegios del nivel 2 de Do, ahora en Re: fundamental, tercera, quinta, tercera. Dos corcheas por pulso. Cuidado con las negras: Fa♯ y Do♯.',
      rh: 'F#5h E5h | D5h C#5h | B4h A4h | B4h C#5h',
      lh: 'D3e F#3e A3e F#3e A2e C#3e E3e C#3e | B2e D3e F#3e D3e F#2e A2e C#3e A2e | G2e B2e D3e B2e D3e F#3e A3e F#3e | G2e B2e D3e B2e A2e C#3e E3e C#3e',
      fing: { rh: '5 4 | 3 2 | 2 1 | 2 3', lh: '5 3 1 3 5 3 1 3 | 5 3 1 3 5 3 1 3 | 5 3 1 3 5 3 1 3 | 5 3 1 3 5 3 1 3' },
      ftip: 'Igual que el nivel 2 en Do: 5-3-1-3 en cada grupo de la izquierda.'
    },
    {
      id: 'canonre3', title: 'Canon en Re · nivel 3', meta: 'Arreglo propio sobre la base del Canon · 4/4',
      time: [4, 4], tempo: 52, staves: ['treble', 'bass'],
      chords: 'Re La | Sim Fa#m | Sol Re | Sol La',
      tip: 'Arpegios en la izquierda y la derecha en negras, como en el nivel 3 de Do. Es un arreglo mío: las notas de la derecha no son literalmente las de Pachelbel.',
      rh: 'F#5q E5q E5q D5q | D5q C#5q C#5q B4q | B4q A4q A4q G4q | B4q A4q C#5q D5q',
      lh: 'D3e F#3e A3e F#3e A2e C#3e E3e C#3e | B2e D3e F#3e D3e F#2e A2e C#3e A2e | G2e B2e D3e B2e D3e F#3e A3e F#3e | G2e B2e D3e B2e A2e C#3e E3e C#3e',
      fing: { rh: '5 4 4 3 | 3 2 2 1 | 3 2 2 1 | 3 2 4 5', lh: '5 3 1 3 5 3 1 3 | 5 3 1 3 5 3 1 3 | 5 3 1 3 5 3 1 3 | 5 3 1 3 5 3 1 3' },
      ftip: 'Igual que el nivel 3 en Do: cambio de posición al empezar el compás 3.'
    },
    {
      id: 'sept1', title: 'Acordes de séptima en Do', meta: 'Ejercicio · arpegio de cuatro notas · 4/4',
      time: [4, 4], tempo: 60, staves: ['treble', 'bass'],
      chords: 'Domaj7 | Rem7 | Mim7 | Famaj7 | Sol7 | Lam7',
      tip: 'Cada compás es un acorde de cuatro notas tocadas una tras otra: fundamental, tercera, quinta y séptima. La izquierda mantiene la fundamental. La séptima es siempre la nota justo por debajo de la octava de la fundamental.',
      rh: 'C4q E4q G4q B4q | D4q F4q A4q C5q | E4q G4q B4q D5q | F4q A4q C5q E5q | G4q B4q D5q F5q | A4q C5q E5q G5q',
      lh: 'C3w | D3w | E3w | F3w | G3w | A3w',
      fing: { rh: '1 2 3 5 | 1 2 3 5 | 1 2 3 5 | 1 2 3 5 | 1 2 3 5 | 1 2 3 5', lh: '5 | 5 | 5 | 5 | 5 | 5' },
      ftip: 'Derecha: el mismo patrón 1-2-3-5 en cada compás; la mano se desplaza una tecla hacia arriba y no cambia de forma. Izquierda: meñique (5) en la nota larga de cada compás; si algún compás te resulta incómodo, el 4 también sirve.'
    },
    {
      id: 'sept2', title: 'Dos–cinco–uno en Do, Sol y Fa', meta: 'Ejercicio · arpegios de séptima · 4/4',
      time: [4, 4], tempo: 60, staves: ['treble', 'bass'],
      chords: 'Rem7 | Sol7 | Domaj7 | Lam7 | Re7 | Solmaj7 | Solm7 | Do7 | Famaj7',
      tip: 'La cadencia más usada: del segundo grado al quinto y al primero. Aquí va en Do, en Sol y en Fa; el patrón es el mismo, solo cambia el punto de partida. Tócalo sin mirar el teclado.',
      rh: 'D4q F4q A4q C5q | G4q B4q D5q F5q | C4q E4q G4q B4q | A4q C5q E5q G5q | D4q F#4q A4q C5q | G4q B4q D5q F#5q | G4q Bb4q D5q F5q | C4q E4q G4q Bb4q | F4q A4q C5q E5q',
      lh: 'D3w | G2w | C3w | A2w | D3w | G2w | G2w | C3w | F2w',
      fing: { rh: '1 2 3 5 | 1 2 3 5 | 1 2 3 5 | 1 2 3 5 | 1 2 3 5 | 1 2 3 5 | 1 2 3 5 | 1 2 3 5 | 1 2 3 5', lh: '5 | 5 | 5 | 5 | 5 | 5 | 5 | 5 | 5' },
      ftip: 'Derecha: 1-2-3-5 en todos los compases. En los que llevan tecla negra (Fa♯ en los compases 5 y 6, Si♭ en los compases 7 y 8) el 2 o el 3 caen sobre la negra: acerca un poco la mano a ellas. Izquierda: meñique (5) en la nota larga de cada compás.'
    },
    {
      id: 'sat1', title: 'Gymnopédie nº 1 · compases 1–12', meta: 'Satie · Mutopia, dominio público · 3/4 · re mayor',
      time: [3, 4], tempo: 60, staves: ['treble', 'bass'], key: '#2',
      tip: 'Lent et douloureux (lento y doliente). La izquierda siempre hace lo mismo: una nota grave en el primer pulso (Sol, Re) y un acorde de tres notas en los pulsos 2 y 3. Los 4 primeros compases son solo el acompañamiento; la melodía entra en el compás 5 y acaba en un Fa♯ largo que dura 4 compases. Empieza con la izquierda sola.',
      rh: 'xh. | xh. | xh. | xh. | rq F#5q A5q | G5q F#5q C#5q | B4q C#5q D5q | A4h. | F#4h.~ | F#4h.~ | F#4h.~ | F#4h.',
      rh2: 'rq B3+D4+F#4h | rq A3+C#4+F#4h | rq B3+D4+F#4h | rq A3+C#4+F#4h | xq B3+D4+F#4h | xq A3+C#4+F#4h | xq B3+D4+F#4h | xq A3+C#4+F#4h | xq B3+D4+F#4h | xq A3+C#4+F#4h | xq B3+D4+F#4h | xq A3+C#4+F#4h',
      lh: 'xh. | xh. | xh. | xh. | xh. | xh. | xh. | xh. | xh. | xh. | xh. | xh.',
      lh2: 'G2h. | D2h. | G2h. | D2h. | G2h. | D2h. | G2h. | D2h. | G2h. | D2h. | G2h. | D2h.'
    },
    {
      id: 'sat2', title: 'Gymnopédie nº 1 · compases 13–21', meta: 'Satie · Mutopia, dominio público · 3/4 · re mayor',
      time: [3, 4], tempo: 60, staves: ['treble', 'bass'], key: '#2',
      tip: 'La melodía vuelve a empezar igual que en el compás 5, pero esta vez sube (Do♯, Fa♯) en lugar de quedarse en el Fa♯ largo. En los compases 19–21 el acorde pasa a la mano izquierda, encima de la nota grave, y la derecha sostiene un Mi. La nota grave del compás 18 (Si) suena una octava más arriba que en la partitura, porque queda por debajo de tu Do2.',
      rh: 'rq F#5q A5q | G5q F#5q C#5q | B4q C#5q D5q | A4h. | C#5h. | F#5h. | E4h.~ | E4h.~ | E4h.',
      rh2: 'xq B3+D4+F#4h | xq A3+C#4+F#4h | xq B3+D4+F#4h | xq A3+C#4+F#4h | xq A3+C#4+F#4h | xq B3+D4+F#4h | xh. | xh. | xh.',
      lh: 'xh. | xh. | xh. | xh. | xh. | xh. | xq G3+B3h | xq B3+D4+G4h | xq F3+A3+D4h',
      lh2: 'G2h. | D2h. | G2h. | D2h. | F#2h. | B2h. | E2h. | E2h. | D2h.'
    },
    {
      id: 'sat3', title: 'Gymnopédie nº 1 · compases 22–31', meta: 'Satie · Mutopia, dominio público · 3/4 · re mayor',
      time: [3, 4], tempo: 60, staves: ['treble', 'bass'], key: '#2',
      tip: 'Parte central: el acorde queda entero en la mano izquierda (cuatro notas, con una sola mano) y la derecha canta una melodía más ondulada, con Do y Fa naturales. La nota grave del compás 22 (La) suena una octava más arriba que en la partitura.',
      rh: 'A4q B4q C5q | E5q D5q B4q | D5q C5q B4q | D5h.~ | D5h D5q | E5q F5q G5q | A5q C5q D5q | E5q D5q B4q | D5h.~ | D5h D5q',
      lh: 'xq A3+C4+E4h | xq G3+B3+E4h | xq D3+G3+B3+E4h | xq C3+E3+A3+D4h | xq C3+F#3+A3+D4h | xq A3+C4+F4h | xq A3+C4+E4h | xq D3+G3+B3+E4h | xq C3+E3+A3+D4h | xq C3+F#3+A3+D4h',
      lh2: 'A2h. | D2h. | D2h. | D2h. | D2h. | D2h. | D2h. | D2h. | D2h. | D2h.'
    },
    {
      id: 'sat4', title: 'Gymnopédie nº 1 · final 1 (compases 32–39)', meta: 'Satie · Mutopia, dominio público · 3/4 · re mayor',
      time: [3, 4], tempo: 60, staves: ['treble', 'bass'], key: '#2',
      tip: 'Primer final: al terminar vuelves al compás 1 y repites desde el principio. Orden completo: compases 1–12, 13–21, 22–31, este final 1, y otra vez 1–12, 13–21, 22–31 y el final 2. Los dos acordes grises del final llevan notas muy graves en la partitura; aquí suenan una octava más arriba.',
      rh: 'G5h. | F#5h. | B4q A4q B4q | C#5q D5q E5q | C#5q D5q E5q | F#4h. | C4+E4+A4+C5h. | D4+F#4+A4+D5h.',
      rh2: 'xq B3+E4+G4h | xq A3+C#4+F#4h | xq B3+D4+F#4h | xq C#4+E4+A4h | xq A3+C#4+F#4+A4h | xq A3+D4q B3+D4+G4q | xh. | xh.',
      lh: 'xh. | xh. | xh. | xh. | xh. | xq B2q E3q | xh. | xh.',
      lh2: 'E2h. | F#2h. | B2h. | E2h. | E2h. | E2h. | A2+G3h. | D2+A2+D3h.'
    },
    {
      id: 'sat5', title: 'Gymnopédie nº 1 · final 2 (compases 32–39)', meta: 'Satie · Mutopia, dominio público · 3/4 · re mayor',
      time: [3, 4], tempo: 60, staves: ['treble', 'bass'], key: '#2',
      tip: 'Segundo y último final, el que cierra la pieza. Cambia el Fa♯ y el Do♯ por Fa y Do naturales (suena más oscuro). El último acorde grave suena una octava más arriba que en la partitura.',
      rh: 'G5h. | F5h. | B4q C5q F5q | E5q D5q C5q | E5q D5q C5q | F4h. | C4+E4+A4+C5h. | D4+F4+A4+D5h.',
      rh2: 'xq B3+E4+G4h | xq A3+D4+F4+A4h | xq A3+C4+F4h | xq C4+E4+A4h | xq A3+C4+F4+A4h | xq A3+D4q B3+D4+G4q | xh. | xh.',
      lh: 'xh. | xh. | xh. | xh. | xh. | xq B2q E3q | xh. | xh.',
      lh2: 'E2h. | E2h. | E2h. | E2h. | E2h. | E2h. | A2+G3h. | D2+A2+D3h.'
    },
    {
      id: 'viv1', title: 'Verano (Presto) · compases 1–12', meta: 'Vivaldi · Las cuatro estaciones, Verano (3.er mov., Presto) · Mutopia, dominio público · 3/4 · sol menor',
      time: [3, 4], tempo: 44, staves: ['treble', 'bass'], key: 'b2',
      tip: 'Arreglo fácil, a modo de extra: la derecha toca la línea del violín y la izquierda solo el bajo, una nota larga por compás. Todo son semicorcheas, así que empieza lento (40-44) y sube poco a poco. Las notas repetidas se tocan alternando dedos (3-2-1) para no cansar la mano. El compás 5 es un silencio. En los compases 10 y 12 la melodía baja en escala: cuenta de cuatro en cuatro (1 2 3 4).',
      rh: 'G4s G3s G3s G3s G3s G3s G3s G3s G3s G3s G3s G3s | F4s G3s G3s G3s G3s G3s G3s G3s G3s G3s G3s G3s | Eb4s G3s G3s G3s G3s G3s G3s G3s G3s G3s G3s G3s | D4s G3s G3s G3s G3s G3s G3s G3s G3e re | rh. | D5s D4s D4s D4s D4s D4s D4s D4s D4s D4s D4s D4s | C5s D4s D4s D4s D4s D4s D4s D4s D4s D4s D4s D4s | Bb4s D4s D4s D4s D4s D4s D4s D4s D4s D4s D4s D4s | A4s D4s D4s D4s D4s D4s D4s D4s D4e re | rs D5s C5s Bb4s A4s G4s F#4s E4s D4s C4s Bb3s A3s | G3s G3s G3s G3s G3s G3s G3s G3s G3s G3s G3s G3s | G3s G5s F5s Eb5s D5s C5s Bb4s A4s G4s F4s Eb4s D4s',
      lh: 'G2h. | G2h. | G2h. | G2h. | rh. | D3h. | D3h. | D3h. | D3h. | rh. | G2h. | G2h.'
    },
    {
      id: 'viv2', title: 'Verano (Presto) · compases 13–19', meta: 'Vivaldi · Las cuatro estaciones, Verano (3.er mov., Presto) · Mutopia, dominio público · 3/4 · sol menor',
      time: [3, 4], tempo: 44, staves: ['treble', 'bass'], key: 'b2',
      tip: 'Continuación: el bajo pasa a Do y a Mi bemol y la derecha repite el esquema (notas repetidas y escala descendente). En los compases 4 y 6 de este trozo (16 y 18 del Presto) la escala arranca en Re agudo (Re6): ensaya antes solo ese salto.',
      rh: 'C4s C4s C4s C4s C4s C4s C4s C4s C4s C4s C4s C4s | C4s Bb5s A5s G5s F5s Eb5s D5s C5s Bb4s A4s G4s F4s | Eb4s Eb4s Eb4s Eb4s Eb4s Eb4s Eb4s Eb4s Eb4s Eb4s Eb4s Eb4s | Eb4s D6s C6s Bb5s A5s G5s F#5s E5s D5s C5s Bb4s A4s | G4s G4s G4s G4s G4s G4s G4s G4s G4s G4s G4s G4s | G4s D6s C6s Bb5s A5s G5s F#5s E5s D5s C5s Bb4s A4s | G4s G4s G4s G4s G4s G4s G4s G4s G4s G4s G4s G4s',
      lh: 'C3h. | C3h. | Eb3h. | Eb3h. | G3h. | G3h. | G3h.'
    },
    {
      id: 'viv3', title: 'Verano (Presto) · compases 20–31', meta: 'Vivaldi · Las cuatro estaciones, Verano (3.er mov., Presto) · Mutopia, dominio público · 3/4 · sol menor',
      time: [3, 4], tempo: 44, staves: ['treble', 'bass'], key: 'b2',
      tip: 'Parte final del tramo: escalas que suben sobre un bajo fijo en Re, y al final arpegios de Sol menor (Si bemol, Sol, Re). Cada escala sube desde La y pasa por Mi natural y Fa sostenido, notas que no están en la armadura (verás becuadros y sostenidos). Fíjate en la pausa corta al final de cada compás. Los números de compás son los de este trozo.',
      rh: 'D5s G4s G4s G4s D5s G4s G4s G4s D5s G4s G4s G4s | D4s A4s Bb4s C5s D5s E5s F#5s G5s A5e re | rs A4s Bb4s C5s D5s E5s F#5s G5s A5e re | rs Bb4s C5s D5s Eb5s F#5s G5s A5s Bb5e re | rs D5s E5s F#5s G5s A5s Bb5s C6s D6e re | rs D5s E5s F#5s G5s A5s Bb5s C6s D6e re | rs A4s Bb4s C5s D5s E5s F#5s G5s A5e re | rs Bb4s C5s D5s Eb5s F#5s G5s A5s Bb5e re | rs D5s E5s F#5s G5s A5s Bb5s C6s D6e re | Bb5s G5s D5s Bb4s Bb5s G5s D5s Bb4s Bb5s G5s D5s Bb4s | D5s Bb4s G4s D4s D5s Bb4s G4s D4s D5s Bb4s G4s D4s | G4s D4s Bb3s G3s G4s D4s Bb3s G3s G4s D4s Bb3s G3s',
      lh: 'G3h. | D3h. | D3h. | D3h. | D3h. | D3h. | D3h. | D3h. | D3h. | G2h. | G2h. | G2h.'
    },
    {
      id: 'prep1', title: 'Preparación 1 · arpegios en la izquierda', meta: 'Ejercicio propio · 4/4 · la mayor (tres sostenidos)',
      time: [4, 4], tempo: 60, staves: ['treble', 'bass'], key: '#3',
      tip: 'Ejercicio original, no es una pieza de nadie: la izquierda toca arpegios de corcheas (raíz, quinta, tercera, quinta, dos veces por compás) sobre los acordes La, Mi, Fa♯ menor y Re, y la derecha lleva una melodía en negras. Si tienes pedal, cámbialo en cada acorde. Prueba primero la izquierda sola. Digitación orientativa de la izquierda: 5-2-1-2.',
      rh: 'C#5q B4q A4q B4q | B4q G#4q B4q E5q | A4q C#5q B4q A4q | A4q F#4q A4q B4q | C#5q E5q D5q C#5q | B4q G#4q E4q G#4q | F#5q E5q D5q C#5q | B4q A4q G#4h',
      lh: 'A2e E3e C#4e E3e A2e E3e C#4e E3e | E2e B2e G#3e B2e E2e B2e G#3e B2e | F#2e C#3e A3e C#3e F#2e C#3e A3e C#3e | D2e A2e F#3e A2e D2e A2e F#3e A2e | A2e E3e C#4e E3e A2e E3e C#4e E3e | E2e B2e G#3e B2e E2e B2e G#3e B2e | D2e A2e F#3e A2e D2e A2e F#3e A2e | E2e B2e G#3e B2e E2e B2e G#3e B2e'
    },
    {
      id: 'prep2', title: 'Preparación 2 · derecha alternando dos teclas', meta: 'Ejercicio propio · 4/4 · la mayor (tres sostenidos)',
      time: [4, 4], tempo: 60, staves: ['treble', 'bass'], key: '#3',
      tip: 'Ejercicio original: la derecha alterna una nota aguda y una grave en corcheas, con el compás completo siempre igual de regular, mientras la izquierda sostiene dos notas largas. Lo difícil es no acelerar: usa metrónomo. Digitación orientativa: 1 y 3, o 2 y 5, según el intervalo. En el último compás, la derecha acaba en una blanca.',
      rh: 'E5e A4e E5e A4e E5e A4e E5e A4e | E5e B4e E5e B4e E5e B4e E5e B4e | F#5e A4e F#5e A4e F#5e A4e F#5e A4e | D5e A4e D5e A4e D5e A4e D5e A4e | E5e A4e E5e A4e E5e A4e E5e A4e | E5e G#4e E5e G#4e E5e G#4e E5e G#4e | F#5e D5e F#5e D5e F#5e D5e F#5e D5e | B4e E5e B4e E5e B4h',
      lh: 'A2+E3w | E2+B2w | F#2+C#3w | D2+A2w | A2+E3w | E2+B2w | D2+A2w | E2+B2w'
    },
    {
      id: 'prep3', title: 'Preparación 3 · las dos juntas', meta: 'Ejercicio propio · 4/4 · la mayor (tres sostenidos)',
      time: [4, 4], tempo: 50, staves: ['treble', 'bass'], key: '#3',
      tip: 'Une los dos ejercicios anteriores: la izquierda en arpegios de corcheas y la derecha alternando dos teclas en corcheas, las dos manos sobre la misma subdivisión. Empieza lento (a 40-44 con el control) y no pases de tempo hasta que salga 3 veces seguida sin fallos. Es el paso previo para leer pasajes de este tipo en piezas reales.',
      rh: 'E5e A4e E5e A4e E5e A4e E5e A4e | E5e B4e E5e B4e E5e B4e E5e B4e | F#5e A4e F#5e A4e F#5e A4e F#5e A4e | D5e A4e D5e A4e D5e A4e D5e A4e',
      lh: 'A2e E3e C#4e E3e A2e E3e C#4e E3e | E2e B2e G#3e B2e E2e B2e G#3e B2e | F#2e C#3e A3e C#3e F#2e C#3e A3e C#3e | D2e A2e F#3e A2e D2e A2e F#3e A2e'
    },
    {
      id: 'hand1', title: 'Passacaglia (Händel) · variación tranquillo', meta: 'Händel · Suite en sol menor HWV 432 · 4/4 · sol menor',
      time: [4, 4], tempo: 56, staves: ['treble', 'bass'], key: 'b2',
      tip: 'Una variación de 4 compases de la Passacaglia (se repite). La izquierda lleva el bajo de la passacaglia en negras: Sol-Si♭-Do-Mi♭ | Fa-La-Si♭-Re | Mi♭-Sol-La-Do | Re-Fa♯-Sol-Sol grave. La derecha dibuja sobre cada nota del bajo un arco de corcheas que sube y baja. Aprende primero la izquierda sola: es el esqueleto de toda la pieza. Fa♯ del compás 4 es la única alteración fuera de la armadura (el La es natural en el compás 2, 3 y 4).',
      rh: 'Bb4e D5e G5e F5e Eb5e D5e C5e Bb4e | A4e C5e F5e Eb5e D5e C5e Bb4e A4e | G4e Bb4e Eb5e D5e C5e Bb4e A4e G4e | F#4e A4e D5e C5e Bb4e A4e G4q',
      lh: 'G3q Bb3q C4q Eb3q | F3q A3q Bb3q D3q | Eb3q G3q A3q C3q | D3q F#3q G3q G2q'
    },
    {
      id: 'hand2', title: 'Passacaglia (Händel) · variación con trinos', meta: 'Händel · Suite en sol menor HWV 432 · 4/4 · sol menor',
      time: [4, 4], tempo: 52, staves: ['treble', 'bass'], key: 'b2',
      tip: 'La misma passacaglia con las manos cambiadas: ahora el bajo (Sol-Si♭-Do-Mi♭ | Fa-La-Si♭-Re | Mi♭-Sol-La-Do | Re-Fa♯-Sol-Sol grave) va en la derecha, en negras, y la izquierda hace las corcheas descendentes. En la partitura hay trinos (tr) al inicio de cada compás: ignóralos al principio y toca solo las notas; con tu teclado puedes añadirlos más tarde como un mordente corto.',
      rh: 'G4q Bb4q C5q Eb4q | F4q A4q Bb4q D4q | Eb4q G4q A4q C4q | D4q F#4q G4q G3q',
      lh: 'Bb2e D3e G3e F3e Eb3e D3e C3e Bb2e | A2e C3e F3e Eb3e D3e C3e Bb2e A2e | G2e Bb2e Eb3e D3e C3e Bb2e A2e G2e | F#2e A2e D3e C3e Bb2e A2e G2q'
    },
    {
      id: 'cis1', title: 'El lago de los cisnes · tema, compases 1–4', meta: 'Tchaikovsky · Op. 20, Escena (n.º 10) · reducción de Kashkin, dominio público · 4/4 · si menor',
      time: [4, 4], tempo: 60, staves: ['treble', 'bass'], key: '#2',
      tip: 'Los primeros cuatro compases de la melodía (la del oboe). Empieza con la derecha: un Fa♯ largo, una subida de cuatro corcheas (Si-Do♯-Re-Mi) y luego dos compases con negra con puntillo + corchea (Fa♯. Re, Fa♯. Re), el segundo con la bajada Re-Si-Sol-Re. La izquierda es un acompañamiento sencillo mío (acordes de dos notas: Si menor, Sol y Mi menor-Fa♯), no la orquestación de Tchaikovsky, que lleva trémolos. Dos sostenidos: Fa♯ y Do♯.',
      rh: 'F#5h B4e C#5e D5e E5e | F#5q. D5e F#5q. D5e | F#5q. B4e D5e B4e G4e D5e | B4h B4e E5e D5e C#5e',
      lh: 'B2+F#3w | B2+F#3w | G2+D3w | E2+B2h F#2+C#3h',
      fing: { rh: '5 1 2 3 4 | 5 3 5 3 | 5 3 5 3 1 5 | 1 1 4 3 2' },
      ftip: 'Posición de Si: pulgar (1) en Si y meñique (5) en Fa♯, que cubre toda la subida Si-Do♯-Re-Mi-Fa♯ (1-2-3-4-5). En el compás 3 (bajada Re-Si-Sol-Re) la mano se desplaza a posición de Sol: Si con el 3, Re con el 5, Sol con el 1, y vuelve a la posición de Si en el compás 4. Digitación orientativa: si otra te resulta más cómoda, úsala.'
    },
    {
      id: 'cis2', title: 'El lago de los cisnes · tema, frase completa (compases 1–8)', meta: 'Tchaikovsky · Op. 20, Escena (n.º 10) · reducción de Kashkin, dominio público · 4/4 · si menor',
      time: [4, 4], tempo: 60, staves: ['treble', 'bass'], key: '#2',
      tip: 'La frase entera del tema: 8 compases. Los compases 1–4 son los de la pieza anterior y los 5–8 los repiten idénticos (en la partitura el tema se repite y el compás 8 termina igual que el 4). Es la parte que va solo con melodía en la derecha; después la partitura cambia a acordes, trémolos y cambios de armadura, que no he montado. La izquierda es un acompañamiento sencillo mío. Tócala del tirón con repetición: te dará el tema reconocible.',
      rh: 'F#5h B4e C#5e D5e E5e | F#5q. D5e F#5q. D5e | F#5q. B4e D5e B4e G4e D5e | B4h B4e E5e D5e C#5e | F#5h B4e C#5e D5e E5e | F#5q. D5e F#5q. D5e | F#5q. B4e D5e B4e G4e D5e | B4h B4e E5e D5e C#5e',
      lh: 'B2+F#3w | B2+F#3w | G2+D3w | E2+B2h F#2+C#3h | B2+F#3w | B2+F#3w | G2+D3w | E2+B2h F#2+C#3h',
      fing: { rh: '5 1 2 3 4 | 5 3 5 3 | 5 3 5 3 1 5 | 1 1 4 3 2 | 5 1 2 3 4 | 5 3 5 3 | 5 3 5 3 1 5 | 1 1 4 3 2' },
      ftip: 'La misma digitación de los compases 1–4, repetida: posición de Si (pulgar en Si, meñique en Fa♯), desplazamiento a posición de Sol en el compás 3 y vuelta a Si en el 4. Digitación orientativa.'
    },
    {
      id: 'clair1', title: 'Clair de Lune · compases 1–16', meta: 'Debussy · Suite bergamasque · 9/8 · re bemol mayor',
      time: [9, 8], tempo: 40, staves: ['treble', 'bass'], key: 'b5',
      tip: 'Partitura completa con acordes, ligaduras y varias voces por mano (Mutopia, dominio público). Las notas más graves que tu teclado suenan una octava más arriba. El pulso es la negra con puntillo: tres corcheas.',
      rh: 'rq F5+Ab5h Db5+F5q.~ | Db5+F5e C5+Eb5e Db5+F5e C5+Eb5h.~ | C5+Eb5e Bb4+Db5e C5+Eb5e Db5e. F5q. Db5e.~ | Db5e xq Ab4h. | Gb4h. Ab4e Bb4e Ab4e~ | Ab4e Gb4e Ab4e Gb4q. F4q.~ | F4e F4e Gb4e F4e Bb4e F4e Eb4e F4e Eb4e~ | Eb4e Db4e Eb4e Db4q. xq. | xh. xq. | xe Gb4+Bb4w | xe Db4+Db5e Eb4+Eb5e Ab4+Db5+Ab5q. F5q.~ | F5e Eb5e F5e Eb5q. Db5q.~ | Db5e Ab4q F5h. | F5e Eb5e F5e Eb5e. Db5q. xe. | re. F5+Bb5+F6q~ F5+Bb5+F6s Eb5+Bb5+Eb6e Eb5+Bb5+Eb6e Eb5+Bb5+Eb6e Db5+Bb5+Db6e Db5+Bb5+Db6e | Db5+Bb5+Db6e C5+Gb5+Bb5+C6e C5+Gb5+Bb5+C6e C5+Gb5+Bb5+C6e. Db5+Bb5+Db6e. Bb4+Gb5+Bb5q.',
      rh2: 'xh. xq. | xh. xq. | xq. Bb4h.~ | Bb4e Ab4+C5e Bb4+Db5e C5h.~ | C5e Bb4e C5e Bb4e Eb5e Bb4e Gb4q. | Eb4h. Eb4q. | Db4w~ Db4e | Bb3h. Ab3+C4q. | xe F3+Ab3q F5+Ab5q. Db5+F5q.~ | Db5+F5e Eb5e F5e Eb5h.~ | Eb5e Ab4q xq. F4+Db5q. | xe Gb4+Bb4w | xe Db4+Db5e Eb4+Eb5e Bb4+Bb5e. Ab4+Ab5q. F4e. | xe F4+Bb4w | xh. xq. | xh. xq.',
      lh: 'xh. xq. | xh. xq. | xh. xq. | xh. xq. | xh. xq. | xh. xq. | Ab3h. Gb3q. | F3+Ab3h. Gb3q. | Db2e xw | Gb2h. xq. | xh. xq. | xe Gb3+Bb3+Db4w | xe F3+B3q B3+Db4+F4h xq | xe Eb4q.~ Eb4s Db4h~ Db4s | xe. F4+Gb4+Bb4q~ F4+Gb4+Bb4s Eb4+Gb4+Bb4e Eb4+Gb4+Bb4e Eb4+Gb4+Bb4e Db4+Gb4+Bb4e Db4+Gb4+Bb4e | Db4+Gb4+Bb4e C4+Gb4+Bb4e C4+Gb4+Bb4e C4+Gb4+Bb4e. Db4+Gb4+Bb4e. Bb3+Db4+Gb4q.',
      lh2: 'xh. xq. | xh. xq. | xh. xq. | xh. xq. | xh. xq. | xh. xq. | xh. xq. | xh. xq. | xh. xq. | xe Gb3+Bb3+Db4w | xe F3+Ab3q Db4+F4q. Ab3+Db4q. | Gb2h. xq. | xh. xq. | xe F3+Bb3w | xh. xq. | xh. xq.',
      lh3: 'xe F4+Ab4w | Gb4+A4w~ Gb4+A4e | F4+Ab4w~ F4+Ab4e | Eb4+Gb4w~ Eb4+Gb4e | Db4+Eb4h. C4+Eb4q. | Bb3+Db4h. A3+C4q. | Bb3w~ Bb3e | xh. Eb3e. Ab2e.~ | Ab2e xe F4+Ab4h.~ F4+Ab4e | Db3w~ Db3e | F2+Db3h. xq. | Db3w~ Db3e | Ab2w~ Ab2e | Bb2h. xq. | Eb2+Eb2h. xq. | xh. xq.'
    },
    {
      id: 'clair2', title: 'Clair de Lune · compases 17–36', meta: 'Debussy · Suite bergamasque · 9/8 · re bemol mayor',
      time: [9, 8], tempo: 40, staves: ['treble', 'bass'], key: 'b5',
      tip: 'Sigue la partitura completa. Cuando una mano lleva dos voces, la de arriba tiene el rabillo hacia arriba y la de abajo hacia abajo.',
      rh: 're. F5+Bb5+F6q~ F5+Bb5+F6s Gb5+Bb5+Gb6e F5+Bb5+F6e Eb5+Bb5+Eb6e F5+Bb5+F6e Eb5+Bb5+Eb6e | Db5+Bb5+Db6e Eb5+Bb5+Eb6e Db5+Bb5+Db6e Bb5+C6e Eb6s Db5+Bb5+Db6e. Bb4+Gb5+Bb5q.~ | Bb4+Gb5+Bb5e. Gb4+Gb5e. Ab4+Eb5+Ab5e. C5+C6e. Bb4+Gb5+Bb5e. Gb4+Gb5e. | re Gb4+C5+Eb5+Gb5e Gb4+C5+Eb5+Gb5e Gb4+C5+Eb5+Gb5e Gb4+C5+Eb5+Gb5e Ab4+C5+Eb5+Ab5e Gb4+C5+Eb5+Gb5q. | re. Gb4+Gb5e. Ab4+Ab5e. Db5+Db6e. Bb4+Bb5e. Gb4e. | xh. xq. | re. Bb4+Db5h~ Bb4+Db5s Gb5+Bb5q. | re Bb4+Gb5+Bb5e Bb4+Gb5+Bb5e Bb4+Gb5+Bb5e Bb4+Gb5+Bb5e C5+Ab5+C6e Bb4+Gb5+Bb5e Db5+Bb5+Db6e Eb5+Bb5+Eb6e | Ab5+Db6+Ab6h. Ab5+Db6+Ab6q. | Ab5+Db6+Ab6h. Ab4+Eb5+Ab5q. | F4+Ab4h. Ab4+B4q Db5e | xq Ab3s Db4s xe. Ab3s C4s xq B3s xs E4s | xh. xq. | xh F4e Db4e Db4e. Bb3e. | xq C4s Gb4s xq Db4s Gb4s xq Ab4s F4s | Bb4h. C5q F5e | Gb5h~ Gb5s F5e. D5e. Eb5e. | Bb5h. Ab5q. | F5+Ab5h. Ab5+B5q Db6e | xq Ab4s Db5s xq C5s xq B4s xs E5s',
      rh2: 'xh. xq. | xh. xq. | xh. xq. | xh. xq. | xe. Db5q. xe. Gb5q. | xe Gb4+Bb4+Eb5+Gb5e Gb4+Bb4+Eb5+Gb5e Gb4+Bb4+Eb5+Gb5e Gb4+Bb4+Eb5+Gb5e Ab4+C5+F5+Ab5e Gb4+Bb4+Eb5+Gb5q. | xe. Gb4+Gb5e. Ab4+Ab5e. Eb5+Eb6e. Db5+Db6e. Bb4e. | xh. xq. | xh. xq. | xh. xq. | xq Ab3s Db4s xe. Ab3s C4s xq B3s E4s Ab4s | F4+Ab4h. Ab4+B4q Ab4e | F4+Db5q Ab4+Eb5e Db5+F5q. F4+Db5q Db5+F5e | Eb5+G5e Db5+F5e Bb4+Db5e Bb4+Db5q. xq. | Bb4h. C5q F5e | xq C4s Gb4s xq Db4s Gb4s xq Ab4s F4s | xq. xs Gb4s Bb4s xs Gb4s Bb4s xs Gb4s Bb4s xs Gb4s Bb4s | xe. Bb4s Gb5s xq Bb4s Gb5s xq C5s E5s xs | xq Ab4s Db5s xq C5s xq B4s E5s Ab5s | F5+Ab5h. Ab5+B5q Ab5e',
      lh: 'xe. F4+Gb4+Bb4q~ F4+Gb4+Bb4s Gb4+Bb4+Eb5e F4+Gb4+Bb4e Eb4+Gb4+Bb4e F4+Gb4+Bb4e Eb4+Gb4+Bb4e | Db4+Gb4+Bb4e Eb4+Gb4+Bb4e Db4+Gb4+Bb4e C4+Gb4+Bb4e. Db4+Gb4+Bb4e. Bb3+Eb4+Gb4q. | xe. Gb3e. C4+Eb4q. Eb4+Gb4q. | xh. xq. | xe. Gb3e. Ab3e. xe. Bb3e. Gb3e. | xe Gb3+Bb3+Eb4e Gb3+Bb3+Eb4e Gb3+Bb3+Eb4e Gb3+Bb3+Eb4e Ab3+C4+F4e Gb3+Bb3+Eb4q. | xe. Bb3+Db4h~ Bb3+Db4s Db4e. Bb3e. | xe Bb3+Db4+Gb4e Bb3+Db4+Gb4e Bb3+Db4+Gb4e Bb3+Db4+Gb4e C4+Eb4+Ab4e Bb3+Db4+Gb4e Db4+Gb4+Bb4e Eb4+Gb4+Bb4e | F4+Ab4+Db5+F5h. E4+Ab4+Bb4+Db5+E5q. | Eb4+Gb4+Ab4+Db5+Eb5h. Ab3+Eb4+Gb4+C5q. | Db2q. F2q. Ab2q. | Db2q. F2q. Ab2q. | Db2s Ab2s Db3s F3s Ab3s Db4s F4s Ab4s F4s Db4s Ab3s F3s Ab3s F3s Db3s Ab2s Db3s Ab2s | Eb2s Bb2s Eb3s G3s Bb3s Eb4s G4e xh xe | xs Eb3s Gb3s Bb3s xe. Db3s Gb3s Bb3s xe. C3s F3s Ab3s C4e | xs Eb3s Gb3s Bb3s xe. Db3s Gb3s Bb3s xe. C3s F3s Ab3s C4e | xs Bb2s Eb3s Gb3s Bb3s Eb4s Gb4e. F4e. D4e. Eb4e. | D4q. Eb4q. C4s E4s Ab4s xe. | xs Ab3s Db4s F4s xe F3q. B3s E4s Ab4s xe. | xs Ab3s Db4s F4s xe F3q. B3s E4s Ab4s xe.',
      lh2: 'xh. xq. | xh. xq. | xq. Ab3e. xe. Bb3e. Gb3e. | xe Gb3+C4+Eb4e Gb3+C4+Eb4e Gb3+C4+Eb4e Gb3+C4+Eb4e Ab3+C4+Eb4e Gb3+C4+Eb4q. | xe. Bb3+Db4q. Db4e. Db4+Gb4q. | xh. xq. | xe. Gb3e. Ab3e. Eb4e. Gb4+Bb4q. | xh. xq. | xh. xq. | xh. xq. | xh. xq. | xh. xq. | xh. xq. | xh. xq. | xh. xq. | xh. xq. | xh. xq. | xh. xq. | xh. xq. | xh. xq.',
      lh3: 'Eb2+Eb2+Bb2h. xq. | xh. xq. | Ab2+Ab2h. xq. | A2+A2h. xq. | Bb2+Bb2h. xq. | Ab2+Ab2h. xq. | Db2+Db3h. xq. | Eb2+Eb3h. xq. | xh. xq. | xh. xq. | xs Ab2s Db3s F3s xe. C3s F3s xq E3s Ab3s xe. | xs Ab2s Db3s F3s xe. C3s F3s xq E3s Ab3s xe. | xh. xq. | xq. xs Eb4s Bb3s G3s Eb3s Bb2s Eb2s Bb2s Eb3s G3s Eb3s Bb2s | Ab2q. Gb2q. F2q. | Ab2q. Gb2q. F2q. | Eb2q. xh. | xs Gb4s Bb4s xq Gb4s Bb4s xe. Ab3q. | Db3q. Ab3s C4s F4s Ab4s xe Ab3q. | Db3q. Ab3s C4s F4s Ab4s xe Ab3q.'
    },
    {
      id: 'clair3', title: 'Clair de Lune · compases 37–42', meta: 'Debussy · Suite bergamasque · 9/8 · do sostenido menor',
      time: [9, 8], tempo: 40, staves: ['treble', 'bass'], key: '#4',
      tip: 'Sigue la partitura completa. Cuando una mano lleva dos voces, la de arriba tiene el rabillo hacia arriba y la de abajo hacia abajo.',
      rh: 'xe. C#5s xs E5s xe. E5s xs G#5s xe. G#5s xs B5s | xe. G#5s C#6s A5s xe. F#5s C#6s A5s xe. F#5s C#6s A5s | xe. F#5s C#6s A5s xe. F#5s C#6s A5s xq C#6s C#5s | F#5h. A5q C#6e | C#6+E6e B5+D#6e A5+C#6e G#5+B5e. F#5+A5q~ F#5+A5s E5+G#5e D#5+F#5e | C#5+E5e B4+D#5e A4+C#5e G#4+B4e F#4+A4e E4+G#4q D#4+F#4e C#4+E4e',
      rh2: 'C#6q G#5e E6q C#6e G#6q E6e | G#6q. F#6h. | F#6h. A6q C#6e | xe. F#4s C#5s A4s xe. F#4s C#5s A4s xq E5s A5s | xh. xq. | xh. A3q.',
      lh: 'B3q. E4s G#4s B4s C#5e. G#4s B4s C#5s E5e. | xs A4s C#5s xq A4s C#5s xe. F4q. | F#4s A4s C#5s xe. D#4q. E4s A4s C#5s E5s xe | xs D#4s F#4s xq C#4s E4s xq C#4s E4s A4s xe | xs C#4s E4s F#4s A4s C#5s E5s F#5s E5s C#5s A4s F#4s E4s F#4s E4s C#4s A3s xs | xh. xq.',
      lh2: 'C#4s E4s G#4s B4e. C#4q. E4q. | G#4q. F#4q. F#4s A4s C#5s xe. | E4q. F#4s A4s C#5s xe. C#4q. | B3q. A3q. G#3q. | F#3w~ F#3e | F#2s C#3s E3s F#3s A3s C#4s E4s C#4s A3s F#3s E3s C#3s F#2s C#3s F#2s C#3s F#2s C#3s'
    },
    {
      id: 'clair4', title: 'Clair de Lune · compases 43–58', meta: 'Debussy · Suite bergamasque · 9/8 · re bemol mayor',
      time: [9, 8], tempo: 40, staves: ['treble', 'bass'], key: 'b5',
      tip: 'Sigue la partitura completa. Cuando una mano lleva dos voces, la de arriba tiene el rabillo hacia arriba y la de abajo hacia abajo.',
      rh: 'Db4+Eb4h. Eb4+Gb4q Eb4+Gb4+Bb4e | Gb3q Ab3e Bb3q xe C4q. | Db4e xq Db4e Bb3e Db4e Bb3e C4e Eb4e | xq. Db4e Bb3e Db4e Bb3e C4e Eb4e | xs Eb4s Gb4s Bb4s Gb4s Eb4s xs Eb4s Gb4s Bb4s Gb4s Eb4s xq C5s Eb5s | Eb5h. Gb5q Bb5e | Eb6w~ Eb6e~ | Eb6q. Db6q. Eb6q. | rq. F6+Ab6q. F6q.~ | F6e C6+Eb6e Db6+F6e C6+Eb6h.~ | C6+Eb6e Bb5+Db6e C6+Eb6e Db6e. Db6+F6q. Db6e.~ | Db6e xw | xq. Gb5q. Ab5e Bb5e Ab5e~ | Ab5e xh xe A4q. | xq. Db5q. Eb5e F5e Eb5e~ | Eb5e xw',
      rh2: 'Gb3q Ab3e Bb3q xe C4q. | Db4+Eb4h. Eb4+Gb4q Gb4+Bb4e~ | Gb4+Bb4e Ab4+C5+F5e Gb4+Bb4+Eb5e Gb4+Bb4q. Gb4+Ab4q. | Db4+Gb4+Bb4e Ab4+C5+F5e Gb4+Bb4+Eb5e Gb4+Bb4q. Gb4+Ab4q. | Eb5h. Gb5q Bb5e | xs Eb4s Gb4s Bb4s Gb4s Eb4s xs Eb4s Gb4s Bb4s Gb4s Eb4s xq C5s Eb5s | xe. Eb5s Gb5s Bb5s xe. Eb5s Gb5s C6s xe. Eb5s Gb5s Bb5s | xe. Eb5s Gb5s A5s xe. Eb5s Gb5s B5s xe. Eb5s Gb5s A5s | xh. xq. | xh. xq. | xq. Bb5h.~ | Bb5e Ab5+C6e Bb5+Db6e Ab5+C6h. | xe Gb5+Bb5e Ab5+C6e Bb5e Eb6e Bb5e F5q.~ | F5e Eb5+Gb5e F5+Ab5e Eb5+Gb5q. F5q.~ | F5e Db5+F5e Eb5+Gb5e F5e Bb5e F5e Db5q. | xe Bb4+Db5e C5+Eb5e Bb4+Db5q. Ab4+C5q.',
      rh3: 'xh. xq. | xw Eb4e | xh. xq. | xh. xq. | xh. xq. | xh. xq. | xh. xq. | xh. xq. | xh. xq. | xh. xq. | xh. xq. | xh. xq. | xh. xq. | xh. xq. | xh. xq. | xh. xq.',
      lh: 'xh. xq. | xh. xq. | xh. xq. | xh. xq. | Gb3q Ab3e Bb3q xe. Eb4s Gb4s Bb4s xe | Gb3q Ab3e Bb3q xe. Eb4s Gb4s Bb4s xe | Gb4w~ Gb4e | Gb4w~ Gb4e | F4h. F4q. | F4h. F4q. | F4h. F4q. | Eb4h. Eb4q. | Db4h. C4+Eb4+F4+Ab4+C5q. | C3h. F3+C4+Eb4q. | Ab3h. Gb3+Bb3+Db4+Eb4q. | F3h. Gb3+C4q.',
      lh2: 'Ab2s Eb3s Ab2s Eb3s Ab2s Eb3s Ab2s Eb3s Ab2s Eb3s Ab2s Eb3s Ab2s Eb3s Ab2s Eb3s Ab2s Eb3s | Ab2s Eb3s Ab2s Eb3s Ab2s Eb3s Ab2s Eb3s Ab2s Eb3s Ab2s Eb3s Ab2s Eb3s Ab2s Eb3s Ab2s Eb3s | Ab2s Eb2s Ab2s Eb3s Ab2s Eb3s Ab3s Eb3s Ab3s Eb4s Ab3s Eb3s Ab3s Eb3s Ab2s Eb3s Ab2s Eb2s | Ab2s Eb2s Ab2s Eb3s Ab2s Eb3s Ab3s Eb3s Ab3s Eb4s Ab3s Eb3s Ab3s Eb3s Ab3s Eb3s Ab3s Eb3s | Db4h. C4q. | Db4h. C4q. | xs Bb4s Db5s xq Bb4s Db5s xq Bb4s Db5s xe. | xs A4s Db5s xq A4s Db5s xq A4s Db5s xe. | xs Ab4s C5s F5s Ab5s C6s xh. | xs A4s C5s Eb5s F5s A5s xh. | xs Ab4s Bb4s Db5s F5s Ab5s xh. | xs Gb4s Ab4s C5s Eb5s Gb5s xh. | xs Eb4s Gb4s Bb4s Db5s Eb5s xh. | xs Gb3s Bb3s C4s Eb4s Gb4s Bb4q. xq. | xs Bb3s Db4s F4s Ab4s Bb4s xh. | xs Ab3s Bb3s Db4s F4s Ab4s xq. Eb3e. Ab2e.'
    },
    {
      id: 'clair5', title: 'Clair de Lune · compases 59–72', meta: 'Debussy · Suite bergamasque · 9/8 · re bemol mayor',
      time: [9, 8], tempo: 40, staves: ['treble', 'bass'], key: 'b5',
      tip: 'Sigue la partitura completa. Cuando una mano lleva dos voces, la de arriba tiene el rabillo hacia arriba y la de abajo hacia abajo.',
      rh: 'xq. F5+Ab5q. Db5+F5q.~ | Db5+F5e Eb5e F5e Eb5h.~ | Eb5e Ab4q xq. F4+Db5q. | xe F4+Bb4w | re Db4e Eb4e Db4+F4+Bb4q. Ab3+Db4+F4q. | re Gb4e Ab4e Gb4+Bb4+Db5q. Db4+Gb4+Bb4q. | re Bb4e C5e Ab4+C5+F5q. xq. | xh. xq. | xh. xq. | xh. xq. | xq. Ab5h. | Ab5h. xq. | xh. xq. | xh. xq.',
      rh2: 'xe F3+Ab3q xh. | xe Gb4+Bb4w | xe Db4+Db5e Eb4+Eb5e Ab4+F5+Ab5q. F5q.~ | F5e Eb5e F5e Eb5q. Db5q. | xe Ab3q xh. | xe Bb3+Db4q xh. | xe C4+Gb4q xq. C4+Gb4+Ab4q. | xq Ab3s Db4s xe. Ab3s C4s F4s xq Ab3s Db4s | xe. Ab3s C4s F4s Ab4+B4q. E4+Db5q. | xq Ab4s Db5s xe. Ab4s C5s F5s xq Ab4s Db5s | xe. Ab4s C5s F5s B5q. Db6q. | B5q. Db6q. E6q. | F6+Ab6w~ F6+Ab6e | Ab5+Db6+F6+Ab6h. xq.',
      lh: 'xq F4+Ab4h.~ F4+Ab4e | Gb2h. xq. | xq. B3h. | xe F3+Bb3w | xh. xq. | xh. xq. | xe. Eb3e. Ab5q. xq. | xs Ab2s Db3s F3s xe. C3s F3s xq Ab2s Db3s F3s xe | xs C3s F3s xq E3s Ab3s B3s E4s Gb4s Ab4q. | xs Ab3s Db4s F4s xe. C4s F4s xq Ab3s Db4s F4s xe | xs C4s F4s xq B3s E4s Ab4s B4s E5q.~ E5s | xs B3s E4s Ab4s B4s E5q.~ E5s xq. | xs Ab2s Db3s F3s Ab3s Db4s F4e Ab4e Db5e F5e Ab5e Db6e | Db4+Ab4+Db5+F5h. rq.',
      lh2: 'xh. xq. | xe Gb3+Bb3+Db4w | xe F3+Ab3q Db4+F4q. Db4q. | xe Eb4h~ Eb4e Db4q. | xh. xq. | xh. xq. | xh. xq. | xh. xq. | xh. xq. | xh. xq. | xh. xq. | xh. xq. | xh. xq. | xh. xq.',
      lh3: 'Db2+Ab2e xq B3h. | Db3w~ Db3e | Ab2h. xq. | Bb2h. xq. | F2w~ F2e | Eb2q. Eb3q. Eb4q. | Ab2h. Ab3q. | Db2q. F2q. Db2q. | F2q. Ab2h. | Db3q. F3q. Db3q. | F3q. Ab3h. | Ab3h. Ab2q. | Db2h. xq. | xh. xq.'
    }
  ];

  /* Etapas de la hoja de ruta. Cada pieza pertenece a una etapa (STAGE_OF). Las etapas sin piezas aparecen punteadas, con su motivo en PENDING. */
  var ETAPAS = [
    { n: 1, name: 'Canon en Do' }, { n: 2, name: 'Leer partitura' }, { n: 3, name: 'Teclas negras' },
    { n: 4, name: 'Canon en Re' }, { n: 5, name: 'Cisnes' }, { n: 6, name: 'Séptimas' },
    { n: 7, name: 'Gymnopédie' }, { n: 8, name: 'Por una cabeza' }, { n: 9, name: 'Clair de Lune' }, { n: 10, name: 'Extras' }
  ];
  var ETAPA_DE = {
    oda: 1, canon: 1, canon2: 1, canon3: 1,
    docentral: 2, sol: 2, fa: 2, faq: 2, solq: 2, lec1: 2, lec2: 2, lec3: 2,
    'esc-sol': 3, 'esc-fa': 3, 'esc-re': 3,
    canonre1: 4, canonre2: 4, canonre3: 4,
    sept1: 6, sept2: 6,
    lago1: 5, danse1: 5, danse2: 5, danse3: 5,
    sat1: 7, sat2: 7, sat3: 7, sat4: 7, sat5: 7,
    viv1: 10, viv2: 10, viv3: 10, cis1: 5, cis2: 5,
    prep1: 10, prep2: 10, prep3: 10, hand1: 10, hand2: 10,
    clair1: 9, clair2: 9, clair3: 9, clair4: 9, clair5: 9
  };
  var PENDIENTES = {
    8: 'Por una cabeza puede estar protegida según el país, así que no se transcribe aquí. Usa una partitura simplificada de una fuente legal y Claude te guía por secciones, ritmo y digitación.'
  };
  PIEZAS.forEach(function (p) { p.stage = ETAPA_DE[p.id]; });
  Estudio.Piezas = { lista: PIEZAS, etapas: ETAPAS, pendientes: PENDIENTES };
})(typeof window !== 'undefined' ? window : globalThis);
