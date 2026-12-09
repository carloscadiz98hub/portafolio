const projects = {
  aula: {
    label: 'PROYECTO DE TÍTULO · FULL STACK',
    title: 'Aula Viva.',
    description: 'Plataforma de gestión de reservas universitarias desarrollada como mi proyecto de título.',
    listTitle: 'Funcionalidades',
    features: ['Autenticación mediante JWT.', 'Gestión de reservas universitarias.', 'Integraciones con servicios de Google.'],
    technologies: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Prisma']
  },
  caserit: {
    label: 'PLATAFORMA WEB Y MÓVIL',
    title: 'CaseritApp.',
    description: 'Plataforma web y móvil orientada a conectar comercios locales con clientes.',
    listTitle: 'Plataformas e integraciones',
    features: ['Interfaz web con React.', 'Aplicación móvil con React Native y Expo.', 'Integraciones con Cloudinary, WhatsApp y Mercado Pago.'],
    technologies: ['React', 'React Native', 'Expo', 'Node.js', 'Express', 'PostgreSQL', 'Prisma']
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
    dialog.querySelector('a').href = `mailto:carloscadiz2805@gmail.com?subject=${encodeURIComponent('Conversemos sobre ' + project.title.slice(0, -1))}`;
    document.body.classList.add('dialog-open');
    dialog.showModal();
  });
});
document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const rect = dialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
});
dialog.addEventListener('close', () => {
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
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, {threshold: 0.08});
  document.querySelectorAll('.reveal').forEach((element, index) => {
    element.classList.add('is-prepared');
    element.style.transitionDelay = `${Math.min(index % 3 * 55, 110)}ms`;
    observer.observe(element);
  });
}
