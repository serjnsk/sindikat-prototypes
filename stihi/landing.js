// Макет: стихи написаны заранее (poems.js), нейросеть не вызывается. Пример показывает свой стих,
// остальные подбираются по форме, адресату и поводу. Настроение, обращение и свой текст промпта в макете на стих не влияют.
const $ = (id) => document.getElementById(id);

const LISTS = {
  who: ['Маме', 'Папе', 'Бабушке', 'Дедушке', 'Любимой', 'Любимому', 'Подруге', 'Другу', 'Ребёнку', 'Учителю', 'Коллеге', 'Молодожёнам', 'Всем гостям', 'Для себя'],
  genre: ['Новый год', 'День рождения', 'Юбилей', '8 Марта', '23 Февраля', '14 Февраля', 'Свадьба', 'День учителя', 'Признание в любви', 'Благодарность', 'Без повода'],
  mood: ['Тёплое', 'Смешное', 'Торжественное', 'Романтичное', 'Спокойное', 'Грустное'],
  form: ['С рифмой', 'Классическая поэзия', 'Современная поэзия', 'Стиль Пушкина', 'Стиль Маяковского', 'Стиль Шекспира', 'Стиль рэпа', 'Детский стишок', 'Частушки', 'Акростих', 'Хокку', 'Без рифмы'],
  len: ['Четверостишие', 'Короткий', 'Средний', 'Длинный'],
  addr: ['На «ты»', 'На «вы»'],
};
// Длина: сколько четверостиший (у хокку – трёхстиший) показать и подпись в списке
const LEN = { 'Четверостишие': [1, '4 строки'], 'Короткий': [2, '8 строк'], 'Средний': [3, '12 строк'], 'Длинный': [4, '16 строк'] };
// Модель одна для всех стихов, как у сказок: GPT 6.2 Sol, рассуждения глубокие, выбора на странице нет
const S = { who: 'Всем гостям', genre: 'Новый год', mood: 'Тёплое', form: 'С рифмой', len: 'Средний', addr: 'На «вы»' };

// Списки выбора
const pop = $('pop');
let owner = null, at = 0;
const btn = (k) => document.querySelector(`[data-list="${k}"]`);
function set(k, v) { S[k] = v; btn(k).querySelector('[data-v]').innerHTML = k === 'len' ? `${v}<span class="ln-min">, ${LEN[v][1]}</span>` : v; }
function mark(i) {
  const o = [...pop.children]; at = (i + o.length) % o.length;
  o.forEach((x, j) => x.classList.toggle('on', j === at));
  o[at].scrollIntoView({ block: 'nearest' }); owner.setAttribute('aria-activedescendant', o[at].id);
}
function open(b) {
  owner = b; const k = b.dataset.list;
  pop.innerHTML = LISTS[k].map((v, i) => `<div role="option" id="o${i}" aria-selected="${v === S[k]}">${k === 'len' ? `<span>${v}<small>${LEN[v][1]}</small></span>` : v}</div>`).join('');
  pop.showPopover();
  const r = b.parentElement.parentElement.getBoundingClientRect();
  const w = Math.max(r.width, 216); pop.style.width = w + 'px'; pop.style.left = Math.min(r.left, document.documentElement.clientWidth - w - 8) + 'px';
  const down = r.bottom + 6 + pop.offsetHeight < innerHeight;
  pop.style.top = Math.max(8, down ? r.bottom + 6 : r.top - 6 - pop.offsetHeight) + 'px';
  b.setAttribute('aria-expanded', 'true'); mark(LISTS[k].indexOf(S[k]));
}
const close = () => { if (pop.matches(':popover-open')) pop.hidePopover(); };
pop.addEventListener('toggle', (e) => { if (e.newState === 'closed' && owner) { owner.setAttribute('aria-expanded', 'false'); owner.removeAttribute('aria-activedescendant'); owner = null; } });
pop.addEventListener('mousedown', (e) => e.preventDefault());
pop.addEventListener('click', (e) => { const o = e.target.closest('[role=option]'); if (o) { set(owner.dataset.list, LISTS[owner.dataset.list][[...pop.children].indexOf(o)]); close(); } });
document.addEventListener('mousedown', (e) => { if (owner && !pop.contains(e.target) && !owner.parentElement.parentElement.contains(e.target)) close(); });
addEventListener('scroll', close, { passive: true }); addEventListener('resize', close);
document.querySelectorAll('[data-list]').forEach((b) => {
  b.addEventListener('click', () => { const same = owner === b; close(); if (!same) setTimeout(() => open(b)); });
  b.addEventListener('blur', close);
  b.addEventListener('keydown', (e) => {
    if (owner !== b) { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); open(b); } return; }
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); mark(at + (e.key === 'ArrowDown' ? 1 : -1)); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); set(b.dataset.list, LISTS[b.dataset.list][at]); close(); }
    else if (e.key === 'Escape') { e.preventDefault(); close(); }
  });
});
Object.keys(S).forEach((k) => set(k, S[k]));

// Картинка-образец: остаётся в браузере
let pic = '';
$('file').onchange = () => {
  const f = $('file').files[0]; if (!f || !f.type.startsWith('image/')) return;
  if (pic) URL.revokeObjectURL(pic); pic = URL.createObjectURL(f);
  $('pic').src = pic; $('pic').hidden = false; $('dropIcon').hidden = true;
  $('dropT').textContent = 'Фото добавлено'; 
};

// Карусель: порядок примеров – SLIDES в poems.js, на карточке название и первые две строки
const N = SLIDES.length;
const cover = (img) => `<img src="img/${img}.jpg" width="720" height="900" alt="" draggable="false">`;
$('car').innerHTML = SLIDES.map((k, i) => { const p = POEMS[k]; return `<button type="button" data-s="${i}" aria-label="${p.title}" class="st-slide ln-slide">${cover(p.img)}<b>${p.title}<em>${p.st[0].slice(0, 2).join('<br>')}</em></b></button>`; }).join('');
$('dots').innerHTML = SLIDES.map((s, i) => `<button type="button" data-d="${i}" aria-label="Показать пример ${i + 1}" class="flex size-8 items-center justify-center"><span></span></button>`).join('');
let cur = 0;
function slide(i) {
  cur = (i + N) % N;
  document.querySelectorAll('[data-s]').forEach((b, j) => {
    let d = (j - cur + N) % N; if (d > N / 2) d -= N;
    b.dataset.pos = d; b.tabIndex = Math.abs(d) > 2 ? -1 : 0;
  });
  document.querySelectorAll('[data-d]').forEach((b, j) => { b.firstChild.className = 'h-1.5 rounded-full transition-all ' + (j === cur ? 'w-5 bg-accent' : 'w-1.5 bg-line'); if (j === cur) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
}
const calm = matchMedia('(prefers-reduced-motion: reduce)');
// Издалека страница переходит сразу, рядом – плавно
const go = (el, block = 'start') => el.scrollIntoView({ block, behavior: calm.matches || Math.abs(el.getBoundingClientRect().top) > innerHeight * 1.5 ? 'instant' : 'smooth' });
// Пример в карусели или кнопка под слоганом подставляют настройки и промпт
let chosen = null;
function press(k) { chosen = k; document.querySelectorAll('[data-type]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.type === k))); }
function choose(k) {
  const p = POEMS[k]; press(k); $('prompt').value = p.ask;
  ['who', 'genre', 'mood', 'form', 'addr'].forEach((f) => set(f, p[f]));
  $('hname').value = ''; go($('form'), 'center');
}
document.querySelectorAll('[data-s]').forEach((b, j) => b.onclick = () => { if (swiped) return; if (j === cur) choose(SLIDES[j]); else slide(j); });
document.querySelectorAll('[data-d]').forEach((b, j) => b.onclick = () => slide(j));
// Повторное нажатие на кнопку снимает выбор
$('types').innerHTML = Object.entries(TYPES).map(([k, t]) => `<button type="button" class="st-chip" data-type="${k}" aria-pressed="false">${t}</button>`).join('');
document.querySelectorAll('[data-type]').forEach((b) => b.onclick = () => {
  const k = b.dataset.type;
  if (chosen !== k) return choose(k);
  if ($('prompt').value === POEMS[k].ask) $('prompt').value = ''; press(null);
});
// Примеры стихов: карточка открывает окно с полным текстом, «Сочинить похожий» переносит запрос и настройки в форму
document.querySelectorAll('[data-read]').forEach((b) => b.onclick = () => { const d = $('read-' + b.dataset.read); d.showModal(); d.querySelector('article').scrollTop = 0; });
document.querySelectorAll('.ln-read').forEach((d) => {
  d.onclick = (e) => { if (e.target === d || e.target.closest('[data-shut]')) d.close(); };
  d.querySelector('[data-like]').onclick = () => {
    d.close(); press(null); $('prompt').value = d.querySelector('.ln-ask span').textContent; $('hname').value = '';
    ['who', 'genre', 'mood', 'form', 'len', 'addr'].forEach((k) => set(k, d.dataset[k]));
    $('prompt').focus({ preventScroll: true }); go($('form'), 'center');
  };
});
let x0 = null, swiped = false;
$('car').addEventListener('pointerdown', (e) => { x0 = e.clientX; swiped = false; });
addEventListener('pointerup', (e) => { if (x0 === null) return; const d = e.clientX - x0; x0 = null; if (Math.abs(d) > 40) { swiped = true; slide(cur + (d < 0 ? 1 : -1)); } });
addEventListener('pointercancel', () => { x0 = null; });
slide(0);

// Стих: сначала выбранный пример, потом особая форма, потом точный адресат и повод, потом общий стих к поводу
function poem(name) {
  const fits = (p) => p.who === S.who && p.genre === S.genre && p.mood === S.mood && p.form === S.form;
  const all = Object.values(POEMS), same = all.filter((p) => p.genre === S.genre && p.form === S.form);
  const p = (chosen && fits(POEMS[chosen]) && POEMS[chosen]) || all.find(fits) || (S.form !== 'С рифмой' && same[0]) || POEMS[FORMS[S.form]]
    || same.find((p) => p.who === S.who && p.mood !== 'Смешное') || POEMS[GREET[S.genre][1]];
  const special = p.form !== 'С рифмой' && !p.any, greet = GREET[S.genre][0], hi = p.hi || (special ? 'это тебе' : greet[0].toLowerCase() + greet.slice(1));
  const st = p.st.slice(0, LEN[S.len][0]);
  const title = name ? `${name}, ${hi}` : special || fits(p) ? p.title : greet;
  return { title, st, img: p.img, acro: p.form === 'Акростих', form: p.form };
}
const lines = (n) => `${n} ${n % 10 === 1 && n !== 11 ? 'строка' : n % 10 > 1 && n % 10 < 5 && (n < 10 || n > 20) ? 'строки' : 'строк'}`;
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
// Четверостишие: каждая строка отдельно, у акростиха выделены первые буквы
function stanza(rows, acro) {
  const p = el('p', 'ln-stanza');
  rows.forEach((r) => { const steps = r.split('/'), s = el('span', '', acro || steps[1] ? '' : r);
    if (steps[1]) steps.forEach((t, i) => { const x = el('i', '', t); x.style.marginLeft = i * 1.6 + 'em'; s.append(x); });
    if (acro) s.append(el('b', '', r[0]), r.slice(1)); p.append(s); });
  return p;
}
let reg = false, done = false, busy = false;
$('form').onsubmit = (e) => {
  e.preventDefault(); if (busy) return;
  if (!reg) return gate('Первый стих бесплатно', 'Зарегистрируйтесь и подтвердите почту, и мы сразу сочиним стих. Ваши настройки сохранятся.');
  const t = poem($('hname').value.trim()), from = $('hfrom').value.trim();
  const meta = [S.genre, S.who, t.form, lines(t.st.flat().length)].join(' · ');
  busy = true;
  const box = el('article', 'st-tale ln-tale'), art = el('div', 'ln-cover wait'), b = el('div', 'ln-text');
  b.innerHTML = '<div class="st-wait"><i></i><i></i><i></i><i></i><i></i></div>'; box.append(art, b);
  $('feed').replaceChildren(box); go($('feed'));
  $('go').disabled = true; $('goT').textContent = 'Сочиняем…'; $('live').textContent = 'Сочиняем стих';
  setTimeout(() => {
    art.className = 'ln-cover'; art.innerHTML = cover(t.img);
    b.replaceChildren(el('small', '', meta), el('h2', '', t.title), ...t.st.map((s) => stanza(s, t.acro)), ...(from ? [el('p', 'ln-from', from)] : []));
    b.insertAdjacentHTML('beforeend', '<div class="st-row"><button type="button" data-a="copy">Скопировать</button><button type="button" data-a="again">Другой вариант</button></div>');
    b.onclick = async (ev) => {
      const a = ev.target.closest('[data-a]')?.dataset.a; if (!a) return;
      if (a === 'copy') { try { await navigator.clipboard.writeText([t.title, ...t.st.map((s) => s.map((r) => r.split('/').map((x, i) => '    '.repeat(i) + x).join('\n')).join('\n')), ...(from ? [from] : [])].join('\n\n')); toast('Стих скопирован'); } catch { toast('Не удалось скопировать. Выделите текст вручную'); } }
      else if (a === 'again') $('form').requestSubmit();
    };
    busy = false; done = true; $('live').textContent = 'Стих готов'; ready();
  }, 1600);
};
function ready() { $('go').disabled = false; $('goT').textContent = done ? 'Сочинить ещё' : 'Сочинить стих · бесплатно'; }
ready();

function gate(t, p) { $('dlgT').textContent = t; $('dlgP').textContent = p; $('dlg').showModal(); }
$('dlgX').onclick = () => $('dlg').close();
// В макете регистрация условная: окно закрывается, и стих сочиняется с теми же настройками
$('dlgGo').onclick = (e) => { e.preventDefault(); reg = true; $('dlg').close(); $('form').requestSubmit(); };
let timer; const toast = (t) => { $('toast').textContent = t; clearTimeout(timer); timer = setTimeout(() => { $('toast').textContent = ''; }, 2500); };
document.querySelectorAll('[data-soon]').forEach((a) => a.onclick = (e) => { e.preventDefault(); toast(a.dataset.soon || 'В макете этой страницы пока нет'); });
// Текст перед вопросами: свёрнут, но весь лежит в коде страницы. Поиск по странице раскрывает его сам
const about = (on) => { if (on) $('about-more').removeAttribute('hidden'); else $('about-more').setAttribute('hidden', 'until-found'); $('about-btn').setAttribute('aria-expanded', String(on)); $('about-btn').textContent = on ? 'Свернуть' : 'Читать дальше'; };
$('about-btn').onclick = () => { const on = $('about-btn').getAttribute('aria-expanded') !== 'true'; about(on); if (!on) $('about-btn').closest('section').scrollIntoView({ block: 'nearest' }); };
$('about-more').addEventListener('beforematch', () => about(true));
// Кнопка под шагами ведёт к форме
$('how-go').onclick = () => { $('prompt').focus({ preventScroll: true }); go($('form'), 'center'); };
