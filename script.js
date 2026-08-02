const menu = document.querySelector('.menu');
const nav = document.querySelector('.site-header nav');
menu.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
});
document.querySelectorAll('a[href^="#"]').forEach(link => link.addEventListener('click', () => nav.classList.remove('open')));
