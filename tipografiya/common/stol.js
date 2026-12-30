// Движок страниц «Типографии». Страница задаёт window.KEY, всё остальное берётся из PAGES (pages.js).
// Нейросеть не подключена: «Создать» показывает окно регистрации, затем кладёт под форму рисунок из formats.js / art.js.
const $ = (id) => document.getElementById(id);
// Размер надписей считается по настоящему шрифту, поэтому сначала ждём его загрузку
Promise.allSettled(['700 20px Unbounded', '800 20px Unbounded', '600 20px Manrope'].flatMap((f) => [document.fonts.load(f, 'Жя'), document.fonts.load(f, 'A1')])).then(() => {
  const P = PAGE, { esc } = ART, all = [...P.fields, COUNT], ex = P.items[P.first], sizeF = all.find((f) => f.type === 'size');
  const items = P.slides ? P.slides.map((k) => P.items[k]) : STYLES.map((style) => ({ ...ex, style }));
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

  // ---- Форма
  const radio = (f, v, body, attr = '') => `<label ${attr}><input type="radio" name="${f.k}" value="${esc(v)}"${attr ? ` aria-label="${esc(v)}"` : ''}${s[f.k] === v ? ' checked' : ''}/>${body}</label>`;
  const group = (f, cls, body) => `<fieldset><legend>${f.t}</legend><div class="t-opts ${cls}">${body}</div></fieldset>`;
  const icon = (v) => { const [w, h] = P.ratio({ ...s, shape: v }), k = 18 / Math.max(w, h), W = w * k, H = h * k, a = 'fill="none" stroke="currentColor" stroke-width="1.6"';
    return `<svg width="20" height="20" viewBox="-10 -10 20 20" aria-hidden="true">${/Кругл|Овал/.test(v) ? `<ellipse rx="${W / 2}" ry="${H / 2}" ${a}/>` : v === 'Арка' ? `<path d="M${-W / 2} ${H / 2}V${-H / 2 + W / 2}a${W / 2} ${W / 2} 0 0 1 ${W} 0V${H / 2}Z" ${a}/>` : `<rect x="${-W / 2}" y="${-H / 2}" width="${W}" height="${H}" rx="1.5" ${a}/>`}</svg>`; };
  const draw = {
    head: (f) => `<h2 class="t-part">${f.t}</h2>`,
    count: (f) => group(f, 'n', [1, 2, 3].map((v) => `<label><input type="radio" name="count" value="${v}"${v === 1 ? ' checked' : ''}/>${v}</label>`).join('')),
    text: (f) => `<label class="t-f"><span class="lab">${f.t}</span><input type="text" name="${f.k}" maxlength="${f.max}" placeholder="${esc(f.ph)}" autocomplete="off"${f.need || f.k === P.main ? ` aria-describedby="e-${f.k}"` : ''}/>${f.need || f.k === P.main ? `<span class="t-err" id="e-${f.k}" hidden></span>` : ''}</label>`,
    area: (f) => `<label class="t-f long"><span class="lab">${f.t}</span><textarea name="${f.k}" rows="${f.rows}" maxlength="${f.max}" placeholder="${esc(f.ph)}"></textarea></label>`,
    prompt: (f) => `<div class="t-f wide"><label class="lab" for="f-${f.k}">${f.t}</label><div class="t-prompt"><textarea id="f-${f.k}" name="${f.k}" rows="5" maxlength="${f.max}" placeholder="${esc(f.ph)}"></textarea><div class="t-pics"><span class="t-pic1" id="pic1" hidden><img id="pic1i" alt="Ваша картинка"/><button type="button" id="nopic" aria-label="Убрать картинку">×</button></span><button type="button" id="logo"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12v6a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3h7M3 16l4.5-4.5 5 5 2.5-2.5 5 5M19 2v6M16 5h6"/></svg><span id="logoT"></span></button><input type="file" id="file" accept="image/png,image/jpeg,image/svg+xml,image/webp" hidden/></div></div></div>`,
    style: (f) => group(f, 'st', f.list.map((v) => radio(f, v, `<span aria-hidden="true">${STYLE_PIC[v]}</span>${v}`)).join('')),
    color: (f) => `<h2 class="t-part">${f.t}</h2>` + group(f, 'co', f.list.map((v) => { const p = ART.PAL[v]; return p ? radio(f, v, `<i style="--a:${p.a};--b:${p.b}"></i>`, `title="${v}"`) : radio(f, v, v); }).join('') + `<label title="Свой цвет" id="own"><input type="radio" name="color" value="#e0447c" aria-label="Свой цвет"/><i></i></label>`) + `<div class="t-own" id="mix" hidden><input type="color" id="pick" aria-label="Выбрать цвет"/><input type="text" id="hex" maxlength="7" spellcheck="false" autocomplete="off" aria-label="Код цвета"/><span>Нажмите на квадрат или впишите код своего цвета</span></div>`,
    shape: (f) => group(f, 'sh', f.list.map((v) => radio(f, v, icon(v) + v)).join('')),
    // Только готовые размеры: в них нейросеть рисует без искажений
    size: (f) => `<fieldset class="t-size"><legend>${f.t}</legend><div class="t-pre" id="pre">${f.list.map(([n], i) => `<button type="button" data-p="${i}"><span><i></i></span><b>${n}</b><small></small></button>`).join('')}</div></fieldset>`,
  };
  const form = $('form');
  // Группы полей: 0 – слова, 1 – вид, 2 – размер, 3 – рисунок. Слева то, что пишут, справа то, что выбирают
  const parts = []; all.slice(0, -1).forEach((f) => { if (f.type === 'head') parts.push([]); parts.at(-1).push(f); });
  const col = (n) => n.map((i) => parts[i].map((f) => draw[f.type](f)).join('')).join('');
  // Сколько строк занимают слова: рисунок под ними тянется, чтобы левый столбец кончался вровень с правым. Число вариантов стоит последним, у кнопки: от него зависит цена
  const rows = parts[0].slice(1).reduce((n, f) => (f.type === 'text' ? n + .5 : Math.ceil(n) + 1), 0);
  form.innerHTML = `<div class="t-col" style="--rows:${Math.ceil(rows) + 2}">${col([0, 3])}<button type="button" class="t-off" id="off" hidden>Убрать пример</button></div><div class="t-col">${col([1])}${parts[2].slice(1, -1).map((f) => `<h2 class="t-part">${f.t}</h2>${draw[f.type](f)}`).join('')}<h2 class="t-part">${sizeF.t}</h2>${draw.size(sizeF)}</div><div class="t-many">${draw.head(COUNT)}${draw.count(COUNT)}</div><div class="t-do"><p class="t-free" id="free"></p><button class="t-go" id="go"></button><button type="button" class="t-jump" id="jump" hidden></button></div>`;
  const go = $('go'), main = form.elements[P.main];
  const label = () => { const sum = cost(KEY, s) * s.count; go.innerHTML = `${s.count > 1 ? `Создать ${s.count} варианта` : P.make} <small>${cr(sum)}</small>`;
    // Стартовых кредитов 5: дорогой размер бесплатно не обещаем
    $('free').hidden = made.length > 0;
    $('free').textContent = sum <= 5 ? 'Первый раз бесплатно, после регистрации' : cost(KEY, s) <= 5 ? 'Бесплатно можно попробовать один вариант' : sizeF.list.some(([, w, h]) => tier({ w, h }, sizeF.unit).cost <= 5) ? 'Бесплатно можно попробовать один вариант размером поменьше' : 'Понадобится тариф'; };
  // Без этих полей создавать нечего
  const musts = [...all.filter((f) => f.need), { k: P.main, need: P.need }];
  const fault = (k, t) => { const e = $('e-' + k); e.hidden = !t; e.textContent = t || ''; form.elements[k].setAttribute('aria-invalid', !!t); };
  const paper = () => { $('pic1').hidden = !s.logo; if (s.logo) $('pic1i').src = s.logo; $('logoT').textContent = s.logo ? 'Заменить' : 'Добавить логотип или фото'; };
  // Записать параметры в форму: из примера, из стиля или из истории
  const fill = (it) => { all.forEach((f) => { if (!f.k || f.type === 'size') return; s[f.k] = it[f.k] ?? P.state[f.k] ?? BASE[f.k] ?? ''; const el = form.elements[f.k]; if (el) el.value = s[f.k]; }); s.w = it.w || P.state.w; s.h = it.h || P.state.h; if (s.shape === 'Круглая') s.h = s.w; s.logo = it.logo; if (s.color[0] === '#') $('own').firstElementChild.checked = true; paper(); sizes(); mix(); musts.forEach((f) => fault(f.k)); label(); };

  // ---- Свой цвет: палитра браузера и код, оба показывают одно значение
  const ownR = $('own').firstElementChild;
  const mix = () => { const on = s.color[0] === '#'; $('mix').hidden = !on; if (on) { ownR.value = $('pick').value = s.color; if (document.activeElement !== $('hex')) $('hex').value = s.color.toUpperCase(); } };
  const tint = (v) => { s.color = v; mix(); };
  const code = (v) => { const m = v.trim().replace(/^#/, '').toLowerCase(); return /^[0-9a-f]{6}$/.test(m) ? '#' + m : /^[0-9a-f]{3}$/.test(m) ? '#' + [...m].map((x) => x + x).join('') : ''; };
  $('hex').addEventListener('input', (e) => { const v = code(e.target.value); if (v && v.length === 7 && e.target.value.replace('#', '').trim().length === 6 ) tint(v); });
  $('hex').addEventListener('change', (e) => { const v = code(e.target.value); if (v ) tint(v); e.target.value = s.color.toUpperCase(); });
  $('hex').addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); e.target.blur(); } });
  ownR.addEventListener('click', (e) => { if (e.detail) try { $('pick').showPicker(); } catch { /* палитра откроется по квадрату */ } });

  // ---- Размер: только готовые варианты
  // Плитки рисуют выбранную форму. Круг берёт меньшую сторону: такой точно поместится на ту же банку
  let tile = -1;
  const fit = (i) => { const [, w, h] = sizeF.list[i], d = Math.min(w, h); return s.shape === 'Круглая' ? [d, d] : [w, h]; };
  const same = (i) => { const [w, h] = fit(i); return w === s.w && h === s.h; };
  const ROUND = { 'Арка': (w, h) => `${w / 2}px ${w / 2}px 2px 2px / ${Math.min(w / 2, h * .6)}px ${Math.min(w / 2, h * .6)}px 2px 2px`, 'Круглая': () => '50%', 'Овальная': () => '50%' };
  function sizes() {
    if (tile < 0 || !same(tile)) { tile = sizeF.list.findIndex(([, w, h]) => w === s.w && h === s.h); if (tile < 0) tile = sizeF.list.findIndex((_, i) => same(i)); }
    if (tile < 0) [s.w, s.h] = fit(tile = 0);
    [...$('pre').children].forEach((b, i) => { const [w, h] = fit(i), k = Math.min(44 / w, 28 / h), pic = b.querySelector('i');
      pic.style.cssText = `width:${w * k}px;height:${h * k}px;border-radius:${ROUND[s.shape] ? ROUND[s.shape](w * k, h * k) : '3px'}`;
      b.querySelector('small').textContent = s.shape === 'Круглая' ? `Ø ${w}` : `${w} × ${h}`; b.setAttribute('aria-pressed', i === tile); });
  }
  const resized = () => { sizes(); label(); };
  $('pre').onclick = (e) => { const b = e.target.closest('button'); if (!b) return; tile = +b.dataset.p; [s.w, s.h] = fit(tile); resized(); };

  form.addEventListener('input', (e) => {
    const t = e.target; if (t.id === 'pick') return tint(t.value); if (!t.name) return;
    s[t.name] = t.name === 'count' ? +t.value : t.value;
    if (t.name === 'color') mix(); if (musts.some((f) => f.k === t.name)) fault(t.name); if (t.name === 'count') label();
    if (t.name === 'shape') { [s.w, s.h] = fit(tile); resized(); }
  });
  if ($('logo')) {
    $('logo').onclick = () => $('file').click();
    // Большое фото уменьшаем, чтобы история помещалась в браузер
    const read = (f) => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = no; r.readAsDataURL(f); });
    const small = async (f) => { if (f.type === 'image/svg+xml') return read(f); const b = await createImageBitmap(f), k = Math.min(1, 512 / Math.max(b.width, b.height)), c = Object.assign(document.createElement('canvas'), { width: Math.round(b.width * k), height: Math.round(b.height * k) }); c.getContext('2d').drawImage(b, 0, 0, c.width, c.height); return c.toDataURL(f.type === 'image/jpeg' ? 'image/jpeg' : 'image/png', .85); };
    $('file').onchange = async (e) => { const f = e.target.files[0]; e.target.value = ''; if (!f) return; try { s.logo = await small(f); paper(); say('Картинка добавлена'); } catch { $('logoT').textContent = 'Файл не открылся, попробуйте PNG или JPG'; } };
    $('nopic').onclick = () => { s.logo = undefined; paper(); $('logo').focus(); };
  }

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
    $('jump').hidden = empty; $('jump').textContent = `Готовые · ${made.length + doing.length}`;
  }
  // Примеры над формой
  // Подпись стоит под фото, а не на нём: у баннера или открытки на фото уже есть свои слова
  $('strip').className = `t-strip${P.scene ? ' tall' : ''}`;
  $('strip').innerHTML = P.slides.slice(0, 10).map((k, i) => `<button type="button" data-i="${i}" aria-pressed="false" aria-label="Взять пример «${esc(P.items[k].name)}», ${P.items[k].style}"><span>${photo(k).replace(' loading="lazy"', '')}</span><b>${esc(P.items[k].name)}</b><small>${esc(P.items[k].what)} · ${P.items[k].style}</small></button>`).join('');
  // Стрелки для тех, кто листает мышью
  const strip = $('strip'), nav = document.createElement('div'); nav.className = 't-nav';
  nav.innerHTML = [['Назад', 'm15 5-7 7 7 7'], ['Вперёд', 'm9 5 7 7-7 7']].map(([t, d]) => `<button type="button" aria-label="${t}"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg></button>`).join('');
  strip.before(nav);
  const ends = () => { const max = strip.scrollWidth - strip.clientWidth; nav.hidden = max < 8; nav.children[0].disabled = strip.scrollLeft < 8; nav.children[1].disabled = strip.scrollLeft > max - 8; };
  [...nav.children].forEach((b, i) => { b.onclick = () => strip.scrollTo({ left: Math.max(0, strip.scrollLeft + (i ? 1 : -1) * strip.clientWidth * .8), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); });
  strip.addEventListener('scroll', ends, { passive: true }); addEventListener('resize', ends); ends();

  const picked = (n) => [...$('strip').children].forEach((b, i) => b.setAttribute('aria-pressed', i === n));
  const top = () => $('shop').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  // Пример берут за основу и так же снимают: форма становится такой, как до него, а то, что человек успел поменять сам, остаётся
  let base = null;
  const mark = (k) => { picked(k ? P.slides.indexOf(k) : -1); $('off').hidden = !k; };
  const take = (k) => { const before = base ? base.before : { ...s }; fill({ ...P.items[k], logo: s.logo }); base = { k, before, was: { ...s } }; mark(k); say('Параметры заполнены'); };
  const untake = () => { const { before, was } = base, own = (k) => s[k] !== was[k], next = { ...before, logo: s.logo };
    all.forEach((f) => { if (f.k && f.type !== 'size' && own(f.k)) next[f.k] = s[f.k]; }); if (own('w') || own('h')) { next.w = s.w; next.h = s.h; }
    base = null; fill(next); mark(); say('Пример убран'); };
  const example = (it) => { base = null; fill(it); mark(); top(); say('Параметры заполнены'); };
  $('strip').onclick = (e) => { const b = e.target.closest('button'); if (!b) return; const k = P.slides[b.dataset.i]; if (base && base.k === k) return untake(); take(k); if (innerWidth < 1000) top(); };
  $('off').onclick = () => { untake(); form.querySelector('input').focus({ preventScroll: true }); };
  $('kinds').onchange = (e) => { only = e.target.value; history(); };
  $('jump').onclick = () => $('hist').scrollIntoView({ behavior: 'smooth' });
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
  form.addEventListener('submit', (e) => { e.preventDefault(); const miss = musts.filter((f) => !form.elements[f.k].value.trim()); musts.forEach((f) => fault(f.k, miss.includes(f) && f.need)); if (miss.length) { form.elements[miss[0].k].focus(); return; } const { count, ...o } = s; start(KEY, o, 0, count); });
  $('dlgGo').onclick = () => { start.ok = true; $('dlg').close(); run(...todo); };
  $('dlgX').onclick = () => $('dlg').close();

  // Действия с листом: одни и те же у карточки и в большом просмотре
  const big = document.body.appendChild(Object.assign(document.createElement('dialog'), { className: 't-dlg t-big', id: 'big' })); let seen = null;
  function open(x, pack) {
    seen = x; const pg = PAGES[x.key], rows = pg.fields.filter((f) => f.k && x.o[f.k] && x.o[f.k] !== BASE[f.k] && f.type !== 'size' && f.type !== 'count');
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
