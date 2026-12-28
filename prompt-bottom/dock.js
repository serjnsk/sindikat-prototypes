// Панель запуска внизу: промпт, длительность, качество, формат и «Сгенерировать».
// Каждая настройка живёт в одном месте: эти — внизу, все остальные, включая звук, — справа.
// Своих данных у панели нет: поля сайта остаются на странице, но спрятаны, панель показывает их значения и нажимает их же.
// Кнопки из рамки промпта («Аудио», «Элемент 0/3», @…, «?») справа: нажали — рамка внизу подсвечивается (см. dock.css).
(() => {
  const root = document.documentElement;
  const side = () => document.querySelector('aside[aria-label="Новая генерация"]');
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  // Что стоит внизу, в этом порядке: длительность, качество, формат
  const PARAMS = [/^Длительность$/, /^(Качество|Новое качество|Разрешение)$/, /^(Формат|Соотношение сторон|Размер изображения|Формат аудио|output_format)$/];

  // У Eleven V4 нет поля промпта, вместо него обычное поле «Текст»: это и есть промпт
  const TEXT = 'textarea#param-text';

  const el = document.createElement('div');
  el.className = 'dk';
  el.setAttribute('role', 'group');
  el.setAttribute('aria-label', 'Панель запуска');
  el.innerHTML = '<label class="dk-cap" for="prompt"></label><div class="dk-gap"></div><div class="dk-bar"><div class="dk-cs"></div><span class="dk-count" aria-hidden="true"></span><button type="button" class="dk-go"></button></div><p class="dk-note" aria-live="polite"></p>';
  const [cap, gap, bar, note] = el.children, chipsEl = bar.children[0], count = bar.children[1], go = bar.children[2];

  let act = [];              // что нажать: номер кнопки панели → поле сайта
  let opened = null, refocus = null, pop = null, queued = 0, prompt = null, talk = null, base = null; // base — что стоит на месте промпта
  const last = {};
  const put = (node, key, html) => { if (last[key] !== html) { last[key] = html; node.innerHTML = html; } };
  const to = (target) => act.push(target) - 1;
  const seen = (n) => n.offsetParent !== null && !n.closest('details');
  const labelOf = (n) => {
    const by = n.getAttribute('aria-labelledby')?.split(' ')[0];
    return (by && document.getElementById(by)?.textContent.trim()) || n.closest('aside')?.querySelector(`label[for="${n.id}"]`)?.textContent.trim() || n.getAttribute('aria-label') || '';
  };
  const chip = (target, inner, extra = '') => `<button type="button" class="dk-c" data-n="${to(target)}" ${extra}${target.disabled ? ' disabled' : ''}>${inner}</button>`;
  const show = (n) => {
    if (n.matches('[role="radiogroup"]')) return `<span class="dk-seg" role="radiogroup" aria-label="Качество">${[...n.querySelectorAll('[role="radio"]')].map((r) => chip(r, `<span>${esc(r.textContent.trim())}</span>`, `role="radio" aria-checked="${r.getAttribute('aria-checked')}"`)).join('')}</span>`;
    if (n.hasAttribute('aria-pressed')) return chip(n, `${n.querySelector('svg')?.outerHTML || ''}<span>${esc(n.textContent.trim())}</span>`, `aria-pressed="${n.getAttribute('aria-pressed')}"${n.title ? ` title="${esc(n.title)}"` : ''}`);
    if (n.type === 'range') return chip(n, `<span><i>${esc(labelOf(n))}:</i> ${esc(rangeValue(n))}</span>`, 'aria-haspopup="dialog"');
    const icon = n.querySelector('svg:not([class*="chevron"])')?.outerHTML || '', value = n.textContent.trim(), name = labelOf(n).replace('output_format', 'Формат');
    const plain = /\d/.test(value); // «5 с», «720p», «16:9» понятны без подписи
    return chip(n, `${plain ? icon : ''}<span>${plain ? '' : `<i>${esc(name)}:</i> `}${esc(value)}</span>`, `aria-haspopup="listbox" aria-label="${esc(`${name}: ${value}`)}"`);
  };

  // Правая кнопка запуска спрятана, но остаётся на странице: панель нажимает именно её
  function hide(main) {
    const box = main && (main.closest('.sticky') || main);
    document.querySelectorAll('[data-dk-off]').forEach((b) => { if (b !== box) { b.removeAttribute('data-dk-off'); b.querySelectorAll('button').forEach((x) => x.removeAttribute('tabindex')); } });
    if (box) { box.setAttribute('data-dk-off', ''); main.tabIndex = -1; }
  }

  // «?» из рамки промпта, если рядом с ним нет кнопок или он не поместился в их строку, переходит внутрь поля
  function askAlone() {
    const frame = prompt?.id === 'prompt' ? prompt.parentElement : null, q = frame?.querySelector(':scope > div [aria-label^="Подсказка"]');
    document.querySelectorAll('[data-dk-ask]').forEach((f) => { if (f !== frame) f.removeAttribute('data-dk-ask'); });
    if (!frame) return;
    const last = q && [...frame.querySelectorAll(':scope > div button')].filter((b) => b !== q).pop(), row = q?.parentElement;
    const room = last && row.getBoundingClientRect().right - (parseFloat(getComputedStyle(row).paddingRight) || 0) - last.getBoundingClientRect().right;
    frame.toggleAttribute('data-dk-ask', !!q && (!last || room < q.offsetWidth + (parseFloat(getComputedStyle(row).columnGap) || 0)));
  }

  // Настройки, которые стоят внизу, справа прячем вместе с подписью и пустой сеткой вокруг
  const CONTROL = 'button, input, textarea, select, [role="button"], [role="combobox"]';
  const hintOf = (n) => n.closest('[data-dk-gone] .rounded-field')?.querySelector('[aria-label^="Подсказка"]'); // «?» у спрятанного поля переезжает вниз вместе с ним
  function move(a, mine) {
    const own = (x) => mine.some((n) => n === x || n.contains(x)), gone = new Set();
    mine.forEach((n) => {
      let cell = n;
      while (cell.parentElement !== a && [...cell.parentElement.querySelectorAll(CONTROL)].every((x) => own(x) || x.matches('[aria-label^="Подсказка"]'))) cell = cell.parentElement;
      gone.add(cell);
    });
    document.querySelectorAll('[data-dk-gone]').forEach((c) => { if (!gone.has(c)) { c.removeAttribute('data-dk-gone'); c.querySelectorAll('[tabindex="-1"][data-dk-tab]').forEach((x) => { x.removeAttribute('tabindex'); x.removeAttribute('data-dk-tab'); }); } });
    gone.forEach((c) => { c.setAttribute('data-dk-gone', ''); [c, ...c.querySelectorAll(CONTROL)].forEach((x) => { if (x.matches(CONTROL) && !x.hasAttribute('tabindex')) { x.tabIndex = -1; x.setAttribute('data-dk-tab', ''); } }); });
    // Осталось нечётное число половинок — последняя занимает всю строку
    a.querySelectorAll('.grid-cols-2').forEach((g) => {
      const half = [...g.children].filter((c) => !c.hasAttribute('data-dk-gone') && !c.classList.contains('col-span-2')), last = half.length % 2 ? half[half.length - 1] : null, cut = !!g.querySelector(':scope > [data-dk-gone]');
      [...g.children].forEach((c) => c.toggleAttribute('data-dk-full', cut && c === last));
    });
  }

  // Диалоги: у каждой реплики свой голос и текст. Блок реплик сайта целиком стоит внизу на месте промпта,
  // строки из карточек делает dock.css. Здесь — добавление реплик и чередование голосов
  const TURN = 'textarea[id^="dialogue"][id$="-text"]', NONE = 'Выберите';
  // «Несколько сцен» у Kling устроены так же: строка — сцена, слева её длительность. Общее описание, если оно есть, стоит над сценами
  const SCENE = 'textarea[aria-label^="Промпт сцены"]', LINE = `${TURN}, ${SCENE}`;
  const scenes = () => !!talk?.hasAttribute('data-dk-scenes');
  const turns = () => (talk ? [...talk.querySelectorAll(LINE)] : []);
  const adder = () => (talk ? [...(scenes() ? talk.lastElementChild : talk).children].filter((n) => n.matches('button')).pop() : null);
  function setTalk(s) {
    if (talk && talk !== s) ['data-dk-talk', 'data-dk-scenes'].forEach((n) => talk.removeAttribute(n));
    talk = s;
    if (!s) return;
    if (s.querySelector(SCENE)) {
      s.setAttribute('data-dk-scenes', '');
      // Счётчик сцены нужен, только когда текст подходит к пределу
      s.querySelectorAll(SCENE).forEach((t) => t.parentElement.toggleAttribute('data-near', t.value.length > 400));
      return;
    }
    s.setAttribute('data-dk-talk', '');
    s.querySelectorAll('[role="combobox"]').forEach((b) => b.toggleAttribute('data-none', b.textContent.trim() === NONE));
    s.querySelectorAll('textarea').forEach((t) => { if (!t.placeholder) t.placeholder = t.id.endsWith('-style') ? 'Тон, эмоция, темп: «шёпотом», «бодро, с улыбкой»' : 'Текст реплики…'; });
  }
  const voiceOf = (t) => [...talk.children].find((c) => c.contains(t))?.querySelector('[role="combobox"]');
  const until = async (get) => { for (let i = 0; i < 30; i++) { const v = get(); if (v) return v; await (i < 10 ? null : new Promise(requestAnimationFrame)); } return null; };
  // Новой реплике — голос собеседника: последний, который отличается от предыдущей реплики
  async function pickVoice(t, before) {
    const box = voiceOf(t), last = before[before.length - 1];
    if (!box || !last || last === NONE) return;
    const other = [...before].reverse().find((v) => v !== last && v !== NONE);
    if (other && box.textContent.trim() === other) return;
    root.setAttribute('data-dk-pick', '');
    try {
      box.click();
      const list = await until(() => document.getElementById(box.getAttribute('aria-controls') || '-'));
      const all = list ? [...list.querySelectorAll('[role="option"]')].filter((o) => o.textContent.trim() !== NONE) : [];
      const at = all.findIndex((o) => o.textContent.trim() === last);
      const want = all.find((o) => o.textContent.trim() === other) || all[(at + 1) % all.length];
      if (want) want.click(); else if (list) box.click();
    } finally { root.removeAttribute('data-dk-pick'); }
  }
  let adding = false;
  async function addTurn() {
    const b = adder(), n = turns().length;
    if (!b || b.disabled || adding) return;
    adding = true;
    try {
      const before = turns().map((t) => voiceOf(t)?.textContent.trim() || NONE);
      b.click();
      const t = await until(() => turns()[n]);
      if (!t) return;
      const here = () => { if (document.activeElement !== t) t.focus({ preventScroll: true }); };
      here();
      if (!scenes()) await pickVoice(t, before);
      here();
      requestAnimationFrame(() => { here(); if (talk) talk.scrollTop = talk.scrollHeight; });
    } finally { adding = false; }
  }
  // Enter — следующая реплика, Shift+Enter — новая строка
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' || e.shiftKey || e.isComposing || !talk || !e.target.matches?.('textarea') || !talk.contains(e.target)) return;
    e.preventDefault();
    const all = turns(), at = all.findIndex((t) => t === e.target || (t.id && t.id === e.target.id.replace(/-style$/, '-text'))), next = all[at + 1];
    if (next) next.focus(); else if (all[at]?.value.trim()) addTurn();
  }, true);

  // Рамка держится по нажатым кнопкам, только если человек сам их трогал: у части моделей «Аудио» включено сразу
  let model = document.title;
  document.addEventListener('click', (e) => { if (e.target.closest?.('#prompt + div button[aria-pressed]')) root.setAttribute('data-dk-lit', ''); }, true);

  function draw() {
    queued = 0;
    if (document.title !== model) { model = document.title; root.removeAttribute('data-dk-lit'); }
    const a = side(), on = !!a && innerWidth >= 768;
    root.toggleAttribute('data-dock', on);
    // Пустой чат: по нему стили убирают полосу прокрутки у ленты
    root.toggleAttribute('data-empty-chat', [...document.querySelectorAll('section[aria-label="Генерации"] p.text-faint')].some((p) => p.textContent.includes('Здесь появятся генерации')));
    if (!on) { el.remove(); hide(null); move(document.body, []); closePop(); setTalk(null); watchPrompt(null); return; }
    if (!el.isConnected) document.body.append(el);
    act = [];
    watchPrompt(a.querySelector('#prompt') || a.querySelector(TEXT));
    if (prompt?.matches(TEXT) && !prompt.placeholder) prompt.placeholder = 'Текст, который нужно озвучить';
    setTalk(a.querySelector(SCENE)?.parentElement.parentElement || (prompt ? null : a.querySelector(TURN)?.closest('section') || null));
    watchPrompt(prompt);
    gap.hidden = !base;
    // Подпись, которую сайт ставит перед промптом: «Дополнительные инструкции · необязательно»
    const title = prompt && a.querySelector('label[for="prompt"]');
    put(cap, 'cap', title ? title.innerHTML : '');

    // Счётчик символов сайт показывает, когда текст подходит к пределу
    const total = prompt?.parentElement.querySelector(':scope > div > span[aria-live], :scope > div > span.tabular-nums');
    const sum = !scenes() && talk?.firstElementChild.textContent.match(/(\d+\/\d+)( символов)?/i), secs = scenes() && talk.lastElementChild.textContent.match(/\d+ из \d+ с/)?.[0];
    count.textContent = secs ? secs : total ? total.textContent : sum ? (sum[2] ? sum[1] : `Реплик ${sum[1]}`) : '';
    // Сверх предела счётчик красный — как на сайте: смотрим, покрасил ли сайт свой
    const from = secs ? talk.lastElementChild : total || (sum ? talk.firstElementChild : null);
    count.toggleAttribute('data-over', !!from && [from, ...from.querySelectorAll('*')].some((n) => n.classList.contains('text-danger') && /\d/.test(n.textContent)));
    count.style.color = total ? getComputedStyle(total).color : '';

    const found = [];
    a.querySelectorAll('[role="combobox"], input[type="range"]').forEach((n) => { const k = PARAMS.findIndex((r) => r.test(labelOf(n))); if (k >= 0 && seen(n)) found.push([k, n]); });
    // У некоторых моделей качество — переключатель «Стандарт · 720p / Pro · 1080p»
    a.querySelectorAll('[role="radiogroup"]').forEach((g) => { const r = [...g.querySelectorAll('[role="radio"]')]; if (seen(g) && r.length && r.every((x) => /\d+p\b/.test(x.textContent))) found.push([1, g]); });
    const mine = found.sort((x, y) => x[0] - y[0]).map((f) => f[1]);
    move(a, mine);
    askAlone();
    const main = [...a.querySelectorAll('button')].filter((b) => /h-control-lg/.test(b.className)).pop();
    hide(main);

    const key = (b) => (b.getAttribute('aria-label') || b.textContent).split(':')[0].trim();
    if (chipsEl.contains(document.activeElement)) refocus = refocus || key(document.activeElement);
    put(chipsEl, 'chips', (adder() ? chip(adder(), `<svg class="s" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M12 5v14"/></svg><span>${scenes() ? 'Сцена' : 'Реплика'}</span>`, `data-add aria-label="Добавить ${scenes() ? 'сцену' : 'реплику'}"`) : '') + mine.map((n) => show(n) + (hintOf(n) ? chip(hintOf(n), '?', `data-hint aria-label="${esc(hintOf(n).getAttribute('aria-label'))}"`) : '')).join(''));
    if (refocus) { const b = [...chipsEl.querySelectorAll('.dk-c')].find((x) => key(x) === refocus); refocus = null; if (b && document.activeElement !== b) b.focus({ preventScroll: true }); }

    if (main) { put(go, 'go', main.innerHTML); go.disabled = main.disabled; go.dataset.n = to(main); }
    go.hidden = !main;
    const says = main ? [...main.parentElement.querySelectorAll(':scope > p'), ...(main.parentElement.parentElement?.querySelectorAll(':scope > p, :scope > [role="alert"]') || [])].filter(seen) : [];
    const text = [...new Set(says.map((p) => p.textContent.trim()))].filter(Boolean).join(' ');
    const leads = !!text && !!where(text, a);
    put(note, 'note', leads ? `<button type="button" title="Показать, где это заполнить">${esc(text)}</button>` : esc(text));
    // Цвет берём у подсказки сайта: жёлтый — чего не хватает, красный — ошибка
    note.style.color = says.length ? getComputedStyle(says[0]).color : '';
    size();
  }
  // Куда ведёт подсказка: «Элемент 1: заполните «Имя»» → поле «Имя» в карточке «Элемент 1»
  const FIELD = 'textarea, input:not([type="range"]), [role="combobox"]';
  function up(n, a, sel) {
    for (let b = n; b && b !== a.parentElement; b = b.parentElement) { const f = b.querySelector(sel); if (f) return { b, f }; }
    return null;
  }
  function where(text, a) {
    const named = (box, t) => [...box.querySelectorAll('span, label, p, div, h3, h4')].find((e) => e.textContent.replace(/[*?]/g, '').trim() === t);
    const empty = (box) => { const f = [...box.querySelectorAll('textarea, input:not([type="range"])')].filter((x) => x.offsetParent); return f.find((x) => !x.value.trim()) || f[0]; };
    const card = text.match(/^([^:«]+ \d+):/)?.[1], field = text.match(/«([^»]+)»/)?.[1];
    const head = card && named(a, card), box = head ? up(head, a, 'textarea, input:not([type="range"])')?.b : a;
    if (card && !head) return null;
    const label = field && box && named(box, field);
    if (label) return up(label, a, FIELD)?.f || null;
    if (card) return (box && empty(box)) || null;
    if (/загруз|исходн/i.test(text)) {
      const zones = [...a.querySelectorAll('div[role="button"], button')].filter((z) => z.offsetParent && !z.disabled && (z.tagName === 'DIV' || /кадр$/i.test(z.textContent.trim())));
      const what = text.split(':')[1]?.trim().toLowerCase();
      return (what && zones.find((z) => z.textContent.toLowerCase().includes(what))) || zones.find((z) => /Добавьте референсы/.test(z.textContent)) || zones[0] || null;
    }
    if (/введите текст/i.test(text)) return prompt || empty(a) || null;
    return null;
  }
  function lead() {
    const a = side(), n = a && where(note.textContent, a);
    if (!n) return;
    if (n.closest('[data-dk-gone]')) return void chipsEl.querySelector(`[data-n="${act.indexOf(n)}"]`)?.focus(); // само поле стоит внизу
    const d = n.closest('details');
    if (d) d.open = true;
    const shown = n.getAttribute('role') === 'combobox' ? n.closest('.rounded-field') || n : n;
    document.querySelectorAll('.dk-need').forEach((x) => x.classList.remove('dk-need'));
    shown.style.setProperty('--need', note.style.color);
    shown.classList.add('dk-need');
    if (n !== prompt) shown.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    n.focus({ preventScroll: true });
    // Подсветка держится, пока человек не заполнит поле или не уйдёт с него
    ['input', 'blur', 'click'].forEach((e) => n.addEventListener(e, () => shown.classList.remove('dk-need'), { once: true }));
  }

  const plan = () => { if (!queued) queued = requestAnimationFrame(draw); };

  // Размеры: поле промпта лежит поверх панели, лента заканчивается над ней
  function size() {
    const h = prompt ? prompt.offsetHeight : 0, s = talk ? talk.offsetHeight : 0, low = el.offsetHeight - h - s - gap.offsetTop;
    root.style.setProperty('--ph', `${h}px`);
    root.style.setProperty('--sh', `${s}px`);
    root.style.setProperty('--low', `${low}px`);
    root.style.setProperty('--dh', `${el.offsetHeight}px`);
    root.style.setProperty('--below', `${low + s}px`);
  }
  const ro = new ResizeObserver(size);
  ro.observe(el);
  let parts = []; // поля, за размером которых следим
  function watchPrompt(p) {
    prompt = p;
    base = p || talk;
    const now = [p, talk].filter(Boolean);
    parts.filter((x) => !now.includes(x)).forEach((x) => ro.unobserve(x));
    now.filter((x) => !parts.includes(x)).forEach((x) => ro.observe(x));
    parts = now;
  }

  function write(n, value) {
    Object.getOwnPropertyDescriptor(Object.getPrototypeOf(n), 'value').set.call(n, value);
    n.dispatchEvent(new Event('input', { bubbles: true }));
  }
  function rangeValue(n) {
    for (let b = n.parentElement; b && b.tagName !== 'ASIDE'; b = b.parentElement) {
      const s = [...b.querySelectorAll('span')].filter((x) => !x.querySelector('label, button') && !x.closest('label')).pop();
      if (s) return s.textContent.trim();
    }
    return n.value;
  }
  function closePop() { pop?.el.remove(); pop = null; }
  function openRange(n, by) {
    closePop();
    const d = document.createElement('div'), r = by.getBoundingClientRect(), id = 'dkr-v';
    d.className = 'dkr';
    d.innerHTML = `<label for="${id}"><span>${esc(labelOf(n))}</span><b>${esc(rangeValue(n))}</b></label><input id="${id}" type="range" min="${n.min}" max="${n.max}" step="${n.step || 1}">`;
    document.body.append(d);
    d.style.left = `${Math.min(r.left, innerWidth - 276)}px`;
    d.style.bottom = `${innerHeight - r.top + 8}px`;
    const i = d.querySelector('input');
    i.value = n.value;
    i.addEventListener('input', () => { write(n, i.value); requestAnimationFrame(() => { d.querySelector('b').textContent = rangeValue(n); }); });
    i.focus();
    pop = { el: d, from: n };
  }

  let was = null;
  el.addEventListener('pointerdown', (e) => { const n = act[e.target.closest('[data-n]')?.dataset.n]; was = n && (n.getAttribute('aria-expanded') === 'true' || pop?.from === n) ? n : null; });
  el.addEventListener('click', (e) => {
    const b = e.target.closest('[data-n]'), n = b && act[b.dataset.n];
    if (!n || was === n) { was = null; if (n && pop) closePop(); return; } // повторное нажатие закрывает список
    if (b.hasAttribute('data-add')) return void addTurn();
    if (n.type === 'range') return openRange(n, b);
    if (n.getAttribute('role') === 'combobox' || b.hasAttribute('data-hint')) {
      const r = b.getBoundingClientRect();
      root.style.setProperty('--lx', `${Math.max(8, Math.min(r.left, innerWidth - 276))}px`);
      root.style.setProperty('--ly', `${innerHeight - r.top + 8}px`);
      root.style.setProperty('--lh', `${Math.min(320, r.top - 80)}px`);
      if (b.hasAttribute('data-hint')) return void setTimeout(() => n.click()); // после этого нажатия, иначе сайт сразу закроет подсказку
      opened = { n, label: b.getAttribute('aria-label').split(':')[0] };
      n.focus({ preventScroll: true });
    }
    n.click();
  });
  note.addEventListener('click', (e) => { if (e.target.closest('button')) lead(); });
  document.addEventListener('pointerdown', (e) => { if (pop && !pop.el.contains(e.target) && !el.contains(e.target)) closePop(); }, true);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && pop) { e.stopPropagation(); closePop(); } }, true);
  document.addEventListener('input', (e) => { if (e.target.closest?.('aside')) plan(); });
  addEventListener('resize', () => { closePop(); plan(); });

  new MutationObserver((list) => {
    // Список голосов шире кнопки, чтобы имена читались целиком
    const wide = !scenes() && talk?.querySelector('[role="combobox"][aria-expanded="true"]');
    if (wide) document.getElementById(wide.getAttribute('aria-controls') || '-')?.setAttribute('data-dk-wide', '');
    if (opened) {
      const box = document.getElementById(opened.n.getAttribute('aria-controls') || '-');
      if (box) box.setAttribute('data-dk', '');
      else if (opened.n.getAttribute('aria-expanded') !== 'true') { // закрылся: возвращаем фокус на кнопку панели
        const { n, label } = opened;
        opened = null;
        if (document.activeElement === n || document.activeElement === document.body) refocus = label;
      }
    }
    if (list.some((m) => !el.contains(m.target))) plan();
  }).observe(document, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['aria-checked', 'aria-pressed', 'aria-expanded', 'disabled', 'placeholder', 'src'] });
  plan();
})();
