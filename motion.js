const theme = document.querySelector('.theme');
theme.addEventListener('click', () => {
  const light = document.body.classList.toggle('light');
  theme.setAttribute('aria-pressed', light);
});

const menu = document.querySelector('.nav details');
menu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => { menu.open = false; });
});

if ('IntersectionObserver' in window) {
  document.documentElement.classList.add('js');
  const observer = new IntersectionObserver(entries => {
    entries.filter(entry => entry.isIntersecting).forEach(({ target }) => {
      target.classList.add('visible');
      observer.unobserve(target);
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('[data-reveal]').forEach(element => observer.observe(element));
}

const portrait = document.querySelector('.portrait');
const hero = document.querySelector('.hero');
const skills = document.querySelector('.skills');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let portraitFrame = 0;

function updatePortrait() {
  portraitFrame = 0;
  if (reducedMotion.matches) {
    ['x', 'y', 'tilt', 'turn', 'scale'].forEach(property => {
      portrait.style.removeProperty(`--portrait-${property}`);
    });
    return;
  }

  const scroll = Math.max(0, window.scrollY);
  const viewport = window.innerHeight;
  const pinnedDistance = Math.min(scroll, Math.max(0, skills.offsetTop + skills.offsetHeight - viewport));
  const start = viewport * 0.075;
  const progress = Math.min(1, Math.max(0, (scroll - start) / Math.max(1, hero.offsetHeight - start)));
  const eased = progress * progress * (3 - 2 * progress);
  const drift = Math.min(145, window.innerWidth * (window.innerWidth <= 600 ? 0.06 : 0.14));

  portrait.style.setProperty('--portrait-x', `${drift * eased}px`);
  portrait.style.setProperty('--portrait-y', `${pinnedDistance - 12 * Math.sin(progress * Math.PI)}px`);
  portrait.style.setProperty('--portrait-tilt', `${6 * eased}deg`);
  portrait.style.setProperty('--portrait-turn', `${142 * eased}deg`);
  portrait.style.setProperty('--portrait-scale', 1 - 0.09 * eased);
}

function schedulePortraitUpdate() {
  if (!portraitFrame) portraitFrame = requestAnimationFrame(updatePortrait);
}

window.addEventListener('scroll', schedulePortraitUpdate, { passive: true });
window.addEventListener('resize', schedulePortraitUpdate);
reducedMotion.addEventListener('change', schedulePortraitUpdate);
updatePortrait();
