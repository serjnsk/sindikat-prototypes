// Макет: сказка собирается из заготовок, нейросеть не вызывается. У примеров из карусели свои сказки (tales.js),
// остальные собираются по жанру и герою. Свой текст в поле промпта на сказку не влияет.
const $ = (id) => document.getElementById(id);
Object.assign(STORIES, {
  map: (n, h, g) => [`${n}, ${h} и карта из бутылки`,
    `После дождя ${n} ${g('нашёл', 'нашла')} у ручья стеклянную бутылку. Внутри лежала карта, а на ней – красный крестик и надпись: «Только для тех, кто не боится промочить ноги».`,
    `«Я как раз не боюсь!» – раздалось из кустов, и оттуда выбрался ${h} в огромных резиновых сапогах. Дальше пошли вдвоём.`,
    `+Сначала дорогу преградила река. ${n} ${g('заметил', 'заметила')} поваленное дерево, и путешественники перебрались по нему, держась друг за друга.`,
    `+Потом карта намокла, и крестик расплылся. «Ничего, – ${g('сказал', 'сказала')} ${n}. – Мы ведь помним: от большого камня налево».`,
    `У старого дуба нашёлся сундучок. Золота в нём не было. Зато лежали компас, два яблока и записка: «Теперь ваша очередь прятать карту».`,
    `Яблоки съели сразу. А новую карту рисовали до самого вечера.`],
  funny: (n, h, g) => [`${n} и ${h}, который разучился ходить прямо`,
    `В понедельник ${h} проснулся и понял, что умеет ходить только задом наперёд. Так он и пришёл в гости: сначала в дверь вошёл хвост.`,
    `«Привет, хвост!» – вежливо ${g('поздоровался', 'поздоровалась')} ${n}. «Я не хвост, я весь тут, просто с другой стороны», – обиделся ${h}.`,
    `+Решили лечиться. Пробовали кашу, но ${h} ел её с конца, и каша не заканчивалась, а начиналась.`,
    `+Пробовали зарядку. Вместо приседаний получились подпрыгивания, и с полки упала шляпа. Прямо на кота.`,
    `Тогда ${n} тоже ${g('пошёл', 'пошла')} задом наперёд. Они столкнулись спинами, ойкнули, и ${h} вдруг шагнул вперёд. Прямо в тарелку с киселём.`,
    `С тех пор ${h} ходит как все. Но по понедельникам на всякий случай обходит кисель стороной.`],
  newyear: (n, h, g) => [`${n}, ${h} и новогодняя звезда`,
    `${g('Жил-был мальчик', 'Жила-была девочка')} по имени ${n}. Наступило тридцать первое декабря, а ёлка стояла без звезды: старая куда-то пропала.`,
    `«Без звезды Новый год не найдёт дорогу», – сказал ${h}, отряхивая снег с лап. И друзья отправились на поиски.`,
    `+В сугробе нашлась варежка. На катке – чей-то смех, такой звонкий, что лёд искрился. Звезды нигде не было.`,
    `+На горке сидел замёрзший воробей. ${n} ${g('укутал', 'укутала')} его своим шарфом, и воробей сразу повеселел.`,
    `«Я знаю, где взять звезду!» – чирикнул он и взлетел высоко-высоко. С неба, кружась, опустилась большая снежинка и засияла на верхушке ёлки.`,
    `Часы пробили двенадцать раз. ${n} ${g('загадал', 'загадала')} желание. Какое – секрет, но ${h} почему-то улыбался до самого утра.`],
  clue: (n, h, g) => [`${n}, ${h} и пропавшее варенье`,
    `Утром банка малинового варенья оказалась пустой. ${n} ${g('достал', 'достала')} лупу. «Это дело для настоящих сыщиков», – кивнул ${h} и надел шляпу.`,
    `На полу нашлись три улики: липкая ложка, красное пятнышко и след, маленький, как горошина.`,
    `+Первым допросили кота. Кот зевнул и показал чистые лапы. Второй была бабушка, но она варенье сварила, а не съела.`,
    `+«Смотри, – шепнул ${h}. – Пятнышки ведут к окну!» Сыщики поползли по следу, стараясь не дышать.`,
    `За цветочным горшком сидел мышонок с круглым животом. «Простите, – пискнул он. – Я хотел только попробовать, а оно такое вкусное».`,
    `Дело закрыли. Мышонок помог вымыть банку, а ${n} ${g('намазал', 'намазала')} всем по бутерброду. Из новой банки.`],
});

const LISTS = {
  hero: ['Девочка', 'Мальчик', 'Король', 'Фея', 'Русалочка', 'Дракончик', 'Котёнок', 'Ёжик', 'Лисёнок', 'Дед Мороз', 'Снеговик', 'Ёлочка'],
  genre: ['Волшебная', 'Новогодняя', 'Приключение', 'Про животных', 'Про принцесс', 'Богатырская', 'Пиратская', 'Космическая', 'Смешная', 'Небылица', 'Детектив', 'Добрая страшилка', 'Бытовая', 'На ночь', 'Поучительная'],
  age: ['1–3 года', '4–6 лет', '7–9 лет', '10–12 лет'],
  len: ['Короткая', 'Средняя', 'Длинная', 'Большая'],
  style: ['Современная', 'Как народная'],
  moral: ['Дружбе', 'Смелости', 'Доброте', 'Честности', 'Без морали'],
  end: ['Счастливая', 'С продолжением'],
};
// У новых жанров своих сказок в макете нет, показывается ближайшая по духу
const GENRE = { 'Про животных': ['friend'], 'Про принцесс': ['dark'], 'Богатырская': ['map'], 'Пиратская': ['map'], 'Космическая': ['dark'], 'Небылица': ['funny'], 'Добрая страшилка': ['dark'], 'Бытовая': ['clue'], 'Новогодняя': ['newyear', 'dark'], 'Волшебная': ['dark', 'dark'], 'Приключение': ['map', 'garden'], 'На ночь': ['sleep', 'sleep'], 'Смешная': ['funny', 'friend'], 'Детектив': ['clue', 'dark'], 'Поучительная': ['friend', 'friend'] };
const MORAL = { 'Дружбе': 'вместе любое дело легче', 'Смелости': 'смелый не тот, кто не боится, а тот, кто всё равно делает шаг', 'Доброте': 'добро всегда возвращается', 'Честности': 'сказать правду бывает трудно, зато потом легко' };
const NAMES = { 'Девочка': 'Маша', 'Мальчик': 'Тёма', 'Король': 'Гордей', 'Фея': 'Искра', 'Русалочка': 'Марина', 'Дракончик': 'Огонёк', 'Котёнок': 'Пушок', 'Ёжик': 'Фырк', 'Лисёнок': 'Рыжик', 'Дед Мороз': 'Мороз Иванович', 'Снеговик': 'Снежок', 'Ёлочка': 'Иголочка' };
// Длина: минуты чтения вслух и слова, около 120 слов в минуту
const LEN = { 'Короткая': ['2 минуты', '250 слов'], 'Средняя': ['5 минут', '600 слов'], 'Длинная': ['10 минут', '1200 слов'], 'Большая': ['15 минут', '1800 слов'] };
// Модель одна для всех сказок: GPT 6.2 Sol, рассуждения глубокие, выбора на странице нет
const DEFAULTS = { hero: 'Девочка', genre: 'Волшебная', age: '4–6 лет', len: 'Средняя', style: 'Современная', moral: 'Дружбе', end: 'Счастливая' };
const S = { ...DEFAULTS };

// Списки выбора
const pop = $('pop');
let owner = null, at = 0;
const btn = (k) => document.querySelector(`[data-list="${k}"]`);
function set(k, v) { S[k] = v; btn(k).querySelector('[data-v]').innerHTML = k === 'len' ? `${v}<span class="ln-min">, ${LEN[v][0]}</span>` : v; if (k === 'hero') $('hname').placeholder = NAMES[v]; }
function mark(i) {
  const o = [...pop.children]; at = (i + o.length) % o.length;
  o.forEach((x, j) => x.classList.toggle('on', j === at));
  o[at].scrollIntoView({ block: 'nearest' }); owner.setAttribute('aria-activedescendant', o[at].id);
}
function open(b) {
  owner = b; const k = b.dataset.list;
  pop.innerHTML = LISTS[k].map((v, i) => `<div role="option" id="o${i}" aria-selected="${v === S[k]}">${k === 'len' ? `<span>${v}<small>${LEN[v].join(', ')}</small></span>` : v}</div>`).join('');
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
  $('dropT').textContent = 'Картинка добавлена'; 
};

// Карусель: рисунок, герой, жанр, подпись, текст для промпта
const SLIDES = [
  ['frost', 'Дед Мороз', 'Новогодняя', 'Дед Мороз потерял подарки', 'Мешок порвался, подарки рассыпались по лесу, и звери помогают Деду Морозу их собрать'],
  ['dreamer', 'Снеговик', 'Новогодняя', 'Снеговик хочет стать человеком', 'Снеговик смотрит в окно на семью за столом и мечтает стать человеком. В новогоднюю ночь желание сбывается'],
  ['yolka', 'Ёлочка', 'Новогодняя', 'Нарядная ёлочка', 'Маленькая ёлочка в лесу мечтает об игрушках, как у городских ёлок, и звери наряжают её сами'],
  ['hut', 'Девочка', 'Приключение', 'Избушка, которая убежала', 'Избушка на курьих ножках убежала из леса, чтобы увидеть море'],
  ['mermaid', 'Русалочка', 'Поучительная', 'Русалочка и поющая ракушка', 'Русалочка стесняется петь, но находит ракушку, которая поёт за неё'],
  ['mooncat', 'Котёнок', 'На ночь', 'Котёнок, который спал на луне', 'Котёнок никак не может уснуть, и луна зовёт его к себе'],
  ['sleuth', 'Ёжик', 'Детектив', 'Ёжик и пропавшее варенье', 'Ёжик-сыщик ищет, кто съел малиновое варенье'],
  ['fox', 'Лисёнок', 'На ночь', 'Лисёнок, который боялся темноты', 'Лисёнок боится темноты, но вечером провожает домой котёнка и видит, что в темноте совсем не страшно'],
  ['sneeze', 'Дракончик', 'Смешная', 'Дракончик, который чихал огнём', 'Дракончик чихает огнём и всем мешает, пока в пекарне не гаснет печь'],
  ['tooth', 'Фея', 'Волшебная', 'Фея ищет зубик', 'У малыша выпал первый зуб и куда-то укатился, а зубная фея ищет его ночью'],
];
const N = SLIDES.length;
const cover = (key) => `<img src="img/${key}.jpg" width="720" height="900" alt="" draggable="false">`;
$('car').innerHTML = SLIDES.map((s, i) => `<button type="button" data-s="${i}" aria-label="${s[3]}" class="st-slide ln-slide">${cover(s[0])}<b>${s[3]}</b></button>`).join('');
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
// Пример подставляет героя, жанр и промпт
function idea(i) { const s = SLIDES[i]; pick(null); slide(i); $('prompt').value = s[4]; set('genre', s[2]); set('hero', s[1]); $('hname').value = ''; go($('form'), 'center'); }
document.querySelectorAll('[data-s]').forEach((b, j) => b.onclick = () => { if (swiped) return; if (j === cur) idea(j); else slide(j); });
document.querySelectorAll('[data-d]').forEach((b, j) => b.onclick = () => slide(j));
// Тип сказки: кнопка подставляет героя и заготовку промпта, повторное нажатие снимает выбор
let type = null;
$('types').innerHTML = Object.entries(TYPES).map(([k, t]) => `<button type="button" class="st-chip" data-type="${k}" aria-pressed="false">${t.label}</button>`).join('');
function pick(k) { type = k; document.querySelectorAll('[data-type]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.type === k))); }
document.querySelectorAll('[data-type]').forEach((b) => b.onclick = () => {
  const k = b.dataset.type;
  if (type === k) { pick(null); if ($('prompt').value === TYPES[k].ask) $('prompt').value = ''; return; }
  choose(k);
});
function choose(k) { const t = TYPES[k]; pick(k); $('prompt').value = t.ask; set('hero', t.hero); if (t.genre) set('genre', t.genre); $('hname').value = ''; go($('form'), 'center'); }
// Примеры сказок: карточка открывает окно с полным текстом, «Сочинить похожую» переносит запрос и настройки в форму
document.querySelectorAll('[data-read]').forEach((b) => b.onclick = () => { const d = $('read-' + b.dataset.read); d.showModal(); d.querySelector('article').scrollTop = 0; });
document.querySelectorAll('.ln-read').forEach((d) => {
  d.onclick = (e) => { if (e.target === d || e.target.closest('[data-shut]')) d.close(); };
  d.querySelector('[data-like]').onclick = () => {
    d.close(); pick(null); $('prompt').value = d.querySelector('.ln-ask span').textContent; $('hname').value = '';
    ['hero', 'genre', 'age', 'len', 'moral'].forEach((k) => set(k, d.dataset[k]));
    $('prompt').focus({ preventScroll: true }); go($('form'), 'center');
  };
});
let x0 = null, swiped = false;
$('car').addEventListener('pointerdown', (e) => { x0 = e.clientX; swiped = false; });
addEventListener('pointerup', (e) => { if (x0 === null) return; const d = e.clientX - x0; x0 = null; if (Math.abs(d) > 40) { swiped = true; slide(cur + (d < 0 ? 1 : -1)); } });
addEventListener('pointercancel', () => { x0 = null; });
slide(0);

// Сказка
const HERO_ART = { 'Ёлочка': 'yolka', 'Дед Мороз': 'frost', 'Снеговик': 'snowman', 'Девочка': 'girl', 'Мальчик': 'boy', 'Лисёнок': 'fox', 'Король': 'king', 'Фея': 'fairy', 'Русалочка': 'mermaid', 'Дракончик': 'dragon', 'Котёнок': 'mooncat', 'Ёжик': 'sleuth' };
function tale(name) {
  const she = ['Девочка', 'Фея', 'Русалочка', 'Ёлочка'].includes(S.hero);
  const kind = type && TYPES[type].hero === S.hero ? TYPES[type] : null;
  const own = !kind && SLIDES.find((s) => s[4] === $('prompt').value.trim() && s[1] === S.hero && s[2] === S.genre);
  const pal = S.hero === 'Лисёнок' ? 'cat' : 'fox';
  const [title, ...ps] = own ? TALES[own[0]](name) : (kind ? kind.tale : STORIES[GENRE[S.genre][0]])(name, HEROES[pal][0].toLowerCase(), (m, f) => (she ? f : m));
  const out = ps.filter((p) => S.len !== 'Короткая' || p[0] !== '+').map((p) => p.replace(/^\+/, ''));
  if (!own) out[0] = out[0].replace(/(мальчик|девочка) по имени/, (S.hero === 'Дед Мороз' ? S.hero : S.hero.toLowerCase()) + ' по имени');
  if (S.style === 'Как народная') out.unshift('За синими лесами, за высокими горами случилась эта история.');
  // У готовых примеров свой финал: вывод добавляется, только если его выбрали вручную
  if (MORAL[S.moral] && !((own || kind) && S.moral === DEFAULTS.moral)) out.push(`И ${name} теперь знает: ${MORAL[S.moral]}.`);
  if (S.end === 'С продолжением') out.push('А за окном уже кто-то тихо шуршал. Но это совсем другая история…');
  else if (S.style === 'Как народная') out.push('Вот и сказке конец, а кто слушал – молодец.');
  return { title, out, big: kind?.big, label: kind?.label || S.genre, cover: cover(kind ? kind.img : own ? own[0] : HERO_ART[S.hero]) };
}
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
// Абзац сказки: обычный или загадка с ответом
function para(p) {
  if (p[0] === '?') { const [q, a] = p.slice(1).split('|'), d = el('details', 'ln-riddle'); d.append(el('summary', '', q), el('p', '', a)); return d; }
  return el('p', '', p);
}
let reg = false, done = false, busy = false;
$('form').onsubmit = (e) => {
  e.preventDefault(); if (busy) return;
  if (!reg) return gate('Первая сказка бесплатно', 'Зарегистрируйтесь и подтвердите почту, и мы сразу сочиним сказку. Ваши настройки сохранятся.');
  const name = $('hname').value.trim() || NAMES[S.hero], t = tale(name), meta = [t.label, S.age, LEN[S.len][0], name].join(' · ');
  busy = true;
  const box = el('article', 'st-tale ln-tale'), art = el('div', 'ln-cover wait'), b = el('div', 'ln-text');
  b.innerHTML = '<div class="st-wait"><i></i><i></i><i></i><i></i><i></i></div>'; box.append(art, b);
  $('feed').replaceChildren(box); go($('feed'));
  $('go').disabled = true; $('goT').textContent = 'Сочиняем…'; $('live').textContent = 'Сочиняем сказку';
  setTimeout(() => {
    art.className = 'ln-cover'; art.innerHTML = t.cover;
    b.replaceChildren(el('small', '', meta), el('h2', '', t.title), ...t.out.map(para)); b.classList.toggle('big', !!t.big);
    b.insertAdjacentHTML('beforeend', '<div class="st-row"><button type="button" data-a="copy">Скопировать</button><button type="button" data-a="again">Другой вариант</button></div>');
    b.onclick = async (ev) => {
      const a = ev.target.closest('[data-a]')?.dataset.a; if (!a) return;
      if (a === 'copy') { try { await navigator.clipboard.writeText([t.title, ...t.out.map((p) => p.replace(/^\?(.*)\|(.*)$/, '$1 (Ответ: $2)'))].join('\n\n')); toast('Сказка скопирована'); } catch { toast('Не удалось скопировать. Выделите текст вручную'); } }
      else if (a === 'again') $('form').requestSubmit();
    };
    busy = false; done = true; $('live').textContent = 'Сказка готова'; ready();
  }, 1600);
};
function ready() { $('go').disabled = false; $('goT').innerHTML = done ? 'Сочинить ещё' : 'Сочинить сказку · бесплатно'; }
ready();

function gate(t, p) { $('dlgT').textContent = t; $('dlgP').textContent = p; $('dlg').showModal(); }
$('dlgX').onclick = () => $('dlg').close();
// В макете регистрация условная: окно закрывается, и сказка сочиняется с теми же настройками
$('dlgGo').onclick = (e) => { e.preventDefault(); reg = true; $('dlg').close(); $('form').requestSubmit(); };
let timer; const toast = (t) => { $('toast').textContent = t; clearTimeout(timer); timer = setTimeout(() => { $('toast').textContent = ''; }, 2500); };
document.querySelectorAll('[data-soon]').forEach((a) => a.onclick = (e) => { e.preventDefault(); toast(a.dataset.soon || 'В макете этой страницы пока нет'); });
// Текст перед вопросами: свёрнут, но весь лежит в коде страницы. Поиск по странице раскрывает его сам
const about = (on) => { if (on) $('about-more').removeAttribute('hidden'); else $('about-more').setAttribute('hidden', 'until-found'); $('about-btn').setAttribute('aria-expanded', String(on)); $('about-btn').textContent = on ? 'Свернуть' : 'Читать дальше'; };
$('about-btn').onclick = () => { const on = $('about-btn').getAttribute('aria-expanded') !== 'true'; about(on); if (!on) $('about-btn').closest('section').scrollIntoView({ block: 'nearest' }); };
$('about-more').addEventListener('beforematch', () => about(true));
// Кнопка под шагами ведёт к форме
$('how-go').onclick = () => { $('prompt').focus({ preventScroll: true }); go($('form'), 'center'); };
