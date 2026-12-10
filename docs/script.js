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
const navigationLinks = [...document.querySelectorAll('nav a[href^="#"], .mobile-menu a')];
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
  const bandOffset = motionPreference.matches ? 0 : -Math.max(0, Math.min(1, (viewport - bandPosition.top) / (viewport + bandPosition.height))) * (window.innerWidth <= 760 ? Math.max(75, disciplineTrack.scrollWidth - disciplineBand.clientWidth) : 180);
  const sectionPositions = navigationSections.map(section => ({id: section.id, top: section.getBoundingClientRect().top}));
  const activeSection = sectionPositions.filter(section => section.top <= viewport * .4).at(-1)?.id;
  progress.style.transform = `scaleX(${fraction})`;
  scrollArtwork.forEach(({element}, index) => {
    element.style.setProperty('--scroll-offset', `${offsets[index].toFixed(2)}px`);
    element.style.setProperty('--scroll-x', `${(offsets[index] * (index % 2 ? -1.2 : 1.2)).toFixed(2)}px`);
  });
  setBandTarget(bandOffset);
  navigationLinks.forEach(link => {
    if (link.hash === `#${activeSection}`) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
// La franja se acerca a su posición con inercia para que el movimiento sea suave.
let bandCurrent = null, bandTarget = 0, bandFrame = 0;
function animateBand() {
  bandCurrent += (bandTarget - bandCurrent) * 0.1;
  if (Math.abs(bandTarget - bandCurrent) < 0.3) bandCurrent = bandTarget;
  disciplineTrack.style.setProperty('--band-offset', `${bandCurrent.toFixed(2)}px`);
  bandFrame = bandCurrent === bandTarget ? 0 : requestAnimationFrame(animateBand);
}
function setBandTarget(value) {
  bandTarget = value;
  if (bandCurrent === null || motionPreference.matches) { bandCurrent = value; disciplineTrack.style.setProperty('--band-offset', `${value.toFixed(2)}px`); return; }
  if (!bandFrame) bandFrame = requestAnimationFrame(animateBand);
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

// 1 · "Lógica por dentro": alterna la tarjeta de la foto con el perfil escrito como código.
(() => {
  const card = document.querySelector('.focus-card');
  const toggle = card && card.querySelector('.code-toggle');
  if (!toggle) return;
  const view = card.querySelector('#code-view');
  const label = toggle.querySelector('.code-toggle-label');
  toggle.addEventListener('click', () => {
    const on = !card.classList.contains('is-code');
    card.classList.toggle('is-code', on);
    toggle.setAttribute('aria-pressed', String(on));
    view.setAttribute('aria-hidden', String(!on));
    label.textContent = on ? 'Ver foto' : 'Ver código';
  });
})();

// 2 · Terminal escondida: se abre con "/" o desde el pie de página.
(() => {
  const term = document.querySelector('#terminal');
  if (!term || typeof term.showModal !== 'function') return;
  const out = term.querySelector('#terminal-output');
  const body = term.querySelector('#terminal-body');
  const form = term.querySelector('#terminal-form');
  const input = term.querySelector('#terminal-input');
  const WA = 'https://wa.me/56975771214?text=' + encodeURIComponent('Hola Carlos, vi tu portafolio y me gustaría conversar contigo.');
  const EMAIL = 'carloscadiz2805@gmail.com';
  const history = [];
  let historyIndex = 0;
  let greeted = false;

  const line = (content, cls = '') => {
    const div = document.createElement('div');
    if (cls) div.className = cls;
    if (content instanceof Node) div.append(content); else div.textContent = content;
    out.append(div);
    body.scrollTop = body.scrollHeight;
    return div;
  };
  const link = (text, href) => Object.assign(document.createElement('a'), {textContent: text, href, target: '_blank', rel: 'noopener'});
  const action = (text, fn) => {
    const button = Object.assign(document.createElement('button'), {type: 'button', textContent: text});
    button.addEventListener('click', fn);
    return button;
  };
  const go = selector => { term.close(); document.querySelector(selector)?.scrollIntoView({behavior: 'smooth'}); };
  const openProject = key => { term.close(); document.querySelector(`[data-project="${key}"]`)?.click(); };
  const projectKeys = {aula: 'aula', 'aula-viva': 'aula', caseritapp: 'caserit', caserit: 'caserit', perfumes: 'vision', vision: 'vision', modelos: 'ml', ml: 'ml'};

  const commands = {
    ayuda: {desc: 'muestra esta lista', run() {
      line('Comandos disponibles:', 't-ok');
      Object.entries(commands).forEach(([name, c]) => c.desc && line(`  ${name.padEnd(13)} ${c.desc}`));
      line('Tip: usa Tab para autocompletar y ↑ ↓ para el historial.', 't-muted');
    }},
    'sobre-mi': {desc: 'quién soy', run() {
      line('Carlos Cádiz Zapata · Ingeniero Civil en Informática (UBB).');
      line('Desarrollo aplicaciones web de principio a fin, con foco en Frontend e IA.');
      line('Concepción, Chile · disponibilidad inmediata: presencial, híbrido u online.', 't-muted');
    }},
    proyectos: {desc: 'lista mis proyectos', run() {
      [['aula', 'Aula Viva', 'reservas universitarias · proyecto de título'], ['caseritapp', 'CaseritApp', 'comercios locales · web y móvil'], ['perfumes', 'Detección de perfumes', 'visión por computadora · YOLO'], ['modelos', 'Modelos predictivos', 'machine learning · notebooks']]
        .forEach(([key, name, info]) => {
          const row = document.createElement('span');
          row.append('  ', action(name, () => openProject(projectKeys[key])), ` — ${info}`);
          line(row);
        });
      line('Escribe "abrir <nombre>" (por ejemplo: abrir aula) o haz clic en uno.', 't-muted');
    }},
    abrir: {desc: 'abre un proyecto: aula, caseritapp, perfumes, modelos', run(arg) {
      const key = projectKeys[(arg || '').toLowerCase()];
      if (!key) return line('Uso: abrir aula | caseritapp | perfumes | modelos', 't-err');
      openProject(key);
    }},
    stack: {desc: 'herramientas que uso', run() {
      line('Frontend   React · React Native · TypeScript · Tailwind CSS');
      line('Backend    Node.js · Express · PostgreSQL · Prisma · SQL Server');
      line('IA         Python · Scikit-learn · YOLO · OpenCV · PyTorch');
      line('Flujo      Git · GitHub · Docker · AWS · Jira · Figma');
    }},
    experiencia: {desc: 'dónde he trabajado', run() {
      line('2026  Tutor académico · Universidad del Bío-Bío');
      line('2026  Desarrollo Full Stack · Zimexa (práctica II)');
      line('2025  Desarrollo de software · Escuela Blanco Encalada (práctica I)');
      line(action('ver experiencia →', () => go('#experiencia')));
    }},
    cv: {desc: 'abre mi CV en PDF', run() { line(link('Carlos-Cadiz-Zapata-CV.pdf', 'cv/Carlos-Cadiz-Zapata-CV.pdf')); window.open('cv/Carlos-Cadiz-Zapata-CV.pdf', '_blank', 'noopener'); }},
    contacto: {desc: 'WhatsApp, correo y redes', run() {
      const row = document.createElement('span');
      row.append(link('WhatsApp', WA), '  ·  ', action(EMAIL + ' (copiar)', async () => {
        try { await navigator.clipboard.writeText(EMAIL); line('Correo copiado ✓', 't-ok'); } catch { line(EMAIL); }
      }));
      line(row);
      const social = document.createElement('span');
      social.append(link('GitHub', 'https://github.com/carloscadiz98hub'), '  ·  ', link('LinkedIn', 'https://www.linkedin.com/in/carlos-c%C3%A1diz-zapata/'));
      line(social);
    }},
    ir: {desc: 'va a una sección (ej: ir contacto)', run(arg) {
      const map = {inicio: '#inicio', herramientas: '#herramientas', proyectos: '#proyectos', ia: '#ia', experiencia: '#experiencia', 'sobre-mi': '#sobre-mi', contacto: '#contacto'};
      const target = map[(arg || '').toLowerCase()];
      if (!target) return line('Uso: ir ' + Object.keys(map).join(' | '), 't-err');
      go(target);
    }},
    limpiar: {desc: 'limpia la pantalla', run() { out.replaceChildren(); }},
    salir: {desc: 'cierra la terminal', run() { term.close(); }},
    whoami: {run() { commands['sobre-mi'].run(); }},
    help: {run() { commands.ayuda.run(); }},
    clear: {run() { commands.limpiar.run(); }},
    exit: {run() { term.close(); }},
    ls: {run() { line('herramientas/  proyectos/  ia/  experiencia/  sobre-mi/  contacto/  cv.pdf'); }},
    sudo: {run(arg) {
      if ((arg || '').toLowerCase().startsWith('contratar')) {
        line('[sudo] permiso concedido. Abriendo WhatsApp…', 't-ok');
        window.open(WA, '_blank', 'noopener');
      } else line('Permiso denegado. Prueba con: sudo contratar', 't-err');
    }}
  };

  const run = raw => {
    const text = raw.trim();
    if (!text) return;
    const cmdLine = document.createElement('span');
    cmdLine.innerHTML = '<span class="t-user">carlos@portafolio</span>:<span class="t-path">~</span>$ ';
    cmdLine.append(text);
    line(cmdLine, 't-cmd');
    history.push(text);
    historyIndex = history.length;
    const [name, ...rest] = text.split(/\s+/);
    const command = commands[name.toLowerCase()];
    if (command) command.run(rest.join(' '));
    else line(`Comando no encontrado: ${name}. Escribe "ayuda" para ver la lista.`, 't-err');
  };

  const open = () => {
    if (term.open) return;
    document.querySelector('#project-dialog')?.open && document.querySelector('#project-dialog').close();
    term.showModal();
    if (!greeted) {
      greeted = true;
      line('Bienvenido a la terminal del portafolio de Carlos Cádiz.', 't-ok');
      line('Escribe "ayuda" para ver los comandos, o prueba "proyectos".', 't-muted');
    }
    input.focus();
  };

  document.querySelectorAll('.terminal-open').forEach(button => button.addEventListener('click', () => {
    open();
    const preset = button.querySelector('.ht-cmd');
    if (!preset) return;
    const command = (preset.dataset.full || preset.textContent).trim();
    // Comandos que abren otra app (WhatsApp) no se ejecutan solos: quedan escritos para confirmar con Enter.
    if (/^sudo\b/i.test(command)) { run('ayuda'); input.value = command; input.focus(); }
    else { input.value = ''; run(command); }
  }));

  // Vista previa en el inicio: escribe y borra comandos de ejemplo.
  const preview = document.querySelector('.hero-terminal .ht-cmd');
  if (preview && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const samples = ['ayuda', 'proyectos', 'stack', 'sudo contratar'];
    let sample = 0, length = samples[0].length, deleting = true;
    const step = () => {
      if (deleting) {
        length--;
        if (length <= 0) { deleting = false; sample = (sample + 1) % samples.length; }
      } else {
        length++;
        if (length >= samples[sample].length) { deleting = true; preview.textContent = samples[sample]; return setTimeout(step, 2200); }
      }
      preview.dataset.full = samples[sample];
      preview.textContent = samples[sample].slice(0, Math.max(0, length));
      setTimeout(step, deleting ? 45 : 85);
    };
    setTimeout(step, 2600);
  }
  term.querySelector('.terminal-close').addEventListener('click', () => term.close());
  term.addEventListener('click', event => { if (event.target === term) term.close(); });
  body.addEventListener('click', event => { if (!event.target.closest('a, button')) input.focus(); });
  form.addEventListener('submit', event => { event.preventDefault(); run(input.value); input.value = ''; });
  input.addEventListener('keydown', event => {
    if (event.key === 'ArrowUp' && history.length) {
      event.preventDefault(); historyIndex = Math.max(0, historyIndex - 1); input.value = history[historyIndex];
    } else if (event.key === 'ArrowDown' && history.length) {
      event.preventDefault(); historyIndex = Math.min(history.length, historyIndex + 1); input.value = history[historyIndex] || '';
    } else if (event.key === 'Tab') {
      event.preventDefault();
      const value = input.value.trim().toLowerCase();
      const matches = Object.keys(commands).filter(name => commands[name].desc && name.startsWith(value));
      if (matches.length === 1) input.value = matches[0] + ' ';
      else if (matches.length > 1) line(matches.join('   '), 't-muted');
    }
  });
  document.addEventListener('keydown', event => {
    if (event.key !== '/' || event.ctrlKey || event.metaKey || event.altKey) return;
    if (event.target.closest('input, textarea, [contenteditable="true"]')) return;
    event.preventDefault();
    open();
  });
})();

// 4 · Brillo que sigue al mouse sobre las tarjetas.
(() => {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let frame = 0, last;
  document.addEventListener('pointermove', event => {
    last = event;
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      const card = last.target.closest && last.target.closest('.card:not(.hero-card)');
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${last.clientX - rect.left}px`);
      card.style.setProperty('--my', `${last.clientY - rect.top}px`);
    });
  }, {passive: true});
})();

// Fluidez: precarga y decodifica las imágenes en segundo plano para que el scroll rápido no se trabe.
(() => {
  const idle = window.requestIdleCallback || (fn => setTimeout(() => fn({timeRemaining: () => 8}), 120));
  const start = () => {
    const pending = [...document.querySelectorAll('img[loading="lazy"]')];
    const next = deadline => {
      while (pending.length && deadline.timeRemaining() > 4) {
        const img = pending.shift();
        img.loading = 'eager';
        if (img.decode) img.decode().catch(() => {});
      }
      if (pending.length) idle(next);
    };
    idle(next);
  };
  if (document.readyState === 'complete') setTimeout(start, 400);
  else window.addEventListener('load', () => setTimeout(start, 400), {once: true});
})();

// Menú desplegable para celulares
(() => {
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.getElementById('mobile-menu');
  const header = document.querySelector('.header');
  if (!toggle || !menu) return;
  const setOpen = open => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    header.classList.toggle('menu-open', open);
    if (open) { menu.hidden = false; void menu.offsetWidth; menu.classList.add('is-open'); }
    else { menu.classList.remove('is-open'); setTimeout(() => { if (!menu.classList.contains('is-open')) menu.hidden = true; }, 220); }
  };
  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
  menu.addEventListener('click', event => { if (event.target.closest('a')) setOpen(false); });
  header.querySelector('.nav-contact')?.addEventListener('click', () => setOpen(false));
  document.addEventListener('click', event => { if (!header.contains(event.target) && toggle.getAttribute('aria-expanded') === 'true') setOpen(false); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') { setOpen(false); toggle.focus(); } });
  matchMedia('(min-width: 541px)').addEventListener('change', event => { if (event.matches) setOpen(false); });
})();
