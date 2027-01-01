# Artículo 4 — web

Web estática (HTML y CSS, sin dependencias ni compilación) publicada en **https://articulo4.es** (Hostinger).

## Cómo se publica

Este repositorio es la copia de trabajo. Lo que se sube a `main` **no llega solo a la web**: hay que copiar los archivos a `public_html` de articulo4.es en Hostinger (todos menos `README.md`, `CNAME`, `.nojekyll` y `videos/LEEME.md`).

GitHub Pages queda solo para redirigir la dirección antigua (`franciscojosepastor.github.io/derecho-ia-web/`) a articulo4.es. De eso se encarga el archivo `CNAME`: no lo borres.

Los formularios llegan a `reclamacionesadministrativas.com/articulo4.php`, que los guarda en el CRM. Si cambia el dominio de esta web, actualiza `A4_WEB` y `A4_ORIGENES` en ese archivo.

## Cambios

Edita los archivos directamente en GitHub (icono del lápiz) o en tu ordenador con cualquier editor. Después, publica los cambios en Hostinger.

- Precios y servicios: sección `id="servicios"` de `index.html`.
- Colores y tipografía: variables al principio de `css/style.css`. Las fuentes (Source Serif 4 y Archivo, licencia libre OFL) están en `fonts/`: no se cargan de Google, así no se envían datos de los visitantes a terceros.
- El fluorescente amarillo (`<mark>`) se reserva para lo que es obligatorio cumplir; las notas en rojo del margen son las anotaciones del abogado.
- Logo: `img/logo.svg`.

La web no usa cookies ni analítica. Si añades Google Analytics u otra herramienta, actualiza `cookies.html` y añade un aviso de consentimiento.
