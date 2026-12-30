// Тарифы с главной sindikat.ai, цены сняты 29.12.2026. На сайте блок должен брать цены оттуда же, а не из этого файла.
// Кредиты: [цена при оплате за год, цена помесячно, ₽ за кредит за год, ₽ за кредит помесячно, фото, видео]
const PLANS = {
  pro: { 800: [693, 990, '0,87', '1,24', 66, 10] },
  premium: { 1900: [1393, 1990, '0,73', '1,05', 158, 25] },
  elite: { 5750: [3493, 4990, '0,61', '0,87', 479, 75], 8750: [5243, 7490, '0,60', '0,86', 729, 115], 11750: [6993, 9990, '0,60', '0,85', 979, 154] },
};
// Кредитов за минуту исходного видео – предложение, цена не согласована
const CREDITS_PER_HOUR = CUT.perMinute * 60;
(() => {
  const box = document.getElementById('pricing'), cards = [...box.querySelectorAll('article')];
  const num = (n) => (n > 999 ? String(n).replace(/(\d{3})$/, '\u00a0$1') : String(n));
  const [period, size] = box.querySelectorAll('[role=radiogroup]');
  let year = true, elite = 5750;
  // Вид выбранной и обычной кнопки – классы сайта
  const pick = (group, i, look) => [...group.children].forEach((b, j) => {
    const on = i === j, face = look(b);
    b.setAttribute('aria-checked', on); b.tabIndex = on ? 0 : -1;
    face.classList.toggle('bg-fg', on); face.classList.toggle('text-bg', on); face.classList.toggle('text-muted', !on);
  });
  function draw() {
    Object.keys(PLANS).forEach((plan, i) => {
      const credits = plan === 'elite' ? elite : +Object.keys(PLANS[plan])[0];
      const [y, m, cy, cm, photo, video] = PLANS[plan][credits];
      const [, price, amount, sample] = cards[i].querySelectorAll(':scope > header, :scope > div');
      price.innerHTML = `<p class="flex flex-wrap items-baseline gap-x-2.5 gap-y-1"><span class="font-display text-hero font-extrabold leading-none tabular-nums">${num(year ? y : m)}</span><span class="text-title3 font-semibold leading-none text-muted">₽ / мес</span></p><p class="mt-2.5 text-footnote text-muted">${year ? `<s>${num(m)} ₽</s> · при оплате за год` : 'Списание раз в месяц · за год −30%'}</p>`;
      const [a, b] = amount.querySelectorAll('p');
      a.textContent = `${num(credits)} кредитов в месяц`; b.textContent = `${year ? cy : cm} ₽ за кредит${year ? ' · приходят каждый месяц' : ''}`;
      sample.querySelector('p').textContent = `${num(credits)} кредитов – это, например:`;
      const [t, f, v] = sample.querySelectorAll('li .font-semibold');
      t.textContent = `≈ ${Math.floor(credits / CREDITS_PER_HOUR)} ${plural(Math.floor(credits / CREDITS_PER_HOUR), "час", "часа", "часов")} видео`; f.textContent = `≈ ${photo} фото`; v.textContent = `≈ ${video} видео`;
      const next = `/user/subscriptions?plan=${plan}&interval=${year ? 'year' : 'month'}${credits > 5750 ? `&credits=${credits}` : ''}`;
      cards[i].querySelector('a').href = `https://sindikat.ai/register?next=${encodeURIComponent(next)}`;
    });
    pick(period, year ? 1 : 0, (b) => b);
    pick(size, Object.keys(PLANS.elite).indexOf(String(elite)), (b) => b.firstElementChild);
  }
  const wire = (group, set) => {
    group.addEventListener('click', (e) => { const b = e.target.closest('[role=radio]'); if (b) { set([...group.children].indexOf(b)); draw(); } });
    group.addEventListener('keydown', (e) => {
      const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!d) return;
      e.preventDefault(); const all = [...group.children], n = (all.indexOf(document.activeElement) + d + all.length) % all.length;
      set(n); draw(); all[n].focus();
    });
  };
  wire(period, (i) => { year = i === 1; });
  wire(size, (i) => { elite = +Object.keys(PLANS.elite)[i]; });
  draw();
})();
