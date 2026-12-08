# Mástil Lab · Elevador de mástil

Diseñador paramétrico 3D de un andamio elevador móvil por **Luis Viera, ingeniero mecánico de Ecuador**.  
Modifica el mástil, sigue el cable desde el tambor hasta la plataforma y observa el recorrido en movimiento.  
Compara cómo cada decisión afecta la masa de acero, la tensión de los cables, la potencia y el equilibrio al vuelco.

![Vista de escritorio del diseñador con la torre Rev J, los parámetros y las estimaciones de ingeniería](docs/captura-escritorio.png)

## Abrir la demo

**Para ver la demo, abre `index.html` con doble clic en Chrome.** El modelo, los parámetros, el autodiagnóstico y las exportaciones funcionan desde el disco. Conserva la carpeta `src/` junto a `index.html`.

**Para servirla en una red local o editar los módulos**, inicia un servidor estático desde la raíz del repositorio y abre [localhost en el puerto 8000](http://localhost:8000).

```sh
python3 -m http.server 8000
```

Si tu instalación usa `python` para Python 3, ejecuta `python -m http.server 8000`. Desde un celular en la misma red, abre `http://IP-DEL-EQUIPO:8000`. La demo requiere un navegador moderno con WebGL 2, módulos ES e import maps. Three.js, sus complementos y las fuentes se sirven desde el proyecto. En HTTP se cargan los módulos ES mediante el mapa de importaciones. En `file://` el navegador carga un paquete clásico generado a partir del mismo código para resolver las restricciones de origen de los módulos locales.

## Explorar el elevador

- La primera vista abre **Rev J (Qwen verificado)** en isométrica, con el izaje en marcha y las estimaciones visibles. El nombre del preset conserva el de la revisión del prototipo.
- Arrastra con el botón principal para orbitar, usa la rueda para acercarte y el botón secundario para desplazar la vista. En una pantalla táctil, usa un dedo para girar y dos para desplazar o acercar. Puedes elegir frente, lateral o planta y volver a encuadrar.
- Pausa el izaje y arrastra el control de recorrido. Observa la plataforma, las poleas y la longitud de cada tramo de cable. Abre el detalle de la polea de cabeza para examinar la garganta. Las etiquetas y la rejilla se pueden ocultar.
- Abre los grupos de **Parámetros** para modificar la torre. En el celular, el botón del mismo nombre abre un panel inferior. Los presets **Estilo video** y **Torre compacta** permiten comparar estructuras grises y azules con la configuración roja inicial. El preset de video incluye figuras humanas como referencia de escala. Su peso se introduce dentro de la carga útil.
- Abre **Materiales** para revisar las cantidades y la masa por componente. **Ver cálculo** reúne las expresiones, sus hipótesis y los resultados. **Autodiagnóstico** muestra las comprobaciones del modelo activo.
- **Exportar** descarga los parámetros en JSON, la lista de materiales en CSV o el elevador en GLB en su posición actual. **Importar** restaura una configuración JSON y valida rangos y holguras antes de aplicarla.

[Ver captura de la interfaz móvil](docs/captura-movil.png)

## Parámetros de la revisión J

| Grupo | Valores iniciales |
| --- | --- |
| Geometría del mástil | 10 m de altura, cinco módulos de 2 m. Si la altura solicitada deja un resto, el último tramo se acorta. |
| Perfil y arriostramiento | Tubo cuadrado de 80 × 80 × 5 mm, arriostramiento en X. También admite K con placa nodal, diagonal simple y estructura sin diagonales. |
| Base y apoyos | Planta de 1200 × 1500 mm, ruedas de Ø 150 mm, cuatro estabilizadores con 450 mm de extensión. |
| Plataforma y carga | Piso de 1100 × 900 mm, baranda de 1100 mm y carga útil de cálculo de 250 kg. |
| Cables y poleas | Cuatro cables de Ø 8 mm, recorrido directo 1:1. El reenvío 2:1 añade una polea móvil por cable. |
| Motor y winche | 2,2 kW instalados, tambor efectivo de Ø 160 mm, motor a 1450 rpm, reducción 120:1 y rendimiento global de 0,80. |
| Acabado | Esmalte rojo. El color de la estructura es editable. |

Las alturas del mástil y sus módulos se editan en metros. Las dimensiones de los componentes se indican en milímetros. La altura que acompaña al control de izaje corresponde al piso de la plataforma respecto al suelo, con los topes y la cabecera descontados del recorrido.

## Estimaciones preliminares de ingeniería

**El modelo requiere validación por un profesional antes de fabricar el equipo o utilizarlo para elevar personas.** Las cargas indicadas son hipótesis de estudio. La capacidad de trabajo admisible requiere el dimensionamiento del equipo completo y condiciones de servicio definidas.

### Cable y accionamiento

Sea `m = m₀ + Q` la masa elevada en kg, donde `m₀` es la masa móvil y `Q` la carga útil total, incluidas las personas. Se suponen reparto uniforme, poleas ideales, gravedad `g = 9,81 m/s²` y factor dinámico ilustrativo `φ = 1,15`.

| Magnitud | Expresión y unidades |
| --- | --- |
| Tensión por cable | `T = φ m g / (n r)` en N. `n` es el número de cables y `r` el número de ramales portantes de cada cable. |
| Fuerza de rotura estimada | `Fᵣ ≈ 34,8 (d / 8)²` en kN con `d` en mm. |
| Factor de seguridad del cable | `FS = Fᵣ / T`, con ambas fuerzas en la misma unidad. |
| Revoluciones del tambor | `nₜ = nₘ / i` en rpm, con `i` como relación de reducción. |
| Velocidad de izaje | `v = π D nₜ / (60 r)` en m/s, con diámetro efectivo `D` en m. |
| Potencia requerida | `P = φ m g v / η` en W. `η` representa el rendimiento global del accionamiento. |
| Par ideal del tambor | `Mₜ = n T D / 2` en N·m con `T` en N. |

La referencia de 34,8 kN corresponde a un cable 6×19M-FC de Ø 8 mm y grado 1770 MPa. La extrapolación cuadrática supone construcción similar. Para un cable real se necesitan los datos de su fabricante, del terminal y del estado de servicio. El accionamiento supone una capa de cable a diámetro efectivo constante. [Ficha de PFEIFER para cable 6×19M-FC](https://www.pfeifer.info/en/products-services/products/ropes-and-rope-accessories/unassembled-ropes/unassembled-round-strand-ropes/standard-round-strand-ropes/6x19m-fc.html)

### Masa y lista de materiales

Se usa `mₐ = ρ ΣV` con densidad de acero de 7850 kg/m³. Para un tubo cuadrado de lado `b`, pared `t` y longitud de corte `L`, el volumen es `[b² − (b − 2t)²] L`. Los perfiles, pletinas, chapas y redondos se contabilizan a partir de sus dimensiones modeladas. La masa móvil añade 8 kg estimados para rodillos y fijaciones.

Cada fila de la lista de materiales (BOM) muestra cantidades y totales por componente. Los equipos comerciales figuran por unidades y su masa queda pendiente de una referencia comercial. La longitud de cable corresponde al tendido con el piso en su cota inferior. Las vueltas de reserva del tambor, los terminales y las mermas se calculan al especificar el suministro.

### Equilibrio al vuelco

Se supone un piso horizontal, rígido y apoyos en contacto. La semianchura `b` es la menor de las dos semidistancias a los apoyos efectivos. El cálculo considera el estado de los estabilizadores y la cota más alta que puede alcanzar el piso.

- **Momento estabilizante**. `Mₑ = (mₐ + Q) g b`. Se cuenta la masa de acero de la BOM y la carga útil. El peso propio se considera centrado.
- **Viento**. `F = ½ ρₐ Cᴅ u² A` con `ρₐ = 1,225 kg/m³`, `Cᴅ = 1,3` y `u = 10 m/s`. Para la torre se adopta una ocupación frontal del 22 % de su alzado mayor, con resultante a media altura. Para plataforma y carga se adoptan 1,50 m² con resultante 0,65 m sobre el piso. [Ecuación de resistencia aerodinámica, NASA Glenn](https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/drag-equation/)
- **Momento volcante**. `Mᵥ = Fₜ zₜ + Fₚ zₚ + Q g e`. Los dos primeros términos corresponden a las fuerzas de viento de la torre y la plataforma con sus respectivos brazos respecto al suelo. La carga útil tiene una excentricidad supuesta `e = 0,20 m`.
- **Cociente de momentos**. `R = Mₑ / Mᵥ`. En este único caso de carga, un valor inferior a 1 indica que el momento volcante supera al estabilizante. El valor 1 representa el equilibrio límite de este esquema idealizado.

### Límites del modelo

La torre se representa con altura de montaje fija y plataforma guiada móvil. El visor representa el cable con 2,2 veces su diámetro para que el tendido sea legible a escala de conjunto. El cálculo usa el diámetro nominal. Este estudio omite pandeo, deformación, fatiga, reparto desigual de carga, maniobras de emergencia y ráfagas. Soldaduras, uniones, frenos, dispositivos anticaída, capacidad del suelo, ruedas, poleas y accionamiento requieren verificaciones específicas. El GLB conserva la geometría de visualización y sirve para revisión espacial. Las dimensiones de fabricación, tolerancias, anclajes y especificaciones de compra necesitan planos y cálculos propios.

## Autodiagnóstico y verificación

`window.runQA()` devuelve `{ passed, results }`. Cada resultado incluye `name`, `passed` y `detail`. El autodiagnóstico comprueba dimensiones, longitudes y duplicación de perfiles, intersecciones entre todos los perfiles tubulares modelados, contacto de cables con poleas, variación de longitud al 0, 50 y 100 % de carrera, balance de acero, valores finitos y coherencia entre par y potencia. La posición de la plataforma se restaura después del ensayo.

Para reproducir las pruebas del navegador, usa Node.js 20 o superior desde la raíz.

```sh
npm ci
npm run build:file
npm test
```

El script aprovecha Chrome en `/usr/bin/google-chrome` si está disponible. Puedes indicar otra instalación con `CHROME_PATH`. Si usas el Chromium de Playwright, instálalo con `npx playwright install chromium` después de `npm ci`.

Tras editar JavaScript, `npm run build:file` actualiza el paquete de doble clic. Los cambios en los módulos servidos por HTTP son inmediatos.

La prueba levanta un servidor local efímero, carga la demo a **1440 × 900** y **390 × 844**, llama a `runQA()` y comprueba errores de consola, de página y de carga. También ejercita la animación, las vistas, la importación JSON, los tres formatos de exportación y la órbita táctil. Regenera las dos capturas PNG de `docs/` y comprueba la carga directa desde disco.

## Cómo se construyó

Luis Viera desarrolló el concepto a través de dos series de prototipos Qwen. Los ocho archivos `elevador_v1…v8` culminan en la Rev J y su rutina de autodiagnóstico. Los siete `diseno_artefacto_v1…v7` exploran la representación tridimensional del mástil telescópico, el recorrido del cable, el motor y la estabilidad. Los quince HTML originales están disponibles en [versiones-qwen/](versiones-qwen/).

Con ayuda de IA —Codex— los prototipos evolucionaron hasta esta herramienta de ingeniería modular. El modelo y la BOM comparten las dimensiones de las piezas, los cables actualizan su recorrido con la posición del piso y los controles permiten reproducir una configuración mediante un archivo JSON. Los fotogramas de referencia orientaron la construcción de la torre, el chasis, los apoyos y la plataforma. Las capturas del proyecto proceden de su propio visor 3D.

## Estructura del repositorio

| Ruta | Contenido |
| --- | --- |
| `index.html` | Entrada estática, interfaz en español y mapa de importaciones. |
| `src/main.js`, `src/ui.js`, `src/styles.css` | Ciclo de interacción, controles, resultados y diseño adaptable. |
| `src/params.js` | Presets, campos y validación dimensional. |
| `src/model/` | Piezas, estructura, cinemática del elevador y mediciones de materiales. |
| `src/viewer.js`, `src/annotations.js`, `src/detail.js` | Escena Three.js, cámaras, navegación, cotas y detalle ampliado de la polea. |
| `src/calc.js`, `src/qa.js`, `src/export.js` | Cálculos, autodiagnóstico e intercambio de archivos. |
| `src/vendor/`, `src/fonts/` | Three.js r180, OrbitControls, GLTFExporter, tipografías locales y licencias. |
| `scripts/build-file.mjs`, `src/offline/` | Generador y paquete clásico para abrir la aplicación desde disco. |
| `tests/verify.mjs`, `docs/` | Pruebas de navegador y capturas de escritorio y móvil. |
| `versiones-qwen/` | Historial de los prototipos fuente. |

## Créditos y licencia

**Luis Viera · Ingeniero mecánico · Ecuador**. Concepto, dirección mecánica y autoría del proyecto. Desarrollo asistido por Qwen y Codex.

Copyright 2026 Luis Viera. El código del proyecto se distribuye bajo la [licencia MIT](LICENSE). Three.js y sus complementos conservan su [licencia MIT](src/vendor/THREE-LICENSE.txt). Las fuentes locales mantienen sus licencias SIL Open Font License 1.1. [Geist](src/fonts/Geist-OFL.txt) · [IBM Plex Mono](src/fonts/IBMPlexMono-OFL.txt)
