const menu = document.querySelector('.menu-button');
const nav = document.querySelector('#site-nav');

function closeMenu() {
  menu.setAttribute('aria-expanded', 'false');
  nav.classList.remove('is-open');
}

menu.addEventListener('click', () => {
  const open = nav.classList.toggle('is-open');
  menu.setAttribute('aria-expanded', String(open));
});

nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('is-open')) {
    closeMenu();
    menu.focus();
  }
});

const filters = document.querySelector('.filters');
const filterButtons = [...filters.querySelectorAll('button')];
const projects = [...document.querySelectorAll('.project-list details')];
const projectCount = document.querySelector('#project-count');

filters.hidden = false;
filters.addEventListener('click', event => {
  const button = event.target.closest('[data-filter]');
  if (!button) return;

  const category = button.dataset.filter;
  filterButtons.forEach(filter => filter.setAttribute('aria-pressed', String(filter === button)));
  projects.forEach(project => {
    project.hidden = category !== 'all' && project.dataset.category !== category;
    if (project.hidden) project.open = false;
  });
  const count = projects.filter(project => !project.hidden).length;
  projectCount.textContent = `${count} proje gösteriliyor.`;
});
