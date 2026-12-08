# Mástil Lab · Elevador de mástil

Diseñador paramétrico 3D de un andamio elevador móvil por **Luis Viera, ingeniero mecánico de Ecuador**.
Sigue los cables desde el tambor hasta el carro, detén el izaje y examina la geometría y la lista de materiales de esa configuración.
Compara cómo cambian la tensión, la reserva de potencia y el equilibrio al vuelco al variar la carga o los apoyos.

![Rev J con la torre, los controles de recorrido y los criterios de diseño](docs/captura-escritorio.png)

## Ejecutar localmente

Abre `index.html` con doble clic en Chrome y conserva `src/` a su lado. El paquete incluido permite explorar el modelo y exportar archivos sin conexión. Para editar los módulos o probar desde un teléfono en la misma red, ejecuta desde la raíz lo siguiente.

```sh
python3 -m http.server 8000
```

Abre `http://localhost:8000` en el equipo o `http://IP-DEL-EQUIPO:8000` en el teléfono. El visor usa WebGL 2. Three.js, sus complementos y las fuentes se cargan desde el proyecto.

## Rev J · configuración base

| Conjunto | Configuración |
| --- | --- |
| Mástil | Cuatro montantes de tubo cuadrado de 80 × 80 × 5 mm. Cinco módulos de 2 m con cruces en X suman 10 m. |
| Chasis | Base de 1200 × 1500 mm, ruedas de Ø 150 mm y cuatro estabilizadores desplegados de 450 mm. |
| Plataforma | Piso de 1100 × 900 mm, baranda de 1100 mm y carga útil de estudio de 250 kg. |
| Suspensión | Cuatro cables de Ø 8 mm en tiro directo 1:1. La opción 2:1 incorpora una polea móvil por cable. |
| Accionamiento | Motorreductor de 2,2 kW a 1450 rpm, reducción 120:1, rendimiento global de 0,80 y diámetro efectivo de tambor de 160 mm. |

### Resultados numéricos de Rev J

La columna histórica reproduce las hipótesis de la revisión inicial, con rodapié de 12 mm, terminal ideal, suelo horizontal y fuerza manual nula. En el modelo actual el rodapié de chapa de 2,5 mm reduce la masa móvil. Las poleas escalan con el diámetro de cable y cada salida ocupa el centro de su carril. Los momentos se evalúan con el piso en la cota máxima. El tiempo corresponde a un trayecto a velocidad física (×1).

<!-- resultados-revj -->

| Magnitud | Revisión inicial | Rev J actual |
| --- | ---: | ---: |
| Masa móvil sin carga (kg) | 122,9 | 92,3 |
| Masa de acero total (kg) | 1.048,6 | 1.020,4 |
| Tensión por cable, uniforme / uno flojo (kN) | 1,052 / — | 0,965 / 1,287 |
| Rotura de referencia / con terminal (kN) | 34,8 / 34,8 | 34,8 / 27,8 |
| FS uniforme / con un cable flojo | 33,1 / — | 28,8 / 21,6 |
| Velocidad de izaje (m/min) | 6,07 | 6,07 |
| Potencia de diseño / instalada (kW) | 0,53 / 2,20 | 0,49 / 2,20 |
| Potencia de régimen (kW) | 0,46 | 0,42 |
| Reserva sobre potencia instalada (%) | 76 | 77,8 |
| Par ideal en tambor (N·m) | 336,5 | 309,0 |
| Carrera / tiempo de trayecto a ×1 (m / s) | 8,36 / 83 | 8,36 / 82,6 |
| Brazo de apoyo mínimo (m) | 0,918 | 0,918 |
| Momento estabilizante / volcante (kN·m) | 11,70 / 3,05 | 11,44 / 5,39 |
| Relación de vuelco R | 3,84 | 2,12 |
| Esbeltez H/(2b) | ≈ 5,4 | 5,45 |
| Menor D/d de poleas activas | 12 | 20,0 |
| Vueltas de carrera por cable | ≈ 16 | 16,63 |
| Ancho ocupado / disponible por cable (mm) | — | 136,0 / 220,5 |
| Ángulo de desvío estimado (°) | — | 9,00 |

Las referencias editables de este preset son FS con un cable flojo ≥ 8, reserva de potencia ≥ 20 %, R ≥ 1,5 y D/d ≥ 18.

Quedan 2 criterios por revisar. **Ángulo de desvío** (9° · máximo 2°) y **Esbeltez H/(2 b)** (5,45 · máximo 5).

<!-- /resultados-revj -->

El ensayo con un cable flojo redistribuye la carga entre los cables restantes. La comparación permite detectar configuraciones sensibles al reparto. La dinámica de una pérdida brusca de tensión y la inclinación del carro quedan fuera de ese ensayo.

## Explorar el elevador

- En **Parámetros** puedes cambiar de preset, modificar la geometría o editar las hipótesis y los umbrales. **Estilo video** muestra pórticos deslizantes. **Torre compacta** presenta una variante modular de 4 m. Las figuras de escala se representan en la plataforma y su peso se introduce dentro de la carga útil.
- En escritorio, arrastra para orbitar, usa la rueda para acercarte y el botón secundario para desplazar la vista. En móvil, desliza sobre el visor para recorrer la página. Activa la órbita con su botón para manipular el modelo y vuelve a pulsarlo para recuperar el desplazamiento.
- Pausa el izaje o arrastra el control de recorrido. Elige ×1, ×5 o ×10 para cambiar la velocidad de reproducción. La cota indica la altura del piso desde el suelo. Las vistas de frente, lateral y planta, el encuadre y el detalle de polea ayudan a inspeccionar el recorrido. [Captura móvil](docs/captura-movil.png)
- **Integridad del modelo** comprueba la geometría. **Criterios de diseño** compara las estimaciones con referencias editables. Las tarjetas identifican el criterio que origina cada aviso. **Ver cálculo** detalla las hipótesis activas, incluida la acción del viento, y los resultados.
- **Materiales** muestra las cantidades y masas por componente. **Exportar** guarda los parámetros en JSON, la lista de materiales en CSV o el modelo en GLB en la posición visible. **Importar** valida los parámetros antes de sustituir la configuración.

## Del video vs. inferido

El montaje intercala equipos de distintos colores y mecanismos. Para el preset se tomó como referencia el equipo de los 21–22 s, con bastidor inferior rojo, pórtico móvil oscuro, dos figuras y puntales exteriores. Los planos cercanos de otros equipos permiten distinguir detalles de la misma familia.

| Elemento | Visto en el video | Interpretación en el modelo |
| --- | --- | --- |
| Mástil y movimiento | Los travesaños interiores se desplazan respecto al marco exterior (36–45 s). El piso y el pórtico superior cambian de cota durante un mismo plano (75–78 s). Hay cruces en X en el bastidor inferior de varias unidades (19–22 y 48–50 s). | Bastidor bajo y etapa deslizante que acompaña al piso. La carrera, los perfiles, el solape, las dimensiones y la unión entre piezas son hipótesis geométricas. |
| Base y apoyos | Chasis rectangular con ruedas, horquilla y pedal (17 s). Se empuja una unidad recogida (23–25 s). Se distinguen puntales con pie en otras variantes (21–22 y 84–85 s). | Ruedas en las esquinas y estabilizadores configurables. El cálculo usa la distancia modelada a los puntos de apoyo. |
| Piso, barandas y acceso | Hay pisos calados (41, 54–57 s), un piso de chapa estriada (17–18 s) y barandas con distintas configuraciones. A los 24 s se ve el frente de la plataforma. | Rejilla y barandas representativas. La maniobra, las bisagras y el enclavamiento de una puerta quedan por confirmar. La escalera exterior pertenece a la variante modular. |
| Izaje y mando | Se ven ramales verticales y terminales (54–55 s), cable en gargantas junto al chasis y una carcasa ventilada baja (61 s), dos poleas de desvío (73–74 s) y un mando en la mano (0 y 56–57 s). | Se adopta izaje por cable y winche. La ruta completa, el número de cables independientes, el aparejo, la potencia y la reducción son hipótesis editables. |
| Fachada y montaje | Hay equipos junto a edificios y también en patios despejados. Los cortes muestran un bastidor naranja plegable (2, 46, 65 y 81 s). | La conexión a fachada, los contrapesos y la secuencia de montaje del equipo rojo quedan sin identificar. Se modela una base autoportante y se evalúa su equilibrio sin crédito por amarres. |

En **Estilo video**, los 6 m corresponden al mástil extendido medido desde la bancada. Con una etapa móvil solidaria al piso, la plataforma recorre **2,15–4,40 m sobre el suelo** y conserva 0,48 m de solape al llegar arriba. El modelo representa el tramo alto del ascenso. Para reproducir el descenso casi hasta el chasis de otras tomas habría que identificar cómo se arrastra cada etapa.

Las leyendas del montaje mencionan altura, capacidad y protección anticaída. Las imágenes carecen de mediciones y ensayos que permitan usar esas afirmaciones como prestaciones del preset.

## Fórmulas y supuestos

Las expresiones siguientes proceden de la misma fuente que usa **Ver cálculo**. Los valores corresponden a Rev J y se actualizan con `npm run docs:calculo` si cambia el modelo.

<!-- formulas-revj -->

#### Tensión por cable y terminales

`T = φ (m₀ + Q) g / (n r)   ·   T₁ = φ (m₀ + Q) g / [(n − 1) r]`

m₀ es la masa móvil, Q la carga útil, n el número de cables y r los ramales portantes por cable. g = 9,81 m/s² y φ = 1,15. Con un cable flojo la carga se distribuye por igual entre los restantes. Esta hipótesis de sensibilidad omite la inclinación del carro, el impacto y la redistribución real por las guías.

#### Resistencia y factor de seguridad del cable

`Fᵣ ≈ 34,8 (d / 8)² kN   ·   FS = ηₜ Fᵣ / T   ·   FS₁ = ηₜ Fᵣ / T₁`

Diámetro d en mm. Punto de catálogo PFEIFER 6×19M-FC, grado 1770 MPa. La eficiencia supuesta de terminal ηₜ es 0,8. Se compara FS₁ con la referencia editable 8. La extrapolación presupone la misma construcción de cable. [Ficha PFEIFER](https://www.pfeifer.info/en/products-services/products/ropes-and-rope-accessories/unassembled-ropes/unassembled-round-strand-ropes/standard-round-strand-ropes/6x19m-fc.html)

#### Velocidad, potencia y par

`nₜ = nₘ / i   ·   v = π D nₜ / (60 r)   ·   Pᵣ = m g v / η   ·   P𝒹 = φ Pᵣ   ·   Mₜ = n T D / 2`

D es el diámetro efectivo del tambor en m, v la velocidad en m/s y T la tensión en N. Pᵣ describe el régimen uniforme y P𝒹 la potencia de diseño. El rendimiento global es 0,8. Reserva = 100 (1 − P𝒹 / P instalada), referida a la potencia instalada. El radio efectivo supuesto corresponde a una capa.

#### Tambor y poleas

`N = r Δz / (π D)   ·   B = ⌈N⌉ d   ·   α = atan[(B − d) / (2 L)]   ·   Dₚ/d = 2 Rₚ / d`

Para cada cable se suponen espiras contiguas a paso d, centradas en su carril. B es el ancho ocupado por las vueltas de carrera, sin vueltas muertas ni holguras. Se toma el menor ancho simétrico hasta una brida o la mediatriz del carril vecino. L es la distancia desde el tambor a la tangencia con la guía. α usa la posición extrema del centro del cable. Si B excede el carril, α describe el ancho que haría falta. La comprobación Dₚ/d usa el menor diámetro primitivo de las poleas activas. Se usan las referencias editables Dₚ/d ≥ 18 y α ≤ 2°.

#### Masa de acero

`m = ρ Σ V   ·   A = b² − (b − 2t)²`

ρ = 7.850 kg/m³. La sección idealiza esquinas vivas y omite los radios de laminación. Para cada tubo se usa V = A L. La masa móvil suma 8 kg de herrajes estimados al acero del carro. Los equipos comerciales figuran por separado.

#### Equilibrio al vuelco y esbeltez

`Mₑ = (mₐ + Q) g b cos β   ·   Mᵥ = Mᵤ + Q g e cos β + g Σ(mⱼ zⱼ) sin β + Fₕ zₕ   ·   R = Mₑ / Mᵥ   ·   λ = H / (2 b)`

Se usa el apoyo más estrecho con todos los pies en contacto y el piso arriba. mₐ es el acero de la lista de materiales, e = 0,2 m y β = 1°. Para la pendiente se suma masa por altura del centro de cada pieza de acero en esa posición y se sitúa Q a 0,65 m sobre el piso. La masa comercial pendiente de especificación queda fuera del balance de vuelco. Se aplica el empuje horizontal de 100 N a la baranda superior. Las acciones laterales usan brazos nominales y se suman en el sentido desfavorable con factores parciales unitarios. El cociente H/(2 b) representa la esbeltez del conjunto.

#### Acción lateral del viento

`F = ½ ρₐ Cᴅ u² A   ·   Mᵤ = Fₜ zₜ + Fₚ zₚ`

Se adoptan u = 10 m/s, ρₐ = 1,225 kg/m³ y Cᴅ = 1,3. La torre ocupa el 22 % de su alzado mayor. Su fuerza actúa a media altura. Plataforma y carga aportan 1,5 m² a 0,65 m sobre el piso. [NASA Glenn](https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/drag-equation/)

<!-- /formulas-revj -->

### Alcance

Los criterios son referencias de estudio editables. El modelo requiere validación profesional antes de fabricar, instalar o utilizar un equipo para elevar personas. El análisis de vuelco supone apoyos en contacto y combina acciones en el sentido desfavorable. La esbeltez geométrica sirve de aviso para estudiar la estructura. El estudio de pandeo, deformaciones, soldaduras, fatiga, frenos, dinámica y capacidad portante del suelo requiere dimensionamiento específico.

La masa de acero procede de las dimensiones modeladas de perfiles, pletinas, redondos y chapas. Los equipos comerciales figuran por unidades hasta disponer de una selección de catálogo. La longitud de cable en materiales corresponde al tendido externo con el piso en su cota inferior. La especificación de suministro debe considerar las vueltas de reserva, terminales y mermas. En el visor el cable aparece resaltado para poder seguirlo a escala de conjunto. El cálculo usa su diámetro nominal. El GLB sirve para inspección espacial.

## Pruebas y capturas

Desde la raíz, con Node.js 20 o superior, ejecuta lo siguiente.

```sh
npm ci
npx playwright install chromium
npm test
```

También puedes usar Chrome en `/usr/bin/google-chrome` o indicar el ejecutable con `CHROME_PATH`. Antes de ejecutar las pruebas, `pretest` reconstruye el paquete para doble clic mediante `npm run build:file`.

- **Unitarias** · `tests/calc.test.mjs` ejercita `calculate()` con la tabla histórica y con el modelo actual. Comprueba la redistribución con un cable flojo, los criterios editables y los casos de viento e inclinación.
- **Navegador** · `tests/verify.mjs` sirve el sitio en una dirección local efímera. Comprueba escritorio a 1440 × 900, móvil a 390 × 844 y apertura directa con `file://` y HTTP bloqueado. Incluye animación, controles táctiles, presets, importación JSON y exportación de JSON, CSV y GLB.
- **Integridad** · `window.runQA()` devuelve `{ passed, results }`. Cada resultado contiene `name`, `passed` y `detail`. Se comprueban dimensiones, perfiles, interferencias entre tubos, topes, recorrido y contacto del cable y correspondencia con materiales. Después del ensayo se restaura la posición del carro.
- **Capturas** · `npm run capturas` actualiza los dos PNG de `docs/` desde el visor. El flujo de GitHub Actions ejecuta `npm test` con acceso de lectura al repositorio.

## Cómo se construyó

Luis Viera desarrolló el concepto a través de dos series de prototipos Qwen. Los ocho archivos `elevador_v1…v8` culminan en la Rev J y su rutina de autodiagnóstico. Los siete `diseno_artefacto_v1…v7` exploran la representación del mástil telescópico, el recorrido del cable, el motor y la estabilidad. [Quince prototipos originales](versiones-qwen/)

Con ayuda de Codex, los prototipos evolucionaron hasta una herramienta modular. El modelo y la lista de materiales comparten las dimensiones de las piezas, los cables actualizan su recorrido con la posición del piso y los controles permiten reproducir una configuración desde JSON. El análisis del video a un cuadro por segundo y la inspección de primeros planos orientaron la representación de los pórticos móviles. Las capturas de este proyecto proceden del visor.

## Estructura del repositorio

| Ruta | Contenido |
| --- | --- |
| `index.html`, `src/main.js`, `src/ui.js`, `src/styles.css` | Interfaz, controles, resultados y diseño adaptable. |
| `src/params.js`, `src/model/` | Presets, validación dimensional, piezas, cinemática y materiales. |
| `src/viewer.js`, `src/annotations.js`, `src/detail.js` | Escena Three.js, cámaras, cotas y detalle de polea. |
| `src/calc.js`, `src/qa.js`, `src/export.js` | Estimaciones, criterios de diseño, integridad e intercambio de archivos. |
| `src/vendor/`, `src/fonts/` | Three.js, complementos, fuentes locales y licencias. |
| `scripts/`, `src/offline/` | Generación de la documentación numérica y del paquete local. |
| `tests/`, `docs/` | Pruebas reproducibles y capturas de escritorio y móvil. |

## Créditos y licencia

**Luis Viera · Ingeniero mecánico · Ecuador**. Concepto, dirección mecánica y autoría del proyecto.

Copyright 2026 Luis Viera. El código del proyecto se distribuye bajo la licencia MIT. Three.js y sus complementos conservan su licencia MIT. Las fuentes locales conservan sus licencias SIL Open Font License 1.1. [Proyecto](LICENSE) · [Three.js](src/vendor/THREE-LICENSE.txt) · [Geist](src/fonts/Geist-OFL.txt) · [IBM Plex Mono](src/fonts/IBMPlexMono-OFL.txt)

## Integración continua (opcional)

`docs/github-actions-pruebas.yml` es un flujo de GitHub Actions listo para ejecutar `npm test`. Para activarlo, cópialo a `.github/workflows/pruebas.yml` (el token de publicación usado aquí no tenía permiso para crear flujos).
