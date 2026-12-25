// Сообщает стилям высоту поля, чтобы лента не пряталась под ним, когда промпт длинный
(() => {
  let seen = null;
  const ro = new ResizeObserver(() => { if (seen) document.documentElement.style.setProperty('--dh', `${seen.offsetHeight}px`); });
  const find = () => {
    // Пустой чат: по нему стили убирают полосу прокрутки у ленты
    const note = [...document.querySelectorAll('section[aria-label="Генерации"] p.text-faint')];
    document.documentElement.toggleAttribute('data-empty-chat', note.some((p) => p.textContent.includes('Здесь появятся генерации')));
    const p = document.querySelector('aside[aria-label="Новая генерация"] #prompt');
    if (p === seen) return;
    ro.disconnect();
    seen = p;
    if (p) ro.observe(p);
  };
  new MutationObserver(find).observe(document, { childList: true, subtree: true });
  find();
})();
