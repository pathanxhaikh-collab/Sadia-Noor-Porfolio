const intro = document.querySelector('#intro');
if (!location.hash && typeof intro.showModal === 'function') {
  intro.showModal();
  const start = performance.now();
  const progress = intro.querySelector('progress');
  const timer = setInterval(() => {
    progress.value = Math.min(100, (performance.now() - start) / 200);
    if (progress.value >= 100) intro.close();
  }, 100);
  intro.addEventListener('close', () => clearInterval(timer), {once: true});
  document.querySelector('#skip').addEventListener('click', () => intro.close());
}
const filters = document.querySelector('.filters');
filters.hidden = false;
function selectGroup(id) {
  for (const group of document.querySelectorAll('.group')) {
    group.hidden = id !== 'all' && group.id !== id;
  }
  for (const button of filters.querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(button.dataset.filter === id));
  }
}
filters.addEventListener('click', event => {
  const button = event.target.closest('[data-filter]');
  if (button) selectGroup(button.dataset.filter);
});
function revealAnchor(hash) {
  if (['#on', '#off', '#current'].includes(hash)) selectGroup('all');
}
document.addEventListener('click', event => {
  const anchor = event.target.closest('a[href^="#"]');
  if (anchor) revealAnchor(anchor.hash);
});
window.addEventListener('hashchange', () => revealAnchor(location.hash));
const art = document.querySelector('.art');
if (matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches) {
  art.addEventListener('pointermove', event => {
    const bounds = art.getBoundingClientRect();
    const offset = (event.clientX - bounds.left) / bounds.width - 0.5;
    art.style.setProperty('--tilt', offset * 14 + 'deg');
  });
  art.addEventListener('pointerleave', () => art.style.removeProperty('--tilt'));
}
