const details = {
  cases: ['Кейсы', 'Выберите один из трёх кейсов на странице: фитнес-сеть, SaaS / Telecom или K8X.'],
  gym: ['Фитнес-сеть', 'Снизили CPL/CPO, наладили процессы и контроль качества кампаний. CR в продажу превысил 40%.'],
  saas: ['SaaS / Telecom', 'Разработка стратегии, медиаплана и воронки по каналам. Рост бюджета в четыре раза.'],
  mining: ['Майнинг-пул K8X', 'Запуск и развитие маркетинга: стратегия, контент, PR, подрядчики, аналитика и рост узнаваемости.'],
  video1: ['Как снизить стоимость лида?', 'Ссылка на ролик пока не добавлена.'],
  video2: ['Три ошибки в продвижении малого бизнеса', 'Ссылка на ролик пока не добавлена.'],
  video3: ['Стратегия на 90 дней', 'Ссылка на ролик пока не добавлена.'],
  instagram: ['Instagram', 'Ссылка на профиль пока не добавлена.'],
  linkedin: ['LinkedIn', 'Ссылка на профиль пока не добавлена.'],
};

const dialog = document.querySelector('#detail');
document.querySelectorAll('[data-detail]').forEach(button => {
  button.addEventListener('click', () => {
    const [title, body] = details[button.dataset.detail];
    dialog.querySelector('#detail-title').textContent = title;
    dialog.querySelector('#detail-copy').textContent = body;
    dialog.showModal();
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
