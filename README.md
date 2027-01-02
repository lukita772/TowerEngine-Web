# Página web de Tower Arpg Engine

Sitio estático: no hay que compilar nada. GitHub Pages publica esta carpeta tal como está.

## Qué va y qué no

La página muestra lo que el motor permite hacer. No van los números de un juego en particular, como la vida, el daño o las resistencias de un monstruo: esos los elige quien usa el motor. Vale también para los PDF.

## Español e inglés

La página tiene los dos idiomas. Al cambiar un texto en español, cambiá también el inglés, que está al lado:

- En `index.html`, el inglés va en `data-en` (o `data-en-alt`, para la descripción de una imagen).
- En `contenido.js`, cada texto va dos veces: `["en español", "in English"]`.

La página principal está en español, y la inglesa en `en/`, que toma todo de `index.html`.

## Preguntas frecuentes y wiki

Las preguntas están en `index.html`, en la sección `preguntas`: cada una es un bloque `<details>`. El enlace a la wiki aparece solo cuando la wiki tiene publicada la página `Primer-mapa`.

## Google

- El título y la descripción que muestra Google están al principio de `index.html` y de `en/index.html`.
- El archivo `google4bf468338205ec45.html` no se borra ni se cambia: le demuestra a Google que el sitio es tuyo.
- Si la página se muda a un dominio propio, reemplazá `https://lukita772.github.io/TowerEngine-Web/` por la dirección nueva en `index.html`, `en/index.html` y `sitemap.xml`.

## Cómo actualizarla

- **Versión nueva:** en `contenido.js`, agregá un bloque arriba de todo en `VERSIONES`. La página la suma sola a la tira de versiones y abre en ella.
- **Imagen nueva en la galería:** guardá en `img/` dos archivos, `nombre.webp` (1280 px de ancho o más) y `nombre_mini.webp` (640 x 360), y sumá una línea en `GALERIA`.
- **Documentos:** los PDF están en `documentos/`. La página ya no los enlaza, pero la wiki sí: no los borres sin cambiar ese enlace.
- **Sin descargas por ahora:** el instalador no va en este repositorio, porque todo lo que se sube queda público, también en el historial.

Después, en GitHub Desktop: "Commit" y "Push origin". La página se actualiza en unos minutos.
