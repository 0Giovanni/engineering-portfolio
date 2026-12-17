(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const items = document.querySelectorAll('.reveal');
  if (!reduced && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('js');
    const reveal = new IntersectionObserver((entries, observer) => {
      for (const entry of entries) if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    }, {threshold: 0.08, rootMargin:'0px 0px -24px 0px'});
    items.forEach(item => reveal.observe(item));
  }
  const links = Array.from(document.querySelectorAll('nav a'));
  const sections = links.map(link => document.querySelector(link.hash));
  const progress = document.querySelector('.progress');
  let queued = false;
  function update() {
    const max = document.documentElement.scrollHeight - innerHeight;
    const ratio = max > 0 ? Math.max(0, Math.min(1, scrollY / max)) : 0;
    progress.style.transform = 'scaleX(' + ratio + ')';
    let current = -1;
    sections.forEach((section, i) => {
      if (section && section.getBoundingClientRect().top <= 150) current = i;
    });
    links.forEach((link, i) => {
      link.classList.toggle('active', i === current);
      if (i === current) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    queued = false;
  }
  const schedule = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule, { passive: true });
  update();
})();
