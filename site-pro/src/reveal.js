// Apparition douce au défilement : tout élément .reveal reçoit .is-visible
// quand il entre dans l'écran. Sans IntersectionObserver ou avec
// prefers-reduced-motion, tout est visible d'emblée (cf. styles.css).
export function observeReveals(root = document) {
  const items = root.querySelectorAll('.reveal:not(.is-visible)');
  if (!('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-visible'));
    return () => {};
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          io.unobserve(e.target);
        }
      });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  );
  items.forEach((el) => io.observe(el));
  return () => io.disconnect();
}
