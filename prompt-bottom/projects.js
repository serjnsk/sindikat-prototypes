// Вкладки «Чаты» и «Проекты» по логике Syntx: у фото, видео, аудио и текста свои чаты,
// а проект общий: в нём лежат чаты любого вида. У проекта название и цвет, чат переносится через «В проект»,
// при удалении проекта чаты сохраняются. Чаты и проекты здесь — примеры, хранятся только в этом браузере.
(() => {
  const KEY = 'sindikat-projects-demo-2';
  const COLORS = [['Голубой', '#53eafd'], ['Синий', '#5b8cff'], ['Фиолетовый', '#a78bfa'], ['Розовый', '#f472b6'], ['Красный', '#f87171'], ['Оранжевый', '#fb923c'], ['Жёлтый', '#facc15'], ['Зелёный', '#4ade80']];
  const KINDS = { image: ['Фото', 'image'], video: ['Видео', 'video'], audio: ['Аудио', 'audio'], text: ['Чат', 'text'] };
  const SEED = {
    tab: 'chats', open: ['p1'], active: null,
    projects: [
      { id: 'p1', name: 'Реклама кофейни', color: '#fb923c' }, { id: 'p2', name: 'Юбилей', color: '#a78bfa' },
    ],
    chats: [
      { id: 'c4', kind: 'image', title: 'Логотип кофейни', project: 'p1' }, { id: 'c1', kind: 'video', title: 'Ролик: утро в кофейне', project: 'p1' },
      { id: 'c8', kind: 'audio', title: 'Озвучка ролика', project: 'p1' }, { id: 'c9', kind: 'text', title: 'Идеи для сценария', project: 'p1' },
      { id: 'c3', kind: 'video', title: 'Поздравление на юбилей', project: 'p2' }, { id: 'c7', kind: 'audio', title: 'Песня на юбилей', project: 'p2' },
      { id: 'c2', kind: 'video', title: 'Кот-космонавт' }, { id: 'c5', kind: 'image', title: 'Портрет в студии' },
      { id: 'c6', kind: 'image', title: 'Зимний лес' }, { id: 'c10', kind: 'text', title: 'Тексты для меню' },
    ],
  };
  const I = {
    find: '<path d="m21 21-4.34-4.34"/><circle cx="11" cy="11" r="8"/>', plus: '<path d="M5 12h14M12 5v14"/>', more: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
    fold: '<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',
    chev: '<path d="m9 18 6-6-6-6"/>', bin: '<path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
    pen: '<path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>', out: '<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>', ok: '<path d="M20 6 9 17l-5-5"/>', x: '<path d="M18 6 6 18M6 6l12 12"/>',
    image: '<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.09-3.09a2 2 0 0 0-2.82 0L6 21"/>', video: '<path d="m16 13 5.22 3.48a.5.5 0 0 0 .78-.42V7.87a.5.5 0 0 0-.75-.43L16 10.5"/><rect x="2" y="6" width="14" height="12" rx="2"/>',
    audio: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>', text: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  };
  const svg = (n, cls = '') => `<svg viewBox="0 0 24 24" aria-hidden="true" class="${cls}">${I[n]}</svg>`;
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  let st;
  try { st = JSON.parse(localStorage.getItem(KEY)); } catch { /* повреждённые данные — берём пример */ }
  if (!st || !Array.isArray(st.chats) || !Array.isArray(st.projects)) st = structuredClone(SEED);
  let find = '', menu = null, kind = null;
  let draft = null; // { id, kind }: проект и раздел чата, который появится после первой генерации; при смене раздела проект сохраняется
  const uid = () => Math.random().toString(36).slice(2, 9);
  const project = (id) => st.projects.find((p) => p.id === id);
  const chat = (id) => st.chats.find((c) => c.id === id);

  // Раздел сайта — подсвеченный пункт шапки
  function where() {
    const p = document.querySelector('header nav a[aria-current]')?.getAttribute('href').slice(1);
    return ['video', 'image', 'audio', 'text'].includes(p) ? p : kind || 'text';
  }

  // Чат из проекта может быть другого вида: открываем его раздел обычной ссылкой из шапки
  function go(k) {
    if (k !== kind) document.querySelector(`header nav a[href="/${k}"], a[href="/${k}"]`)?.click();
  }

  const row = (c, inside) => `<li class="cp-row${st.active === c.id ? ' on' : ''}"><button type="button" class="cp-open" data-chat="${c.id}" title="${esc(c.title)}"${st.active === c.id ? ' aria-current="page"' : ''}>
    ${inside ? `<svg viewBox="0 0 24 24" role="img" aria-label="${KINDS[c.kind][0]}">${I[c.kind]}</svg>` : ''}<span>${esc(c.title)}</span>${!inside && c.project ? `<svg viewBox="0 0 24 24" role="img" aria-label="Проект: ${esc(project(c.project).name)}" class="cp-fold" style="--pc:${project(c.project).color}">${I.fold}</svg>` : ''}</button>
    <button type="button" class="cp-more" data-menu="chat" data-id="${c.id}" aria-haspopup="menu" aria-expanded="false" aria-label="Действия с чатом «${esc(c.title)}»">${svg('more')}</button></li>`;
  function chatsHtml() {
    const all = st.chats.filter((c) => c.kind === kind), list = all.filter((c) => c.title.toLowerCase().includes(find));
    return list.map((c) => row(c)).join('') || `<li class="cp-empty">${all.length ? 'Ничего не нашлось' : 'Здесь появятся ваши чаты'}</li>`;
  }
  function projectsHtml() {
    if (!st.projects.length) return '<li class="cp-empty">Проектов пока нет. Создайте первый и соберите в нём фото, видео, аудио и чаты.</li>';
    return st.projects.map((p) => {
      const all = st.chats.filter((c) => c.project === p.id), own = p.name.toLowerCase().includes(find);
      const list = own ? all : all.filter((c) => c.title.toLowerCase().includes(find));
      if (find && !own && !list.length) return '';
      const open = find && !own ? true : st.open.includes(p.id);
      return `<li><div class="cp-row"><button type="button" class="cp-open" data-project="${p.id}" aria-expanded="${open}" title="${esc(p.name)}">${svg('chev', 'cp-chev')}<svg viewBox="0 0 24 24" aria-hidden="true" class="cp-fold" style="--pc:${p.color}">${I.fold}</svg><span>${esc(p.name)}</span><small class="cp-n">${all.length}</small></button>
        <button type="button" class="cp-more" data-menu="project" data-id="${p.id}" aria-haspopup="menu" aria-expanded="false" aria-label="Действия с проектом «${esc(p.name)}»">${svg('more')}</button></div>
        ${open ? `<ul class="cp-in">${list.map((c) => row(c, true)).join('') || '<li class="cp-empty">Здесь пока пусто</li>'}<li class="cp-row cp-add${draft?.id === p.id ? ' on' : ''}"><button type="button" class="cp-open" data-menu="new" data-id="${p.id}" aria-haspopup="menu" aria-expanded="false">${svg(draft?.id === p.id ? draft.kind : 'plus')}<span>${draft?.id === p.id ? `Новый чат: ${KINDS[draft.kind][0].toLowerCase()}` : 'Новый чат'}</span></button></li></ul>` : ''}</li>`;
    }).join('') || '<li class="cp-empty">Ничего не нашлось</li>';
  }
  function draw() {
    try { localStorage.setItem(KEY, JSON.stringify(st)); } catch { /* без сохранения */ }
    document.querySelectorAll('.cp').forEach((el) => {
      const pr = st.tab === 'projects', input = el.querySelector('input');
      el.querySelectorAll('[role="tab"]').forEach((b) => { const on = b.dataset.tab === st.tab; b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1; });
      input.placeholder = pr ? 'Поиск по проектам' : 'Поиск по чатам';
      input.setAttribute('aria-label', input.placeholder);
      if (input.value.trim().toLowerCase() !== find) input.value = find;
      el.querySelector('.cp-list').innerHTML = pr ? projectsHtml() : chatsHtml();
      el.querySelector('.cp-list').setAttribute('aria-label', pr ? 'Проекты' : 'Чаты');
      el.querySelector('.cp-foot button').innerHTML = `${svg('plus')}${pr ? 'Новый проект' : 'Новый чат'}`;
    });
  }

  const live = document.createElement('div');
  live.className = 'cpt';
  live.setAttribute('role', 'status');
  let hush = 0;
  function say(text) {
    if (!live.isConnected) document.body.append(live);
    live.textContent = text;
    clearTimeout(hush);
    hush = setTimeout(() => { live.textContent = ''; }, 3600);
  }

  // Поля с текстом: промпт, а в диалогах и сценах — ещё и каждая реплика. По ним называется новый чат
  const words = () => [...document.querySelectorAll('#prompt, textarea#param-text, textarea[id^="dialogue"][id$="-text"], textarea[aria-label^="Промпт сцены"]')].map((t) => t.value).join('\n');

  function closeMenu(back) {
    if (!menu) return;
    const { el, by } = menu;
    menu = null;
    el.remove();
    const again = by.isConnected ? by : document.querySelector(`.cp [data-menu="${by.dataset.menu}"][data-id="${by.dataset.id}"]`);
    again?.setAttribute('aria-expanded', 'false');
    if (back) again?.focus();
  }
  const item = (act, icon, text, cls = '', extra = '') => `<button type="button" role="menuitem" data-act="${act}" class="${cls}" ${extra}>${svg(icon)}<span>${text}</span></button>`;
  function fill(html) {
    menu.el.innerHTML = html;
    const r = menu.by.getBoundingClientRect(), h = menu.el.offsetHeight;
    menu.el.style.left = `${Math.max(8, Math.min(menu.by.dataset.menu === 'new' ? r.left : r.right - 40, innerWidth - 240))}px`;
    menu.el.style.top = `${r.bottom + h + 8 > innerHeight ? Math.max(8, r.top - h) : r.bottom}px`;
    menu.el.querySelector('button').focus();
  }
  function openMenu(by) {
    const same = menu?.by === by;
    closeMenu();
    if (same) return;
    const el = document.createElement('div');
    el.className = 'cpm';
    el.setAttribute('role', 'menu');
    document.body.append(el);
    by.setAttribute('aria-expanded', 'true');
    menu = { el, by };
    if (by.dataset.menu === 'project') return fill(item('edit', 'pen', 'Изменить') + item('drop', 'bin', 'Удалить проект', 'bad'));
    if (by.dataset.menu === 'new') return fill(Object.entries(KINDS).map(([k, [name, icon]]) => item('start', icon, name, '', `data-k="${k}"`)).join(''));
    const c = chat(by.dataset.id);
    fill(item('name', 'pen', 'Переименовать') + item('move', 'fold', c.project ? 'В другой проект' : 'В проект') + (c.project ? item('leave', 'out', 'Убрать из проекта') : '') + '<hr>' + item('del', 'bin', 'Удалить чат', 'bad'));
  }
  function act(b) {
    const id = menu.by.dataset.id, a = b.dataset.act, c = chat(id);
    if (a === 'move') {
      return fill(st.projects.map((p) => `<button type="button" role="menuitemradio" aria-checked="${c.project === p.id}" data-act="to" data-p="${p.id}"><svg viewBox="0 0 24 24" aria-hidden="true" class="cp-fold" style="--pc:${p.color}">${I.fold}</svg><span>${esc(p.name)}</span>${c.project === p.id ? svg('ok') : ''}</button>`).join('') + (st.projects.length ? '<hr>' : '') + item('tonew', 'plus', 'Новый проект'));
    }
    closeMenu(true);
    if (a === 'start') {
      const k = b.dataset.k, here = k === kind;
      st.active = null; draft = { id, kind: k }; draw();
      if (here) document.querySelectorAll('.cp').forEach(siteNew); else go(k);
      return say(`${KINDS[k][0]}: чат появится в проекте «${project(id).name}» после первой генерации`);
    }
    if (a === 'to') { c.project = b.dataset.p; draw(); say(`Чат добавлен в проект «${project(c.project).name}»`); }
    if (a === 'tonew') form(null, (p) => { c.project = p.id; });
    if (a === 'leave') { delete c.project; draw(); say('Чат убран из проекта'); }
    if (a === 'name') rename(c);
    if (a === 'edit') form(project(id));
    if (a === 'del') ask('Удалить чат?', `Чат «${esc(c.title)}» и его генерации пропадут, в том числе из «Моих работ».`, () => { st.chats = st.chats.filter((x) => x !== c); if (st.active === id) st.active = null; draw(); say('Чат удалён'); });
    if (a === 'drop') ask('Удалить проект?', `Проект «${esc(project(id).name)}» исчезнет, все его чаты сохранятся.`, () => { st.chats.forEach((x) => { if (x.project === id) delete x.project; }); st.projects = st.projects.filter((p) => p.id !== id); if (draft?.id === id) draft = null; draw(); say('Проект удалён, чаты сохранены'); });
  }

  function dialog(html, done) {
    const d = document.createElement('dialog');
    d.className = 'cpd';
    d.setAttribute('aria-labelledby', 'cpd-t');
    d.innerHTML = `<form method="dialog">${html}</form>`;
    document.body.append(d);
    const shut = () => { d.close(); d.remove(); };
    d.addEventListener('submit', (e) => { e.preventDefault(); done(d); shut(); });
    d.addEventListener('click', (e) => { if (e.target === d || e.target.closest('[data-x]')) shut(); });
    d.addEventListener('close', () => d.remove());
    d.showModal();
    return d;
  }
  const ask = (title, text, yes) => dialog(`<h2 id="cpd-t">${title}</h2><p>${text}</p><footer><button type="button" class="cp-btn" data-x autofocus>Отмена</button><button class="cp-btn bad">Удалить</button></footer>`, yes);
  function rename(c) {
    const d = dialog(`<h2 id="cpd-t">Переименовать чат</h2><label class="l" for="cpd-n">Название</label><input type="text" id="cpd-n" maxlength="80" autocomplete="off" autofocus value="${esc(c.title)}">
      <footer><button type="button" class="cp-btn" data-x>Отмена</button><button class="cp-btn main">Сохранить</button></footer>`, () => {
      const title = d.querySelector('#cpd-n').value.trim();
      if (!title || title === c.title) return; // пустое название не сохраняем
      c.title = title;
      draw();
      say('Чат переименован');
    });
    d.querySelector('#cpd-n').select();
  }
  function form(p, then) {
    const used = st.projects.map((x) => x.color), color = p?.color || (COLORS.find(([, c]) => !used.includes(c)) || COLORS[0])[1];
    dialog(`<h2 id="cpd-t">${p ? 'Изменить проект' : 'Новый проект'}</h2>
      <label class="l" for="cpd-n">Название</label><input type="text" id="cpd-n" maxlength="60" placeholder="Например, Реклама кофейни" autocomplete="off" autofocus value="${p ? esc(p.name) : ''}">
      <fieldset><legend>Цвет</legend><div class="cp-cols">${COLORS.map(([n, c]) => `<label title="${n}"><input type="radio" name="c" value="${c}" aria-label="${n}"${c === color ? ' checked' : ''}><i style="--pc:${c}"></i></label>`).join('')}</div></fieldset>
      <footer><button type="button" class="cp-btn" data-x>Отмена</button><button class="cp-btn main">${p ? 'Сохранить' : 'Создать'}</button></footer>`, (d) => {
      const name = d.querySelector('#cpd-n').value.trim() || p?.name || 'Новый проект', c = d.querySelector('[name="c"]:checked').value;
      if (p) Object.assign(p, { name, color: c });
      else {
        const made = { id: uid(), name, color: c };
        st.projects.unshift(made);
        st.open.push(made.id);
        then?.(made);
        if (!then) find = '';
      }
      draw();
      say(p ? 'Проект обновлён' : then ? `Чат добавлен в проект «${name}»` : 'Проект создан');
    });
  }

  const siteNew = (el) => [...(el.parentElement?.querySelectorAll('button') || [])].find((b) => !el.contains(b) && b.textContent.trim() === 'Новый чат')?.click();
  function onClick(e) {
    const el = e.currentTarget, b = e.target.closest('button');
    if (!b) return;
    const d = b.dataset;
    if (d.menu) return openMenu(b);
    if (d.tab) { st.tab = d.tab; find = ''; return draw(); }
    if (d.project) { st.open = st.open.includes(d.project) ? st.open.filter((x) => x !== d.project) : [...st.open, d.project]; draw(); return el.querySelector(`[data-project="${d.project}"]`)?.focus(); }
    if (d.chat) { st.active = d.chat; draft = null; draw(); el.querySelector(`[data-chat="${d.chat}"]`)?.focus(); return go(chat(d.chat).kind); }
    if (b.closest('.cp-foot')) { if (st.tab === 'projects') return form(); st.active = null; draft = null; draw(); siteNew(el); }
  }

  function mount(host) {
    const el = document.createElement('div');
    el.className = 'cp';
    el.innerHTML = `<div class="cp-tabs" role="tablist" aria-label="Чаты и проекты"><button type="button" role="tab" data-tab="chats">Чаты</button><button type="button" role="tab" data-tab="projects">Проекты</button></div>
      <div class="cp-search">${svg('find')}<input type="search" autocomplete="off"></div><ul class="cp-list"></ul><div class="cp-foot"><button type="button" class="cp-btn"></button></div>`;
    el.addEventListener('click', onClick);
    el.querySelector('input').addEventListener('input', (e) => { find = e.target.value.trim().toLowerCase(); draw(); });
    el.querySelector('.cp-tabs').addEventListener('keydown', (e) => {
      if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
      st.tab = st.tab === 'chats' ? 'projects' : 'chats'; find = ''; draw();
      el.querySelector('[aria-selected="true"]').focus();
    });
    host.append(el);
  }
  // Сайт сам рисует колонку и выезжающий список на узких экранах — встраиваемся в оба места
  function sync() {
    let fresh = false;
    document.querySelectorAll('input[type="search"][aria-label="Поиск по чатам"]').forEach((i) => {
      const host = i.closest('.cp') ? null : i.closest('.flex-col.h-full')?.parentElement;
      if (host && !host.querySelector(':scope > .cp')) { mount(host); fresh = true; }
    });
    const k = where();
    if (k !== kind) { kind = k; find = ''; if (draft) draft.kind = k; closeMenu(); fresh = true;
      const was = chat(st.active);
      if (st.active && was?.kind !== k) { st.active = null; if (was?.project && st.tab === 'projects') draft = { id: was.project, kind: k }; } // из чата проекта — в новый чат того же проекта
    }
    if (fresh && document.querySelector('.cp')) draw();
  }

  // Чат появляется в списке только с первой генерацией и называется по промпту
  document.addEventListener('click', (e) => {
    const b = e.target.closest?.('main button');
    if (!b || b.disabled || b.closest('.cp') || !/^(Сгенерировать|Отправить)/.test(b.textContent.trim()) || !(kind === 'text' ? document.querySelector('main section textarea')?.value || '' : words()).trim()) return;
    if (chat(st.active)) return;
    const text = (kind === 'text' ? document.querySelector('main textarea')?.value || '' : words()).trim().replace(/\s+/g, ' ');
    if (!text) return;
    const c = { id: uid(), kind, title: text.length > 40 ? `${text.slice(0, 40).trim()}…` : text };
    if (draft) c.project = draft.id;
    st.chats.unshift(c);
    st.active = c.id;
    draft = null;
    draw();
  }, true);
  document.addEventListener('click', (e) => {
    if (!menu) return;
    const b = e.target.closest('.cpm [data-act]');
    if (b) return act(b);
    if (!e.target.closest('.cpm, [data-menu]')) closeMenu();
  });
  document.addEventListener('keydown', (e) => {
    if (!menu) return;
    if (e.key === 'Escape') { e.stopPropagation(); return closeMenu(true); }
    if (e.key === 'Tab') return closeMenu(true);
    if (!['ArrowDown', 'ArrowUp'].includes(e.key)) return;
    e.preventDefault();
    const l = [...menu.el.querySelectorAll('button')], i = l.indexOf(document.activeElement);
    l[(i + (e.key === 'ArrowDown' ? 1 : -1) + l.length) % l.length].focus();
  }, true);
  addEventListener('resize', () => { closeMenu(); });
  document.addEventListener('scroll', (e) => { if (menu && !menu.el.contains(e.target)) closeMenu(); }, true);

  const start = () => { new MutationObserver(sync).observe(document.body, { childList: true, subtree: true }); sync(); };
  // Ждём, пока сайт оживит страницу, иначе он перерисует колонку
  if (document.readyState === 'complete') setTimeout(start, 300); else addEventListener('load', () => setTimeout(start, 300));
})();
