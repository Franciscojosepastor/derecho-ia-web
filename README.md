# FJ Abogados · Derecho de la IA — web

Web estática (HTML y CSS, sin dependencias ni compilación) lista para publicarse gratis en GitHub Pages.

## Publicarla en 10 minutos

1. Crea una cuenta en github.com si no la tienes.
2. Crea un repositorio público llamado `derecho-ia-web` y sube todos estos archivos (botón **Add file → Upload files**, arrastra el contenido de la carpeta).
3. En el repositorio: **Settings → Pages → Build and deployment → Source: Deploy from a branch**, rama `main`, carpeta `/ (root)`. Guarda.
4. En uno o dos minutos la web estará en `https://TU-USUARIO.github.io/derecho-ia-web/`, con HTTPS.

## Antes de publicar, sustituye

| Dónde | Qué |
| --- | --- |
| `index.html` | Los formularios llegan a `reclamacionesadministrativas.com/articulo4.php`, que los guarda en el CRM. Si cambia el dominio de esta web, actualiza `A4_WEB` y `A4_ORIGENES` en ese archivo |
| `robots.txt`, `sitemap.xml` | `TU-DOMINIO` por tu dirección final |

## Dominio propio (opcional)

1. Compra el dominio (unos 12 €/año).
2. En **Settings → Pages → Custom domain** escribe el dominio. GitHub crea el archivo `CNAME`.
3. En tu proveedor de dominio, añade los registros DNS que indica la ayuda de GitHub Pages y activa **Enforce HTTPS**.

## Cambios

Edita los archivos directamente en GitHub (icono del lápiz) o en tu ordenador con cualquier editor. Cada cambio en la rama `main` se publica solo.

- Precios y servicios: sección `id="servicios"` de `index.html`.
- Colores y tipografía: variables al principio de `css/style.css`. Las fuentes (Source Serif 4 y Archivo, licencia libre OFL) están en `fonts/`: no se cargan de Google, así no se envían datos de los visitantes a terceros.
- El fluorescente amarillo (`<mark>`) se reserva para lo que es obligatorio cumplir; las notas en rojo del margen son las anotaciones del abogado.
- Logo: `img/logo.svg`.

La web no usa cookies ni analítica. Si añades Google Analytics u otra herramienta, actualiza `cookies.html` y añade un aviso de consentimiento.
