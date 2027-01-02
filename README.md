# Página web de Tower Engine

Sitio estático: no hay que compilar nada. GitHub Pages publica esta carpeta tal como está.

## Qué va y qué no

La página muestra lo que el motor permite hacer. No van los números de un juego en particular, como la vida, el daño o las resistencias de un monstruo: esos los elige quien usa el motor. Vale también para los PDF.

## Español e inglés

La página tiene los dos idiomas. Al cambiar un texto en español, cambiá también el inglés, que está al lado:

- En `index.html`, el inglés va en `data-en` (o `data-en-alt`, para la descripción de una imagen).
- En `contenido.js`, cada texto va dos veces: `["en español", "in English"]`.

La primera vez, la página se abre en español si el navegador está en español y en inglés si no. Para compartirla en un idioma, agregá `?lang=es` o `?lang=en` a la dirección.

## Cómo actualizarla

- **Versión nueva:** en `contenido.js`, agregá un bloque arriba de todo en `VERSIONES`. La página la suma sola a la tira de versiones y abre en ella.
- **Imagen nueva en la galería:** guardá en `img/` dos archivos, `nombre.webp` (1280 px de ancho o más) y `nombre_mini.webp` (640 x 360), y sumá una línea en `GALERIA`.
- **Documentos:** los PDF van en `documentos/`. Al cambiarlos, actualizá sus enlaces en `index.html`.
- **Sin descargas por ahora:** el instalador no va en este repositorio, porque todo lo que se sube queda público, también en el historial.

Después, en GitHub Desktop: "Commit" y "Push origin". La página se actualiza en unos minutos.
