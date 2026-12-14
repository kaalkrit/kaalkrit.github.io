// Shared site behaviour. Keep this file small; the pages work without JavaScript too.
document.addEventListener('DOMContentLoaded', () => {
  // Highlight the current side of the archive in the Science/Literature switch.
  const world = document.body.dataset.world || 'home';
  document.querySelectorAll('[data-world-link]').forEach((link) => {
    if (link.dataset.worldLink === world) link.classList.add('active');
  });

  // Keep the footer year current automatically.
  const year = document.querySelector('[data-year]');
  if (year) year.textContent = new Date().getFullYear();
});
