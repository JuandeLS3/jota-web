# Juan Merón — Sistema de identidad visual

> **Versión:** 1.5 
> **Marca:** Juan Merón  
> **Ámbito:** miniaturas de YouTube, motion graphics, diseño del canal y comunicación gráfica.  

## 1. Objetivo y criterio creativo

Construir una identidad reconocible incluso cuando el espectador no vea el nombre del canal. La marca debe adaptarse a retos de desarrollo, comparaciones antes/después, devlogs de Zombie Crew y otros proyectos, noticias de Unity, curiosidades de gamedev e inteligencia artificial.

La identidad se construye repitiendo unos pocos elementos: esquina morada sin avatar, verde lima como énfasis, tipografía contundente y un tratamiento limpio de la imagen. La banda inferior oscura con barra diagonal morada forma parte del sistema, pero se aplica solo cuando el texto es el gancho (ver 5.3). Las imágenes y la composición interna cambian según la historia de cada vídeo.

**Principio:** la identidad enmarca el contenido; no debe competir con él. El resultado debe parecer diseño editorial deliberado y no una miniatura genérica generada por IA. Si hay dudas entre añadir un elemento de plantilla o dar más espacio al sujeto, gana el sujeto.

**Regla de marca:** la esquina superior izquierda muestra únicamente la banda morada, sin avatar ni elementos superpuestos.

## 2. Paleta cromática

Los valores HEX de la paleta proceden del tablero refinado aprobado.

| Token | Color | HEX | Función |
| --- | --- | --- | --- |
| `brand.background` | Negro grafito | `#0F1115` | Banda inferior, fondos neutros, placas y superficies de apoyo |
| `brand.foreground` | Blanco | `#FFFFFF` | Texto principal, divisores y contornos |
| `brand.highlight` | Verde lima | `#B6F500` | Palabra clave, resultado, cifra importante, llamada visual |
| `brand.signature` | Morado | `#A78BFA` | Esquina superior izquierda, barra diagonal inferior y firma gráfica |
| `brand.support` | Cian | `#22D3EE` | Acento auxiliar en gráficos, interfaces y datos; uso limitado |

### Reglas de color

1. El **morado** identifica la marca. Mantenerlo siempre en la esquina superior izquierda y, cuando se use la banda inferior, en su barra diagonal.
2. El **verde lima** dirige la atención. Usarlo en una palabra o bloque clave, en el estado final de una comparación o en la flecha principal si conviene.
3. Usar blanco para el texto restante; sobre placas lima o moradas, preferir texto grafito oscuro cuando el contraste sea superior.
4. El cian es auxiliar: no convertirlo en un marco futurista ni usarlo como segundo color dominante de forma habitual.
5. Conservar los colores originales del gameplay, modelos 3D y fotografías. La paleta de marca afecta a la capa gráfica, no obliga a recolorear las escenas.
6. Se permite el rojo en elementos semánticos (peligro, error o flecha de transformación si mejora la lectura), pero no forma parte de la paleta corporativa. Si hay flecha, elegir una única, roja o lima, no ambas.
7. Evitar el amarillo tradicional como sustituto del lima, el arcoíris de acentos y el brillo neón excesivo.
8. Utilizar superficies mayoritariamente planas. Una variación tonal discreta es válida para separar capas, pero no es necesaria.

**Contraste recomendado:** texto de apoyo con relación de contraste de al menos 4.5:1. El blanco sobre lima no es una combinación adecuada para texto; utilizar grafito sobre lima. El blanco sobre morado claro tampoco debe ser la opción por defecto para textos pequeños.

### Tokens CSS de referencia

```css
:root {
  --brand-bg: #0F1115;
  --brand-fg: #FFFFFF;
  --brand-highlight: #B6F500;
  --brand-signature: #A78BFA;
  --brand-support: #22D3EE;
}
```

## 3. Tipografía

| Familia | Peso / tratamiento | Uso |
| --- | --- | --- |
| **Sora** | ExtraBold (800) | Titulares principales, frases de la banda inferior y de las placas, cifras protagonistas, Etiquetas de impacto (por ejemplo en split screen): DÍA 1, DÍA 30, PROTOTIPO, RESULTADO FINAL |
| **Montserrat** | Medium (500), SemiBold (600) o Bold (700) | Textos de apoyo, datos, subtítulos, explicaciones y gráficos |

Las familias son las identificadas en el tablero elegido. Las imágenes de referencia son bocetos rasterizados y no certifican que los glifos generados coincidan exactamente con las fuentes reales. Usar las fuentes reales al producir las plantillas.

### Tratamiento tipográfico

- Titulares de miniaturas en mayúsculas, con acentos ortográficos correctos y peso fuerte.
- Destacar en lima solo la palabra o fragmento que contiene la promesa del vídeo. Ejemplo: `TERMINÉ EL` en blanco y `REFUGIO` en lima.
- Las referencias presentan titulares con inclinación hacia la derecha. Si se desea reproducirla, aplicar una oblicua manual moderada de aproximadamente 10°–12° cuando la familia no tenga una variante itálica disponible. Es una propuesta técnica, no una cuarta fuente. La inclinación del texto no cuenta para el presupuesto de diagonales (ver 5.2).
- Mantener un espaciado compacto pero legible; evitar estirar o comprimir las letras para que encaje una frase demasiado larga. Acortar el texto antes.
- Usar sombras suaves únicamente sobre zonas visualmente complejas. Evitar biseles, extrusiones y contornos dobles gruesos.
- En motion graphics, mantener la jerarquía Sora → Montserrat; no convertir todos los textos explicativos en mayúsculas.

### Jerarquía y tamaños recomendados (miniatura de 1280 × 720)

| Elemento | Tamaño inicial orientativo |
| --- | ---: |
| Titular (banda o placa) | 56–78 px |
| Etiqueta de comparación | 54–76 px como punto de partida; ajustar según las proporciones de A4 |
| Número protagonista | 88–150 px |
| Etiqueta de proyecto, si se utiliza | 30–42 px |

Los tamaños dependen de la longitud del texto y de sus métricas reales. Comprobar siempre la legibilidad a tamaño reducido.

## 4. Firma de esquina

### Esquina de miniaturas — regla aprobada

- Posición fija: superior izquierda.
- Único elemento: banda triangular o cinta diagonal morada (`#A78BFA`), anclada al borde superior y al izquierdo de la plantilla.
- La banda debe quedar limpia, sin avatar, astronauta, texto, iconos ni otros elementos superpuestos.
- Mantener una forma triangular sencilla. No sustituirla por un bloque redondeado, una pestaña horizontal ni un marco HUD.
- Es el único elemento de marca presente en **todas** las miniaturas, con o sin banda inferior.

### Geometría recomendada (1280 × 720)

| Elemento | Medida inicial |
| --- | --- |
| Banda triangular morada | 180–205 px de ancho y 145–170 px de alto |

La esquina debe funcionar como sello de marca discreto. El tamaño se puede reducir si compite con el objeto del vídeo, manteniendo la posición y geometría.

## 5. Sistema de miniaturas

### 5.1. Lienzo y capas

**Resolución de trabajo recomendada:** 1920 × 1080 px (16:9). Los valores de esta sección se expresan sobre una plantilla base de 1280 × 720 px; multiplicar por 1.5 para trabajar en 1920 × 1080. Exportar a 1280 × 720 o 1920 × 1080 según el flujo de producción, en sRGB.

Orden de capas, de fondo a frente:

1. Fondo o gameplay principal.
2. Corrección de contraste localizada, desenfoque selectivo, viñeta o degradado oscuro si hace falta.
3. Sujetos recortados: modelos 3D, criaturas, objetos, vehículos o fotografía del creador.
4. Recuadro de origen, divisor o flecha, solo cuando la comparación lo requiera.
5. Etiqueta informativa o placa de texto (modos B y C, ver 5.3).
6. Banda inferior grafito y barra diagonal morada (solo modo A).
7. Texto principal de la banda (solo modo A).
8. Esquina de marca morada, sin avatar. No añadir contorno exterior.

**Orden específico para split screen (A4), de fondo a frente:** fondos y correcciones → divisor blanco → placas superiores con sus textos → sujetos recortados → flecha de transformación → esquina morada. Los sujetos se superponen parcialmente a las placas, sin impedir la lectura de los textos. Este orden prevalece sobre el orden general anterior en A4.

### 5.2. Principios de composición

1. **Un foco dominante.** Un sujeto, o dos si hay comparación real, con un tamaño que se lea a 320 × 180 px. En pixel art, recortar el encuadre para que el personaje ocupe como mínimo un tercio de la altura del lienzo (valor recomendado). Un personaje diminuto sobre un suelo repetitivo no es un foco.
2. **Foco por luz y desenfoque.** Cuando hay muchos elementos pequeños (hordas, ciudades, inventarios), aislar al protagonista con un círculo de luz, una viñeta o un fondo desenfocado en lugar de añadir flechas o marcos.
3. **Un solo cambio protagonista.** Si el vídeo muestra varias mejoras, la miniatura destaca la más fuerte. Evitar combinar a la vez un signo de interrogación, varias barras de interfaz, un personaje nuevo y un efecto de disparo.
4. **Texto único.** El mensaje aparece una sola vez, con 1 a 4 palabras. En split screen se permiten dos etiquetas complementarias (por ejemplo, `DÍA 0` y `DÍA 1`), que constituyen un único mensaje comparativo. No repetir la misma idea en etiquetas de estado y en la banda, ni duplicar el título de YouTube.
5. **Presupuesto de diagonales.** La esquina morada es fija y no cuenta. Además de ella, como máximo dos recursos diagonales distintos por miniatura entre: barra de la banda inferior, divisor de split, placas inclinadas. La inclinación del texto no cuenta. En A4, las dos placas con la misma inclinación cuentan como un único recurso, junto con el divisor. La flecha horizontal no añade un recurso diagonal.
6. **Una sola flecha como máximo.** En split screen (A4) es obligatoria, incluso si el divisor ya establece la comparación. En las demás composiciones es opcional: solo si señala algo que la imagen no resuelve por sí misma. Fuera de A4, si un foco de luz ya guía la mirada, no añadirla.
7. **Zonas de descanso.** Dejar aire alrededor del sujeto. No rellenar huecos con elementos decorativos.

### 5.3. Modos de texto y estructura

Antes de componer, elegir uno de estos tres modos. La esquina morada está presente en los tres.

**Modo A — Banda inferior.** El texto es es el gancho y la imagen no lo cuenta sola. Ejemplos: `2 AÑOS DESPUÉS`, `TERMINÉ EL REFUGIO`, `UNITY 6.7: ¿QUÉ CAMBIÓ?`.

```text
┌──────────────────────────────────────────────────────────┐
│◢ ESQUINA                                                 │
│                                                          │
│                 CONTENIDO PRINCIPAL                      │
│                                                          │
├──────────────────────────────────────────────────────────┤
│ /  TITULAR EN BLANCO + PALABRA CLAVE EN LIMA             │
└──────────────────────────────────────────────────────────┘
```

**Modo B — Placa sobre la imagen.** El texto refuerza el gancho, pero la imagen necesita toda la altura. Una placa corta, preferentemente rectangular (grafito o lima), sobre la escena, sin banda inferior.

```text
┌──────────────────────────────────────────────────────────┐
│◢ ESQUINA                                                 │
│                                                          │
│            CONTENIDO A PANTALLA COMPLETA                 │
│                                                          │
│  [ PLACA CORTA ]                                         │
└──────────────────────────────────────────────────────────┘
```

**Modo C — Sin texto o solo una etiqueta.** El contraste visual lo cuenta todo: una transformación evidente, una criatura, un resultado espectacular. Como máximo una etiqueta breve (`DÍA 30`, `ANTES`), salvo en split screen, donde se utilizan dos etiquetas de estado en la parte superior, ligeramente inclinadas, detrás de los sujetos, con una flecha de transformación y sin banda inferior (ver A4).

```text
┌──────────────────────────────────────────────────────────┐
│◢ ESQUINA                                                 │
│                                                          │
│                 SUJETO + CONTRASTE                       │
│                                       [ ETIQUETA ]       │
└──────────────────────────────────────────────────────────┘
```

**Criterio de elección:**

- Si al quitar el texto la miniatura se entiende y genera curiosidad, usar **modo C**.
- Si el texto es lo que abre la pregunta (un tiempo, una cifra, una promesa), usar **modo A**.
- Si el texto ayuda pero la banda le quitaría altura al sujeto, usar **modo B**.
- Ante la duda entre A y B, preferir B.

La banda inferior es opcional. En split screen se utiliza el modo C con dos etiquetas superiores y una flecha, sin banda inferior (ver A4).

### 5.4. Dimensiones de plantilla recomendadas

| Elemento | Valor inicial a 1280 × 720 | Criterio |
| --- | --- | --- |
| Lienzo | 1280 × 720 | 16:9 |
| Marco exterior | Ninguno | Regla aprobada: contenido hasta los bordes, sin contorno perimetral |
| Radio de esquinas del lienzo | 0 px | YouTube aplica su propio redondeado |
| Área de imagen | 80–84 % de la altura con banda (modo A); 100 % en modos B y C | Protagonista principal |
| Banda inferior (solo modo A) | 16–20 % de la altura (115–144 px) | Grafito sólido o casi opaco |
| Barra morada inferior (solo modo A) | 26–38 px de ancho aparente | Paralelogramo, inclinación aproximada de 12°–18° respecto a vertical |
| Padding horizontal del titular | 54–80 px tras el borde izquierdo | Separación de la barra y el texto |
| Distribución split screen | 45/55 (576/704 px en el punto medio) | Estado inicial a la izquierda; resultado a la derecha |
| Placas superiores del split | Ancho: 65–80 % del panel local; alto: 16–22 % del lienzo | Proporciones orientativas; sujeto dominante y texto legible |
| Inclinación de placas del split | 5°–8° respecto a la horizontal, ascendentes hacia la derecha | Misma inclinación en ambas placas |
| Flecha del split | 16–20 % del ancho del lienzo (205–256 px) | Centrada sobre el divisor, de izquierda a derecha; ajustar al espacio entre sujetos |
| Margen de seguridad de contenido | 24–36 px | Evitar cortes innecesarios |
| Zona de duración de YouTube | Últimos 120 × 50 px, aprox., abajo a la derecha | No colocar allí información crítica cuando pueda evitarse |

**Regla aprobada:** eliminar completamente el marco exterior para dar mayor amplitud visual y evitar recortes visibles por el redondeado de YouTube. No añadir marcos interiores perimetrales, líneas laterales ni trazos parciales de esquina como sustitutos. Los contornos de paneles internos y los divisores de comparaciones siguen permitidos.

### 5.5. Modo A: banda inferior y titular

- Banda inferior horizontal de lado a lado, en `#0F1115`, sin línea blanca separadora superior como elemento fijo de plantilla.
- Barra diagonal morada al principio de la banda. Debe ser plana, con el mismo ángulo y posición relativa en todas las miniaturas que usen banda.
- Texto alineado a la izquierda tras la barra y centrado verticalmente. No es obligatorio rellenar cada centímetro del ancho.
- Titular blanco con una parte significativa en verde lima.
- Preferir 2–4 palabras. No repetir el título completo de YouTube cuando la imagen puede contar parte de la historia.
- Si la miniatura lleva etiquetas internas (`ANTES`, `DÍA 30`), la banda no repite su mensaje: o se quita la banda (modo C) o se quitan las etiquetas.
- Dejar margen derecho suficiente para que la duración superpuesta por YouTube no oculte el mensaje decisivo. No dibujar una duración ficticia dentro del archivo.

Ejemplos: `EL RETO: EVOLUCIONARLO`, `TERMINÉ EL REFUGIO`, `UNITY 6.7: ¿QUÉ CAMBIÓ?`, `2 AÑOS DESPUÉS`.

### 5.6. Modo B: placa de texto

- Preferir una placa rectangular, plana, de color grafito `#0F1115` con texto blanco y palabra clave lima, o lima `#B6F500` con texto grafito. Una inclinación moderada de 10°–12° es opcional solo si aporta valor a la composición.
- Ajustar la placa al texto con padding uniforme y suficiente; evitar formas sobredimensionadas, biseles, degradados y adornos. Las etiquetas del split screen siguen las reglas específicas de A4.
- Una sola placa por miniatura, con 1 a 4 palabras en Sora ExtraBold.
- Posición preferente: parte inferior izquierda o junto al sujeto, sin tapar caras ni elementos determinantes y fuera de la zona de duración de YouTube.
- Anchura máxima orientativa: 45 % del lienzo. Si el texto no cabe, acortarlo.
- Sin contornos dobles ni sombras gruesas. Una sombra suave bajo la placa es suficiente si el fondo es complejo.

### 5.7. Imágenes, fondos y fotografía

- Usar imágenes reales del juego o capturas del editor cuando sean relevantes. Priorizar la conservación de los recursos originales aportados frente a su reinterpretación mediante IA; aplicar cambios de composición y de capa gráfica sin alterar innecesariamente los sujetos. No presentar una ilustración conceptual como gameplay implementado.
- El resultado mostrado debe parecerse al que aparece en el vídeo. Un render mucho más pulido que lo que se ve en el juego aumenta los clics pero perjudica la retención y la confianza.
- Escoger un sujeto dominante o dos si hay comparación. El fondo debe dar contexto, no acumular elementos pequeños.
- Un fondo de Unity puede mostrar la rejilla, un editor oscuro o una escena reconocible. Un devlog puede usar gameplay a pantalla completa. Un reto puede contrastar la escena básica con el resultado final.
- Se admite desenfoque suave, viñeta o reducción localizada de saturación para dar prioridad al sujeto.
- La cara del creador es opcional: utilizarla si aporta reacción, opinión, cercanía o emoción. No es necesaria cuando el antes/después es suficientemente potente.
- Cuando aparezca la cara, utilizar fotografía real proporcionada por el creador, con recorte limpio y luz natural; no cambiar sus rasgos ni añadir iluminación artificial exagerada.
- Los efectos de velocidad o contornos de silueta se reservan para aquellos retos en los que mejoren la lectura, no son decoración obligatoria de marca.

## 6. Plantillas por categoría de vídeo

Las estructuras cambian; la esquina, la paleta, la jerarquía tipográfica y el principio de texto único se conservan. La banda inferior se usa según el modo elegido en 5.3. Los textos son ejemplos, no requisitos para cada publicación.

### A. Retos y evolución

**Aplicación:** «Hice un juego en N tiempo», «Día 1 vs Día 100», prototipo frente a resultado final, comparaciones visuales y «X años después».

**El split screen (A4) es la opción preferente cuando el gancho es un antes/después, una evolución temporal o una comparación visual clara.** No es una excepción ni una última opción: permite mostrar ambos estados de forma reconocible y transmitir el cambio de inmediato. Los patrones A1, A2 y A3 son alternativas cuando el resultado necesita dominar toda la escena o cuando otro encuadre comunica mejor el cambio. No hay un orden obligatorio de prueba; para comparaciones claras, considerar primero A4.

#### A1. Resultado dominante + recuadro de origen

El resultado final ocupa toda la imagen. El estado inicial aparece como recuadro pequeño en una esquina (no en la esquina morada), con una etiqueta breve.

```text
┌─────────────────────────────────────────────┐
│◢ ESQUINA                                    │
│                                             │
│        RESULTADO A PANTALLA COMPLETA        │
│                                             │
│  [ ORIGEN ]                      [ ETIQUETA ]│
└─────────────────────────────────────────────┘
```

- Recuadro de origen: entre el 18 % y el 25 % del ancho, apagado (menos saturación), con contorno blanco fino y etiqueta `ANTES` o `HACE 2 AÑOS`.
- El resultado lleva la etiqueta en lima, si se usa.
- No añadir flecha: el recuadro ya establece la relación.

#### A2. Sujeto en transformación

Un único objeto o personaje que cambia de estado dentro de la misma imagen: mitad prototipo y mitad resultado, o un recorte que revela el acabado final. Cuenta la transformación sin dividir el lienzo en dos paneles.

- Mantener la silueta del sujeto reconocible en ambas mitades.
- La parte inicial, plana y apagada. La parte final, detallada y saturada.
- Etiqueta opcional única (`1 DÍA`, `DÍA 30`).

#### A3. Contraste por escala y saturación

El estado inicial es pequeño, gris y plano; el final es grande y saturado. Sin divisor. Útil cuando el sujeto es el mismo (personaje, enemigo, escenario) y el cambio es de calidad o de añadidos.

#### A4. Split screen — opción preferente para comparaciones

Usarlo como primera opción cuando existan dos estados diferenciados y el contraste entre ellos sea el gancho. No sustituir automáticamente una comparación clara por una transformación artificial o un recuadro pequeño. Reglas:

- **Distribución 45/55:** estado inicial a la izquierda (45 % del área) y resultado a la derecha (55 %). El divisor debe cruzar la mitad de la altura en el 45 % del ancho: 576 px en 1280 × 720 o 864 px en 1920 × 1080. Así se favorece el resultado sin reducir en exceso el panel inicial.
- **Divisor blanco diagonal**, con inclinación moderada de 12°–17° respecto a la vertical. Evitar inclinaciones extremas y mantener ambos sujetos completos en sus zonas relevantes. El divisor se combina siempre con una única flecha horizontal de transformación.
- **Contraste claro:** diferenciar ambos estados mediante el contenido, el color, la luz o la saturación. Los fondos distintos son preferibles, pero un mismo fondo no impide usar split si el cambio de los sujetos se distingue inmediatamente.
- **Sujetos grandes** en ambos paneles, legibles a 320 × 180 px. El resultado debe dominar, sin hacer irreconocible el estado inicial. Conservar los modelos y capturas originales cuando se hayan aportado.
- **Textos siempre arriba:** las etiquetas de comparación (`DÍA 1` / `DÍA 10`, `ANTES` / `DESPUÉS`, etc.) se colocan en la parte superior de sus respectivos paneles, nunca abajo. Centrar cada una visualmente en su panel, a alturas similares, dejando libre la banda morada superior izquierda.
- **Placas ligeramente inclinadas:** utilizar rectángulos planos con una inclinación ascendente hacia la derecha de aproximadamente 5°–8° respecto a la horizontal, coherente en ambos paneles. No añadir contornos gruesos, degradados ni adornos. Mantener Sora Extrabold, en mayúsculas, con contraste y padding suficientes. La inclinación del conjunto no implica sustituir la fuente.
- **Placas detrás del sujeto:** situar el conjunto de placa y texto entre el fondo y el sujeto recortado, de forma que la silueta del protagonista se superponga visiblemente a una parte de la placa (preferiblemente su borde inferior). No cubrir la cara, la cabeza ni las zonas que definen al sujeto con la placa. Evitar que el solape oculte letras o cifras necesarias para comprender la comparación.
- **Tamaño y jerarquía:** tomar como referencia un ancho aproximado del 65–80 % del panel en la zona superior y una altura del 16–22 % del lienzo (115–158 px en 1280 × 720). Son medidas orientativas, no obligan a agrandar las placas si compiten con el contenido. El sujeto es el primer foco, la etiqueta el segundo y la flecha un elemento de conexión. Mantener el sujeto final más grande y ajustar las placas a la longitud del texto sin deformar la tipografía.
- **Flecha obligatoria de transformación:** una única flecha horizontal, sólida, de silueta ancha y sencilla, apuntando desde el estado inicial hacia el resultado. Colocarla sobre el divisor, aproximadamente a media altura, en el espacio entre los sujetos; puede solapar ligeramente sus bordes, pero nunca ocultar sus rasgos principales. Usar preferentemente verde lima `#B6F500`, con un contorno blanco o grafito de la paleta si es necesario para separar la flecha del fondo. Se mantiene la alternativa roja semántica permitida en la sección 2, sin convertirla en color corporativo. Evitar sombras gruesas, efectos de brillo y flechas adicionales. El tamaño inicial orientativo es del 16–20 % del ancho del lienzo; reducirlo si compite con los protagonistas o las etiquetas.
- **Código de color:** estado inicial en placa blanca `#FFFFFF` con texto grafito `#0F1115` (o grafito con texto blanco); estado final en placa lima `#B6F500` con texto grafito. Las placas comparten tratamiento y altura.
- **Texto único:** las dos etiquetas forman un único mensaje comparativo; no repetirlo en un titular o banda inferior. Usar modo C, sin banda inferior.
- Respetar los márgenes de seguridad de 24–36 px a 1280 × 720 y dejar libre de información crítica la zona inferior derecha reservada a la duración de YouTube. Ajustar la posición de las placas dentro de sus respectivos paneles para no invadir la esquina morada ni cruzar el divisor, manteniéndolas arriba.

```text
┌─────────────────────────────────────────────┐
│◢ ESQUINA            /                       │
│   [ ANTES ]↗       /     [ DESPUÉS ]↗       │
│   SUJETO INICIAL  /       SUJETO FINAL      │
│   (sobre placa)  ━━━▶     (sobre placa)     │
│                 /                           │
│   (fondo A)    /          (fondo B)         │
└─────────────────────────────────────────────┘
```

**Ejemplo A4 — de prototipo a monstruo:** cápsula de Unity a la izquierda (45 %), criatura original a la derecha (55 %), divisor blanco diagonal y etiquetas superiores `DÍA 0` (blanca) y `DÍA 1` (lima), ligeramente inclinadas y parcialmente detrás de los sujetos. Una flecha horizontal de izquierda a derecha sobre el divisor, sin banda inferior.

**Ejemplo A1 — evolución:** gameplay del resultado a pantalla completa; recuadro de origen con la escena inicial; etiqueta `DÍA 30` en lima.

**Ejemplo A2 — transformación:** cápsula gris de Unity que se convierte, de un lado a otro de su silueta, en el enemigo final; etiqueta única `1 DÍA`.

**Ejemplo A3 — mejora de sistemas:** personaje de pixel art grande en primer plano con un único cambio visible (por ejemplo, la interfaz de supervivencia); el estado anterior, pequeño y apagado en un recuadro.

### B. Devlogs y avances — Zombie Crew / otros proyectos

**Aplicación:** nuevas mecánicas, avances del refugio, sistemas de supervivencia, pruebas, hitos, escala del proyecto a lo largo del tiempo y nuevos proyectos propios.

- Usar una escena protagonista a pantalla completa para avances individuales. Cuando el gancho sea una evolución o un antes/después claramente visible, priorizar el split screen (A4).
- Elegir modo A, B o C según 5.3.
- Si el cambio protagonista se pierde entre muchos elementos pequeños (hordas, mapas), aislar con foco de luz y fondo desenfocado antes de añadir flechas.
- Si aporta continuidad, colocar una etiqueta de proyecto pequeña junto a la esquina superior izquierda, sin invadir la banda morada: fondo lima, texto grafito (Sora).
- Mostrar la mejora concreta mediante gameplay, UI real o un elemento protagonista grande.
- La cara es opcional; si aparece, debe ocupar un área secundaria y mirar hacia el contenido cuando sea posible.
- Evitar listas de muchas funcionalidades, iconos pequeños, números de versión inventados o etiquetas que repitan el titular.

**Ejemplo B1 — refugio (modo A):** captura isométrica del refugio terminado como protagonista; etiqueta `ZOMBIE CREW` cerca de la esquina; titular `TERMINÉ EL REFUGIO`, con `REFUGIO` en lima. Usar una captura real del proyecto al publicar.

**Ejemplo B2 — nuevo sistema (modo B):** gameplay de saqueo con un objeto o panel destacado; placa `NUEVO SISTEMA DE LOOT`, destacando `LOOT`.

**Ejemplo B3 — escala y tiempo (modo A + foco de luz):** jugador iluminado en el centro, horda desenfocada alrededor; banda con `2 AÑOS DESPUÉS`. Opcional: recuadro del estado antiguo (patrón A1) si se quiere pagar visualmente la comparación que el texto promete. Sin flecha si el foco de luz ya guía la mirada.

### C. Unity, noticias y análisis de gamedev

**Aplicación:** versiones del motor, opiniones, noticias, comparativas de herramientas y curiosidades de desarrollo.

- Composición con dos focos complementarios: fotografía del creador y producto, logotipo, versión o escena del editor.
- Si aparece la cara, colocarla preferentemente a la izquierda, debajo o a la derecha de la esquina morada, ocupando aproximadamente 30–38 % del ancho. Puede invertirse si la escena lo necesita, sin mover el sello de marca.
- A la derecha, un elemento reconocible: logotipo de Unity, captura del editor o número de versión grande. Evitar llenar el fondo de ventanas y texto técnico ilegible.
- Fondo neutro grafito, captura del editor o escena temática con contraste controlado. Se permite una placa diagonal lima detrás del sujeto, con moderación (cuenta para el presupuesto de diagonales).
- El texto sigue la regla de modo único (5.3); en este tipo de vídeo suele ser el modo A.

**Ejemplo C1 — Unity 6.7:** foto real del creador en la izquierda, logotipo Unity y versión `6.7` en lima a la derecha, editor de fondo; titular `UNITY 6.7: ¿QUÉ CAMBIÓ?` o una pregunta más breve si la versión ya domina la composición.

**Ejemplo C2 — curiosidad:** un elemento de juego muy reconocible, captura de la técnica o resultado y titular como `¿CÓMO LO HICIERON?`. No hace falta mostrar al creador en todas las piezas.

## 7. Motion graphics — extensión propuesta

Trasladar la identidad a gráficos explicativos que acompañan la narración, no necesariamente a marcos permanentes de pantalla. La esquina morada y la barra morada se pueden usar como firma de aperturas y rótulos, sin repetirlas obligatoriamente en cada plano.

### 7.1. Lenguaje gráfico

- Fondos grafito `#0F1115`, texto blanco y superficies neutras. También usar composiciones transparentes sobre vídeo cuando convenga.
- Morado para estructura, separadores, barras diagonales y rótulos; lima para el dato decisivo, el objetivo, el resultado o una selección.
- Cian para datos secundarios, relaciones técnicas o elementos informativos, de manera puntual.
- Iconos sencillos, trazos de grosor consistente y esquinas discretamente redondeadas. No usar marcos de ciencia ficción, HUDs complejos o brillos permanentes.
- Composición con pocas capas, espacio negativo y jerarquía clara. Mantener las fuentes de marca.

### 7.2. Componentes reutilizables

| Componente | Diseño | Movimiento recomendado |
| --- | --- | --- |
| Separador de capítulo | Fondo grafito, barra morada, titular Sora blanco/lima | Barra entra lateralmente; titular aparece por máscara |
| Lower third | Placa grafito, barra diagonal morada, nombre blanco y dato secundario en Montserrat | Entrada lateral corta con suavizado |
| Énfasis de palabra | Texto Sora con una palabra lima | Aparición por escala suave o máscara |
| Comparación antes/después | Estado final dominante con recuadro del estado inicial, o dos paneles con etiquetas Sora Extrabold si el contraste lo justifica | Revelado del recuadro o de los paneles; flecha opcional |
| Contador o progreso | Número Sora, indicador lima y pistas grafito | Incremento ligado a los datos reales; sin cifras inventadas |
| Diagrama explicativo | Bloques neutros, relaciones sencillas, lima para el nodo activo | Aparición secuencial sincronizada con la narración |
| Tarjeta de funcionalidad | Icono o captura, título blanco y barra morada | Entrada por opacidad y desplazamiento pequeño |
| Señalización sobre gameplay | Flecha, contorno o llamada local en lima/morado | Entrada breve, seguimiento del elemento si hace falta |

### 7.3. Ritmo y animación

Valores recomendados, ajustables al montaje:

- Entrada breve: 0.20–0.35 s.
- Salida: 0.15–0.25 s.
- Transición de capítulo: 0.35–0.60 s, sin alargar innecesariamente la pausa.
- Desplazamiento moderado (aprox. 20–60 px en 1080p); aplicar easing de entrada/salida natural.
- Animar información por orden de lectura, en sincronía con lo que dice el narrador.
- Mantener el texto visible el tiempo suficiente para leerlo; no imponer una duración fija a todos los gráficos.
- Evitar rebotes excesivos, flashes, glitches, partículas aleatorias y transiciones que distraigan del contenido.

### 7.4. Entrega para edición en DaVinci Resolve

- Formato horizontal: 1920 × 1080 o resolución del proyecto (p. ej., 3840 × 2160); fotogramas por segundo iguales a los de la línea de tiempo.
- Para clips con fondo opaco: MP4/H.264 de alta calidad como opción compatible. Para material intermedio, preferir un códec de edición de alta calidad.
- Para superposiciones transparentes: ProRes 4444 con canal alfa si el flujo lo soporta, o secuencia PNG RGBA. No asumir que MP4/H.264 conserva transparencia.
- Mantener fuentes, gráficos, duraciones y colores editables en el proyecto fuente siempre que sea posible.
- Para gráficos de pantalla completa, usar un margen de seguridad inicial del 5 % en texto y elementos relevantes.
- Los gráficos deben ser deterministas y sincronizables: el mismo diseño y la misma animación al renderizar con los mismos datos.

## 8. Diseño del canal — extensión propuesta

**Avatar:** conservar el astronauta actual. No se modifica la foto de perfil del canal. El astronauta puede utilizarse en el banner y otras composiciones ajenas a las miniaturas, pero no en la banda superior izquierda.

**Banner:** fondo grafito, astronauta original, nombre `Juan Merón` en Sora ExtraBold y una barra diagonal morada. Usar verde lima en un acento o en una breve frase de posicionamiento. Evitar que el banner se asocie exclusivamente a Zombie Crew: debe seguir funcionando si el creador cambia de proyecto o publica un reto de otro género.

**Miniaturas de playlists:** reutilizar el lenguaje de la esquina, las placas y la tipografía, sin añadir ornamentos futuristas.

**Shorts / formato vertical:** usar la misma jerarquía cromática y tipográfica, pero adaptar la posición del texto y de la firma gráfica a la zona visible y a los controles de la plataforma. No recortar una miniatura horizontal sin recomponerla.

## 9. Assets y estructura sugerida

El siguiente árbol es una propuesta para centralizar recursos en un repositorio y compartirlos con agentes de IA o con el editor. Los archivos enumerados son nombres sugeridos; este documento no los genera ni presupone que existan.

```text
brand/
├── DESIGN.md
├── assets/
│   ├── avatar-original.webp
│   ├── avatar-transparent.png
│   ├── corner-purple.svg
│   ├── title-accent-purple.svg
│   └── icons/
├── references/
│   ├── style-1-refined.webp
│   ├── corner-reference.webp
│   └── iteration-1-thumbnails/
├── templates/
│   ├── thumbnail-mode-a-band/
│   ├── thumbnail-mode-b-plate/
│   ├── thumbnail-mode-c-no-text/
│   ├── thumbnail-inset-comparison/
│   ├── thumbnail-split-screen/
│   └── motion-graphics/
└── exports/
```

Conservar el avatar original como recurso maestro. La versión transparente debe derivar de él mediante una máscara de recorte, no mediante una reinterpretación. Utilizar las fuentes reales instaladas en el entorno de producción; no generar texto definitivo dentro de una imagen si se necesita editarlo o reproducirlo con precisión.

## 10. Restricciones: qué evitar

- Rediseñar el astronauta o introducir una mascota nueva.
- Añadir el avatar, iconos, texto u otros elementos sobre la banda morada superior izquierda de las miniaturas.
- Añadir un marco exterior o redondear las esquinas del lienzo exportado.
- Usar una estética HUD futurista, marcos cian luminosos, paneles tecnológicos arbitrarios o bordes de neón.
- Volver a la combinación genérica dominante de rojo y amarillo como identidad de marca.
- Aplicar iluminación falsa excesiva a los rostros, filtros intensos o rostros generados que sustituyan una foto real.
- Usar imágenes con tipografía deformada, resplandores exagerados, múltiples contornos y sombras gruesas sin función.
- Introducir el nombre del canal, números de versión, badges, logos o títulos repetidos en todas las miniaturas.
- **Forzar un split screen cuando no hay dos estados relevantes o cuando el cambio es demasiado pequeño para distinguirse.** En comparaciones claras, no descartar el split por preferencia automática de otras plantillas.
- **Añadir la banda inferior por inercia cuando la imagen ya cuenta la historia, o cuando repetiría el mensaje de otra etiqueta.**
- **Repetir el mismo mensaje en etiquetas, banda y título de YouTube.**
- **Usar más de una flecha, omitir la flecha obligatoria en A4 o, fuera de A4, añadir una flecha cuando un foco de luz u otro recurso ya dirige la mirada.**
- **Mostrar varios cambios a la vez (interrogante, barras de interfaz, personaje nuevo, efectos) en lugar de uno protagonista.**
- **Usar un sujeto demasiado pequeño para leerse a 320 × 180 px, especialmente en pixel art.**
- **Superar el presupuesto de diagonales (esquina + dos recursos como máximo; el par de placas inclinadas de A4 cuenta como un recurso).**
- Añadir elementos innecesarios por rellenar huecos; las zonas de descanso visual son útiles.
- Priorizar la plantilla sobre el gancho del vídeo. La coherencia visual no debe sacrificar comprensión ni curiosidad.

## 11. Validación y mejora continua

### Checklist antes de exportar una miniatura

- [ ] El formato es 16:9 y no hay contenido cortado por accidente.
- [ ] No hay marco exterior ni esquinas redondeadas en el archivo; la banda inferior, si existe, no lleva separador blanco fijo.
- [ ] La esquina superior izquierda contiene únicamente la banda morada, sin avatar ni elementos superpuestos.
- [ ] Se ha elegido un modo de texto (A, B o C) y la miniatura lo cumple. Si hay banda, se ve la barra diagonal morada al inicio.
- [ ] El texto aparece una sola vez y tiene entre 1 y 4 palabras (o ninguna).
- [ ] La tipografía y los colores corresponden a los tokens de este documento.
- [ ] Solo la palabra o fragmento clave del titular usa lima.
- [ ] Hay un único foco dominante y un único cambio protagonista.
- [ ] Se entiende el tema sin necesidad de leer el título de YouTube.
- [ ] El texto y el sujeto son legibles a 320 × 180 px y, como comprobación exigente, a 160 × 90 px.
- [ ] El protagonista es reconocible y no compite con la firma gráfica.
- [ ] La superposición de la duración no oculta información esencial.
- [ ] Si es split screen, la distribución es 45/55 a favor del resultado, el divisor es blanco y diagonal, y el contraste entre estados se entiende inmediatamente.
- [ ] Si es split screen, las dos etiquetas están arriba, en placas planas con inclinación moderada y coherente, parcialmente detrás de los sujetos, con texto legible en Sora Extrabold, colores de A4 y sin banda inferior. Las placas no compiten con los protagonistas ni invaden la esquina morada.
- [ ] Si es split screen, hay una única flecha horizontal sobre el divisor, de izquierda a derecha, subordinada a los sujetos y las etiquetas. La duración de YouTube no oculta información crítica.
- [ ] Hay como máximo una flecha y no se superan dos recursos diagonales además de la esquina.
- [ ] No hay elementos futuristas, decoraciones genéricas o efectos innecesarios.
- [ ] Las capturas y los resultados representados corresponden al contenido del vídeo o se identifican claramente como conceptuales.

### Lecciones de la primera tanda (referencia para agentes y editor)

| Miniatura | Qué funcionó | Qué cambiar |
| --- | --- | --- |
| «De prototipo a monstruo» (DÍA 0 → DÍA 1) | Contraste fuerte entre cápsula en el editor y criatura; paleta de marca coherente | Mantener el split A4: 45/55, placas superiores ligeramente inclinadas y detrás de los sujetos (`DÍA 0` y `DÍA 1`), una flecha de transformación y sin banda inferior. Conservar la criatura original, moderar los efectos y respetar los colores corporativos exactos |
| «Antes y ahora» (pixel art) | La codificación blanco = antes y lima = ahora es clara | Aumentar el tamaño del personaje y el contraste entre estados; mostrar un único cambio protagonista. Mantener el split si la evolución se entiende de inmediato; usar A3 si no se distingue |
| «2 años después» | La mejor de la tanda: foco de luz, fondo desenfocado y texto como gancho; la banda tiene sentido | La flecha sobra porque el foco ya guía la mirada. Opcional: recuadro del estado antiguo que pague la comparación que promete el texto |

### Iteración

Mantener la firma visual constante en las primeras publicaciones, variando el encuadre, la frase y los sujetos. Preparar variantes de una misma miniatura cuando sea útil para probar el gancho (por ejemplo, la misma imagen en modo A y en modo B). Evaluar el CTR en relación con la fuente de tráfico, impresiones, audiencia y antigüedad del vídeo, además del tiempo de visualización; no atribuir un cambio de rendimiento únicamente al color o al estilo.

Revisar el conjunto de miniaturas a tamaño de feed: el canal debe parecer una familia reconocible, no un conjunto de piezas idénticas. Si una plantilla concreta perjudica la lectura, ajustar primero la distribución interna antes de modificar los elementos de identidad.

## 12. Instrucciones para agentes de IA

Cuando se utilice este archivo como contexto de Google Antigravity, Claude Code, Codex u otro agente:

1. Leer este documento y utilizar los recursos maestros disponibles antes de crear una composición.
2. Identificar el gancho del vídeo y la categoría (retos y evolución, devlog, análisis/gamedev). Después, **elegir el modo de texto (A, B o C) según 5.3** antes de colocar ningún elemento.
3. **Priorizar el split screen (A4) cuando el gancho sea una comparación o evolución clara.** Aplicar distribución 45/55, divisor blanco diagonal y dos etiquetas superiores en Sora Extrabold (blanca o grafito para el inicio, lima para el resultado), con placas ligeramente inclinadas y parcialmente ocultas detrás de los sujetos, sin perder legibilidad. Priorizar el tamaño de los sujetos y añadir una única flecha horizontal de izquierda a derecha sobre el divisor, preferentemente lima. No añadir banda inferior. Considerar A1, A2 o A3 si comunican mejor el cambio, sin relegar automáticamente el split.
4. **No añadir la banda inferior por defecto.** Solo en modo A, cuando el texto es el gancho.
5. Mantener los cinco HEX exactos, las tres familias tipográficas y la firma de esquina definida.
6. En las miniaturas, colocar únicamente la banda morada en la esquina superior izquierda. No añadir el avatar ni generar un sustituto. No añadir marco exterior ni redondear el lienzo; no incorporar un separador blanco fijo sobre la banda inferior.
7. Aplicar la regla de texto único: un mensaje, 1–4 palabras, una sola vez. No duplicar el título de YouTube.
8. Un único cambio protagonista, un foco dominante y como máximo una flecha. Si el entorno tiene muchos elementos pequeños, aislar al protagonista con foco de luz o desenfoque.
9. Respetar el presupuesto de diagonales: esquina más dos recursos como máximo. En A4, el divisor y el par de placas inclinadas constituyen esos dos recursos; la flecha es horizontal.
10. Usar fotografía real y gameplay aportado cuando corresponda. Si no están disponibles, distinguir los placeholders o imágenes conceptuales de los recursos definitivos. No presentar como resultado del juego una imagen que no se corresponda con él.
11. Crear texto y formas mediante capas editables (SVG, HTML/CSS, componentes de animación, herramientas de diseño o equivalente), cuando el flujo de trabajo lo permita.
12. Para motion graphics, reutilizar componentes, tokens de color y animaciones coherentes. Renderizar en la resolución, FPS y formato acordados.
13. Comprobar el resultado visual a escala reducida (320 × 180 px) y resolver fallos de lectura, solapes y contraste.
14. No introducir nuevos colores corporativos, fuentes, logotipos o adornos sin una decisión explícita del creador.
15. Si una medida propuesta no se adapta al caso, ajustarla sin alterar la firma principal y documentar el ajuste.

## 13. Creación de motion graphics para YouTube

El creador grabará las animaciones con OBS para incorporarlas posteriormente al vídeo. Deben ser **sencillas, vibrantes y fáciles de entender**, manteniendo la identidad visual del canal.

### 13.1. Diseño visual

- Trabajar en formato 16:9, con una resolución de referencia de 1920 × 1080.
- Utilizar los colores corporativos exactos. Grafito `#0F1115` para el fondo, blanco `#FFFFFF` para textos, lima `#B6F500` para destacar la etapa activa y morado `#A78BFA` para estructuras y conexiones. Reservar el cian `#22D3EE` para detalles secundarios cuando sea necesario.
- Incorporar la esquina triangular morada superior izquierda, limpia y sin elementos superpuestos.
- Usar Sora ExtraBold para títulos y Montserrat para etiquetas y textos de apoyo. Priorizar formas planas, iconos sencillos y espacio negativo.
- Evitar efectos neón, partículas, parpadeos, marcos futuristas y elementos decorativos innecesarios.

### 13.2. Construcción de la animación

1. Leer el fragmento del guion e identificar las ideas que deben representarse visualmente.
2. Convertirlas en una secuencia gráfica clara. Utilizar bloques, conexiones, iconos o personajes simples según lo que facilite la comprensión.
3. Crear un HTML autocontenido con SVG, CSS y JavaScript. Mantener textos, formas, colores y tiempos editables e incrustar las fuentes para funcionar sin conexión.
4. Animar las entradas mediante opacidad y desplazamientos suaves de 20–60 px. Usar entradas de 0,20–0,35 segundos y transiciones de 0,35–0,60 segundos como referencia.
5. Sincronizar la aparición de elementos con el orden de la narración. Destacar en lima el elemento activo y conservar visibles los anteriores cuando ayuden a entender el proceso.
6. Ajustar la duración al guion y mantener el resultado final unos segundos para facilitar la edición.

### 13.3. Reproducción y grabación con OBS

- Reproducir automáticamente al abrir el archivo y detenerse en el último fotograma.
- Mantener los controles ocultos durante la grabación. No incluirlos dentro del gráfico.
- Incorporar estos atajos de teclado.
  - **F** — Pantalla completa.
  - **R** — Reiniciar desde el principio.
  - **Espacio** — Pausar o continuar.
  - **H** — Mostrar u ocultar controles.
- Permitir avanzar por la línea temporal desde los controles visibles.

### 13.4. Validación

- Comprobar la legibilidad, el contraste y la ausencia de solapamientos, también a tamaño reducido.
- Verificar que la secuencia comunica correctamente el guion y que los elementos activos cambian en el orden previsto.
- Comprobar los tiempos, los atajos y la reproducción sin conexión.
- Mantener el fotograma final limpio y estable.

### 13.5. Ejemplos de referencia

- **Juego online** — Esquema secuencial con las casillas «Conceptos», «Conocimientos» y «Problemas», destacadas progresivamente en lima.
- **Domain Reload** — Personaje modificando código, conexión hacia Unity, indicador de compilación, confirmación de cambios reconocidos y una X sobre el paso de Domain Reload al entrar en Play.


---

**Resumen de identidad:** sin marco exterior + esquina morada diagonal sin avatar + verde lima en una sola palabra + tipografía Sora/Bebas Neue/Montserrat + un foco dominante y un texto único + split screen preferente en comparaciones claras (45/55, divisor blanco diagonal, etiquetas superiores ligeramente inclinadas detrás de los sujetos y una flecha horizontal de transformación) + banda inferior grafito con barra morada solo cuando el texto es el gancho.
