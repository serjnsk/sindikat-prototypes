// Макет: нейросеть не вызывается, кредиты не списываются, выбранный файл не покидает браузер.
const $ = (id) => document.getElementById(id);
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const S = { ...CUT.state };
const go = (e, block = 'start') => e.scrollIntoView({ block, behavior: calm.matches || Math.abs(e.getBoundingClientRect().top) > innerHeight * 1.5 ? 'instant' : 'smooth' });
const clock = (s) => { s = Math.round(s); const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, c = String(s % 60).padStart(2, '0'); return h ? `${h}:${String(m).padStart(2, '0')}:${c}` : `${m}:${c}`; };
const plural = (n, a, b, c) => (n % 10 === 1 && n % 100 !== 11 ? a : n % 10 > 1 && n % 10 < 5 && (n % 100 < 12 || n % 100 > 14) ? b : c);
let timer; const toast = (t) => { $('toast').textContent = t; clearTimeout(timer); timer = setTimeout(() => { $('toast').textContent = ''; }, 2800); };

// Клип: фото или видео в кадре 9:16 и субтитры по словам
function clip(c) {
  const box = el('span', 'cp'); box.dataset.frame = c.mode || 'face';
  const media = (pos, img) => {
    const m = el('span', 'cp-m'), v = el(c.url ? 'video' : 'img');
    if (c.url) { v.muted = true; v.playsInline = true; v.preload = 'metadata'; v.src = `${c.url}#t=${c.at}`; v.dataset.at = c.at; v.dataset.to = c.to; } else { v.src = img || !c.src ? `img/${img || c.img}.jpg` : c.src; v.alt = ''; v.draggable = false; }
    v.style.objectPosition = pos; if (c.zoom) { v.style.transform = `scale(${c.zoom})`; v.style.transformOrigin = pos; }
    m.append(v); return m;
  };
  box.append(media(c.pos || '50% 50%'));
  if (box.dataset.frame !== 'face') box.append(media(box.dataset.frame === 'two' ? '50% 100%' : '50% 30%', c.img2)); if (c.img2) box.dataset.pair = '';
  const s = el('span', 'cp-s'); s.dataset.say = c.say; s.setAttribute('aria-hidden', 'true'); box.append(s); dress(box, c); speak(s, 0);
  return box;
}
// Оформление клипа: стиль, размер, строки и цвета субтитров и заголовка. Меняется без пересборки видео
const ink = (hex) => { const n = parseInt(hex.slice(1), 16); return (n >> 16) * .3 + (n >> 8 & 255) * .59 + (n & 255) * .11 > 140 ? '#0c0e14' : '#ffffff'; };
function dress(box, c) {
  Object.assign(box.dataset, { subs: c.look || 'big', size: c.size || 'm', line: c.line || 'auto', hl: c.hl || 'plate', hsize: c.hsize || 'm', hline: c.hline || 'auto' });
  Object.entries({ '--c1': c.c1, '--c2': c.c2, '--ci': c.c1 && ink(c.c1), '--h1': c.h1, '--h2': c.h2, '--hi': c.h1 && ink(c.h1) }).forEach(([k, v]) => (v ? box.style.setProperty(k, v) : box.style.removeProperty(k)));
  box.querySelector('.cp-h')?.remove(); if (c.hook && c.hl !== 'none') { const h = el('span', 'cp-h'); h.append(el('span', '', c.hook)); box.append(h); }
}
// Длинное слово или строка не вылезают за кадр: текст уменьшается
function fit(box) {
  const room = box.getBoundingClientRect().width * .84, s = box.querySelector('.cp-s'), h = box.querySelector('.cp-h'), z = { s: .78, m: 1, l: 1.2 }; if (!room) return;
  const set = (e, w, k, max) => { if (w > max) e.style.zoom = Math.max(.4, k * max / w); };
  if (s) { s.style.zoom = ''; const w = [...s.children].map((i) => i.getBoundingClientRect()); if (w.length) set(s, box.dataset.line === 'one' ? w.at(-1).right - w[0].left : Math.max(...w.map((i) => i.width)), z[box.dataset.size], box.dataset.subs === 'glass' ? room * .86 : room); }
  if (h) { h.style.zoom = ''; if (box.dataset.hline === 'one') set(h, h.firstChild.getBoundingClientRect().width, z[box.dataset.hsize], room * .9); }
}
// По три слова на экране, текущее выделено
function speak(s, n) {
  const w = s.dataset.say.split(' '), i = n % (w.length + 2), at = Math.min(i, w.length - 1), from = at - (at % 3);
  s.replaceChildren(...w.slice(from, from + 3).map((t, j) => el('i', from + j === at ? 'on' : '', t)));
}
let tick = 0;
if (!calm.matches) setInterval(() => { if (document.hidden) return; tick++; document.querySelectorAll('.ct-play:not(.pl) .cp-s').forEach((s) => speak(s, tick)); }, 420);

// Дорожка звука: рисунок условный, у каждого видео свой
function wave(seed) {
  let x = seed * 9301 + 49297; const r = () => (x = (x * 9301 + 49297) % 233280) / 233280;
  return `<svg viewBox="0 0 600 60" preserveAspectRatio="none" aria-hidden="true">${Array.from({ length: 120 }, (_, i) => { const h = 6 + r() * 26 + Math.abs(Math.sin(i / 7 + seed)) * 18; return `<rect x="${i * 5 + 1}" y="${30 - h / 2}" width="3" height="${h}" rx="1.5"/>`; }).join('')}</svg>`;
}

// Телефон: клип внутри ленты Shorts или Reels. Значки условные, счётчиков нет, чтобы не выдумывать просмотры
const ICON = {
  like: '<path d="M12 20.5S3.5 15.6 3.5 9.4A4.6 4.6 0 0 1 12 7a4.6 4.6 0 0 1 8.5 2.4c0 6.2-8.5 11.1-8.5 11.1Z"/>',
  talk: '<path d="M20.5 11.5a8 8 0 0 1-11.7 7.1L3.5 20l1.5-4.9a8 8 0 1 1 15.5-3.6Z"/>',
  send: '<path d="M21 3 10.5 13.5M21 3l-6.5 18-4-7.5L3 9.5 21 3Z"/>',
};
function phone(c) {
  const p = el('span', 'ph'), body = el('span', 'ph-b'), s = el('span', 'ph-s'), ui = el('span', 'ph-ui');
  ui.setAttribute('aria-hidden', 'true');
  ui.innerHTML = `<span class="ph-bar"><span>9:41</span><svg viewBox="0 0 46 14" fill="currentColor"><rect y="8" width="3" height="5" rx="1"/><rect x="5" y="5" width="3" height="8" rx="1"/><rect x="10" y="2" width="3" height="11" rx="1"/><rect x="21.5" y="2.5" width="20" height="10" rx="3" fill="none" stroke="currentColor"/><rect x="23.5" y="4.5" width="14" height="6" rx="1.5"/><rect x="43" y="5.5" width="2" height="4" rx="1"/></svg></span><span class="ph-app">${c.app}</span><span class="ph-act">${Object.values(ICON).map((i) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${i}</svg>`).join('')}</span><span class="ph-by"><span class="ph-t">${c.title}</span></span><span class="ph-line"><i></i></span>`;
  const k = clip(c); k.querySelector('.cp-s').replaceChildren(...c.cap.map((t, i) => el('i', i === c.on ? 'on' : '', t))); s.append(k, ui); body.append(s); p.append(body); return p;
}

// Карусель из трёх телефонов: просто показ, листается сама и не нажимается
const N = CUT.slides.length;
let cur = 0, still = false;
function slide(i) {
  cur = i % N;
  [...$('car').children].forEach((b, j) => { let d = (j - cur + N) % N; if (d > N / 2) d -= N; b.dataset.pos = d; });
}
$('car').replaceChildren(...CUT.slides.map((c) => { const b = el('span', 'ln-slide'); b.append(phone(c)); return b; }));
$('car').onpointerenter = (e) => { still = e.pointerType === 'mouse'; };
$('car').onpointerleave = () => { still = false; };
if (!calm.matches) setInterval(() => { if (!document.hidden && !still) slide(cur + 1); }, 2200);

// Источник: ссылка или файл
let opened = false, source = null, reg = false, busy = false, used = false, result = null, run = 0;
const warn = (t) => { $('suE').textContent = t; };
const err = (t) => { $('err').textContent = t; if (t) $('link').setAttribute('aria-invalid', 'true'); else $('link').removeAttribute('aria-invalid'); };
const part = [0, 0], span = () => part[1] - part[0];
const price = () => (source?.dur ? Math.max(0, Math.ceil(span() / 60) - (used ? 0 : CUT.freeMinutes)) * CUT.perMinute : 0);
function label() {
  const n = price(), free = `Первые ${CUT.freeMinutes} минут видео и ${CUT.freeClips} клипа бесплатно, без карты`;
  $('go').textContent = busy ? 'Нарезаем…' : 'Продолжить'; $('note').textContent = used ? `${CUT.perMinute} кредита за минуту видео` : free;
  if (used) $('cutFree').hidden = true; if (!source) return;
  $('run').textContent = n ? `Запустить нарезку · ${n} ${plural(n, 'кредит', 'кредита', 'кредитов')}` : 'Запустить нарезку';
}
// Отрезок видео: края двигаются мышью, клавишами или временем в полях
const LEAST = 60;
function setPart(a, b, end) {
  const d = Math.floor(source.dur); a = Math.max(0, Math.min(a, d)); b = Math.max(0, Math.min(b, d));
  if (b - a < LEAST) { if (end) b = Math.min(d, a + LEAST), a = b - LEAST; else a = Math.max(0, b - LEAST), b = a + LEAST; }
  part[0] = a; part[1] = b; $('rA').value = a; $('rB').value = b; $('tA').value = clock(a); $('tB').value = clock(b);
  $('rA').setAttribute('aria-valuetext', clock(a)); $('rB').setAttribute('aria-valuetext', clock(b));
  $('rngI').style.left = `calc((100% - 22px) * ${a / d} + 11px)`; $('rngI').style.width = `calc((100% - 22px) * ${(b - a) / d})`;
  const all = a === 0 && b === d; $('cutL').textContent = all ? 'Всё видео' : clock(b - a);
  $('cutAll').setAttribute('aria-pressed', String(all)); $('cutFree').setAttribute('aria-pressed', String(!all && b - a === CUT.freeMinutes * 60)); warn(''); label();
}
function cutShow() {
  if (!source?.dur) return;
  const d = Math.floor(source.dur), free = CUT.freeMinutes * 60, t = el(source.url && !source.still ? 'video' : 'img');
  if (source.still) { t.src = source.still; t.alt = ''; } else if (source.url) { t.muted = true; t.preload = 'metadata'; t.src = `${source.url}#t=1`; } else { t.src = `img/${source.img}.jpg`; t.alt = ''; }
  $('cutTh').replaceChildren(t); $('cutN').textContent = source.name; $('cutD').textContent = `${clock(d)} · ${source.info || 'файл с устройства'}`;
  $('rngW').innerHTML = wave(d % 9 + 1); $('rA').max = $('rB').max = d; $('cutFree').hidden = used || d <= free;
  setPart(0, used ? d : Math.min(d, free)); banner();
}
const secs = (t) => (/^\d+(:[0-5]?\d){0,2}$/.test(t.trim()) ? t.trim().split(':').reduce((a, n) => a * 60 + +n, 0) : NaN);
$('rA').oninput = () => setPart(+$('rA').value, part[1]); $('rB').oninput = () => setPart(part[0], +$('rB').value, true);
['tA', 'tB'].forEach((k, i) => {
  $(k).onchange = () => { const v = secs($(k).value); if (Number.isNaN(v)) { $(k).value = clock(part[i]); return warn('Впишите время так: 12:30.'); } if (i) setPart(part[0], v, true); else setPart(v, part[1]); };
  $(k).onkeydown = (e) => { if (e.key === 'Enter') { e.preventDefault(); $(k).onchange(); } };
});
$('cutAll').onclick = () => setPart(0, source.dur); $('cutFree').onclick = () => setPart(0, CUT.freeMinutes * 60, true);
$('banX').onclick = () => { if (busy) return; drop(); err(''); label(); $('link').focus(); };
// Видео по ссылке. Для YouTube обложку, название и длину берём у самого YouTube, для остальных площадок макет показывает условные
const SITES = [[/youtu/, 'YouTube'], [/vk/, 'VK Видео'], [/rutube/, 'RuTube'], [/ya/, 'Яндекс Диск']];
let api;
const player = () => (api ||= new Promise((ok, no) => { window.onYouTubeIframeAPIReady = ok; const s = el('script'); s.src = 'https://www.youtube.com/iframe_api'; s.onerror = () => { api = null; no(); }; document.head.append(s); }));
const late = (p, ms) => Promise.race([p, new Promise((ok) => setTimeout(ok, ms, null))]).catch(() => null);
async function length(id) {
  await player(); const box = el('div', 'sr-only'), at = el('div'); box.inert = true; box.append(at); document.body.append(box); let p, n = 0;
  const d = await late(new Promise((ok) => { p = new YT.Player(at, { host: 'https://www.youtube-nocookie.com', videoId: id, events: { onReady: () => { const t = setInterval(() => { const v = p.getDuration(); if (v || n++ > 15) { clearInterval(t); ok(v); } }, 200); }, onError: () => ok(0) } }); }), 6000);
  box.remove(); return d;
}
const cover = async (id) => { for (const n of ['hq720', 'mqdefault']) { const i = new Image(); i.src = `https://i.ytimg.com/vi/${id}/${n}.jpg`; await i.decode().catch(() => 0); if (i.naturalWidth > 200) return i.src; } return null; };
function fromLink(v) {
  let u; try { u = new URL(/^https?:\/\//.test(v) ? v : 'https://' + v); } catch { return false; }
  if (!CUT.hosts.test(u.hostname) || u.pathname + u.search === '/') return false;
  const site = SITES.find(([r]) => r.test(u.hostname))[1], id = site === 'YouTube' && (u.href.match(/(?:[?&]v=|youtu\.be\/|\/shorts\/|\/live\/|\/embed\/)([\w-]{11})/) || [])[1];
  if (site === 'YouTube' && !id) return false;
  const src = source = { ...CUT.demo, dur: 0, name: 'Проверяем ссылку…', linked: true, info: site }; banner(); label(); check(src, id, site); return true;
}
async function check(src, id, site) {
  const [meta, dur, still] = id ? await Promise.all([late(fetch(`https://www.youtube.com/oembed?format=json&url=${encodeURIComponent('https://www.youtube.com/watch?v=' + id)}`).then((r) => (r.ok ? r.json() : { bad: true })), 6000), late(length(id), 9000), late(cover(id), 6000)]) : [];
  if (source !== src) return;
  const bad = meta?.bad ? 'Видео не открывается. Проверьте ссылку: ролик должен быть доступен всем.' : dur && dur < 60 ? 'Видео короче минуты: нарезать пока нечего.' : dur > CUT.maxMinutes * 60 ? 'Видео длиннее двух часов. Возьмите запись покороче.' : '';
  if (bad) { drop(true); label(); return err(bad); }
  Object.assign(src, { name: meta?.title || 'Видео по ссылке', dur: dur || CUT.demo.dur, still, info: [site, meta?.author_name, dur ? '' : 'в макете длина условная'].filter(Boolean).join(' · ') });
  cutShow(); if (src.want) openSetup();
}
// Баннер выбранного видео под полем ссылки
function banner() {
  $('ban').hidden = !source; if (!source) return;
  $('ban').classList.toggle('wait', !source.dur); $('banN').textContent = source.name;
  $('banD').textContent = source.dur ? `${clock(source.dur)} · ${source.info || 'файл с устройства'}` : source.info;
  if (!source.dur) return $('banTh').replaceChildren(); const t = $('cutTh').firstChild?.cloneNode(); if (t) $('banTh').replaceChildren(t);
}
function drop(keep) { if (source?.url && source !== result?.src) URL.revokeObjectURL(source.url); source = null; banner(); $('file').value = ''; $('fileT').textContent = 'Загрузить файл'; if (!keep) $('link').value = ''; }
function take(f) {
  if (!f || busy) return; err('');
  if (!f.type.startsWith('video/')) return err('Это не видео. Подойдёт MP4, MOV или WEBM.');
  drop(); const url = URL.createObjectURL(f), v = el('video'); v.preload = 'metadata';
  v.onloadedmetadata = () => {
    const bad = !isFinite(v.duration) ? 'Не удалось узнать длину видео. Попробуйте MP4.' : v.duration < 60 ? 'Видео короче минуты: нарезать пока нечего.' : v.duration > CUT.maxMinutes * 60 ? 'Видео длиннее двух часов. Разделите его на части.' : '';
    if (bad) { URL.revokeObjectURL(url); return err(bad); }
    source = { name: f.name, dur: v.duration, url }; $('fileT').textContent = 'Другой файл'; $('link').value = 'Файл: ' + f.name; cutShow(); v.currentTime = Math.min(5, v.duration / 2);
  };
  v.onseeked = () => {
    if (source?.url !== url || source.still) return; const c = el('canvas'); c.width = 480; c.height = Math.round(480 * v.videoHeight / (v.videoWidth || 1)) || 270;
    try { c.getContext('2d').drawImage(v, 0, 0, c.width, c.height); source.still = c.toDataURL('image/jpeg', .8); } catch { /* останется кадр примера */ }
    cutShow();
  };
  v.onerror = () => { URL.revokeObjectURL(url); err('Браузер не смог открыть это видео. Попробуйте MP4.'); };
  v.src = url;
}
$('file').onchange = () => take($('file').files[0]);
const form = $('form');
['dragenter', 'dragover'].forEach((n) => form.addEventListener(n, (e) => { e.preventDefault(); form.classList.add('drag'); }));
['dragleave', 'drop'].forEach((n) => form.addEventListener(n, (e) => { e.preventDefault(); form.classList.remove('drag'); }));
form.addEventListener('drop', (e) => take(e.dataTransfer.files[0]));
let wait;
$('link').oninput = () => { drop(true); err(''); label(); clearTimeout(wait); wait = setTimeout(() => { if (!source && !busy) fromLink($('link').value.trim()); }, 400); };
// Окно настроек: отрезок и ряд плиток из общей библиотеки (../tipografiya/common/komponenty.js). Всё свёрнуто, варианты раскрываются по нажатию
const setup = $('setup'), frameOf = () => CUT.frames.find((f) => f.k === S.frame);
const opts = (title) => ({ look: S.subs, size: S.size, mode: frameOf().m, hook: S.hook ? title : '' });
const press = (box, key, v) => box.querySelectorAll(`[data-${key}]`).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset[key] === v)));
function shot(f) {
  const box = el('span', 'cp'); box.dataset.frame = f.m;
  f.cut.forEach(([x, y, w]) => { const m = el('span', 'cp-m'), i = el('img'); i.alt = ''; i.loading = 'lazy'; i.style.width = `${100 / w}%`; i.style.transform = `translate(${-x * 100}%, ${-y * 100}%)`; i.src = `https://i.ytimg.com/vi/${f.shot}.jpg`; m.append(i); box.append(m); });
  return box;
}
function preview() {
  if (!source) return; const c = source.clips?.[0], own = source.url;
  $('suP').replaceChildren(clip({ ...(own ? { url: own, at: part[0], to: part[0] + 8 } : { ...c, img: source.img, src: source.still, ...(source.still && { pos: '50% 50%' }) }), say: 'Так будут выглядеть субтитры', ...opts('Заголовок клипа') })); playIn($('suP'));
}
const pic = (cls, box) => { const p = el('span', `su-pic ${cls}`); p.append(box); return p.outerHTML; };
function lookPic(o) {
  const box = el('span', 'cp'), s = el('span', 'cp-s'), i = el('img'), src = source || CUT.demo; box.dataset.subs = o.k; i.alt = '';
  i.src = src.still || `img/${src.img || CUT.demo.img}.jpg`; if (!src.still) i.style.objectPosition = CUT.demo.clips[0].pos;
  s.append(el('i', '', 'это'), el('i', 'on', 'важно')); box.append(i, s); return pic('lk', box);
}
const OWN = 'own';
$('tiles').innerHTML = UI.select({ k: 'look', t: 'Субтитры' }) + UI.select({ k: 'size', t: 'Размер субтитров' }) + UI.select({ k: 'hook', t: 'Заголовок' }) + UI.select({ k: 'frame', t: 'Формат кадра' }) + UI.select({ k: 'seek', t: 'Какие моменты искать', cls: 'wide' });
const setTo = (key) => (v) => { S[key] = v; preview(); };
const setTiles = UI.lists($('tiles'), {
  look: { list: () => CUT.looks.map((o) => ({ v: o.k, t: o.t, pic: lookPic(o) })), get: () => S.subs, set: setTo('subs') },
  size: { list: () => CUT.sizes.map((o) => ({ v: o.k, t: o.t })), get: () => S.size, set: setTo('size') },
  hook: { list: () => [{ v: false, t: 'Без заголовка' }, { v: true, t: 'С заголовком', note: 'Напишем сами, потом поправите' }], get: () => S.hook, set: setTo('hook') },
  frame: { list: () => CUT.frames.map((f) => ({ v: f.k, t: f.t, note: f.d, pic: pic('fr', shot(f)) })), get: () => S.frame, set: setTo('frame') },
  seek: { list: () => [{ v: '', t: 'Найдём сами', note: 'Выберем самые сильные места видео' }, { v: OWN, t: 'Свой запрос', note: 'Опишите своими словами, что нужно' }, ...CUT.types.map((t) => ({ v: t.t, t: t.t }))], get: () => S.seek, set: (v) => { S.seek = v; $('seekB').hidden = v !== OWN; if (v === OWN) { $('find').focus({ preventScroll: true }); $('seekB').scrollIntoView({ block: 'nearest' }); } } },
});
// Список живёт внутри окна: снаружи открытого окна страница не нажимается
setup.appendChild($('ui-pop'));
setup.querySelector('article').addEventListener('scroll', () => dispatchEvent(new Event('scroll')));
// Кадр с YouTube не загрузился – показываем своё фото
setup.addEventListener('error', (e) => { const p = e.target.closest?.('.fr'), f = p && CUT.frames.find((x) => p.innerHTML.includes(x.shot)); if (f) p.replaceChildren(clip({ img: f.img, img2: f.img2, pos: f.pos, mode: f.m, look: 'none', say: '' })); }, true);
function paintSetup() { $('ed-pop').replaceChildren(); ['look', 'size', 'hook', 'frame', 'seek'].forEach(setTiles.show); preview(); }
function openSetup() { if (!source || busy) return; if (!source.dur) { source.want = true; return; } warn(''); paintSetup(); label(); if (!setup.open) setup.showModal(); setup.querySelector('article').scrollTop = 0; }
setup.onclick = (e) => { if (e.target === setup || e.target.closest('[data-shut]')) setup.close(); };
setup.addEventListener('close', () => $('suP').replaceChildren());
$('run').onclick = () => {
  make();
};
form.onsubmit = (e) => {
  e.preventDefault(); if (busy) return;
  if (!source) {
    const v = $('link').value.trim();
    if (!v) { err('Вставьте ссылку или выберите файл.'); return $('link').focus(); }
    if (!fromLink(v)) { err('Не узнаём ссылку. Подойдут YouTube, VK Видео, RuTube и Яндекс Диск.'); return $('link').focus(); }
  }
  openSetup();
};

function make() {
  if (!reg) { $('dlgT').textContent = 'Первые 10 минут бесплатно'; $('dlgP').textContent = 'Зарегистрируйтесь, и мы сразу начнём нарезку. Ссылка и настройки сохранятся.'; return $('dlg').showModal(); }
  opened = price() > 0; setup.close(); busy = true; label(); $('go').disabled = true; $('live').textContent = 'Нарезаем видео';
  const id = ++run, box = el('section', 'ct-res'), n = CUT.steps.length;
  box.innerHTML = `<div class="ct-cap"><h2>Нарезаем видео</h2><span id="stN"></span></div><ol class="ct-stage">${CUT.steps.map((s) => `<li>${s[0]}</li>`).join('')}</ol><p class="ct-now" id="stT"></p><p>Страницу можно закрыть. Пришлём письмо, когда клипы будут готовы.</p>`;
  $('feed').replaceChildren(box); go($('feed'));
  const next = (i) => { if (id !== run) return; if (i === n) return show(); [...box.querySelectorAll('li')].forEach((l, j) => { l.className = j < i ? 'ok' : j === i ? 'now' : ''; }); $('stN').textContent = `Этап ${i + 1} из ${n}`; $('stT').textContent = CUT.steps[i][1]; setTimeout(next, 800, i + 1); };
  next(0);
}
function show() {
  if (result?.src.url && result.src !== source) URL.revokeObjectURL(result.src.url);
  const src = source, own = Boolean(src.url);
  const [a, b] = part, len = b - a;
  const all = (own ? (len < 300 ? [0.08, 0.27, 0.46, 0.65, 0.84] : [0.04, 0.13, 0.22, 0.31, 0.4, 0.49, 0.58, 0.67, 0.76, 0.85]).map((p, i) => ({ url: src.url, at: a + len * p, to: Math.min(b, a + len * p + Math.min(42, len * 0.15)), title: `Клип ${i + 1}`, say: 'Здесь будут субтитры из вашего видео' }))
    : src.clips.filter((c) => src.linked || (c.at >= a && c.at < b)).map((c) => { const at = src.linked ? Math.round(a + c.at / CUT.demo.dur * len) : c.at; return { ...c, img: src.img, at, to: at + c.to - c.at }; }))
    .map((c) => ({ ...c, ...opts(c.title) }));
  // В бесплатной нарезке открыты первые клипы, платная открывает всё. Показываем по порядку в видео
  const clips = all.slice(0, opened ? all.length : CUT.freeClips).sort((x, y) => x.at - y.at), shut = all.slice(clips.length);
  result = { src, clips, on: 0 }; busy = false; used = true; $('go').disabled = false; label();
  const box = el('section', 'ct-res'); $('live').textContent = 'Клипы готовы';
  box.innerHTML = `<h2>Готово: ${clips.length} ${plural(clips.length, 'клип', 'клипа', 'клипов')}</h2><p id="rName"></p><div class="ct-two"><div class="ct-play" id="rPlay"></div><div><div class="st-row"><button type="button" data-a="one">Скачать клип</button><button type="button" data-edit>Поправить</button><button type="button" data-a="all">Скачать все</button></div><h3 id="rT"></h3><p class="ct-best">${shut.length ? 'Готовые клипы' : 'Все клипы'}</p><div class="ct-list" id="rList"></div></div></div>`;
  $('feed').replaceChildren(box);
  $('rName').textContent = src.linked ? 'Это макет: видео по ссылке он не режет, ниже клипы из примера.' : own ? `${src.name}. Файл остался в вашем браузере. Это макет: моменты выбраны по времени, а не по смыслу.` : `Пример: «${src.name}». Нажмите на момент, чтобы посмотреть клип.`;
  if (shut.length) $('rList').after(locked(shut, clips.length));
  paint();
  box.onclick = (e) => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.c) { pick(+b.dataset.c); if (b.closest('.ct-list') && $('rPlay').getBoundingClientRect().top < 60) go($('rPlay'), 'center'); } else if ('plan' in b.dataset) go($('pricing')); else if ('edit' in b.dataset) edit(); else if (b.dataset.a) toast('В макете скачивания нет: на сайте здесь будет MP4 1080×1920');
  };
  pick(0); go($('feed'));
}
// Плашка с замком: остальные найденные моменты открываются на тарифе
const LOCK = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
function locked(shut, open) {
  const n = shut.length, more = `ещё ${n} ${plural(n, 'момент', 'момента', 'моментов')}`, box = el('div', 'ct-lock'), fan = el('span', 'ct-fan');
  box.innerHTML = `<div><b>Нашли ${more}</b><p>${open} ${plural(open, 'клип готов', 'клипа готовы', 'клипов готовы')} бесплатно, ещё ${n} можно открыть на тарифе Pro</p></div><button type="button" data-plan>${LOCK}<span>Открыть ${more} на Pro</span></button>`;
  fan.setAttribute('aria-hidden', 'true'); fan.append(...shut.slice(0, 3).map((c) => { const t = el('span', 'ct-pic'); t.append(clip(c)); return t; }));
  fan.insertAdjacentHTML('beforeend', `<i>${LOCK}</i>`); box.prepend(fan); return box;
}
function paint() {
  const { clips } = result; $('rList').replaceChildren();
  clips.forEach((c, i) => {
    const b = el('button'), t = el('span', 'ct-pic'); b.type = 'button'; b.dataset.c = i; t.append(clip(c));
    b.append(t, el('b', '', c.title), el('time', '', clock(c.to - c.at))); $('rList').append(b);
  });
}
function playIn(box) {
  box.querySelectorAll('video').forEach((v) => {
    v.onloadedmetadata = () => { v.currentTime = +v.dataset.at; if (!calm.matches) v.play().catch(() => {}); else v.controls = true; };
    v.ontimeupdate = () => { if (v.currentTime >= +v.dataset.to) v.currentTime = +v.dataset.at; };
  });
}
function pick(i, t) {
  const c = result.clips[i]; result.on = i; clipPlayer($('rPlay'), c, t);
  $('rT').textContent = c.title;
  document.querySelectorAll('[data-c]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.c === i)));
}
// Плеер: перемотка, пуск, звук, время, на весь экран. У примера вместо видео фото, поэтому время идёт по часам
const ico = (p) => `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const ICO = {
  play: ico('<path d="M7 4.5v15L19.5 12z" fill="currentColor"/>'), pause: ico('<path d="M8 5v14M16 5v14" stroke-width="4"/>'),
  loud: ico('<path d="M4 9.5v5h3.5L12 18.5v-13L7.500 9.500z"/><path d="M15.500 9a4.200 4.200 0 0 1 0 6M18.200 6.500a7.800 7.800 0 0 1 0 11"/>'), mute: ico('<path d="M4 9.500v5h3.500l4.500 4v-13l-4.500 4zM16 9.500l5 5M21 9.500l-5 5"/>'),
  full: ico('<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5M4 4l5 5M20 4l-5 5M20 20l-5-5M4 20l5-5"/>'),
};
let quiet = false;
function clipPlayer(box, c, t = 0) {
  box.pl?.stop(); box.classList.add('pl');
  const len = c.to - c.at, f = el('div', 'pl-f'), cp = clip(c), vs = [...cp.querySelectorAll('video')], s = cp.querySelector('.cp-s');
  f.innerHTML = `<button type="button" class="pl-big" data-pl="play" aria-label="Смотреть клип">${ICO.play}</button><div class="pl-ui"><input type="range" min="0" max="${len}" step="0.1" aria-label="Перемотка"/><div><button type="button" data-pl="play"></button><button type="button" data-pl="mute"></button><time></time>${document.fullscreenEnabled ? `<button type="button" data-pl="full" aria-label="На весь экран">${ICO.full}</button>` : ''}</div></div>`;
  f.prepend(cp); box.replaceChildren(f);
  const bar = f.querySelector('input'), btn = f.querySelector('.pl-ui [data-pl=play]'), snd = f.querySelector('[data-pl=mute]'); let timer, last;
  const draw = () => { bar.value = t; f.style.setProperty('--p', t / len); f.querySelector('time').textContent = `${clock(Math.floor(t))} / ${clock(len)}`; bar.setAttribute('aria-valuetext', clock(Math.floor(t))); speak(s, Math.floor(t / .42)); fit(cp); };
  const face = () => { box.classList.toggle('on', Boolean(timer)); btn.innerHTML = timer ? ICO.pause : ICO.play; btn.setAttribute('aria-label', timer ? 'Пауза' : 'Смотреть'); snd.innerHTML = quiet ? ICO.mute : ICO.loud; snd.setAttribute('aria-label', quiet ? 'Включить звук' : 'Выключить звук'); vs.forEach((v, i) => { v.muted = quiet || i > 0; }); };
  const seek = (x) => { t = Math.max(0, Math.min(len, x)); vs.forEach((v) => { v.currentTime = c.at + t; }); draw(); };
  const stop = () => { clearInterval(timer); timer = 0; vs.forEach((v) => v.pause()); face(); };
  const step = () => {
    if (!f.isConnected) return stop(); const now = performance.now();
    t = vs[0] ? Math.max(0, vs[0].currentTime - c.at) : t + Math.min(.5, (now - last) / 1000); last = now;
    if (t >= len - .05 || vs[0]?.ended) { stop(); seek(0); } else draw();
  };
  const play = () => { if (t >= len - .1) seek(0); last = performance.now(); timer = setInterval(step, 100); vs.forEach((v) => v.play().catch(() => {})); face(); };
  bar.oninput = () => seek(+bar.value);
  f.onclick = (e) => {
    const k = e.target.closest('button')?.dataset.pl; if (!k && e.target.closest('.pl-ui')) return;
    if (k === 'mute') { quiet = !quiet; face(); } else if (k === 'full') { if (document.fullscreenElement) document.exitFullscreen(); else box.requestFullscreen().catch(() => {}); } else if (timer) stop(); else play();
  };
  box.pl = { stop, now: () => t, dress: (x) => { dress(cp, x); draw(); } }; face(); seek(t);
}
addEventListener('resize', () => document.querySelectorAll('.pl .cp').forEach(fit));

// Окно «Поправить»: субтитры и заголовок устроены одинаково. Меняется копия, клип – после «Применить»
const TAB = {
  sub: { list: CUT.looks, look: 'look', size: 'size', line: 'line', a: 'c1', b: 'c2', names: ['Выделенное слово', 'Остальной текст'] },
  head: { list: CUT.heads, look: 'hl', size: 'hsize', line: 'hline', a: 'h1', b: 'h2', names: ['Основной цвет', 'Цвет текста'] },
};
let draft = null, tab = 'sub', tune = false;
const hue = (label, id) => `<label class="ui-tile ed-hue" hidden><span class="ui-in"><span class="ui-lab">${label}</span><span class="ed-hex"></span></span><input type="color" id="${id}"/></label>`;
$('edTiles').innerHTML = UI.input({ k: 'edH', t: 'Текст заголовка', ph: 'Напишите заголовок', max: 60, cls: 'wide' }) + UI.select({ k: 'ek', t: 'Стиль' }) + UI.select({ k: 'ec', t: 'Цвет' }) + hue('', 'edA') + hue('', 'edB') + UI.select({ k: 'ez', t: 'Размер' }) + UI.select({ k: 'en', t: 'Строки' });
const edH = $('edTiles').querySelector('[name=edH]');
function edPic(o) {
  const sub = tab === 'sub', src = result?.src, own = src?.url && src.still, box = el('span', 'cp'), i = el('img'), s = el('span', 'cp-s'); i.alt = '';
  i.src = own || `img/${draft?.img || CUT.demo.img}.jpg`; if (!own) i.style.objectPosition = draft?.pos || '50% 30%';
  box.append(i); if (sub) { s.append(el('i', '', 'это'), el('i', 'on', 'важно')); box.append(s); }
  dress(box, sub ? { look: o.k, c1: draft?.c1, c2: draft?.c2 } : { look: 'none', hl: o.k, h1: draft?.h1, h2: draft?.h2, hook: 'Текст' }); return pic('lk', box);
}
const dot = (cls, a, b) => `<i class="ui-dot ${cls}"${a ? ` style="--a:${a};--b:${b}"` : ''}></i>`;
const mine = () => { const T = TAB[tab], a = draft?.[T.a]; return tune || draft?.[T.b] || (a && !CUT.colors.some((c) => c.k === a)) ? OWN : a || ''; };
const change = (f) => (v) => { f(v, TAB[tab]); original(false); redraw(); };
const edLists = UI.lists($('edTiles'), {
  ek: { list: () => TAB[tab].list.map((o) => ({ v: o.k, t: o.t, pic: edPic(o) })), get: () => draft?.[TAB[tab].look], set: change((v, T) => { draft[T.look] = v; }) },
  ec: { list: () => [{ v: '', t: 'Как в стиле', pic: dot('auto') }, ...CUT.colors.map((c) => ({ v: c.k, t: c.t, pic: dot('', '#fff', c.k) })), { v: OWN, t: 'Свой цвет', pic: dot('any') }], get: mine, set: change((v, T) => { tune = v === OWN; if (tune) return; delete draft[T.b]; if (v) draft[T.a] = v; else delete draft[T.a]; }) },
  ez: { list: () => CUT.sizes.map((o) => ({ v: o.k, t: o.t })), get: () => draft?.[TAB[tab].size] || 'm', set: change((v, T) => { draft[T.size] = v; }) },
  en: { list: () => [{ v: 'auto', t: 'Автоперенос', note: 'Длинный текст встанет в две строки' }, { v: 'one', t: 'В одну строку', note: 'Длинный текст станет мельче' }], get: () => draft?.[TAB[tab].line] || 'auto', set: change((v, T) => { draft[T.line] = v; }) },
});
// У этого окна свой список: общий id только у первого
const edPop = document.body.lastElementChild; edPop.id = 'ed-pop'; $('edit').append(edPop); $('edTiles').querySelectorAll('[aria-controls]').forEach((b) => b.setAttribute('aria-controls', 'ed-pop'));
$('edit').querySelector('article').addEventListener('scroll', () => dispatchEvent(new Event('scroll')));
// Каким цветом сейчас нарисовано: чтобы «Настроить» открывалось с настоящими цветами стиля
function shown(text) {
  const k = draft[TAB[tab].look]; if (!text && (k === "neon" || k === "bar")) return k === "neon" ? "#ff3fb4" : "#53eafd";
  const cp = $("edP").querySelector(".cp"), e = tab === "sub" ? cp.querySelector(text ? ".cp-s i:not(.on)" : ".cp-s .on") : cp.querySelector(".cp-h"); if (!e) return "#ffffff";
  const c = getComputedStyle(e), m = c.backgroundColor.match(/[\d.]+/g), rgb = !text && (m[3] ?? "1") === "1" ? m : c.color.match(/[\d.]+/g);
  return "#" + rgb.slice(0, 3).map((n) => Math.round(n).toString(16).padStart(2, "0")).join("");
}
function redraw() {
  const T = TAB[tab], own = mine() === OWN; $('edP').pl.dress(draft); press($('edit'), 'tab', tab);
  edH.closest('.ui-tile').hidden = tab === 'sub'; ['ek', 'ec', 'ez', 'en'].forEach(edLists.show);
  ['a', 'b'].forEach((k, i) => { const x = $(i ? 'edB' : 'edA'), b = x.closest('.ui-tile'); b.hidden = !own; x.value = draft[T[k]] || shown(i); b.querySelector('.ui-lab').textContent = T.names[i]; b.querySelector('.ed-hex').textContent = x.value.toUpperCase(); });
}
function original(on) { $('edP').classList.toggle('raw', on); $('edO').textContent = on ? 'Показать со стилем' : 'Показать оригинал'; }
function open(k) { tab = k; tune = false; redraw(); }
function edit() {
  const c = result.clips[result.on], n = result.clips.length; $('rPlay').pl.stop();
  draft = { ...c, hl: c.hook ? c.hl || 'plate' : 'none', hook: c.hook || c.title }; edH.value = draft.hook; $('edTh').replaceChildren(clip(c)); $('edNm').textContent = c.title; $('edD').textContent = clock(c.to - c.at); $('ui-pop').replaceChildren(); $('edAll').textContent = `Ко всем (${n})`; $('edAll').hidden = n < 2;
  $('edit').showModal(); original(false); clipPlayer($('edP'), draft, $('rPlay').pl.now()); open('sub'); $('edit').querySelector('article').scrollTop = 0;
}
edH.oninput = () => { draft.hook = edH.value.trim(); if (draft.hl === 'none') draft.hl = 'plate'; original(false); redraw(); };
$('edA').oninput = $('edB').oninput = (e) => { draft[TAB[tab][e.target.id === 'edA' ? 'a' : 'b']] = e.target.value; original(false); redraw(); };
$('edit').onclick = (e) => {
  const b = e.target.closest('button'); if (e.target === $('edit') || b?.matches('[data-shut]')) return $('edit').close(); if (!b) return;
  if (b.id === 'edO') original(!$('edP').classList.contains('raw')); else if (b.dataset.tab) open(b.dataset.tab);
};
$('edit').addEventListener('close', () => { $('edP').pl?.stop(); $('edP').replaceChildren(); });
function save(all) {
  const at = $('edP').pl.now(), { look, size, line, c1, c2, hl, hsize, hline, h1, h2 } = draft, style = { look, size, line, c1, c2, hl, hsize, hline, h1, h2 };
  result.clips = result.clips.map((c, i) => { const mine = i === result.on; if (!mine && !all) return c; return { ...c, ...style, hook: hl === 'none' ? '' : mine ? draft.hook : c.hook || c.title }; });
  $('edit').close(); paint(); pick(result.on, at); toast(all ? 'Стиль применён ко всем клипам' : 'Стиль применён к клипу');
}
$('edOk').onclick = () => save(false); $('edAll').onclick = () => save(true);

$('dlgX').onclick = () => $('dlg').close();
$('dlgGo').onclick = (e) => { e.preventDefault(); reg = true; $('dlg').close(); make(); }; // регистрация в макете условная
document.querySelectorAll('[data-soon]').forEach((a) => { a.onclick = (e) => { e.preventDefault(); toast('Этой страницы в макете пока нет'); }; });
$('how-go').onclick = () => { go(form, 'center'); $('link').focus({ preventScroll: true }); };
const about = (on) => { if (on) $('about-more').removeAttribute('hidden'); else $('about-more').setAttribute('hidden', 'until-found'); $('about-btn').setAttribute('aria-expanded', String(on)); $('about-btn').textContent = on ? 'Свернуть' : 'Читать дальше'; };
$('about-btn').onclick = () => { const on = $('about-btn').getAttribute('aria-expanded') !== 'true'; about(on); if (!on) $('about-btn').closest('section').scrollIntoView({ block: 'nearest' }); };
$('about-more').addEventListener('beforematch', () => about(true));
slide(0); label();
