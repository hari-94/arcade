// The moving previews: only when the picture is on screen, never on a data saver or with reduced motion.
const still = matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData || /2g/.test(navigator.connection?.effectiveType || '');
const tall = matchMedia('(orientation: portrait)');
if (!still && 'IntersectionObserver' in window) addEventListener('load', () => setTimeout(() => {
  const io = new IntersectionObserver(es => es.forEach(e => { const v = e.target; if (e.isIntersecting) { if (!v.src) { v.src = (v.dataset.tall && tall.matches) ? v.dataset.tall : v.dataset.src; v.addEventListener('playing', () => v.classList.add('on'), { once: true }); } v.play().catch(() => {}); } else if (v.src) v.pause(); }), { threshold: .25 });
  document.querySelectorAll('video[data-src]').forEach(v => io.observe(v));
  tall.addEventListener('change', () => document.querySelectorAll('video[data-tall]').forEach(v => { if (!v.src) return; v.classList.remove('on'); v.src = tall.matches ? v.dataset.tall : v.dataset.src; v.addEventListener('playing', () => v.classList.add('on'), { once: true }); v.play().catch(() => {}); }));
}, 600));
