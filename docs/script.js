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
    label: 'PLATAFORMA WEB Y MÓVIL',
    title: 'CaseritApp.',
    description: 'Plataforma web y móvil orientada a conectar comercios locales con clientes.',
    listTitle: 'Plataformas e integraciones',
    features: ['Interfaz web con React.', 'Aplicación móvil con React Native y Expo.', 'Integraciones con Cloudinary, WhatsApp y Mercado Pago.'],
    technologies: ['React', 'React Native', 'Expo', 'Node.js', 'Express', 'PostgreSQL', 'Prisma'],
    gallery: [
      {src: 'img/caseritapp/portada.webp', caption: 'App móvil · inicio de sesión y vista de tienda con promociones y catálogo', alt: 'Logo de CaseritApp junto a dos pantallas de la app móvil', wide: true},
      {src: 'img/caseritapp/app-movil.webp', caption: 'App móvil · explorar comercios, mapa, tiendas verificadas y cuenta', alt: 'Cuatro pantallas de la app móvil de CaseritApp', wide: true},
      {src: 'img/caseritapp/panel-vendedor.webp', caption: 'Panel del comercio · datos de la tienda y catálogo de productos', alt: 'Panel web del vendedor con la ficha de la tienda y el listado de productos'},
      {src: 'img/caseritapp/web-publica.webp', caption: 'Sitio web · portada y exploración de comercios por categoría', alt: 'Portada del sitio web de CaseritApp y página para explorar comercios'}
    ]
  }
};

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
      return tag;
    }));
    const gallery = document.querySelector('#dialog-gallery');
    const shots = project.gallery || [];
    gallery.hidden = !shots.length;
    document.querySelector('#dialog-note').hidden = shots.length > 0;
    gallery.replaceChildren(...shots.map(shot => {
      const figure = document.createElement('figure');
      if (shot.wide) figure.className = 'wide';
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
    dialog.querySelector('a.button').href = `mailto:carloscadiz2805@gmail.com?subject=${encodeURIComponent('Conversemos sobre ' + project.title.slice(0, -1))}`;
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
document.querySelectorAll('.hero-grid, .project-grid, .about-grid, .middle-stack').forEach(group => {
  [...group.children].filter(child => child.matches('.reveal')).forEach((element, index) => {
    element.style.setProperty('--reveal-delay', `${index * 85}ms`);
  });
});
document.querySelectorAll('.architecture-flow, .stack-card .tech-tags').forEach(group => {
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

const scrollArtwork = [...document.querySelectorAll('.code-tile, .shot-front, .network-art svg')].map(element => ({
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
