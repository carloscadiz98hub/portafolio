const projects = {
  aula: {
    label: 'PROYECTO DE TÍTULO · FULL STACK',
    title: 'Aula Viva.',
    description: 'Plataforma de gestión de reservas universitarias desarrollada como mi proyecto de título.',
    listTitle: 'Funcionalidades',
    features: ['Catálogo de salas con filtros, galería de fotos y recorrido 360°.', 'Agenda de disponibilidad por bloque horario y gestión de reservas.', 'Panel de secretaría con calendario, solicitudes, normas y reportes.', 'Diseño adaptado a computador y celular.', 'Autenticación mediante JWT e integraciones con servicios de Google.'],
    technologies: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Prisma'],
    gallery: [
      {video: 'video/aulaviva-presentacion.mp4', poster: 'video/aulaviva-poster.webp', caption: 'Video de presentación · 2:23', alt: 'Video de presentación de Aula Viva', wide: true},
      {src: 'img/aulaviva/portada.webp', caption: 'Sistema de reservas del Departamento de Artes, Cultura y Comunicación · Universidad del Bío-Bío', alt: 'Logo de Aula Viva junto a dos pantallas en celular', wide: true},
      {src: 'img/aulaviva/app-movil.webp', caption: 'Versión móvil · inicio de sesión, catálogo de salas y disponibilidad', alt: 'Tres pantallas de Aula Viva en celular', wide: true},
      {src: 'img/aulaviva/salas.webp', caption: 'Catálogo de salas con filtros por aforo y tipo · detalle con galería de fotos', alt: 'Catálogo de salas de Aula Viva y detalle de la Sala de Ensayo y Grabación', wide: true},
      {src: 'img/aulaviva/vista-360-agenda.webp', caption: 'Recorrido 360° de cada sala · agenda de bloques disponibles', alt: 'Vista 360 de una sala y agenda de disponibilidad en Aula Viva', wide: true},
      {src: 'img/aulaviva/calendario-secretaria.webp', caption: 'Panel de secretaría · calendario semanal, solicitudes, normas y reportes', alt: 'Calendario semanal del panel de secretaría de Aula Viva', wide: true}
    ]
  },
  caserit: {
    label: 'PLATAFORMA WEB Y MÓVIL · PROYECTO EN EQUIPO',
    title: 'CaseritApp.',
    description: 'Plataforma web y móvil desarrollada en equipo para que los comercios locales tengan su propia tienda digital, y para que sus clientes puedan encontrarlos, revisar sus productos y comprarles de forma simple.',
    listTitle: 'Qué contempla',
    features: [
      'App móvil para clientes: explorar comercios por categoría o en un mapa, ver tiendas verificadas y revisar promociones y catálogo de cada tienda.',
      'Sitio web público con portada y exploración de comercios por categoría.',
      'Panel para comercios: edición de los datos de la tienda y administración del catálogo de productos.',
      'Pagos en línea con Mercado Pago y contacto directo con cada tienda por WhatsApp.',
      'Cuentas con inicio de sesión para clientes y comercios, e imágenes de tiendas y productos almacenadas en Cloudinary.',
      'Una misma API en Node.js y Express, con PostgreSQL y Prisma, que da servicio a la web y a la app móvil.'
    ],
    technologies: ['React', 'React Native', 'Expo', 'Node.js', 'Express', 'PostgreSQL', 'Prisma'],
    gallery: [
      {src: 'img/caseritapp/portada.webp', caption: 'App móvil · inicio de sesión y vista de tienda con promociones y catálogo', alt: 'Logo de CaseritApp junto a dos pantallas de la app móvil', wide: true},
      {src: 'img/caseritapp/app-movil.webp', caption: 'App móvil · explorar comercios, mapa, tiendas verificadas y cuenta', alt: 'Cuatro pantallas de la app móvil de CaseritApp', wide: true},
      {src: 'img/caseritapp/panel-vendedor.webp', caption: 'Panel del comercio · datos de la tienda y catálogo de productos', alt: 'Panel web del vendedor con la ficha de la tienda y el listado de productos'},
      {src: 'img/caseritapp/web-publica.webp', caption: 'Sitio web · portada y exploración de comercios por categoría', alt: 'Portada del sitio web de CaseritApp y página para explorar comercios'}
    ]
  },
  vision: {
    label: 'VISIÓN POR COMPUTADORA · PROYECTO EN EQUIPO',
    title: 'Detección de perfumes.',
    description: 'Modelo de detección de objetos que reconoce 10 perfumes en una imagen. Construimos nuestro propio dataset con fotos reales tomadas desde distintos ángulos y con distinta iluminación, lo anotamos en Roboflow y entrenamos un modelo YOLO26.',
    listTitle: 'Qué hicimos',
    features: [
      'Dataset propio: 984 imágenes de entrenamiento y 1.124 objetos anotados en Roboflow.',
      'Entrenamiento de YOLO26n en Google Colab con GPU, hasta 80 épocas con detención temprana.',
      'mAP@0.5 de 0.976 en validación; Dior Sauvage, Lancôme y Ralph Lauren llegan casi a 1.0.',
      'El modelo nunca confunde un perfume con otro: sus errores son solo contra el fondo.',
      'Mejora dirigida a la clase más difícil (Azzaro, de frasco oscuro): 513 imágenes nuevas con Albumentations, transformando también las cajas.',
      'Prueba con fotos propias en condiciones difíciles: poca luz, desenfoque, oclusión con la mano y fondos complejos.'
    ],
    technologies: ['Python', 'YOLO26 · Ultralytics', 'OpenCV', 'Roboflow', 'Albumentations', 'PyTorch', 'Google Colab'],
    repo: 'https://github.com/cristianfernandezr/ProyectoVisionPorComputadora',
    twoColumn: true,
    gallery: [
      {src: 'img/vision/deteccion-invictus.webp', caption: 'Set de prueba · Invictus Victory Elixir con 98 % de confianza', alt: 'Detección del perfume Invictus Victory Elixir junto a su caja'},
      {src: 'img/vision/prueba-stronger-desenfocada.webp', caption: 'Foto propia desenfocada · Armani Stronger With You con 97 %', alt: 'Detección del perfume Armani Stronger With You en una foto desenfocada'},
      {src: 'img/vision/prueba-invictus-mano.webp', caption: 'Foto propia con el frasco en la mano · Invictus con 97 %', alt: 'Detección del perfume Invictus sostenido en la mano'},
      {src: 'img/vision/prueba-azzaro.webp', caption: 'Azzaro, la clase más difícil · detectado, pero con solo 37 %', alt: 'Detección del perfume Azzaro The Most Wanted con baja confianza'},
      {src: 'img/vision/curva-precision-recall.webp', caption: 'Curva Precision-Recall por clase · mAP@0.5 global de 0.976', alt: 'Curva Precision-Recall del modelo para las 10 clases', wide: true},
      {src: 'img/vision/matriz-confusion.webp', caption: 'Matriz de confusión normalizada · los errores son contra el fondo, nunca entre perfumes', alt: 'Matriz de confusión normalizada de las 10 clases de perfumes', wide: true, narrow: true}
    ]
  },
  ml: {
    label: 'MACHINE LEARNING · PROYECTOS EN EQUIPO',
    title: 'Modelos predictivos.',
    description: 'Tres modelos desarrollados en la asignatura de Inteligencia Artificial de la Universidad del Bío-Bío. Cada uno incluye análisis exploratorio, preparación de datos con pipelines de Scikit-learn y una interpretación de los resultados pensada para el negocio.',
    listTitle: 'Los tres modelos',
    features: [
      'Regresión · tarifas de taxi: regresión lineal con imputación de nulos y One-Hot Encoding. Explica el 83,6 % de la variación del precio (R² 0.836) con un error medio de $10.',
      'Clasificación · riesgo crediticio: árbol de decisión y Random Forest ajustados con GridSearchCV y validación cruzada. Detectamos y eliminamos una variable que filtraba la respuesta (data leakage). El árbol de decisión, elegido por recall, identifica al 77 % de los clientes riesgosos en datos de prueba; lo propusimos como filtro previo a la revisión de un analista.',
      'Segmentación · clima del Biobío: K-Means sobre 8.784 registros horarios de temperatura y humedad, con k = 5 elegido por el método del codo (Kneed) y el coeficiente de silueta. Una segunda segmentación, con datos diarios de 2024 obtenidos desde una API (precipitación, evapotranspiración y radiación solar), permite identificar días de riego y estrés hídrico.'
    ],
    technologies: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Plotly', 'Kneed', 'Jupyter'],
    gallery: [
      {src: 'img/ml/clusters-clima.webp', caption: 'Segmentación del clima · 5 grupos de temperatura y humedad con sus centroides', alt: 'Gráfico de dispersión con cinco clusters de clima y sus centroides', wide: true},
      {src: 'img/ml/codo-inercia.webp', caption: 'Método del codo · la inercia deja de bajar con fuerza desde k = 5', alt: 'Curva de inercia según el número de clusters', wide: true},
      {src: 'img/ml/correlacion-tarifas.webp', caption: 'Tarifas de taxi · correlación de cada variable con el precio del viaje', alt: 'Gráfico de barras con la correlación de cada variable con el precio', wide: true},
      {src: 'img/ml/comparacion-modelos.webp', caption: 'Tarifas de taxi · modelo con todas las variables frente al modelo con variables seleccionadas', alt: 'Comparación de R² y MSLE entre los dos modelos de regresión', wide: true},
      {src: 'img/ml/matriz-arbol-decision.webp', caption: 'Riesgo crediticio · matriz de confusión del árbol de decisión en datos de prueba', alt: 'Matriz de confusión del árbol de decisión', wide: true, narrow: true}
    ]
  }
};

// Logo y color de marca para las herramientas de cada proyecto (sin logo: verde lima).
const toolBrands = {
  'React': ['react', '#61DAFB'], 'React Native': ['react', '#61DAFB'], 'TypeScript': ['typescript', '#4183CB'],
  'Node.js': ['nodedotjs', '#5FA04E'], 'Express': ['express'], 'PostgreSQL': ['postgresql', '#587BE5'],
  'Prisma': ['prisma'], 'Expo': ['expo'], 'Python': ['python', '#4F86B5'], 'YOLO26': ['ultralytics', '#7A82AA'],
  'YOLO26 · Ultralytics': ['ultralytics', '#7A82AA'], 'OpenCV': ['opencv', '#836CEE'], 'Roboflow': ['roboflow', '#A46AE2'],
  'PyTorch': ['pytorch', '#EE4C2C'], 'Google Colab': ['googlecolab', '#F9AB00'], 'Scikit-learn': ['scikitlearn', '#F7931E'],
  'Pandas': ['pandas', '#857CA8'], 'NumPy': ['numpy', '#718C96'], 'Plotly': ['plotly', '#7A76FF'], 'Jupyter': ['jupyter', '#F37626'],
  'C#': ['csharp', '#9E71AA'], 'SQLite': ['sqlite', '#66899A'], 'Visual Studio': ['visualstudio', '#977AB9'],
  'Redux Toolkit': ['redux', '#916EC9'], 'Tailwind CSS': ['tailwindcss', '#06B6D4'], 'AWS': ['amazonwebservices', '#FF9900'], 'Jira': ['jira', '#4782DA']
};
function decorateTool(element) {
  const name = element.textContent.trim();
  const [slug, colour] = toolBrands[name] || [];
  element.classList.add('tool-chip');
  element.style.setProperty('--c', colour || 'var(--lime)');
  let mark;
  if (slug) {
    mark = document.createElement('img');
    Object.assign(mark, {src: `img/tools/${slug}.svg`, alt: '', width: 14, height: 14, decoding: 'async'});
  } else {
    mark = document.createElement('i');
    mark.className = 'tool-dot';
  }
  mark.setAttribute('aria-hidden', 'true');
  element.prepend(mark);
  return element;
}
document.querySelectorAll('.project-tech > span, .experience-tags > li').forEach(decorateTool);

const dialog = document.querySelector('#project-dialog');
let projectTrigger;
document.querySelectorAll('[data-project]').forEach(button => {
  button.addEventListener('click', () => {
    const project = projects[button.dataset.project];
    projectTrigger = button;
    document.querySelector('#dialog-label').textContent = project.label;
    document.querySelector('#dialog-title').textContent = project.title;
    document.querySelector('#dialog-description').textContent = project.description;
    document.querySelector('#dialog-list-title').textContent = project.listTitle;
    const features = document.querySelector('#dialog-features');
    features.replaceChildren(...project.features.map(text => {
      const item = document.createElement('li');
      item.textContent = text;
      return item;
    }));
    const technologies = document.querySelector('#dialog-technologies');
    technologies.replaceChildren(...project.technologies.map(text => {
      const tag = document.createElement('span');
      tag.textContent = text;
      return decorateTool(tag);
    }));
    const gallery = document.querySelector('#dialog-gallery');
    const shots = project.gallery || [];
    gallery.hidden = !shots.length;
    gallery.classList.toggle('two-column', Boolean(project.twoColumn));
    const repo = document.querySelector('#dialog-repo');
    repo.hidden = !project.repo;
    if (project.repo) repo.href = project.repo;
    else repo.removeAttribute('href');
    document.querySelector('#dialog-note').hidden = shots.length > 0;
    gallery.replaceChildren(...shots.map(shot => {
      const figure = document.createElement('figure');
      if (shot.wide) figure.classList.add('wide');
      if (shot.narrow) figure.classList.add('narrow');
      let media;
      if (shot.video) {
        media = document.createElement('video');
        Object.assign(media, {src: shot.video, poster: shot.poster, controls: true, preload: 'none', playsInline: true});
        media.setAttribute('aria-label', shot.alt);
      } else {
        media = document.createElement('img');
        Object.assign(media, {src: shot.src, alt: shot.alt, loading: 'lazy', decoding: 'async'});
      }
      const caption = document.createElement('figcaption');
      caption.className = 'mono';
      caption.textContent = shot.caption;
      figure.append(media, caption);
      return figure;
    }));
    dialog.querySelector('#dialog-contact').href = `https://wa.me/56975771214?text=${encodeURIComponent(`Hola Carlos, vi tu proyecto ${project.title.replace(/\.$/, '')} en tu portafolio y me gustaría conversar sobre él.`)}`;
    document.body.classList.add('dialog-open');
    dialog.showModal();
    const video = gallery.querySelector('video');
    if (button.hasAttribute('data-play') && video) {
      video.scrollIntoView({block: 'center'});
      video.play().catch(() => {});
    }
  });
});
document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const rect = dialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
});
dialog.addEventListener('close', () => {
  dialog.querySelectorAll('video').forEach(video => video.pause());
  document.body.classList.remove('dialog-open');
  projectTrigger?.focus({preventScroll: true});
});

let copyTimer;
document.querySelector('#copy-email').addEventListener('click', async () => {
  const status = document.querySelector('#copy-status');
  clearTimeout(copyTimer);
  try {
    await navigator.clipboard.writeText('carloscadiz2805@gmail.com');
    status.textContent = 'Correo copiado.';
  } catch {
    status.textContent = 'Selecciona el correo para copiarlo manualmente.';
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(document.querySelector('#copy-email span'));
    selection.removeAllRanges();
    selection.addRange(range);
  }
  copyTimer = setTimeout(() => { status.textContent = ''; }, 5000);
});

document.querySelector('#year').textContent = new Date().getFullYear();
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
const revealElements = [...document.querySelectorAll('.reveal')];
const progress = document.createElement('div');
progress.className = 'scroll-progress';
progress.setAttribute('aria-hidden', 'true');
document.body.prepend(progress);

// Delay siblings together, without delaying the next section on small screens.
document.querySelectorAll('.hero-grid, .tools-grid, .project-grid, .about-grid, .middle-stack').forEach(group => {
  [...group.children].filter(child => child.matches('.reveal')).forEach((element, index) => {
    element.style.setProperty('--reveal-delay', `${index * 85}ms`);
  });
});
document.querySelectorAll('.architecture-flow, .design-tools').forEach(group => {
  [...group.children].forEach((element, index) => element.style.setProperty('--item-order', index));
});

let revealObserver;
function reveal(element) {
  element.classList.add('is-visible');
  revealObserver?.unobserve(element);
}
function configureReveals() {
  revealObserver?.disconnect();
  if (motionPreference.matches || !('IntersectionObserver' in window)) {
    revealElements.forEach(reveal);
    return;
  }
  revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => { if (entry.isIntersecting) reveal(entry.target); });
  }, {threshold: 0.06, rootMargin: '0px 0px -24px 0px'});
  revealElements.forEach(element => {
    if (!element.classList.contains('is-visible')) {
      element.classList.add('is-prepared');
      revealObserver.observe(element);
    }
  });
}

// Keyboard navigation must never land inside an invisible card.
document.addEventListener('focusin', event => {
  const card = event.target.closest('.reveal');
  if (card) reveal(card);
});

const scrollArtwork = [...document.querySelectorAll('.portrait-wrap, .shot-front, .network-art svg')].map(element => ({
  element,
  container: element.closest('.card')
}));
const disciplineBand = document.querySelector('.discipline-band');
const disciplineTrack = document.querySelector('.discipline-track');
const navigationSections = [...document.querySelectorAll('main > section[id]')];
const navigationLinks = [...document.querySelectorAll('nav a[href^="#"]')];
let scrollFrame = 0;
function renderScroll() {
  scrollFrame = 0;
  if (document.body.classList.contains('dialog-open')) return;
  const viewport = window.innerHeight;
  const distance = document.documentElement.scrollHeight - viewport;
  const fraction = distance > 0 ? Math.min(1, Math.max(0, window.scrollY / distance)) : 0;
  const offsets = scrollArtwork.map(({container}) => {
    if (motionPreference.matches) return 0;
    const rect = container.getBoundingClientRect();
    const position = (viewport / 2 - (rect.top + rect.height / 2)) / viewport;
    return Math.max(-1, Math.min(1, position)) * (window.innerWidth <= 760 ? 8 : 18);
  });
  const bandPosition = disciplineBand.getBoundingClientRect();
  const bandOffset = motionPreference.matches ? 0 : -Math.max(0, Math.min(1, (viewport - bandPosition.top) / (viewport + bandPosition.height))) * (window.innerWidth <= 760 ? 75 : 180);
  const sectionPositions = navigationSections.map(section => ({id: section.id, top: section.getBoundingClientRect().top}));
  const activeSection = sectionPositions.filter(section => section.top <= viewport * .4).at(-1)?.id;
  progress.style.transform = `scaleX(${fraction})`;
  scrollArtwork.forEach(({element}, index) => {
    element.style.setProperty('--scroll-offset', `${offsets[index].toFixed(2)}px`);
    element.style.setProperty('--scroll-x', `${(offsets[index] * (index % 2 ? -1.2 : 1.2)).toFixed(2)}px`);
  });
  disciplineTrack.style.setProperty('--band-offset', `${bandOffset.toFixed(2)}px`);
  navigationLinks.forEach(link => {
    if (link.hash === `#${activeSection}`) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
function scheduleScroll() {
  if (!scrollFrame) scrollFrame = requestAnimationFrame(renderScroll);
}
window.addEventListener('scroll', scheduleScroll, {passive: true});
window.addEventListener('resize', scheduleScroll, {passive: true});
window.addEventListener('pageshow', scheduleScroll);
dialog.addEventListener('close', scheduleScroll);
motionPreference.addEventListener('change', () => {
  configureReveals();
  scheduleScroll();
});
if ('ResizeObserver' in window) new ResizeObserver(scheduleScroll).observe(document.body);
configureReveals();
scheduleScroll();

// Títulos de sección escritos como en una terminal, con el cursor del logo.
(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  const headings = document.querySelectorAll('#tools-title, #projects-title, #ai-title, #experience-title, #about-title, #contact-title');

  function prepare(heading) {
    const original = heading.innerHTML;
    heading.setAttribute('aria-label', heading.textContent.replace(/\s+/g, ' ').trim());
    const chars = [];
    const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(node => {
      const fragment = document.createDocumentFragment();
      for (const ch of node.textContent) {
        const span = document.createElement('span');
        span.className = 'type-char';
        span.setAttribute('aria-hidden', 'true');
        span.textContent = ch;
        fragment.append(span);
        chars.push(span);
      }
      node.replaceWith(fragment);
    });
    heading.classList.add('is-typing');
    return {original, chars};
  }

  function type(heading, {original, chars}) {
    const cursor = document.createElement('span');
    cursor.className = 'type-cursor';
    cursor.setAttribute('aria-hidden', 'true');
    const step = Math.max(22, Math.min(45, 1100 / chars.length));
    let i = 0;
    const tick = () => {
      const ch = chars[i++];
      ch.classList.add('is-typed');
      ch.after(cursor);
      if (i < chars.length) {
        setTimeout(tick, ch.textContent === ' ' ? step * .5 : step);
        return;
      }
      setTimeout(() => {
        cursor.classList.add('is-done');
        setTimeout(() => {
          heading.innerHTML = original;
          heading.classList.remove('is-typing');
          heading.removeAttribute('aria-label');
        }, 400);
      }, 2200);
    };
    setTimeout(tick, 250);
  }

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      observer.unobserve(entry.target);
      type(entry.target, entry.target._typing);
    });
  }, {threshold: .6});

  headings.forEach(heading => {
    heading._typing = prepare(heading);
    observer.observe(heading);
  });
})();
