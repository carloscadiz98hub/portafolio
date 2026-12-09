# Portafolio de Carlos Cádiz Zapata

Sitio estático en español con identidad Dark Bento Grid. No requiere instalación ni compilación.

## Vista local

Desde esta carpeta: `python -m http.server 4173 --directory docs`. Abrir `http://localhost:4173`.

## Archivos

- `docs/index.html`: contenido, navegación y diagramas vectoriales originales.
- `docs/styles.css`: paleta, composición y adaptación a móviles.
- `docs/portfolio.css`: secciones amplias, proyectos alternados, presentación tipográfica y navegación fija.
- `docs/script.js`: fichas de proyectos, copia del correo y animaciones de aparición.
- `docs/scroll.css`: entradas laterales alternadas, animación de detalles y movimiento de gráficos y de la franja tipográfica al desplazarse. Las tarjetas aparecen una sola vez; en móvil se reduce el recorrido. La preferencia de movimiento reducido desactiva las animaciones y el indicador de lectura.
- `.openai/hosting.json`: configuración de Sites.

## Publicación

El sitio se publica con GitHub Pages desde la carpeta `docs` de la rama `main`: cada push actualiza la página en uno o dos minutos.

Los gráficos de proyectos representan su arquitectura; no son capturas del producto. Los datos y tecnologías provienen de la información proporcionada por Carlos. No se incluyen métricas ni enlaces de demostración inventados. CaseritApp incluye capturas reales de la versión web en `docs/img/caseritapp/` (WebP optimizado).

La página utiliza Inter y JetBrains Mono mediante Google Fonts, con fuentes de respaldo locales. Respeta la preferencia de movimiento reducido. Los detalles de proyectos usan un diálogo nativo con cierre mediante Escape y retorno del foco.
