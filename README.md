# Mosaico

Web de películas y series para GitHub Pages. El contenido vive en `database.json` y se administra desde `admin.html`.

## Publicar
1. Sube todos los archivos a la raíz de un repositorio.
2. En **Settings → Pages**, elige **Deploy from a branch → main → / (root)**.
3. Abre `https://usuario.github.io/repositorio/`.

## Administrar
1. Abre `/admin.html`.
2. Pega tu API Key de TMDB para buscar títulos.
3. Crea tu token de GitHub (permiso **Contents: Read and write** solo para este repositorio) y pulsa **Publicar en GitHub**.

El token y la API Key no se guardan en el repositorio. Los cambios sin publicar quedan como borrador en tu navegador.

## Videos
Un video por línea: `Nombre | enlace | enlace de respaldo`. Usa `# Temporada 1` para agrupar.
Funciona con YouTube, Vimeo, Dailymotion, Drive, MP4/WebM e `<iframe>`.

## Anuncios
En `admin.html → Anuncios` puedes crear banners, anuncios de texto o pegar el código de una red publicitaria. Elige la posición (debajo de la portada, en medio, al final del inicio o bajo el reproductor) y, si quieres, fechas de inicio y fin. Se guardan en `ads.json` y se publican junto con el contenido.

## Archivos
| Archivo | Función |
|---|---|
| `index.html` | Web pública |
| `admin.html` | Panel de administrador |
| `style.css` | Estilos |
| `database.json` | Contenido |
| `ads.json` | Anuncios |
| `sw.js`, `manifest.webmanifest`, `icon.svg` | App instalable y modo sin conexión |

Datos e imágenes de TMDB. Este producto usa la API de TMDB, pero no está avalado ni certificado por TMDB.
