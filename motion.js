const caseDialog = document.querySelector('#case-dialog');
document.querySelectorAll('[data-case]').forEach(link => {
  link.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !caseDialog?.showModal) return;

    const template = document.getElementById(`case-${link.dataset.case}`);
    const content = template.content.cloneNode(true);
    content.querySelector('h2').id = 'case-title';
    caseDialog.querySelector('.case-dialog-content').replaceChildren(content);
    event.preventDefault();
    caseDialog.showModal();
    caseDialog.scrollTop = 0;
  });
});

const booking = document.querySelector('#booking');
const bookingLink = document.querySelector('#open-booking');
const bookingFrame = booking.querySelector('iframe');
bookingLink.addEventListener('click', event => {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !booking.showModal) return;
  event.preventDefault();
  if (!bookingFrame.hasAttribute('src')) bookingFrame.src = bookingLink.href;
  booking.showModal();
});

const reviews = Array.from(document.querySelectorAll('.review-slides .review'));
let reviewIndex = 0;
document.querySelectorAll('.review-nav button').forEach((button, index) => {
  button.addEventListener('click', () => {
    reviews[reviewIndex].hidden = true;
    reviewIndex = (reviewIndex + (index === 0 ? -1 : 1) + reviews.length) % reviews.length;
    reviews[reviewIndex].hidden = false;
  });
});
