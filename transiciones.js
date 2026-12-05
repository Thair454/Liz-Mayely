'use strict';
const curtain = document.querySelector('.curtain');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const toys = ['oso', 'conejo', 'tren', 'bloques', 'balon', 'cometa'];
let navigating = false;
let navigationTimer;

function scatterToys() {
  const cols = Math.max(4, Math.ceil(innerWidth / 110));
  const rows = Math.max(4, Math.ceil(innerHeight / 107));
  const fragment = document.createDocumentFragment();
  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      const piece = document.createElement('img');
      piece.className = 'toy-to-fall';
      piece.src = 'juguetes/' + toys[(col + row * 5) % toys.length] + '.svg';
      piece.alt = '';
      piece.style.setProperty('--x', ((col + .38 + Math.random() * .24) / cols) * 100 + '%');
      piece.style.setProperty('--y', ((row + .38 + Math.random() * .24) / rows) * 100 + '%');
      piece.style.setProperty('--size', Math.min(112, innerWidth / cols * .95) + 'px');
      piece.style.setProperty('--turn', Math.round(Math.random() * 68 - 34) + 'deg');
      piece.style.setProperty('--delay', ((rows - 1 - row) / rows * 150 + Math.random() * 65) + 'ms');
      fragment.append(piece);
    }
  }
  curtain.replaceChildren(fragment);
}

document.addEventListener('click', event => {
  const link = event.target.closest('a[href$=".html"]');
  if (!link || link.getAttribute('aria-current') === 'page' || link.href === location.href ||
      event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey ||
      event.shiftKey || event.altKey || reduceMotion.matches) return;

  event.preventDefault();
  if (navigating) return;
  navigating = true;
  scatterToys();
  curtain.hidden = false;
  navigationTimer = setTimeout(() => location.assign(link.href), 850);
});

window.addEventListener('pageshow', () => {
  clearTimeout(navigationTimer);
  curtain.hidden = true;
  curtain.replaceChildren();
  navigating = false;
});

