/* Прототип админки трендов: список /admin/content/trends/ и карточка /admin/content/trends/<slug>/.
   Светлая тема и меню слева — как админка origin/main (AdminNav, PageTitle, fieldClass, Button, Badge). Только десктоп.
   Подключается после app.js и берёт оттуда T, KIND, ic, P, esc, db, saveDb, poster, video, coin, toast.
   Правки менеджера хранятся в localStorage (db().admin) и сразу видны на страницах тренда и в Студии. */

Object.assign(P, {
  dash: '<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>',
  listChecks: '<path d="m3 17 2 2 4-4"/><path d="m3 7 2 2 4-4"/><path d="M13 6h8"/><path d="M13 12h8"/><path d="M13 18h8"/>',
  box: '<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>',
  server: '<rect width="20" height="8" x="2" y="2" rx="2"/><rect width="20" height="8" x="2" y="14" rx="2"/><path d="M6 6h.01M6 18h.01"/>',
  funnel: '<path d="M22 3H2l8 9.46V19l4 2v-8.54z"/>',
  crown: '<path d="m2 4 3 12h14l3-12-6 7-4-7-4 7-6-7z"/><path d="M5 20h14"/>',
  banknote: '<rect width="20" height="12" x="2" y="6" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/>',
  card: '<rect width="20" height="14" x="2" y="5" rx="2"/><path d="M2 10h20"/>',
  house: '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  tpl: '<rect width="18" height="7" x="3" y="3" rx="1"/><rect width="9" height="7" x="3" y="14" rx="1"/><rect width="5" height="7" x="16" y="14" rx="1"/>',
  ptop: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/>',
  pbottom: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 15h18"/>',
  file: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M16 13H8M16 17H8M10 9H8"/>',
  fileUp: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M12 12v6"/><path d="m15 15-3-3-3 3"/>',
  wrench: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
  sliders: '<path d="M21 4h-7M10 4H3M21 12h-9M8 12H3M21 20h-5M12 20H3M14 2v4M8 10v4M16 18v4"/>',
  activity: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
  ext: '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
  out: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/>',
  appOut: '<path d="M21 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h6"/><path d="m21 3-9 9"/><path d="M15 3h6v6"/>',
  trash: '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
  warn: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
  info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  car: '<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>',
  paw: '<circle cx="11" cy="4" r="2"/><circle cx="18" cy="8" r="2"/><circle cx="20" cy="16" r="2"/><path d="M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z"/>',
  pin: '<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
  camera: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>',
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  undo: '<path d="M3 7v6h6"/><path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13"/>',
});
Object.assign(KIND, {
  pet: { sub: 'ИИ заменит питомца в ролике на вашего', mocks: ['generated-image-10-12'] },
  place: { sub: 'ИИ перенесёт действие в ваше место', mocks: ['generated-image-16-2'] },
});
const KINDS = [['person', 'Человек', 'user'], ['pet', 'Питомец', 'paw'], ['car', 'Машина', 'car'], ['object', 'Предмет', 'box'], ['place', 'Место', 'pin']];
const MODELS = ['WAN 3.0', 'WAN 3.0 Prime', 'Seedance 2.5 Pro', 'Kling 3.0', 'Veo 3.1'];
const STATUS = [['published', 'Опубликован'], ['draft', 'Черновик'], ['hidden', 'Скрыт']];
const STATUS_TONE = { published: 'success', draft: 'neutral', hidden: 'warning' };
const kindLabel = (k) => (KINDS.find((x) => x[0] === k) || KINDS[3])[1];
const arnOf = (ar) => { const [w, h] = ar.split(':').map(Number); return w / h; };
const clone = (o) => JSON.parse(JSON.stringify(o));

/* ── Меню слева, как AdminNav ── */
function adminNav() {
  const item = (label, icon, href, on) => `<a class="anav-i" href="${href || '#'}"${on ? ' aria-current="page"' : ''}>${ic(icon)}<span>${label}</span></a>`;
  const group = (title, items) => `<div class="anav-g"><p>${title}</p>${items.join('')}</div>`;
  const fold = (title, icon) => `<a class="anav-i" href="#">${ic(icon)}<span>${title}</span>${ic('chevDown')}</a>`;
  return `<aside class="anav">
    <a class="abrand" href="#">Sindikat <span>· админка</span></a>
    <nav aria-label="Разделы админки">
      ${item('Главная', 'dash')}
      ${group('Нейронки', [item('Генерации', 'listChecks'), item('Модели', 'box'), item('Тренды', 'dash'), item('Провайдеры', 'server')])}
      ${group('Токеномика', [item('Воронка', 'funnel'), item('A/B-тест тарифа', 'crown'), item('Тарифы', 'crown'), item('Себестоимость и маржа', 'banknote'), item('Эквайринг', 'card')])}
      ${group('Контент', [item('Главная страница', 'house'), item('Страницы моделей', 'tpl'), item('Тренды', 'dash', '/sindikat-prototypes/admin/content/trends/', true),
        item('Меню верхнее', 'ptop'), item('Футер', 'pbottom'), item('Служебные страницы', 'file'), item('Перенос контента', 'fileUp')])}
      ${fold('Инструменты', 'wrench')}${fold('Настройки', 'sliders')}${fold('Мониторинг', 'activity')}
    </nav>
    <div class="anav-f">${item('В приложение', 'appOut', '/sindikat-prototypes/trends/')}<button class="anav-i">${ic('out')}<span>Выйти<small>manager@sindikat.ai</small></span></button></div>
  </aside>`;
}

/* ── Свой выпадающий список (как Select в ui.tsx), не нативный ── */
function asel(name, value, opts) {
  const cur = opts.find((o) => o[0] === value) || opts[0];
  return `<div class="asel" data-name="${name}">
    <button type="button" class="afield asel-b" aria-haspopup="listbox" aria-expanded="false">${cur[2] ? ic(cur[2]) : ''}<span>${esc(cur[1])}</span>${ic('chevDown')}</button>
    <div class="asel-l" role="listbox" hidden>${opts.map((o) => `<button type="button" role="option" data-v="${o[0]}" aria-selected="${o[0] === cur[0]}">${o[2] ? ic(o[2]) : ''}<span>${esc(o[1])}</span>${o[0] === cur[0] ? ic('check') : ''}</button>`).join('')}</div>
  </div>`;
}
function wireSelects(root, onPick) {
  const closeAll = (except) => root.querySelectorAll('.asel-l:not([hidden])').forEach((l) => { if (l !== except) { l.hidden = true; l.previousElementSibling.setAttribute('aria-expanded', 'false'); } });
  root.addEventListener('click', (e) => {
    const b = e.target.closest('.asel-b');
    if (b) { const l = b.nextElementSibling; closeAll(l); l.hidden = !l.hidden; b.setAttribute('aria-expanded', String(!l.hidden)); return; }
    const o = e.target.closest('.asel-l [role=option]');
    if (o) { const s = o.closest('.asel'); closeAll(); onPick(s.dataset.name, o.dataset.v, s); return; }
    if (!e.target.closest('.asel')) closeAll();
  });
  root.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeAll(); });
}
const badge = (status) => `<span class="abadge ${STATUS_TONE[status]}">${STATUS.find((s) => s[0] === status)[1]}</span>`;
const kindsSummary = (chars) => {
  if (!chars.length) return '<span class="amuted">нет — только шаблон</span>';
  const by = {};
  chars.forEach((c) => { by[c.kind] = (by[c.kind] || 0) + 1; });
  return Object.entries(by).map(([k, n]) => `<span class="achip">${ic(KINDS.find((x) => x[0] === k)?.[2] || 'box')}${kindLabel(k)}${n > 1 ? ' × ' + n : ''}</span>`).join('');
};

/* ══════════ Список трендов ══════════ */
function initAdminList(root) {
  const ov = db().admin || {};
  let f = 'all';
  root.innerHTML = `<div class="adm">${adminNav()}<main class="amain">
    <div class="atitle"><h1>Добавленные тренды</h1><div class="sp"></div><button class="abtn primary">${ic('plus')}Добавить тренд</button></div>
    <div class="aseg" role="group" aria-label="Статус"></div>
    <div class="atable-w"><table class="atable"><thead><tr><th>Тренд</th><th>Модель</th><th>Быстрый режим</th><th>Статус</th><th></th></tr></thead><tbody id="rows"></tbody></table></div>
  </main></div>`;
  const rows = root.querySelector('#rows'), seg = root.querySelector('.aseg');
  const status = (t) => (ov[t.id] && ov[t.id].status) || t.status || 'published';
  function render() {
    const F = [['all', 'Все'], ...STATUS];
    seg.innerHTML = F.map(([k, l]) => `<button aria-current="${k === f}" data-f="${k}">${l}<span>${k === 'all' ? T.length : T.filter((t) => status(t) === k).length}</span></button>`).join('');
    rows.innerHTML = T.filter((t) => f === 'all' || status(t) === f).map((t) => `<tr data-href="/sindikat-prototypes/admin/content/trends/${t.id}/">
      <td><a class="atrend" href="/sindikat-prototypes/admin/content/trends/${t.id}/"><img src="${poster(t)}" alt=""><span><b>${esc(t.title)}</b><small>/trends/${t.id}</small></span></a></td>
      <td>${esc(t.model)}<small class="amuted">${t.ar} · ${t.dur}</small></td>
      <td><div class="achips">${kindsSummary(t.chars)}</div></td>
      <td>${badge(status(t))}</td>
      <td class="tright">${ic('arrowR')}</td></tr>`).join('');
  }
  seg.addEventListener('click', (e) => { const b = e.target.closest('[data-f]'); if (b) { f = b.dataset.f; render(); } });
  rows.addEventListener('click', (e) => { const tr = e.target.closest('tr[data-href]'); if (tr && !e.target.closest('a')) location.href = tr.dataset.href; });
  render();
}

/* ══════════ Карточка тренда ══════════ */
function initAdminTrend(root, slug) {
  const t = T.find((x) => x.id === slug) || T[0];
  const orig = (window.ORIG_CHARS && window.ORIG_CHARS.get(t.id)) || t.chars;
  const saved = (db().admin || {})[t.id];
  // Черновик правок: копия тренда; промпт по умолчанию — собранный по элементам
  const E = {
    title: t.title, slug: t.id, cat: t.cat, model: t.model, mode: 'По референсам', ar: t.ar, dur: t.dur, res: t.res, audio: !!t.audio,
    chars: clone(t.chars).map((c) => ({ ...c, opt: !!c.opt })), files: clone(t.files || []), status: (saved && saved.status) || 'published',
  };
  E.prompt = t.prompt || buildPrompt(E);
  let snap = JSON.stringify(E);
  // Кого ИИ нашёл в ролике: исходные герои тренда + фон как место
  const FOUND = [...clone(orig), { nm: 'Место съёмки', kind: 'place', hint: 'Фон ролика целиком', img: poster(t), opt: true }];
  let scanning = false, testRun = null;

  root.innerHTML = `<div class="adm">${adminNav()}<main class="amain">
    <a class="aback" href="/sindikat-prototypes/admin/content/trends/">← Добавленные тренды</a>
    <div class="atitle"><h1 id="h1"></h1><span id="badge"></span>
      <a class="alink" href="/sindikat-prototypes/trends/${t.id}/" target="_blank" rel="noreferrer">${ic('ext')}Страница тренда</a>
      <div class="sp"></div><span class="dirty" id="dirty" hidden>Есть несохранённые изменения</span>
      <div class="astat">${asel('status', E.status, STATUS)}</div>
      <button class="abtn primary" id="save" disabled>Сохранить</button></div>
    <div class="acols">
      <div class="aform">
        <section class="acard" id="s-ex"></section>
        <section class="acard" id="s-gen"></section>
        <section class="acard" id="s-quick"></section>
        <section class="acard" id="s-prompt"></section>
        <section class="acard" id="s-test"></section>
      </div>
      <aside class="aprev"><div class="aprev-in"><div class="aprev-h"><span class="alabel">Так увидит пользователь</span><a class="alink sm" href="/sindikat-prototypes/trends/${t.id}/" target="_blank" rel="noreferrer">Открыть${ic('ext')}</a></div><div class="uprev" id="uprev"></div></div></aside>
    </div>
  </main></div>
  <dialog class="adlg" id="dlg"></dialog>`;
  const $ = (s) => root.querySelector(s);

  /* — Пример: ролик, название, адрес, категория — */
  function secExample() {
    $('#s-ex').innerHTML = `<h2>Пример</h2>
      <div class="exrow">
        <div class="exvid" style="--arn:${arnOf(E.ar)}"><video src="${video(t)}" poster="${poster(t)}" muted loop playsinline controls preload="none"></video></div>
        <div class="exf">
          <label class="af"><span>Название</span><input class="afield" data-e="title" value="${esc(E.title)}" maxlength="150"></label>
          <label class="af"><span>Адрес тренда</span><span class="aslug"><span class="amuted">/trends/</span><input class="afield" data-e="slug" value="${esc(E.slug)}" pattern="[a-z0-9][a-z0-9_\\-]*"></span></label>
          <div class="af"><span>Категория</span>${asel('cat', E.cat, CATS.filter((c) => c !== 'Все').map((c) => [c, c]))}</div>
          <div class="exb"><button class="abtn">${ic('film')}Заменить ролик</button><button class="abtn">${ic('image')}Обложка</button></div>
        </div>
      </div>`;
  }
  /* — Генерация: модель и параметры; цена — по прайсу модели, менеджер её не задаёт — */
  function secGen() {
    $('#s-gen').innerHTML = `<h2>Генерация</h2>
      <div class="agrid">
        <div class="af"><span>Модель</span>${asel('model', E.model, MODELS.map((m) => [m, m]))}</div>
        <div class="af"><span>Режим</span>${asel('mode', E.mode, [['По референсам', 'По референсам'], ['Из видео', 'Из видео']])}</div>
        <div class="af"><span>Формат</span>${asel('ar', E.ar, ['9:16', '16:9', '4:3', '1:1'].map((a) => [a, a]))}</div>
        <div class="af"><span>Длительность</span>${asel('dur', E.dur, ['5 с', '8 с', '10 с', '13 с', '14 с', '15 с'].map((a) => [a, a]))}</div>
        <div class="af"><span>Разрешение</span>${asel('res', E.res, ['480p', '720p', '1080p'].map((a) => [a, a]))}</div>
        <div class="af"><span>Звук</span><button type="button" class="atog" role="switch" aria-checked="${E.audio}" data-tog="audio"><i></i>${E.audio ? 'Со звуком' : 'Без звука'}</button></div>
      </div>
      <p class="ahint">${ic('info')}<span>Цена для пользователя — ${coin()}${t.cost} кредитов: считается по прайсу модели, наценка — в «Себестоимости и марже».</span></p>`;
  }
  /* — Быстрый режим: что пользователь меняет в один клик — */
  function secQuick() {
    const added = (f) => E.chars.some((c) => c.nm === f.nm);
    const found = scanning
      ? `<div class="fnds"><div class="fnd gen-shimmer sk"></div><div class="fnd gen-shimmer sk"></div><div class="fnd gen-shimmer sk"></div></div>`
      : `<div class="fnds">${FOUND.map((f, i) => `<div class="fnd${added(f) ? ' on' : ''}">
          <span class="fimg" style="background-image:url('${f.img || poster(t)}');--p:${f.p || '50% 50%'};--z:${f.z || 'cover'}"></span>
          <span class="ftx"><b>${esc(f.nm)}</b><small>${kindLabel(f.kind)}</small></span>
          ${added(f) ? `<span class="fok">${ic('check')}Добавлен</span>` : `<button class="abtn sm" data-act="addFound" data-i="${i}">${ic('plus')}Добавить</button>`}
        </div>`).join('')}</div>`;
    const slots = E.chars.map((c, i) => `<div class="slot" data-i="${i}">
        <div class="smove"><button class="aib" data-act="up" data-i="${i}" ${i ? '' : 'disabled'} aria-label="Выше">${ic('chevUp')}</button><button class="aib" data-act="down" data-i="${i}" ${i < E.chars.length - 1 ? '' : 'disabled'} aria-label="Ниже">${ic('chevDown')}</button></div>
        <button class="sthumb" data-act="frame" data-i="${i}" style="background-image:url('${c.img || poster(t)}');--p:${c.p || '50% 50%'};--z:${c.z || 'cover'}" aria-label="Сменить кадр: ${esc(c.nm)}"><span>${ic('camera')}Кадр</span></button>
        <div class="sfields">
          <div class="sline"><label class="af"><span>Название</span><input class="afield" data-c="nm" data-i="${i}" value="${esc(c.nm)}" maxlength="40"></label>
            <div class="af sk2"><span>Что это</span>${asel('kind:' + i, c.kind, KINDS)}</div></div>
          <label class="af"><span>Подсказка пользователю</span><input class="afield" data-c="hint" data-i="${i}" value="${esc(c.hint || '')}" placeholder="${esc(KIND[c.kind].sub)}" maxlength="80"></label>
        </div>
        <div class="sside">
          <span class="ref" title="Куда встанет фото в промпте">@image${i + 1}</span>
          <button type="button" class="atog sm" role="switch" aria-checked="${!c.opt}" data-c="req" data-i="${i}"><i></i>${c.opt ? 'Необязательно' : 'Обязательно'}</button>
          <button class="aib danger" data-act="del" data-i="${i}" aria-label="Убрать: ${esc(c.nm)}">${ic('trash')}</button>
        </div>
      </div>`).join('');
    $('#s-quick').innerHTML = `<div class="ahead"><h2>Быстрый режим <span class="acount">${E.chars.length}</span></h2></div>
      <p class="adesc">Что пользователь заменяет в один клик — загружает фото и сразу получает результат, промпт не видит. Фото встаёт в промпт на свою ссылку <code>@image</code>. Всё остальное пользователь меняет через «Использовать шаблон».</p>
      <div class="afound"><div class="ahead sm"><span class="alabel">${ic('sparkles')}ИИ нашёл в ролике</span><button class="abtn ghost sm" data-act="rescan" ${scanning ? 'disabled' : ''}>${ic('search')}Найти заново</button></div>${found}</div>
      <div class="slots">${slots || '<p class="aempty">Быстрого режима нет — у тренда будет только кнопка «Использовать шаблон». Добавьте найденного героя или элемент вручную.</p>'}</div>
      <button class="abtn" data-act="addSlot">${ic('plus')}Добавить элемент</button>`;
  }
  /* — Промпт: один на тренд; быстрый режим подставляет в него фото — */
  function refsList() {
    return [['@video1', 'ролик-пример'], ...E.chars.map((c, i) => ['@image' + (i + 1), c.nm]), ...E.files.map((f, i) => ['@image' + (E.chars.length + i + 1), f.label])];
  }
  function checks() {
    const p = E.prompt, out = [], has = (r) => new RegExp(r + '(?!\\d)').test(p);
    if (!has('@video1')) out.push(['warn', '<b>@video1</b> (ролик-пример) нет в промпте']);
    E.chars.forEach((c, i) => { if (!has('@image' + (i + 1))) out.push(['warn', `<b>@image${i + 1}</b> (${esc(c.nm)}) нет в промпте — фото пользователя не повлияет на результат`]); });
    E.files.forEach((f, i) => { const r = '@image' + (E.chars.length + i + 1); if (!has(r)) out.push(['warn', `<b>${r}</b> (${esc(f.label)}) нет в промпте`]); });
    const total = E.chars.length + E.files.length;
    [...new Set(p.match(/@image\d+/g) || [])].forEach((r) => { const n = +r.slice(6); if (n < 1 || n > total) out.push(['err', `<b>${r}</b> есть в промпте, но такого файла нет`]); });
    if (!out.length) out.push(['ok', 'Все элементы быстрого режима и файлы есть в промпте']);
    return out;
  }
  function secPrompt() {
    const files = [`<div class="tf"><img src="${poster(t)}" alt=""><span class="ref">@video1</span><small>Ролик-пример</small></div>`,
      ...E.files.map((f, i) => `<div class="tf"><img src="${f.img}" alt=""><span class="ref">@image${E.chars.length + i + 1}</span><input class="afield xs" data-f="label" data-i="${i}" value="${esc(f.label)}" aria-label="Подпись файла"><button class="rm" data-act="delFile" data-i="${i}" aria-label="Убрать файл">${ic('x')}</button></div>`)].join('');
    $('#s-prompt').innerHTML = `<div class="ahead"><h2>Промпт шаблона</h2><button class="abtn ghost sm" data-act="rebuild">${ic('undo')}Собрать по элементам</button></div>
      <p class="adesc">Один промпт на тренд. Быстрый режим подставляет в него фото пользователя, а «Использовать шаблон» открывает его целиком в Студии — с моделью, параметрами и файлами.</p>
      <div class="af"><span>Файлы шаблона</span><div class="tfiles">${files}<button class="tf add" data-act="addFile">${ic('plus')}<small>Добавить файл</small></button></div></div>
      <label class="af"><span>Промпт</span><textarea class="afield" id="aprompt" rows="9">${esc(E.prompt)}</textarea></label>
      <div class="arefs">${refsList().map(([r, l]) => `<button class="arf" data-ins="${r}" title="Вставить в промпт: ${esc(l)}">${r}<small>${esc(l)}</small></button>`).join('')}</div>
      <ul class="achecks" id="checks"></ul>
      <p class="ahint">${ic('info')}<span>Пожелание пользователя из быстрого режима система добавит в конец строкой «Пожелание: …».</span></p>`;
    paintChecks();
  }
  function paintChecks() {
    const icons = { ok: 'ok', warn: 'warn', err: 'warn', info: 'info' };
    $('#checks').innerHTML = checks().map(([k, m]) => `<li class="${k}">${ic(icons[k])}<span>${m}</span></li>`).join('');
  }
  /* — Проверка: тестовый запуск; результат только здесь — */
  function secTest() {
    const res = !testRun ? '' : testRun.done
      ? `<div class="tres" style="--arn:${arnOf(E.ar)}"><video class="v1" src="${video(t)}" poster="${poster(t)}" muted loop playsinline controls></video></div>`
      : `<div class="tres gen-shimmer" style="--arn:${arnOf(E.ar)}"><span>${ic('film')}Генерируется · <span id="ttm">0:00</span></span></div>`;
    $('#s-test').innerHTML = `<h2>Проверка</h2>
      <p class="adesc">Запуск с фото из тестового набора — как у пользователя в быстром режиме. Результат виден только здесь.</p>
      <button class="abtn" data-act="test" ${testRun && !testRun.done ? 'disabled' : ''}>${ic('play')}Тестовый запуск · ${coin()}${t.cost}</button>${res}`;
  }
  /* — Превью: панель быстрого режима, как на странице тренда (тёмная тема сайта) — */
  function preview() {
    const n = E.chars.length;
    const rows = E.chars.map((c) => `<div class="hwrap"><div class="hrow">
        <span class="hface" style="background-image:url('${c.img || poster(t)}');--p:${c.p || '50% 50%'};--z:${c.z || 'cover'}"><span class="ai">${ic('scan')}</span></span>
        <span class="htx"><b>${esc(c.nm || 'Без названия')}${c.opt ? '<i class="opt">Необязательно</i>' : ''}</b><span>${esc(c.hint || KIND[c.kind].sub)}</span></span>
        <span class="harr">${ic('arrowR')}</span><span class="hslot">${ic('plus')}</span></div></div>`).join('');
    const need = E.chars.some((c) => !c.opt);
    const meta2 = [E.model, E.ar, E.dur, E.res, E.audio ? 'звук' : null].filter(Boolean).join(' · ');
    $('#uprev').innerHTML = `<div class="panel"><div class="pbody">
        <div class="ptitle"><h2>${esc(E.title)}</h2><div class="label">${esc(meta2)}</div></div>
        ${n ? `<div><div class="zhead"><span class="label">${n > 1 ? 'Ваши фото' : 'Ваше фото'}</span><span class="label">0/${n}</span></div><div class="heroes">${rows}</div></div>`
          : `<div class="ainote">${ic('sparkles')}<span>Фото не нужно. Чтобы поменять сюжет, откройте тренд в Студии.</span></div>`}
        ${n ? '<textarea class="field" rows="4" placeholder="Хотите что-то изменить? Опишите — необязательно" tabindex="-1"></textarea>' : ''}
      </div><div class="pfoot">
        ${n ? `<button class="btn btn-primary btn-block" ${need ? 'disabled' : ''} tabindex="-1">Сгенерировать · ${coin()}${t.cost}</button>${need ? '<p class="note">Добавьте фото</p>' : ''}
          <span class="btn btn-secondary btn-block tpl">${ic('pen')}Использовать шаблон</span>`
          : `<span class="btn btn-primary btn-block">${ic('pen')}Использовать шаблон</span>`}
      </div></div>`;
  }
  function head() {
    $('#h1').textContent = E.title || 'Без названия';
    $('#badge').innerHTML = badge(E.status);
    const dirty = JSON.stringify(E) !== snap;
    $('#save').disabled = !dirty;
    $('#dirty').hidden = !dirty;
  }
  const all = () => { secExample(); secGen(); secQuick(); secPrompt(); secTest(); preview(); head(); };
  const changed = (quick) => { if (quick) secQuick(); paintChecks(); preview(); head(); };
  // Промпт следует за элементами, пока менеджер его не правил руками
  let promptAuto = E.prompt === buildPrompt(E);
  const syncPrompt = () => { if (promptAuto) { E.prompt = buildPrompt(E); const a = $('#aprompt'); if (a) a.value = E.prompt; refreshRefs(); } };
  function refreshRefs() { const box = root.querySelector('.arefs'); if (box) box.innerHTML = refsList().map(([r, l]) => `<button class="arf" data-ins="${r}" title="Вставить в промпт: ${esc(l)}">${r}<small>${esc(l)}</small></button>`).join(''); }

  wireSelects(root, (name, v) => {
    if (name.startsWith('kind:')) { E.chars[+name.slice(5)].kind = v; syncPrompt(); changed(true); return; }
    E[name] = v;
    if (name === 'ar' || name === 'model' || name === 'dur' || name === 'res' || name === 'cat' || name === 'mode') { if (name === 'ar') secExample(); secGen(); }
    head(); preview();
  });
  root.addEventListener('input', (e) => {
    const el = e.target;
    if (el.dataset.e) { E[el.dataset.e] = el.value; head(); preview(); }
    else if (el.dataset.c) { E.chars[+el.dataset.i][el.dataset.c] = el.value; syncPrompt(); paintChecks(); preview(); head(); }
    else if (el.dataset.f) { E.files[+el.dataset.i].label = el.value; refreshRefs(); paintChecks(); head(); }
    else if (el.id === 'aprompt') { E.prompt = el.value; promptAuto = false; paintChecks(); head(); }
  });
  root.addEventListener('click', (e) => {
    const tog = e.target.closest('[data-tog]');
    if (tog) { E[tog.dataset.tog] = !E[tog.dataset.tog]; secGen(); preview(); head(); return; }
    const req = e.target.closest('[data-c="req"]');
    if (req) { const c = E.chars[+req.dataset.i]; c.opt = !c.opt; changed(true); return; }
    const ins = e.target.closest('[data-ins]');
    if (ins) { const a = $('#aprompt'), p = a.selectionStart ?? a.value.length; a.value = a.value.slice(0, p) + ins.dataset.ins + ' ' + a.value.slice(p); E.prompt = a.value; promptAuto = false; a.focus(); paintChecks(); head(); return; }
    const b = e.target.closest('[data-act]');
    if (!b) return;
    const i = +b.dataset.i;
    switch (b.dataset.act) {
      case 'addFound': E.chars.push(clone(FOUND[i])); syncPrompt(); changed(true); break;
      case 'addSlot': E.chars.push({ nm: 'Новый элемент', kind: 'object', hint: '', opt: true }); syncPrompt(); changed(true); break;
      case 'del': E.chars.splice(i, 1); syncPrompt(); changed(true); break;
      case 'up': case 'down': { const j = b.dataset.act === 'up' ? i - 1 : i + 1; [E.chars[i], E.chars[j]] = [E.chars[j], E.chars[i]]; syncPrompt(); changed(true); break; }
      case 'rescan': scanning = true; secQuick(); setTimeout(() => { scanning = false; secQuick(); }, 1400); break;
      case 'rebuild': E.prompt = buildPrompt(E); promptAuto = true; secPrompt(); head(); toast(`${ic('ok')}<span>Промпт собран по элементам</span>`); break;
      case 'addFile': E.files.push({ label: 'Референс места', img: poster(t) }); secPrompt(); head(); break;
      case 'delFile': E.files.splice(i, 1); secPrompt(); head(); break;
      case 'frame': openFrame(i); break;
      case 'test': {
        testRun = { t0: Date.now(), done: false }; secTest();
        const tick = setInterval(() => {
          if (Date.now() - testRun.t0 < GEN_MS) { const el = $('#ttm'); if (el) el.textContent = time(testRun); return; }
          clearInterval(tick); testRun.done = true; secTest();
        }, 500);
        break;
      }
    }
  });
  // Сохранить: правки сразу видны на странице тренда и в Студии (в прототипе — через localStorage)
  $('#save').addEventListener('click', () => {
    const d = db();
    d.admin = { ...(d.admin || {}), [t.id]: { title: E.title, cat: E.cat, model: E.model, ar: E.ar, arn: arnOf(E.ar), dur: E.dur, res: E.res, audio: E.audio,
      chars: E.chars, files: E.files, prompt: promptAuto ? null : E.prompt, status: E.status } };
    saveDb(d);
    snap = JSON.stringify(E);
    head();
    toast(`${ic('ok')}<span>Сохранено — изменения уже на странице тренда</span><a href="/sindikat-prototypes/trends/${t.id}/" target="_blank" rel="noreferrer">Открыть</a>`);
  });

  /* — Кадр героя: остановить ролик на нужном месте, затем нажать на героя — */
  function openFrame(i) {
    const dlg = $('#dlg'), c = E.chars[i];
    dlg.innerHTML = `<form method="dialog" class="adlg-in">
      <div class="ahead"><h2>Кадр: ${esc(c.nm)}</h2><button class="aib" value="close" aria-label="Закрыть">${ic('x')}</button></div>
      <p class="adesc" id="fstep">1. Остановите ролик там, где ${esc(c.nm.toLowerCase())} хорошо видно, и нажмите «Взять кадр».</p>
      <div class="fstage"><video id="fv" src="${video(t)}" muted playsinline controls preload="auto" crossorigin="anonymous"></video><canvas id="fc" hidden></canvas></div>
      <div class="adlg-f"><button type="button" class="abtn" value="close" id="fcancel">Отмена</button><button type="button" class="abtn primary" id="ftake">${ic('camera')}Взять кадр</button></div>
    </form>`;
    dlg.showModal();
    const v = dlg.querySelector('#fv'), cv = dlg.querySelector('#fc'), take = dlg.querySelector('#ftake'), step = dlg.querySelector('#fstep');
    dlg.querySelector('#fcancel').onclick = () => dlg.close();
    dlg.querySelector('[value=close]').onclick = () => dlg.close();
    take.onclick = () => {
      v.pause();
      cv.width = v.videoWidth; cv.height = v.videoHeight;
      cv.getContext('2d').drawImage(v, 0, 0);
      v.hidden = true; cv.hidden = false;
      step.textContent = '2. Нажмите на героя в кадре — вокруг этой точки вырежем квадрат для превью.';
      take.hidden = true;
    };
    cv.onclick = (e) => {
      const r = cv.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * cv.width, y = (e.clientY - r.top) / r.height * cv.height;
      const s = Math.round(Math.min(cv.width, cv.height) * 0.42), sx = Math.max(0, Math.min(cv.width - s, x - s / 2)), sy = Math.max(0, Math.min(cv.height - s, y - s / 2));
      const out = document.createElement('canvas'); out.width = out.height = 240;
      out.getContext('2d').drawImage(cv, sx, sy, s, s, 0, 0, 240, 240);
      Object.assign(c, { img: out.toDataURL('image/jpeg', 0.82), p: '50% 50%', z: 'cover' });
      dlg.close();
      changed(true);
    };
  }
  all();
}

/* Промпт по элементам быстрого режима: читаемый, на русском, со ссылками @video1 и @imageN */
function buildPrompt(E) {
  const how = { person: 'лицо, причёска и одежда — с этого фото', pet: 'замени питомца на питомца с этого фото', car: 'замени машину на машину с этого фото',
    object: 'замени на предмет с этого фото', place: 'перенеси действие в место с этого фото, движение героев сохрани' };
  return ['Повтори ролик @video1: сохрани сюжет, движение камеры, монтаж и звук.',
    ...E.chars.map((c, i) => `@image${i + 1} — ${c.nm}${c.hint && !c.opt ? ' (' + c.hint.toLowerCase() + ')' : ''}: ${how[c.kind] || how.object}${c.opt ? '; если фото нет — оставь как в примере' : ''}.`),
    ...(E.files || []).map((f, i) => `@image${E.chars.length + i + 1} — ${f.label.toLowerCase()}.`),
    'Остальное оставь как в примере.'].join('\n');
}

if (page === 'admin-list') initAdminList(app);
else if (page === 'admin-trend') initAdminTrend(app, app.dataset.slug);
