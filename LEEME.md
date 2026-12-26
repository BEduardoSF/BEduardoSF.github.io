# Estudio de piano (fase 1)

En el ordenador, abre `index.html` en Chrome o Edge (doble clic). En la tableta se usa publicada con https (GitHub Pages), en horizontal y con el teclado conectado por USB.
Para entrar hay que tocar la secuencia secreta y esperar un momento; el dispositivo lo recuerda.
Pulsa «Conectar teclado», elige la pieza y graba. Al terminar copia el resumen y pégalo en el chat.

## Instalar en la tableta
En Chrome, menú ⋮ → «Instalar app» (o «Añadir a pantalla de inicio»). Se abre a pantalla completa y en horizontal; sigue necesitando internet.
`manifest.webmanifest` e `iconos/` son los archivos de la instalación.

## Cómo está organizado
Cada archivo tiene una sola responsabilidad. Todo cuelga del objeto global `Estudio` (scripts normales, para que funcione desde `file://`).

| Archivo | Qué hace | Funciones principales |
|---|---|---|
| `js/piezas.js` | Catálogo de piezas (solo datos) | `Estudio.Piezas.lista` |
| `js/modelo.js` | Convierte el texto de una pieza en notas, pulsos y digitación | `buildModel` |
| `js/partitura.js` | Dibuja la partitura (mismo motor que el atril) | `mount`, `show`, `setMode`, `setFing` |
| `js/evaluador.js` | Compara lo tocado con la pieza (sin DOM, probable en node) | `esperado`, `analizar`, `resumen`, `datosCrudos` |
| `js/midi.js` | Conexión con el teclado, una sola para toda la app | `conectar`, `alNota`, `alCambio` |
| `js/metronomo.js` | Clic con cuenta atrás y compensación del sonido | `iniciar`, `detener`, `latenciaMs` |
| `js/grabacion.js` | Panel de grabación y resultados | `setPieza`, `empezar`, `terminar`, `mostrar` |
| `js/app.js` | Arranque, pestañas de etapas y piezas, ajustes | `cargar`, `pintarEtapas` |
| `js/puerta.js` | Cortina de entrada por secuencia MIDI (solo guarda el hash) | `derivar`, `comprobar` |
| `js/pantalla.js` | Mantiene la pantalla encendida (Wake Lock) | `pedir` |
| `js/tactil.js` | Botones − / + para tempo y compensación | |
| `css/atril-base.css` | Estilos del atril (partitura, pestañas, botones) | |
| `css/estudio.css` | Capa propia: dos columnas y panel de grabación | |
| `css/tactil.css` | Adaptación táctil en horizontal | |
| `css/puerta.css` | Pantalla de bloqueo | |

## Añadir o corregir una pieza
Solo se toca `js/piezas.js`: se añade un objeto a la lista (mismo formato que el atril) y se le asigna etapa en `ETAPA_DE`.
La pieza sale en la partitura y se evalúa sola, sin tocar nada más.

## Cómo te pasaré los cambios
Un parche indicará siempre: archivo, función y qué línea cambiar (antes / después). Solo si el cambio toca muchas partes te enviaré el archivo entero.

## Criterio y datos
- Criterio: 3 vueltas seguidas con ≤1 fallo; con metrónomo, regularidad ≤ ±40 ms y sesgo ≤ 30 ms; sin metrónomo, tempo ≥ 95 % del objetivo. Se cambia en `Evaluador.CRITERIO` (`js/evaluador.js`).
- Positivo = detrás del clic. Las manos se separan por altura; si los registros se cruzan (Clair de Lune, Gymnopédie 13-21) se evalúa todo como una sola línea.
- Datos crudos: `RAW3 pieza=<id> tempo= metro= sub= off= mano= ; t,nota,fuerza;...` (t en ms desde el primer pulso).
