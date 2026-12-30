// Движок страниц «Типографии». Страница задаёт window.KEY, всё остальное берётся из PAGES (pages.js).
// Нейросеть не подключена: «Создать» показывает окно регистрации, затем кладёт под форму рисунок из formats.js / art.js.
const $ = (id) => document.getElementById(id);
// Размер надписей считается по настоящему шрифту, поэтому сначала ждём его загрузку
Promise.allSettled(['700 20px Unbounded', '800 20px Unbounded', '600 20px Manrope'].flatMap((f) => [document.fonts.load(f, 'Жя'), document.fonts.load(f, 'A1')])).then(() => {
  const P = PAGE, { esc } = UI, all = [...P.fields, COUNT], ex = P.items[P.first], sizeF = all.find((f) => f.type === 'size');
  const s = { ...BASE, ...P.state, style: ex.style, shape: ex.shape || P.state.shape }; // то, что в форме
  const cr = (n) => `${n} ${n % 10 === 1 && n % 100 !== 11 ? 'кредит' : n % 10 > 1 && n % 10 < 5 && (n % 100 < 10 || n % 100 > 20) ? 'кредита' : 'кредитов'}`;
  let made = []; // созданное, новое сверху
  const say = (t) => { $('live').textContent = t; };
  // Любой лист кластера: k – раздел (этикетки, баннеры…), o – параметры
  const sizeOf = (k) => PAGES[k].fields.find((f) => f.type === 'size'), KEY = Object.keys(PAGES).find((k) => PAGES[k] === P);
  const cost = (k, o) => tier(o, sizeOf(k).unit).cost;
  function full(it, k = KEY) {
    const o = { ...BASE, ...PAGES[k].state, ...it }; if (o.shape === 'Круглая') o.h = o.w;
    PAGES[k].fields.forEach((f) => { if (f.into && o[f.k]) o[f.into] = o[f.into] ? o[f.into] + f.sep + o[f.k] : o[f.k]; });
    return o;
  }

  // ---- Форма: плитки со списками и поле описания, все детали из komponenty.js
  const form = $('form'), texts = all.filter((f) => f.type === 'text'), F = (type) => all.find((f) => f.type === type), wish = F('prompt'), nameF = all.find((f) => f.k === P.main), shape = F('shape');
  // Контур листа: у списка форм – сама форма, у списка размеров – выбранная форма в нужных пропорциях
  const outline = (w, h, v = s.shape, box = 24) => { const k = box / Math.max(w, h), W = Math.max(w * k, 5), H = Math.max(h * k, 5), a = 'fill="none" stroke="currentColor" stroke-width="1.6"';
    return `<svg width="28" height="28" viewBox="-14 -14 28 28">${/Кругл|Овал/.test(v) ? `<ellipse rx="${W / 2}" ry="${H / 2}" ${a}/>` : v === 'Арка' ? `<path d="M${-W / 2} ${H / 2}V${-H / 2 + Math.min(W / 2, H * .6)}a${W / 2} ${Math.min(W / 2, H * .6)} 0 0 1 ${W} 0V${H / 2}Z" ${a}/>` : `<rect x="${-W / 2}" y="${-H / 2}" width="${W}" height="${H}" rx="1.5" ${a}/>`}</svg>`; };
  const dot = (a, b = a) => `<i class="ui-dot" style="--a:${a};--b:${b}"></i>`;
  // Размер: только готовые варианты, в них нейросеть рисует без искажений. Круг берёт меньшую сторону: такой точно поместится на ту же банку
  let tile = -1;
  const fit = (i) => { const [, w, h] = sizeF.list[i], d = Math.min(w, h); return s.shape === 'Круглая' ? [d, d] : [w, h]; };
  const same = (i) => { const [w, h] = fit(i); return w === s.w && h === s.h; };
  const sizes = () => { if (tile >= 0 && same(tile)) return; tile = sizeF.list.findIndex(([, w, h]) => w === s.w && h === s.h); if (tile < 0) tile = sizeF.list.findIndex((_, i) => same(i)); if (tile < 0) [s.w, s.h] = fit(tile = 0); };
  const OWN = 'Свой цвет', isOwn = () => s.color[0] === '#';
  const defs = {
    style: { list: () => STYLES.map((v) => ({ v, t: v, pic: STYLE_PIC[v] })), get: () => s.style, set: (v) => { s.style = v; } },
    color: { list: () => [...F('color').list.map((v) => { const p = ART.PAL[v]; return { v, t: v, pic: p ? dot(p.a, p.b) : '<i class="ui-dot auto"></i>' }; }), { v: OWN, t: OWN, dim: isOwn() ? s.color.toUpperCase() : '', pic: isOwn() ? dot(s.color) : '<i class="ui-dot any"></i>' }],
      get: () => (isOwn() ? OWN : s.color), set: (v) => { if (v !== OWN) { s.color = v; return; } if (!isOwn()) s.color = $('pick').value; else $('pick').value = s.color; try { $('pick').showPicker(); } catch { $('pick').click(); } } },
    ...(shape && { shape: { list: () => shape.list.map((v) => ({ v, t: v, pic: outline(...P.ratio({ ...s, shape: v }), v) })), get: () => s.shape, set: (v) => { s.shape = v; [s.w, s.h] = fit(tile); lists.show('size'); } } }),
    size: { list: () => sizeF.list.map(([t], v) => { const [w, h] = fit(v), d = s.shape === 'Круглая' ? `Ø ${w}` : `${w} × ${h}`; return { v, t, dim: d, note: `${d} ${sizeF.unit} · ${cr(tier({ w, h }, sizeF.unit).cost)}`, pic: outline(w, h) }; }), get: () => tile, set: (v) => { tile = v; [s.w, s.h] = fit(v); if (shape) lists.show('shape'); label(); } },
    count: { list: () => [1, 2, 3].map((v) => ({ v, t: v === 1 ? '1 вариант' : `${v} варианта` })), get: () => s.count, set: (v) => { s.count = v; label(); } },
  };
  // Одно название стоит в ряду со списками. Если полей больше, они идут первым рядом, а списки вторым
  form.innerHTML = `<div class="ui-tiles${texts.length > 1 ? ' rows' : ''}" style="--texts:${texts.length}">${texts.map((f) => UI.input({ ...f, cls: texts.length > 1 ? 'txt' : shape ? '' : 'wide' })).join('')}${[F('style'), F('color'), shape, sizeF, COUNT].filter(Boolean).map((f) => UI.select({ k: f.k, t: { size: 'Размер', count: 'Варианты' }[f.type] || f.t })).join('')}</div>
    ${UI.prompt({ ...wish, add: 'Добавить логотип или фото' })}<p class="ui-err" id="err" role="alert" hidden></p>
    <p class="ui-foot"><span id="free"></span><button type="button" id="off" hidden>Убрать пример</button></p>`;
  form.querySelector('[data-list=color]').closest('.ui-tile').insertAdjacentHTML('beforeend', '<input type="color" id="pick" class="ui-pick" value="#e0447c" tabindex="-1" aria-hidden="true"/>');
  const lists = UI.lists(form, defs), go = $('go'), main = form.elements[P.main], area = form.elements.wish;
  function label() { const sum = cost(KEY, s) * s.count; go.innerHTML = `${s.count > 1 ? `Создать ${s.count} варианта` : P.make} <small>${cr(sum)}</small>`;
    // Стартовых кредитов 5: дорогой размер бесплатно не обещаем
    $('free').hidden = made.length > 0;
    $('free').textContent = sum <= 5 ? 'Первый раз бесплатно, после регистрации' : cost(KEY, s) <= 5 ? 'Бесплатно можно попробовать один вариант' : sizeF.list.some(([, w, h]) => tier({ w, h }, sizeF.unit).cost <= 5) ? 'Бесплатно можно попробовать один вариант размером поменьше' : 'Понадобится тариф'; }
  // Обязательно что-то одно: название или описание
  const fault = (t) => { $('err').hidden = !t; $('err').textContent = t || ''; [main, area].forEach((e) => e.toggleAttribute('aria-invalid', !!t)); };
  const paper = () => { $('pic1').hidden = !s.logo; if (s.logo) $('pic1i').src = s.logo; $('logoT').textContent = s.logo ? 'Заменить' : 'Добавить логотип или фото'; };
  // Записать параметры в форму: из примера или из готовой работы
  const fill = (it) => { all.forEach((f) => { if (!f.k || f.type === 'size') return; s[f.k] = it[f.k] ?? P.state[f.k] ?? BASE[f.k] ?? ''; }); if (it.ask) s.wish = it.ask; texts.forEach((f) => { form.elements[f.k].value = s[f.k]; }); area.value = s.wish;
    s.w = it.w || P.state.w; s.h = it.h || P.state.h; if (s.shape === 'Круглая') s.h = s.w; s.logo = it.logo; paper(); sizes(); Object.keys(defs).forEach(lists.show); fault(); label(); };
  $('pick').addEventListener('input', (e) => { s.color = e.target.value; lists.show('color'); });
  form.addEventListener('input', (e) => { const t = e.target; if (t !== area && !texts.some((f) => f.k === t.name)) return; s[t.name] = t.value; fault(); });

  // Что рисовать макету. На сайте нейросеть читает само описание, здесь слова примера остаются на листе, пока человек не стёр их из описания
  const ready = () => { const o = { ...s }, w = o.wish.trim(), has = (v) => w.toLowerCase().includes(String(v).toLowerCase());
    all.forEach((f) => { if (f.type === 'word' && o[f.k] && !has(o[f.k])) o[f.k] = ''; }); o.what ||= w || o[P.main];
    // Без названия берём слова в кавычках, а если их нет – начало описания
    if (!o[P.main].trim()) o[P.main] = ((w.match(/«([^»]+)»/) || [])[1] || w.split(/[.,:;!?\n]/)[0] || o.what).trim().slice(0, nameF.max); return o; };

  $('logo').onclick = () => $('file').click();
  // Большое фото уменьшаем, чтобы история помещалась в браузер
  const load = (f) => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = no; r.readAsDataURL(f); });
  const small = async (f) => { if (f.type === 'image/svg+xml') return load(f); const b = await createImageBitmap(f), k = Math.min(1, 512 / Math.max(b.width, b.height)), c = Object.assign(document.createElement('canvas'), { width: Math.round(b.width * k), height: Math.round(b.height * k) }); c.getContext('2d').drawImage(b, 0, 0, c.width, c.height); return c.toDataURL(f.type === 'image/jpeg' ? 'image/jpeg' : 'image/png', .85); };
  $('file').onchange = async (e) => { const f = e.target.files[0]; e.target.value = ''; if (!f) return; try { s.logo = await small(f); paper(); say('Картинка добавлена'); } catch { $('logoT').textContent = 'Файл не открылся, попробуйте PNG или JPG'; } };
  $('nopic').onclick = () => { s.logo = undefined; paper(); $('logo').focus(); };

  // ---- Готовые работы под формой: блок появляется после первого создания, новое сверху. В макете хранится в браузере, на сайте – в аккаунте
  const read = () => { try { return JSON.parse(localStorage.getItem(STORE)) || []; } catch { return []; } };
  made = read().filter((x) => MATES.includes(x.key));
  let doing = [], only = '', gone = null;
  const save = () => { try { localStorage.setItem(STORE, JSON.stringify(made)); } catch { say('В браузере закончилось место, готовые работы не сохранятся'); } };
  const art = (x, box) => PAGES[x.key].draw(full(x.o, x.key), box), name = (x) => x.o[PAGES[x.key].main], unit = (x) => sizeOf(x.key).unit;
  const spec = (x) => `${x.o.style} · ${x.o.w} × ${x.o.h} ${unit(x)}`;
  const IC = { save: 'M12 4v11m-5-5 5 5 5-5M5 20h14', use: 'M4 7h10m4 0h2M4 17h2m4 0h10M14 7a2 2 0 1 0 4 0 2 2 0 1 0-4 0M6 17a2 2 0 1 0 4 0 2 2 0 1 0-4 0', del: 'M5 7h14M10 7V4h4v3m-7 0 1 13h8l1-13' };
  const tool = (d, t) => `<button type="button" data-do="${d}" data-tip="${t}" aria-label="${t}"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${IC[d]}"/></svg></button>`;
  function history() {
    const kinds = Object.keys(PAGES).filter((k) => made.some((x) => x.key === k)); if (!kinds.includes(only)) only = '';
    const list = made.filter((x) => !only || x.key === only), empty = !made.length && !doing.length;
    $('kinds').hidden = kinds.length < 2;
    $('kinds').innerHTML = ['', ...kinds].map((k) => `<option value="${k}"${only === k ? ' selected' : ''}>${k ? PAGES[k].tab : 'Все'} · ${k ? made.filter((x) => x.key === k).length : made.length}</option>`).join('');
    $('undo').hidden = !gone;
    $('list').innerHTML = doing.map((x) => `<article class="t-item"><div class="t-thumb busy"><span>Рисуем</span></div><b>${esc(name(x))}</b><small>${spec(x)}</small></article>`).join('')
      + list.map((x) => `<article class="t-item" data-id="${x.id}"><button type="button" class="t-thumb" data-do="open" aria-label="Открыть «${esc(name(x))}»">${art(x)}</button><b>${esc(name(x))}</b><small>${spec(x)}</small><div class="t-tools">${tool('save', 'Скачать PNG')}${tool('use', 'Взять параметры')}${tool('del', 'Удалить')}</div></article>`).join('');
    label(); $('hist').hidden = empty && !gone; $('list').hidden = empty;
  }
  // Примеры над формой: первое нажатие на центральную карточку берёт пример за основу, второе убирает
  const strip = $('strip'), shown = P.slides.slice(0, 10); if (P.scene) strip.classList.add('tall');
  const car = UI.slider(strip, { cards: shown.map((k) => ({ pic: photo(k).replace(' loading="lazy"', ' draggable="false"'), title: P.items[k].name, note: `${P.items[k].what} · ${P.items[k].style}` })), take: (i) => { if (base && base.k === shown[i]) return untake(); take(shown[i]); top(); } });
  const top = () => $('shop').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  // Пример берут за основу и так же снимают: форма становится такой, как до него, а то, что человек успел поменять сам, остаётся
  let base = null;
  const mark = (k) => { car.mark(k ? shown.indexOf(k) : -1); $('off').hidden = !k; };
  const take = (k) => { const before = base ? base.before : { ...s }; fill({ ...P.items[k], logo: s.logo }); base = { k, before, was: { ...s } }; mark(k); say('Параметры заполнены'); };
  const untake = () => { const { before, was } = base, own = (k) => s[k] !== was[k], next = { ...before, logo: s.logo };
    all.forEach((f) => { if (f.k && f.type !== 'size' && own(f.k)) next[f.k] = s[f.k]; }); if (own('w') || own('h')) { next.w = s.w; next.h = s.h; }
    base = null; fill(next); mark(); say('Пример убран'); };
  const example = (it) => { base = null; fill(it); mark(); top(); say('Параметры заполнены'); };
  $('off').onclick = () => { untake(); form.querySelector('input').focus({ preventScroll: true }); };
  $('kinds').onchange = (e) => { only = e.target.value; history(); };
  $('undo').onclick = () => { made.splice(gone[1], 0, gone[0]); gone = null; save(); history(); };

  // Новые листы встают в начало истории: сначала «Рисуем», потом готовая картинка
  function run(key, o, from, n) {
    const batch = Array.from({ length: n }, (_, i) => ({ id: `${Date.now()}-${i}`, key, o: { ...o, variant: from + i } }));
    doing = [...batch, ...doing]; only = ''; gone = null; history(); say('Рисуем');
    $('hist').scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    setTimeout(() => { doing = doing.filter((x) => !batch.includes(x)); made = [...batch, ...made]; save(); history(); say('Готово'); }, 1900);
  }
  let todo = null;
  const start = (...a) => { if (made.length || doing.length || start.ok) return run(...a); todo = a; $('dlg').showModal(); };
  form.addEventListener('submit', (e) => { e.preventDefault(); if (!s[P.main].trim() && !s.what.trim() && !s.wish.trim()) { fault('Впишите название или опишите, что нарисовать'); main.focus(); return; } const { count, ...o } = ready(); start(KEY, o, 0, count); });
  $('dlgGo').onclick = () => { start.ok = true; $('dlg').close(); run(...todo); };
  $('dlgX').onclick = () => $('dlg').close();

  // Действия с листом: одни и те же у карточки и в большом просмотре
  const big = document.body.appendChild(Object.assign(document.createElement('dialog'), { className: 't-dlg t-big', id: 'big' })); let seen = null;
  function open(x, pack) {
    seen = x; const pg = PAGES[x.key], rows = pg.fields.filter((f) => f.t && x.o[f.k] && x.o[f.k] !== BASE[f.k] && f.type !== 'size');
    big.setAttribute('aria-label', name(x));
    big.innerHTML = `<div class="t-pic">${pack ? pg.scene(full(x.o, x.key)) : art(x)}</div><div class="t-info"><h2>${esc(name(x))}</h2>${pg.scene ? `<div class="t-view"><button type="button" data-do="flat" aria-pressed="${!pack}">Лист</button><button type="button" data-do="pack" aria-pressed="${!!pack}">На упаковке</button></div>` : ''}
      <div class="t-does"><button type="button" class="t-go" data-do="save">Скачать PNG</button><button type="button" data-do="more">Ещё вариант <small>${cr(cost(x.key, x.o))}</small></button><button type="button" data-do="use">Взять параметры</button><button type="button" data-do="del">Удалить</button></div>
      <dl>${rows.map((f) => `<div><dt>${f.t.split(',')[0]}</dt><dd>${esc(String(x.o[f.k]))}</dd></div>`).join('')}<div><dt>Размер</dt><dd>${x.o.w} × ${x.o.h} ${unit(x)}</dd></div></dl></div><button type="button" class="t-x" data-do="close" aria-label="Закрыть">×</button>`;
    if (!big.open) big.showModal();
  }
  const act = {
    open: (x) => open(x), flat: (x) => open(x), pack: (x) => open(x, true), close: () => big.close(),
    save: async (x, b) => { b.disabled = true; try { const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(await png(x)), download: PAGES[x.key].file + '.png' }); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); say('Файл сохранён'); } catch { say('Файл не собрался, попробуйте ещё раз'); } b.disabled = false; },
    more: (x) => { big.close(); run(x.key, x.o, (x.o.variant || 0) + 1, 1); },
    use: (x) => { big.close(); if (x.key === KEY) return example(x.o); sessionStorage.setItem('tipografiya-use', x.id); location.href = link(x.key); },
    del: (x) => { big.close(); gone = [x, made.indexOf(x)]; made = made.filter((y) => y !== x); save(); history(); $('undo').focus(); },
  };
  $('list').onclick = (e) => { const b = e.target.closest('[data-do]'), c = e.target.closest('[data-id]'); if (b && c) act[b.dataset.do](made.find((x) => x.id === c.dataset.id), b); };
  big.onclick = (e) => { const b = e.target.closest('[data-do]'); if (b) act[b.dataset.do](seen, b); else if (e.target === big) big.close(); };
  addEventListener('storage', (e) => { if (e.key === STORE) { made = read(); history(); } });

  // ---- PNG: шрифты вшиваются в SVG, иначе картинка выйдет системным шрифтом
  let fonts;
  const data = (url) => fetch(url).then((r) => r.blob()).then((b) => new Promise((ok) => { const r = new FileReader(); r.onload = () => ok(r.result); r.readAsDataURL(b); }));
  const loadFonts = () => fonts ||= Promise.all([...document.styleSheets].flatMap((sh) => [...sh.cssRules].filter((r) => r instanceof CSSFontFaceRule && /^["']?(Manrope|Unbounded)["']?$/.test(r.style.getPropertyValue('font-family'))).map(async (r) => {
    const url = new URL(r.style.getPropertyValue('src').match(/url\(["']?([^"')]+)/)[1], sh.href).href, g = (p) => r.style.getPropertyValue(p);
    return `@font-face{font-family:${g('font-family')};font-weight:${g('font-weight')};src:url(${await data(url)});unicode-range:${g('unicode-range') || 'U+0-10FFFF'}}`;
  }))).then((a) => a.join(''));
  async function png(x) {
    const P = PAGES[x.key], shown = full(x.o, x.key), sizeF = sizeOf(x.key);
    const [w, h] = P.ratio(shown), k = sizeF.unit === 'px' ? 1 : tier(shown, 'мм').px / Math.max(shown.w, shown.h), W = Math.round(shown.w * k), H = Math.round(shown.h * k);
    const svg = P.draw(shown, `width="${W}" height="${H}" preserveAspectRatio="none"`).replace('<defs>', `<defs><style>${await loadFonts()}</style>`);
    const img = new Image(); img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); await img.decode();
    const c = Object.assign(document.createElement('canvas'), { width: W, height: H }), g = c.getContext('2d');
    // Вшитые шрифты готовы чуть позже самой картинки: в первый раз часть надписей пустая. Рисуем, пока картинка не перестанет меняться
    const small = Object.assign(document.createElement('canvas'), { width: 400, height: Math.round(400 * h / w) }), q = small.getContext('2d');
    for (let last = '', same = 0, i = 0; i < 40 && (same < 3 || i < 6); i++) { q.clearRect(0, 0, 400, 9999); q.drawImage(img, 0, 0, small.width, small.height); const now = small.toDataURL(); same = now === last ? same + 1 : 0; last = now; await new Promise((ok) => setTimeout(ok, 100)); }
    g.drawImage(img, 0, 0, W, H);
    return new Promise((ok) => c.toBlob(ok));
  }
  window.exportPng = png;

  // ---- Блоки ниже
  document.querySelector('[data-top]').onclick = top;
  document.querySelectorAll('[data-ex]').forEach((b) => { b.onclick = () => { take(b.dataset.ex); top(); }; });
  if ($('more')) $('more').innerHTML = MATES.filter((k) => k !== KEY).map((k) => { const p = PAGES[k]; return `<a href="${link(k)}"><span class="t-lay pack"><img src="../common/primery/${k}-${p.first}.webp" alt="" width="600" height="600" loading="lazy"/></span><b>${p.tab}</b></a>`; }).join('');
  const more = $('about-btn'); more.onclick = () => { const b = $('about-more'), on = b.hidden; b.hidden = !on; more.setAttribute('aria-expanded', on); more.textContent = on ? 'Свернуть' : 'Читать дальше'; };
  const wait = sessionStorage.getItem('tipografiya-use'), took = wait && made.find((x) => x.id === wait && x.key === KEY); sessionStorage.removeItem('tipografiya-use');
  fill(took ? took.o : { ...s }); history();
});
// В заголовке {слово} бирюзовое, остальное белое
$('h1').innerHTML = PAGE.title.replace(/\s*\{(.*?)\}/, ' <span>$1</span>');
function link(k) { return k === 'etiketki' ? '../etiketki/' : `../primerka/#${k}`; }
$('tabs').hidden = MATES.length < 2;
$('tabs').innerHTML = MATES.map((k) => `<a href="${link(k)}"${k === PAGE_KEY ? ' aria-current="page"' : ''}>${PAGES[k].tab}</a>`).join('');
addEventListener('hashchange', () => { if (!window.KEY) { scrollTo(0, 0); location.reload(); } });
