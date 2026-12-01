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
