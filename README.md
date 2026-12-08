# Mástil Lab · Elevador de mástil

Diseñador paramétrico 3D de un andamio elevador móvil por **Luis Viera, ingeniero mecánico de Ecuador**.
Sigue los cables desde el tambor hasta el carro, detén el izaje y examina la geometría y la lista de materiales de esa configuración.
Compara cómo cambian la tensión, la reserva de potencia y el equilibrio al vuelco al variar la carga o los apoyos.

![Preset Estilo video a media altura: el mástil telescópico a medio extender, el recorrido y los criterios de diseño](docs/captura-escritorio.png)

## Ejecutar localmente

Abre `index.html` con doble clic en Chrome y conserva `src/` a su lado. El paquete incluido permite explorar el modelo y exportar archivos sin conexión. Para editar los módulos o probar desde un teléfono en la misma red, ejecuta desde la raíz lo siguiente.

```sh
python3 -m http.server 8000
```

Abre `http://localhost:8000` en el equipo o `http://IP-DEL-EQUIPO:8000` en el teléfono. El visor usa WebGL 2. Three.js, sus complementos y las fuentes se cargan desde el proyecto.

## Rev J · configuración base

| Conjunto | Configuración |
| --- | --- |
| Mástil | Telescópico de cuatro etapas anidadas: base fija de tubo de 80 × 80 × 5 mm con cruces en X y tres etapas móviles de tubo de 36 mm. Mide 3,2 m retraído y 10 m extendido. El modo **Torre fija** conserva los cinco módulos de 2 m. |
| Chasis | Base de 1200 × 1500 mm, ruedas de Ø 150 mm y cuatro estabilizadores desplegados de 450 mm. |
| Plataforma | Piso de 1100 × 900 mm, baranda de 1100 mm y carga útil de estudio de 250 kg. |
| Suspensión | Cuatro cables de izaje de Ø 10 mm con reenvío 2:1 hasta la primera etapa móvil y doce cables de cascada de longitud fija entre etapas. La cascada multiplica la carga del izaje, por eso el preset telescópico usa cable más grueso y reenvío. |
| Accionamiento | Motorreductor de 2,2 kW a 1450 rpm, reducción 120:1, rendimiento global de 0,80 y diámetro efectivo de tambor de 160 mm. |

### Resultados numéricos de Rev J

La columna histórica reproduce las hipótesis de la revisión inicial, con torre fija, rodapié de 12 mm, terminal ideal, suelo horizontal y fuerza manual nula. La columna de torre fija usa el modelo actual con el modo fijo, tiro directo y cable de 8 mm. La última columna es el preset actual, telescópico. Los criterios se evalúan con la torre extendida, que es el caso crítico; las filas «retraída / a media altura» muestran cómo cambian vuelco, esbeltez y viento con la altura actual. El tiempo corresponde a un trayecto a velocidad física (×1).

<!-- resultados-revj -->

| Magnitud | Revisión inicial | Torre fija · 1:1 · Ø 8 | Rev J telescópico |
| --- | ---: | ---: | ---: |
| Etapas · altura retraída / extendida (m) | 1 · 10 / 10 | 1 · 10,0 / 10,0 | 4 · 3,2 / 10,0 |
| Carrera por etapa / solape extendido (m) | — | — | 2,27 / 0,76 |
| Masa móvil del carro sin carga (kg) | 122,9 | 92,3 | 87,2 |
| Masa de las etapas móviles (kg) | — | — | 290,0 |
| Masa de acero total (kg) | 1.048,6 | 1.020,4 | 748,1 |
| Carga equivalente en el izaje (kg) | 372,9 | 342,3 | 1.909,8 |
| Tensión de izaje / de cascada por cable (kN) | 1,052 / — | 0,965 / — | 2,693 / 3,617 |
| Tensión gobernante, uniforme / uno flojo (kN) | 1,052 / — | 0,965 / 1,287 | 3,617 / 4,823 |
| Rotura de referencia / con terminal (kN) | 34,8 / 34,8 | 34,8 / 27,8 | 54,4 / 43,5 |
| FS uniforme / con un cable flojo | 33,1 / — | 28,8 / 21,6 | 12,0 / 9,0 |
| Velocidad del piso (m/min) | 6,07 | 6,07 | 12,15 |
| Potencia de diseño / instalada (kW) | 0,53 / 2,20 | 0,49 / 2,20 | 1,36 / 2,20 |
| Potencia de régimen (kW) | 0,46 | 0,42 | 1,19 |
| Reserva sobre potencia instalada (%) | 76 | 77,8 | 38,0 |
| Par ideal en tambor (N·m) | 336,5 | 309,0 | 861,8 |
| Carrera del piso / tiempo de trayecto a ×1 (m / s) | 8,36 / 83 | 8,36 / 82,6 | 9,07 / 44,8 |
| Brazo de apoyo mínimo (m) | 0,918 | 0,918 | 0,918 |
| Momento estabilizante / volcante, extendido (kN·m) | 11,70 / 3,05 | 11,44 / 5,39 | 8,99 / 5,21 |
| Relación de vuelco R, extendido (crítico) | 3,84 | 2,12 | 1,73 |
| R con la torre retraída / a media altura | — | — | 7,15 / 2,92 |
| Esbeltez H/(2b), extendido | ≈ 5,4 | 5,45 | 5,45 |
| Esbeltez retraída / a media altura | — | — | 1,74 / 3,59 |
| Momento por viento, extendido (kN·m) | — | 2,56 | 2,64 |
| Momento por viento retraído / a media altura (kN·m) | — | — | 0,33 / 1,33 |
| Menor D/d de poleas activas | 12 | 20,0 | 6,2 |
| Vueltas de carrera por cable | ≈ 16 | 16,63 | 9,02 |
| Ancho ocupado / disponible por cable (mm) | — | 136,0 / 220,5 | 100,0 / 220,5 |
| Ángulo de desvío estimado (°) | — | 9,00 | 3,31 |

Las referencias editables de este preset son FS con un cable flojo ≥ 8, reserva de potencia ≥ 20 %, R ≥ 1,5 y D/d ≥ 18.

Quedan 3 criterios por revisar. **Relación D/d de poleas** (6,2 · mínimo 18), **Ángulo de desvío** (3,31° · máximo 2°) y **Esbeltez H/(2 b)** (5,45 · máximo 5).

<!-- /resultados-revj -->

El ensayo con un cable flojo redistribuye la carga entre los cables restantes. La comparación permite detectar configuraciones sensibles al reparto. La dinámica de una pérdida brusca de tensión y la inclinación del carro quedan fuera de ese ensayo.

## Explorar el elevador

- En **Parámetros** puedes cambiar de preset, modificar la geometría o editar las hipótesis y los umbrales. Los tres presets usan el **mástil telescópico** que muestra el video: abajo la torre está retraída y sus etapas salen a la vez que sube el piso. **Estilo video** tiene tres etapas y 6 m, **Torre compacta** dos etapas y 4 m. En **Geometría del mástil** eliges el modo (telescópico o torre fija), el número de etapas, las alturas retraída y extendida y el solape mínimo; una combinación sin solape, sin carrera o sin sitio para anidar las etapas se rechaza con un aviso. Las figuras de escala se representan en la plataforma y su peso se introduce dentro de la carga útil.
- El visor 3D se maneja como un visor BIM: órbita alrededor de un pivote, zoom hacia el cursor, vistas rápidas, selección de piezas y plano de sección. Consulta [Navegación del visor 3D](#navegación-del-visor-3d).
- Pausa el izaje o arrastra el control de recorrido. Elige ×1, ×5 o ×10 para cambiar la velocidad de reproducción. La cota indica la altura del piso desde el suelo. La tabla **cálculo según la altura** compara vuelco, viento y esbeltez en la altura actual con el caso extendido. Las vistas de frente, lateral y planta, el encuadre y el detalle de polea ayudan a inspeccionar el recorrido. [Captura móvil](docs/captura-movil.png)
- **Integridad del modelo** comprueba la geometría. **Criterios de diseño** compara las estimaciones con referencias editables. Las tarjetas identifican el criterio que origina cada aviso. **Ver cálculo** detalla las hipótesis activas, incluida la acción del viento, y los resultados.
- **Materiales** muestra las cantidades y masas por componente. **Exportar** guarda los parámetros en JSON, la lista de materiales en CSV o el modelo en GLB en la posición visible. **Importar** valida los parámetros antes de sustituir la configuración.

## Navegación del visor 3D

La barra flotante del visor reúne las herramientas; cada botón tiene tooltip y nombre accesible, y el botón de ayuda (o la tecla `?`) muestra esta misma referencia dentro de la aplicación.

| Acción | Ratón | Táctil |
| --- | --- | --- |
| Orbitar | Arrastrar con el botón izquierdo | Activar **Girar modelo** y arrastrar con un dedo |
| Desplazar | Botón derecho o central, o `Mayús` + arrastrar | **Girar modelo** y arrastrar con dos dedos |
| Zoom | Rueda: acerca hacia el punto bajo el cursor, con amortiguación | **Girar modelo** y pellizcar: amplía hacia el punto medio |
| Seleccionar pieza y fijar el pivote | Clic sobre la pieza | Toque sobre la pieza (también sin activar el giro) |
| Centrar y acercar | Doble clic en una pieza; en el fondo, ajusta a la vista | Doble toque |

- **Pivote.** El giro se hace alrededor del punto tocado, marcado con un indicador azul, que permanece fijo en pantalla mientras orbitas. **Ajustar a la vista** devuelve el pivote al centro del modelo.
- **Selección.** La pieza se resalta y una ficha muestra el conjunto al que pertenece, el tipo, el perfil, la longitud, la masa, el acabado y los totales de su partida en **Materiales**. Las ruedas, las poleas, el winche y los cables se seleccionan como conjunto y enlazan con su partida de equipo comercial.
- **Vistas.** El cubo de vistas y el selector llevan a isométrica, frente, lateral, planta, posterior e izquierda con una transición animada; **Seguir plataforma** acompaña al carro. Con «reducir movimiento» activo en el sistema, los cambios son inmediatos.
- **Proyección.** El botón de cámara alterna ortográfica y perspectiva conservando el encuadre.
- **Sección.** Un plano de corte en X, Y o Z con posición regulable e inversión del lado visible. Solo afecta a la imagen: el cálculo, la integridad y las exportaciones usan el modelo completo.
- **Móvil.** Deslizar sobre el visor recorre la página; los gestos de cámara se activan con **Girar modelo** y se devuelven con **Terminar giro**.

| Tecla | Acción |
| --- | --- |
| `F` | Ajustar a la vista |
| `1` `2` `3` `4` | Vistas isométrica, frente, lateral y planta |
| `O` / `P` | Cámara ortográfica / perspectiva |
| `S` | Activar o quitar el plano de sección |
| `+` / `-` | Acercar / alejar |
| `←` `↑` `↓` `→` | Girar la vista con el visor enfocado |
| `Espacio` | Reproducir o pausar el izaje |
| `Esc` | Deseleccionar la pieza y cerrar menús |
| `?` | Ayuda de navegación y atajos |

Los atajos no actúan mientras se escribe en un campo ni con un diálogo abierto.

## Del video vs. inferido

**Corrección.** La versión anterior de esta sección interpretaba el equipo como un bastidor bajo con un único pórtico deslizante y lo dibujaba, en la práctica, como una torre de altura fija. Era un error: en el video **la torre crece a medida que sube la plataforma**. El video se volvió a revisar a 2 cuadros por segundo y con recortes a resolución completa.

El montaje intercala equipos de distintos colores y tamaños, todos de la misma familia. Los planos más claros del mecanismo son 3–4 s, 15–17 s, 20–22 s, 36–45 s, 62–64 s, 66–69 s y 74–78 s.

| Elemento | Visto en el video | Inferido o supuesto en el modelo |
| --- | --- | --- |
| Cómo crece el mástil | **Bastidores laterales anidados (telescópicos).** Cada etapa es una pareja de marcos tipo escalera, uno a cada lado, que sale por dentro de la etapa anterior. La base queda fija al chasis. No se apilan secciones desde abajo ni se añaden módulos (20–22, 62–64, 74–78 s). | Etapas en planos paralelos separados 26 mm, del mismo ancho. El video sugiere marcos cada vez más estrechos; la separación exacta y los perfiles son supuestos. |
| Retraído y extendido | Retraído, todos los marcos quedan superpuestos a la altura de una sola etapa, con los interiores asomando un poco, y el piso cerca del chasis (12–13, 54–55, 74 s). Extendido, cada etapa conserva un tramo dentro de la anterior y el piso queda junto a la cabeza de la última (9–11, 64, 78 s). | Alturas retraída y extendida, número de etapas y solape son parámetros. El escalón de 50 mm entre cabezas y el solape mínimo son de modelado. |
| Sincronía | Las etapas visibles se mueven a la vez que el piso, y el piso también corre sobre la última etapa (62–64, 74–78 s). Al bajar se recogen a la vez (15–17, 66–69 s). | Carrera idéntica en todas las etapas y en el piso (cascada 1:1). En tomas cortas no se puede medir si las carreras son exactamente iguales. |
| Cables entre etapas | Poleas pequeñas en la traviesa superior de cada marco y muchos ramales verticales con terminales en las traviesas inferiores (12–13, 36–40, 54–55 s). | Un cable de longitud fija por tendido: nace en la cabeza de la etapa anterior, pasa por la polea de su etapa y levanta el pie de la siguiente. El aparejo real no se ve completo; puede haber otros reenvíos. |
| Izaje y mando | Cable en gargantas junto al chasis y carcasa ventilada baja (61 s), dos poleas de desvío (73–74 s), carrete de alimentación y mando en la mano (0 y 56–57 s). | Winche en la bancada que levanta la primera etapa móvil. Número de cables, reenvío, potencia y reducción son hipótesis editables. |
| Base y apoyos | Chasis rectangular con ruedas, horquilla y pedal (17–19 s). Cruces en X en las caras anchas de la etapa base (13–16, 19–22 s). Puntales con pie en algunas unidades (20–22, 62–64 s). | Ruedas en las esquinas, X en las dos caras laterales y estabilizadores configurables. |
| Piso y barandas | Pisos calados o de chapa estriada y barandas de distintas formas; en varias tomas la baranda sobresale de la torre extendida (62–64 s). | Rejilla y baranda representativas. Puerta, bisagras y enclavamientos quedan por confirmar. |
| Seguridad y prestaciones | La locución menciona 10 m, una tonelada y protección ante caída. | No se ven frenos, paracaídas, finales de carrera ni ensayos. Nada de eso se toma como prestación del modelo. |

En **Estilo video** la torre mide **2,6 m retraída y 6 m extendida** con tres etapas, cada una con 1,7 m de carrera y 0,78 m de solape. El piso recorre de 0,74 a 5,85 m sobre el suelo. Estas cotas son de modelado; el video no permite medirlas.

Las notas de la revisión, con evidencia por segundo, certezas y dudas, están fuera del repositorio en `observaciones-video-v2.md`.

## Fórmulas y supuestos

Las expresiones siguientes proceden de la misma fuente que usa **Ver cálculo**. Los valores corresponden al preset Rev J telescópico y se actualizan con `npm run docs:calculo` si cambia el modelo.

<!-- formulas-revj -->

#### Mástil telescópico: altura actual y extendida

`c = (Hₑ − Hᵣ) / (N − 1)   ·   s = L − c   ·   H(f) = Hᵣ + (N − 1) c f   ·   z(f) = z₀ + N c f`

N = 4 etapas anidadas, contando la base fija. Hᵣ = 3,2 m y Hₑ = 10 m son las alturas retraída y extendida sobre la base del mástil, c = 2,267 m la carrera de cada etapa sobre la anterior y f la fracción de recorrido. L = 3,03 m es la longitud guiada de etapa y s = 0,763 m el solape que queda con todo extendido; se exige s ≥ 0,715 m. El piso corre sobre la última etapa con la misma carrera c, así que sube N c en total desde z₀. La extensión simultánea y la cascada 1:1 son una hipótesis compatible con el video; el aparejo real no se ve completo.

#### Tensión por cable y terminales

`Fₑ = Σ i mᵢ + N (m₀ + Q)   ·   Tₕ = φ Fₑ g / (n r)   ·   T𝒸 = φ F₁ g / n   ·   T = máx(Tₕ, T𝒸)   ·   T₁ = T n / (n − 1)`

Fₑ es la carga equivalente en el izaje: la etapa i (masa mᵢ) sube i veces la carrera de la primera y el piso N veces, de modo que el winche trabaja con más fuerza y menos recorrido. F₁ = (Fₑ − m₁) / 2 + F₂ / 2 sale del equilibrio de cada etapa (peso, dos ramales en su polea y el anclaje del cable siguiente). Tₕ es la tensión del cable de izaje y T𝒸 la del primer cable de cascada; gobierna la mayor. m₀ es la masa móvil, Q la carga útil, n el número de cables y r los ramales portantes por cable. g = 9,81 m/s² y φ = 1,15. Con un cable flojo la carga se distribuye por igual entre los restantes. Esta hipótesis de sensibilidad omite el rozamiento de guías y poleas, la inclinación del carro, el impacto y la redistribución real por las guías. La tensión no depende de la altura.

#### Resistencia y factor de seguridad del cable

`Fᵣ ≈ 34,8 (d / 8)² kN   ·   FS = ηₜ Fᵣ / T   ·   FS₁ = ηₜ Fᵣ / T₁`

Diámetro d en mm. Punto de catálogo PFEIFER 6×19M-FC, grado 1770 MPa. La eficiencia supuesta de terminal ηₜ es 0,8. Se compara FS₁ con la referencia editable 8. La extrapolación presupone la misma construcción de cable. [Ficha PFEIFER](https://www.pfeifer.info/en/products-services/products/ropes-and-rope-accessories/unassembled-ropes/unassembled-round-strand-ropes/standard-round-strand-ropes/6x19m-fc.html)

#### Velocidad, potencia y par

`nₜ = nₘ / i   ·   v₁ = π D nₜ / (60 r)   ·   v = N v₁   ·   Pᵣ = Fₑ g v₁ / η   ·   P𝒹 = φ Pᵣ   ·   Mₜ = n Tₕ D / 2`

v₁ es la velocidad de la primera etapa móvil y v la del piso. Pᵣ equivale a la suma del peso de cada masa por su propia velocidad. D es el diámetro efectivo del tambor en m, v la velocidad en m/s y T la tensión en N. Pᵣ describe el régimen uniforme y P𝒹 la potencia de diseño. El rendimiento global es 0,8. Reserva = 100 (1 − P𝒹 / P instalada), referida a la potencia instalada. El radio efectivo supuesto corresponde a una capa.

#### Tambor y poleas

`Δz₁ = Δz / N   ·   N𝓋 = r Δz₁ / (π D)   ·   B = ⌈N𝓋⌉ d   ·   α = atan[(B − d) / (2 L)]   ·   Dₚ/d = 2 Rₚ / d`

El tambor solo recoge la carrera Δz₁ de la primera etapa. Las poleas de cascada tienen el diámetro del paso entre bastidores, 62 mm, y entran en la comprobación Dₚ/d. Para cada cable se suponen espiras contiguas a paso d, centradas en su carril. B es el ancho ocupado por las vueltas de carrera, sin vueltas muertas ni holguras. Se toma el menor ancho simétrico hasta una brida o la mediatriz del carril vecino. L es la distancia desde el tambor a la tangencia con la guía. α usa la posición extrema del centro del cable. Si B excede el carril, α describe el ancho que haría falta. La comprobación Dₚ/d usa el menor diámetro primitivo de las poleas activas. Se usan las referencias editables Dₚ/d ≥ 18 y α ≤ 2°.

#### Masa de acero

`m = ρ Σ V   ·   A = b² − (b − 2t)²`

ρ = 7.850 kg/m³. La sección idealiza esquinas vivas y omite los radios de laminación. Para cada tubo se usa V = A L. La masa móvil suma 8 kg de herrajes estimados al acero del carro. Cada etapa telescópica se pesa por separado para la carga equivalente. Los equipos comerciales figuran por separado. La masa no cambia con la altura.

#### Equilibrio al vuelco y esbeltez

`Mₑ = (mₐ + Q) g b cos β   ·   Mᵥ(f) = Mᵤ(f) + Q g e cos β + g Σ[mⱼ zⱼ(f)] sin β + Fₕ zₕ(f)   ·   R(f) = Mₑ / Mᵥ(f)   ·   λ(f) = H(f) / (2 b)`

Se usa el apoyo más estrecho con todos los pies en contacto. Se calcula con la altura actual de la simulación y con la altura máxima extendida (f = 1), que es el caso crítico y el que se compara con los criterios. mₐ es el acero de la lista de materiales, e = 0,2 m y β = 1°. Para la pendiente se suma masa por altura del centro de cada pieza de acero en esa posición y se sitúa Q a 0,65 m sobre el piso. La masa comercial pendiente de especificación queda fuera del balance de vuelco. Se aplica el empuje horizontal de 100 N a la baranda superior. Las acciones laterales usan brazos nominales y se suman en el sentido desfavorable con factores parciales unitarios. El cociente H/(2 b) representa la esbeltez del conjunto.

#### Acción lateral del viento

`F = ½ ρₐ Cᴅ u² A   ·   Aₜ(f) = σ H(f) a   ·   Mᵤ(f) = Fₜ [h₀ + H(f) / 2] + Fₚ zₚ(f)`

Se adoptan u = 10 m/s, ρₐ = 1,225 kg/m³ y Cᴅ = 1,3. La torre ocupa el σ = 22 % de su alzado mayor, de ancho a y altura actual H(f) sobre la base h₀. Su fuerza actúa a media altura. Plataforma y carga aportan 1,5 m² a 0,65 m sobre el piso. [NASA Glenn](https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/drag-equation/)

<!-- /formulas-revj -->

### Alcance

Los criterios son referencias de estudio editables. El modelo requiere validación profesional antes de fabricar, instalar o utilizar un equipo para elevar personas. El análisis de vuelco supone apoyos en contacto y combina acciones en el sentido desfavorable. La esbeltez geométrica sirve de aviso para estudiar la estructura. El estudio de pandeo, deformaciones, soldaduras, fatiga, frenos, dinámica y capacidad portante del suelo requiere dimensionamiento específico.

La masa de acero procede de las dimensiones modeladas de perfiles, pletinas, redondos y chapas. Los equipos comerciales figuran por unidades hasta disponer de una selección de catálogo. La longitud de cable en materiales corresponde al tendido externo con el piso en su cota inferior; los cables de cascada figuran aparte con su longitud fija. La especificación de suministro debe considerar las vueltas de reserva, terminales y mermas. En el visor el cable aparece resaltado para poder seguirlo a escala de conjunto. El cálculo usa su diámetro nominal. El GLB sirve para inspección espacial.

## Pruebas y capturas

Desde la raíz, con Node.js 20 o superior, ejecuta lo siguiente.

```sh
npm ci
npx playwright install chromium
npm test
```

También puedes usar Chrome en `/usr/bin/google-chrome` o indicar el ejecutable con `CHROME_PATH`. Antes de ejecutar las pruebas, `pretest` reconstruye el paquete para doble clic mediante `npm run build:file`.

- **Unitarias** · `tests/calc.test.mjs` ejercita `calculate()` con la tabla histórica y con el modelo actual. Comprueba la redistribución con un cable flojo, los criterios editables y los casos de viento e inclinación.
- **Navegador** · `tests/verify.mjs` sirve el sitio en una dirección local efímera. Comprueba escritorio a 1440 × 900, móvil a 390 × 844 y apertura directa con `file://` y HTTP bloqueado. Incluye animación, controles táctiles, presets, importación JSON y exportación de JSON, CSV y GLB. La navegación del visor se prueba con atajos, vistas rápidas y cubo, cambio de proyección, ajuste a la vista, zoom hacia el cursor, órbita alrededor del pivote, desplazamiento, selección de pieza, plano de sección y, en móvil, toque de selección, pellizco y arrastre con dos dedos.
- **Integridad** · `window.runQA()` devuelve `{ passed, results }`. Cada resultado contiene `name`, `passed` y `detail`. Se comprueban dimensiones, perfiles, interferencias entre tubos, topes, recorrido y contacto del cable y correspondencia con materiales. Al 0, 50 y 100 % del recorrido se comparan la altura de torre, los solapes y la cota del piso de la geometría con las que usa el cálculo. Después del ensayo se restaura la posición del carro.
- **Capturas** · `npm run capturas` actualiza los dos PNG de `docs/` desde el visor, con el preset Estilo video a media altura y una pieza seleccionada. El flujo de GitHub Actions ejecuta `npm test` con acceso de lectura al repositorio.

## Cómo se construyó

Luis Viera desarrolló el concepto a través de dos series de prototipos Qwen. Los ocho archivos `elevador_v1…v8` culminan en la Rev J y su rutina de autodiagnóstico. Los siete `diseno_artefacto_v1…v7` exploran la representación del mástil telescópico, el recorrido del cable, el motor y la estabilidad. [Quince prototipos originales](versiones-qwen/)

Con ayuda de Codex, los prototipos evolucionaron hasta una herramienta modular. El modelo y la lista de materiales comparten las dimensiones de las piezas, los cables actualizan su recorrido con la posición del piso y los controles permiten reproducir una configuración desde JSON. Una primera lectura del video a un cuadro por segundo llevó a dibujar una torre fija; Luis Viera señaló que la torre crece al subir y una segunda revisión a dos cuadros por segundo llevó al mástil telescópico actual. Las capturas de este proyecto proceden del visor.

## Estructura del repositorio

| Ruta | Contenido |
| --- | --- |
| `index.html`, `src/main.js`, `src/ui.js`, `src/styles.css` | Interfaz, controles, resultados y diseño adaptable. |
| `src/params.js`, `src/telescopic.js`, `src/model/` | Presets, validación dimensional, disposición de las etapas telescópicas, piezas, cinemática y materiales. |
| `src/viewer.js`, `src/navigation.js`, `src/viewcube.js`, `src/viewer.css` | Escena Three.js, selección y sección; cámaras, pivote, zoom y gestos; cubo de vistas; barra y fichas del visor. |
| `src/annotations.js`, `src/detail.js` | Cotas, etiquetas y detalle de polea. |
| `src/calc.js`, `src/qa.js`, `src/export.js` | Estimaciones, criterios de diseño, integridad e intercambio de archivos. |
| `src/vendor/`, `src/fonts/` | Three.js, complementos, fuentes locales y licencias. |
| `scripts/`, `src/offline/` | Generación de la documentación numérica y del paquete local. |
| `tests/`, `docs/` | Pruebas reproducibles y capturas de escritorio y móvil. |

## Créditos y licencia

**Luis Viera · Ingeniero mecánico · Ecuador**. Concepto, dirección mecánica y autoría del proyecto.

Copyright 2026 Luis Viera. El código del proyecto se distribuye bajo la licencia MIT. Three.js y sus complementos conservan su licencia MIT. Las fuentes locales conservan sus licencias SIL Open Font License 1.1. [Proyecto](LICENSE) · [Three.js](src/vendor/THREE-LICENSE.txt) · [Geist](src/fonts/Geist-OFL.txt) · [IBM Plex Mono](src/fonts/IBMPlexMono-OFL.txt)

## Integración continua (opcional)

`docs/github-actions-pruebas.yml` es un flujo de GitHub Actions listo para ejecutar `npm test`. Para activarlo, cópialo a `.github/workflows/pruebas.yml` (el token de publicación usado aquí no tenía permiso para crear flujos).
