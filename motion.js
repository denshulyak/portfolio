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
  articles: ['Статьи и заметки', 'Ссылки на публикации пока не добавлены.']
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

document.querySelector('.resume').addEventListener('click', () => {
  const profile = document.querySelector('#about > p').textContent;
  const experience = [...document.querySelectorAll('.skills article div')].map(entry => entry.innerText);
  const resume = ['Денис Шуляк — маркетолог', profile, ...experience, 'Telegram: https://t.me/denshulyak'].join('\n\n');
  const url = URL.createObjectURL(new Blob([resume], { type: 'text/plain;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'denis-shulyak-resume.txt';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});
