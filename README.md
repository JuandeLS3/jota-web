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
- Para un nuevo WebGL, añade el reproductor y su compilación. El reproductor de [Slime Attack](games/slime-attack/index.html) muestra cómo enlazar el build y admitir `embed=1` y `lang=es`. No reutilices los archivos de compatibilidad de YouTube Playables en otros juegos salvo que los necesiten.
- `featured` es opcional. Destaca la portada en dos columnas cuando hay espacio. El orden del archivo decide cuáles son los seis primeros.
- La ficha de Slime Attack también tiene un enlace HTML de respaldo en ambas portadas. Si retiras el juego, sustituye esos dos enlaces.

## Sobre mí

Edita la biografía en [data/about.json](data/about.json). La portada usa `es` para español y `en` para inglés. Si el archivo o la traducción no están disponibles, se conserva la descripción del HTML.

Edita [data/socials.json](data/socials.json). Cada entrada genera una tarjeta en el orden del archivo. Sustituye las cifras de ejemplo por las oficiales antes de publicar. Usa un número entero en `value` (25000 se muestra como 25K). Puedes duplicar una entrada y cambiar `name`, `icon`, `url` y los textos de `label` para incorporar otra plataforma. Las cifras se leen directamente del JSON y son independientes del catálogo.

## Vista previa y vídeos

En Windows ejecuta `vista-local.cmd` y abre http://127.0.0.1:4173/es/. El servidor local sirve la copia [data/youtube-videos.json](data/youtube-videos.json) como respaldo. El título se mantiene como «Últimos vídeos». En Netlify, la función `youtube-videos` consulta las publicaciones del canal sin clave de API.

Las funciones de estadísticas de YouTube quedan disponibles para uso opcional. Si las usas, configura `YOUTUBE_API_KEY` en Netlify. No sustituyen los datos manuales de Sobre mí.

## Pruebas

Ejecuta `npm ci` y `npm test` con Node 22.12 o posterior. Comprueba ambas portadas en móvil y escritorio. Revisa las tarjetas, el efecto de escritura, los enlaces de contacto y el catálogo con más de seis títulos.
