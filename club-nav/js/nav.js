// ==========================================================
// Club Site: nav.js (shared by all three pages)
// Follow the slides. Write your code under each task comment.
// ==========================================================

// ---------- Provided: the phone menu you built in the Spring Hackathon ----------
const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.main-nav');

toggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', isOpen);
});


// P3: Open and close the "More" dropdown
let subToggle = document.querySelector('.sub-toggle');
let subMenu = document.querySelector('.submenu');

subToggle.addEventListener('click', () => {
  const isOpen = subMenu.classList.toggle('open');
  subMenu.setAttribute('aria-expanded', isOpen);
});

// S1 (stretch): Press Escape to close the menus
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', false);
    subMenu.classList.remove('open');
    subMenu.setAttribute('aria-expanded', false);
  }

});
