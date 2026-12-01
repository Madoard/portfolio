const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!reduceMotion) {
  document.documentElement.classList.add('js');

  const revealItems = document.querySelectorAll('.project, .stack-row, .timeline li, .facts div, .contact-links li, .about, .mail-big');
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-in');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item, index) => {
    item.classList.add('reveal');
    item.style.setProperty('--d', `${(index % 3) * 80}ms`);
    revealObserver.observe(item);
  });

  const cycleGroups = document.querySelectorAll('[data-cycle]');
  cycleGroups.forEach((group) => {
    const nodes = Array.from(group.querySelectorAll('.node'));
    let active = nodes.findIndex((node) => node.classList.contains('is-active'));
    setInterval(() => {
      if (document.hidden) return;
      nodes[active].classList.remove('is-active');
      active = (active + 1) % nodes.length;
      nodes[active].classList.add('is-active');
    }, 1500);
  });

  const counts = document.querySelectorAll('[data-count]');
  const countObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      observer.unobserve(entry.target);
      counts.forEach((node) => {
        const target = Number(node.dataset.count);
        const start = performance.now();
        const step = (now) => {
          const progress = Math.min((now - start) / 1000, 1);
          const value = Math.round(target * (1 - Math.pow(1 - progress, 3)));
          node.textContent = String(value).padStart(2, '0');
          if (progress < 1) requestAnimationFrame(step);
        };
        node.textContent = '00';
        requestAnimationFrame(step);
      });
    });
  }, { threshold: 0.5 });
  if (counts.length) countObserver.observe(counts[0].closest('.hero-panel'));
}

const navLinks = new Map(
  Array.from(document.querySelectorAll('.side-nav a')).map((link) => [link.getAttribute('href').slice(1), link])
);
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navLinks.forEach((link) => link.classList.remove('is-current'));
    navLinks.get(entry.target.id)?.classList.add('is-current');
  });
}, { rootMargin: '-40% 0px -55% 0px' });
navLinks.forEach((_, id) => {
  const section = document.getElementById(id);
  if (section) sectionObserver.observe(section);
});

const copyButton = document.querySelector('.copy-email');
copyButton?.addEventListener('click', async () => {
  const original = copyButton.textContent;
  try {
    await navigator.clipboard.writeText(copyButton.dataset.email);
    copyButton.textContent = 'E-mail copiado';
  } catch {
    copyButton.textContent = 'Não foi possível copiar';
  }
  setTimeout(() => { copyButton.textContent = original; }, 1800);
});
