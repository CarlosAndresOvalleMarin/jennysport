// js/script.js

function toggleNav() {
  const nav = document.getElementById('mainNav');
  nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
}

// Controla los submenús: sólo uno abierto a la vez
function toggleSubmenu(event) {
  event.preventDefault();
  const clickedLi = event.target.parentElement;
  const allItems = document.querySelectorAll('#mainNav li');

  allItems.forEach(li => {
    if (li !== clickedLi) li.classList.remove('active');
  });

  clickedLi.classList.toggle('active');
}
