// Menu responsivo: abre/fecha a navegação no mobile e fecha ao clicar em um link.
const menu = document.querySelector('.menu');
const nav = document.querySelector('#navigation');

function setMenuOpen(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}

menu.addEventListener('click', () => {
  setMenuOpen(!nav.classList.contains('open'));
});

nav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => setMenuOpen(false));
});
