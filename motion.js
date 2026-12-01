const folders = [...document.querySelectorAll('.folder')];

folders.forEach(folder => {
  folder.addEventListener('toggle', () => {
    if (folder.open) folders.filter(other => other !== folder).forEach(other => { other.open = false; });
  });
});

function openLinkedFolder() {
  const match = folders.find(folder => '#' + folder.id === location.hash);
  if (match) match.open = true;
}

window.addEventListener('hashchange', openLinkedFolder);
openLinkedFolder();

const clock = document.querySelector('[data-clock]');
const formatTime = new Intl.DateTimeFormat('en-GB', {
  timeZone: clock.dataset.zone,
  hour: '2-digit',
  minute: '2-digit'
});

function updateClock() {
  const now = new Date();
  clock.textContent = formatTime.format(now);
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
