const details = {
  meeting: ['Запланировать встречу', 'Онлайн-запись пока не подключена. Чтобы договориться о времени, напишите в Telegram.'],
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
    const copy = dialog.querySelector('#detail-copy');
    if (button.dataset.detail === 'meeting') {
      const link = document.createElement('a');
      link.href = document.querySelector('#contacts .button').href;
      link.textContent = 'Написать в ТГ ↗';
      link.className = 'button meeting-contact';
      copy.append(document.createElement('br'), link);
    }
    dialog.showModal();
  });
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
