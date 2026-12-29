# Web de Juan Merón

La portada en inglés está en `index.html` y la española en `es/index.html`. Comparten las fuentes locales, `css/creator.css`, los scripts de `js/` y el catálogo. Las licencias de las fuentes están en `css/fonts/`.

## Añadir un juego

Añade un objeto en [data/games.json](data/games.json) en la posición en la que deba aparecer. Guarda la portada en `img/` y usa rutas desde la raíz. Conviene que la composición funcione a 16:9 y mantenga el motivo principal centrado.

```json
{
    "title": "Nombre del juego",
    "cover": "/img/portada.webp",
    "description": {
        "es": "Descripción breve",
        "en": "Short description"
    },
    "tags": ["Android", "WebGL"],
    "featured": true,
    "web": "/games/nombre-del-juego/",
    "links": [
        { "label": "Google Play", "url": "https://play.google.com/store/apps/details?id=ID" },
        { "label": "itch.io", "url": "https://juanmeron.itch.io/slug" }
    ]
}
```

- Sustituye las rutas de ejemplo por destinos reales. Usa `web` para el reproductor interno, `links` para tiendas o descargas, o ambos. Mantén una ficha por título.
- `featured` es opcional. Destaca la portada en dos columnas cuando hay espacio. El orden del archivo decide cuáles son los seis primeros.
- La ficha de Slime Attack también tiene un enlace HTML de respaldo en ambas portadas. Si retiras el juego, sustituye esos dos enlaces.

### Integrar un juego de Unity para WebGL

1. Exporta el juego para Web y guarda `Build/` dentro de `games/nombre-del-juego/`. Si Unity genera `StreamingAssets/`, ponla al lado de `Build/` y conserva sus subcarpetas.
2. Copia el [index.html de Elevator Horror](games/elevator/index.html) a la carpeta del juego. Cambia el título, la descripción, la URL canónica y los nombres del juego en el HTML. Conserva los enlaces a `creator.css`, `webgl-player.css` y `webgl-player.js` para compartir la cabecera, el marco 16:9, el estado de carga y los botones.
3. En `data-build`, indica la ruta al cargador de Unity sin `.loader.js`. Por ejemplo, para `Build/MiJuego.loader.js`, usa `data-build="Build/MiJuego"`. Ajusta `data-company`, `data-product` y `data-version` según el HTML exportado por Unity. Si generas archivos `.unityweb` con **Decompression Fallback**, usa `data-build-suffix=".unityweb"`. Si la compilación lleva `.data`, `.framework.js` y `.wasm` sin comprimir, omite ese atributo.
4. Pon `"web": "/games/nombre-del-juego/"` en la ficha del catálogo. La portada abre el juego integrado y permite abrirlo en su propia página. `?embed=1` muestra solo el juego, y `?lang=es` cambia los textos y enlaces del reproductor.
5. Ejecuta `npm run build` y `node tools/preview.mjs --dist`. Prueba la página del juego y su ficha en escritorio y móvil. Comprueba los controles del propio juego, el audio, la pantalla completa y, si usas Addressables, la carga de contenido. Configura la interfaz, el idioma y los controles táctiles del juego dentro de Unity.

## Sobre mí

Edita la biografía en [data/about.json](data/about.json). La portada usa `es` para español y `en` para inglés. Si el archivo o la traducción no están disponibles, se conserva la descripción del HTML.

Edita [data/socials.json](data/socials.json). Cada entrada genera una tarjeta en el orden del archivo. Sustituye las cifras de ejemplo por las oficiales antes de publicar. Usa un número entero en `value` (25000 se muestra como 25K). Puedes duplicar una entrada y cambiar `name`, `icon`, `url` y los textos de `label` para incorporar otra plataforma. Las cifras se leen directamente del JSON y son independientes del catálogo.

## Vista previa y vídeos

En Windows ejecuta `vista-local.cmd` y abre http://127.0.0.1:4173/es/. El servidor local sirve la copia [data/youtube-videos.json](data/youtube-videos.json) como respaldo. El título se mantiene como «Últimos vídeos». En Netlify, la función `youtube-videos` consulta las publicaciones del canal sin clave de API.

Las funciones de estadísticas de YouTube quedan disponibles para uso opcional. Si las usas, configura `YOUTUBE_API_KEY` en Netlify. No sustituyen los datos manuales de Sobre mí.

## Publicación en Netlify

`npm run build` regenera `dist/` a partir de las rutas públicas de [tools/build.mjs](tools/build.mjs) e incluye cada carpeta de `games/` con su propio `index.html`. Si añades una página fuera de esas rutas, inclúyela en la lista. Netlify publica `dist/` y empaqueta las funciones desde `netlify/functions/`, según [netlify.toml](netlify.toml). Archivos del repositorio como `README.md` y `package.json` quedan fuera de la publicación.

Para comprobar la carpeta que se publicará, ejecuta `npm run build` y después `node tools/preview.mjs --dist`. Para probar también las funciones por HTTP, con Netlify CLI ejecuta `netlify dev --dir dist --offline`.

## Pruebas

Ejecuta `npm ci` y `npm test` con Node 22.12 o posterior. Comprueba ambas portadas en móvil y escritorio. Revisa las tarjetas, el efecto de escritura, los enlaces de contacto y el catálogo con más de seis títulos.
