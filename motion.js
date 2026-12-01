const folders = [...document.querySelectorAll('.folder')];
const gallery = document.querySelector('.gallery');
const galleryCover = gallery.querySelector('.gallery-cover');
let activeIndex = 0;
let trigger;

function showProject(index) {
  activeIndex = (index + folders.length) % folders.length;
  const folder = folders[activeIndex];
  gallery.querySelector('#gallery-title').textContent = folder.querySelector('h2').textContent;
  gallery.querySelector('.gallery-index').textContent = `${activeIndex + 1} / ${folders.length}`;
  gallery.querySelector('.gallery-description').textContent = folder.querySelector('.caption p').textContent;
  galleryCover.replaceChildren(folder.querySelector('.cover').cloneNode(true));
  if (!gallery.open) gallery.showModal();
  gallery.scrollTop = 0;
}

folders.forEach((folder, index) => {
  const summary = folder.querySelector('summary');
  summary.setAttribute('aria-haspopup', 'dialog');
  summary.addEventListener('click', event => {
    event.preventDefault();
    trigger = summary;
    showProject(index);
  });
});

gallery.querySelector('.gallery-prev').addEventListener('click', () => showProject(activeIndex - 1));
gallery.querySelector('.gallery-next').addEventListener('click', () => showProject(activeIndex + 1));
gallery.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    showProject(activeIndex + (event.key === 'ArrowLeft' ? -1 : 1));
  }
});
gallery.addEventListener('close', () => trigger?.focus({ preventScroll: true }));

function openLinkedFolder() {
  const index = folders.findIndex(folder => '#' + folder.id === location.hash);
  if (index >= 0) showProject(index);
}
window.addEventListener('hashchange', openLinkedFolder);
openLinkedFolder();

const clocks = [...document.querySelectorAll('[data-clock]')];
const formatTime = new Intl.DateTimeFormat('en-GB', {
  timeZone: clocks[0].dataset.zone,
  hour: '2-digit',
  minute: '2-digit'
});
function updateClock() {
  const now = new Date();
  const time = formatTime.format(now);
  clocks.forEach(clock => { clock.textContent = time; });
  window.setTimeout(updateClock, 60000 - now.getTime() % 60000);
}
updateClock();

const panel = document.querySelector('#contact-panel');
document.querySelector('.contact-link').addEventListener('click', () => panel.showModal());
panel.addEventListener('click', event => {
  if (event.target !== panel) return;
  const bounds = panel.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right ||
      event.clientY < bounds.top || event.clientY > bounds.bottom) panel.close();
});

const booking = panel.querySelector('[data-booking-url]');
if (booking.dataset.bookingUrl) {
  booking.href = booking.dataset.bookingUrl;
  booking.hidden = false;
  panel.querySelector('.unavailable').hidden = true;
  panel.querySelector('.booking-note').hidden = true;
}

const emailRow = panel.querySelector('[data-contact-email]');
const email = emailRow.dataset.contactEmail;
if (email) {
  emailRow.hidden = false;
  const emailLink = emailRow.querySelector('a');
  emailLink.href = 'mailto:' + email;
  emailLink.textContent = email;
  emailRow.querySelector('.copy-email').addEventListener('click', async () => {
    const status = emailRow.querySelector('.copy-status');
    try {
      await navigator.clipboard.writeText(email);
      status.textContent = 'Copied';
    } catch {
      status.textContent = 'Copy the address from the link.';
    }
  });
}
