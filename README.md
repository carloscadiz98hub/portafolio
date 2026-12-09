# Portafolio de Carlos Cádiz Zapata

Sitio estático en español con identidad Dark Bento Grid. No requiere instalación ni compilación.

## Vista local

Desde esta carpeta: `python -m http.server 4173 --directory dist`. Abrir `http://localhost:4173`.

## Archivos

- `dist/index.html`: contenido, navegación y diagramas vectoriales originales.
- `dist/styles.css`: paleta, composición y adaptación a móviles.
- `dist/script.js`: fichas de proyectos, copia del correo y animaciones de aparición.
- `dist/scroll.css`: entradas escalonadas, animación de detalles y movimiento sutil de gráficos al desplazarse. Las tarjetas aparecen una sola vez; el movimiento reducido desactiva las animaciones y el indicador de lectura.
- `.openai/hosting.json`: configuración de Sites.

Los gráficos de proyectos representan su arquitectura; no son capturas del producto. Los datos y tecnologías provienen de la información proporcionada por Carlos. No se incluyen métricas ni enlaces de demostración inventados. Las capturas reales se pueden agregar posteriormente dentro de cada tarjeta.

La página utiliza Inter y JetBrains Mono mediante Google Fonts, con fuentes de respaldo locales. Respeta la preferencia de movimiento reducido. Los detalles de proyectos usan un diálogo nativo con cierre mediante Escape y retorno del foco.
