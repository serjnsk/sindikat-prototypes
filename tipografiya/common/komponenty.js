// Библиотека компонентов Sindikat для посадочных: одинаковые детали на всех страницах. Стили – komponenty.css, образцы – ../komponenty/index.html.
// Правило: сначала берём готовое отсюда. Если нужной детали нет, добавляем её сюда, а не в страницу.
//
//   UI.input({ k, t, ph, max })            плитка с коротким полем: подпись сверху, текст снизу
//   UI.select({ k, t })                    плитка с выпадающим списком
//   UI.lists(root, { k: { list, get, set } })  оживляет списки. list() → [{ v, t, note, pic }], get() → выбранное v, set(v) – что сделать. Вернёт { show(k) }
//   UI.prompt({ k, t, ph, max, add })      большое поле описания: слева «Добавить картинку», справа главная кнопка (#go)
//   UI.slider(box, { cards, take })        карусель примеров. cards – [{ pic, title, note }], take(i) – нажали на центральную. Вернёт { show(i), mark(i) }
const UI = (() => {
  const esc = (t) => String(t ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const svg = (d, cls = '') => `<svg class="${cls}" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;

  const input = ({ k, t, ph = '', max = 80, cls = '' }) => `<label class="ui-tile ${cls}"><span class="ui-in"><span class="ui-lab">${t}</span><input type="text" name="${k}" maxlength="${max}" placeholder="${esc(ph)}" autocomplete="off"/></span></label>`;
  const select = ({ k, t, cls = '' }) => `<div class="ui-tile ui-sel ${cls}"><span class="ui-pic" data-pic aria-hidden="true"></span><span class="ui-in"><span class="ui-lab" id="l-${k}">${t}</span><button type="button" role="combobox" aria-haspopup="listbox" aria-controls="ui-pop" aria-expanded="false" aria-labelledby="l-${k} v-${k}" data-list="${k}"><span id="v-${k}" data-v></span></button></span>${svg('m6 9 6 6 6-6', 'ui-arrow')}</div>`;
  const prompt = ({ k, t, ph = '', max = 1000, add }) => `<div class="ui-prompt"><textarea name="${k}" rows="3" maxlength="${max}" placeholder="${esc(ph)}" aria-label="${t}"></textarea>
    <div class="ui-bar">${add ? `<span class="ui-file"><span class="ui-thumb" id="pic1" hidden><img id="pic1i" alt="Ваша картинка"/><button type="button" id="nopic" aria-label="Убрать картинку">×</button></span><button type="button" class="ui-add" id="logo">${svg('M20 12v6a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3h7M3 16l4.5-4.5 5 5 2.5-2.5 5 5M19 2v6M16 5h6')}<span id="logoT">${add}</span></button><input type="file" id="file" accept="image/png,image/jpeg,image/svg+xml,image/webp" hidden/></span>` : ''}<button class="ui-go" id="go"></button></div></div>`;

  // Выпадающий список один на страницу и открывается у той плитки, на которую нажали
  function lists(root, defs) {
    const pop = document.body.appendChild(Object.assign(document.createElement('div'), { className: 'ui-pop', id: 'ui-pop', popover: 'manual' }));
    pop.setAttribute('role', 'listbox');
    const btn = (k) => root.querySelector(`[data-list="${k}"]`), tileOf = (b) => b.closest('.ui-tile');
    let owner = null, at = 0, now = [];
    const show = (k) => { const o = defs[k].list().find((x) => x.v === defs[k].get()) || {}, b = btn(k), pic = tileOf(b).querySelector('[data-pic]');
      b.querySelector('[data-v]').innerHTML = `${o.t || ''}${o.dim ? `<span class="ui-dim">, ${o.dim}</span>` : ''}`; pic.innerHTML = o.pic || ''; pic.hidden = !o.pic; };
    const mark = (i) => { const o = [...pop.children]; at = (i + o.length) % o.length; o.forEach((x, j) => x.classList.toggle('on', j === at)); o[at].scrollIntoView({ block: 'nearest' }); owner.setAttribute('aria-activedescendant', o[at].id); };
    const close = () => { if (!owner) return; owner.setAttribute('aria-expanded', 'false'); owner.removeAttribute('aria-activedescendant'); owner = null; pop.hidePopover(); };
    const pick = (i) => { const k = owner.dataset.list, v = now[i].v; close(); defs[k].set(v); show(k); };
    function open(b) {
      owner = b; const k = b.dataset.list, was = defs[k].get(); now = defs[k].list();
      pop.setAttribute('aria-labelledby', `l-${k}`);
      pop.innerHTML = now.map((o, i) => `<div role="option" id="ui-o${i}" aria-selected="${o.v === was}">${o.pic ? `<span class="ui-pic" aria-hidden="true">${o.pic}</span>` : ''}<span>${o.t}${o.note ? `<small>${o.note}</small>` : ''}</span></div>`).join('');
      pop.showPopover();
      const r = tileOf(b).getBoundingClientRect(), W = document.documentElement.clientWidth, w = Math.min(Math.max(r.width, 270), W - 16), below = innerHeight - r.bottom - 14, above = r.top - 14, down = below >= Math.min(pop.scrollHeight + 2, 380) || below >= above;
      pop.style.maxHeight = `${Math.min(380, down ? below : above)}px`; pop.style.width = `${w}px`; pop.style.left = `${Math.max(8, Math.min(r.left, W - w - 8))}px`;
      pop.style.top = `${down ? r.bottom + 6 : r.top - 6 - pop.offsetHeight}px`;
      b.setAttribute('aria-expanded', 'true'); mark(Math.max(0, now.findIndex((o) => o.v === was)));
    }
    pop.addEventListener('mousedown', (e) => e.preventDefault());
    pop.addEventListener('click', (e) => { const o = e.target.closest('[role=option]'); if (o) pick([...pop.children].indexOf(o)); });
    document.addEventListener('mousedown', (e) => { if (owner && !pop.contains(e.target) && !tileOf(owner).contains(e.target)) close(); });
    addEventListener('scroll', close, { passive: true }); addEventListener('resize', close);
    root.querySelectorAll('[data-list]').forEach((b) => {
      b.addEventListener('click', () => { const again = owner === b; close(); if (!again) open(b); });
      b.addEventListener('blur', close);
      b.addEventListener('keydown', (e) => {
        const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
        if (owner !== b) { if (step) { e.preventDefault(); open(b); } return; }
        if (step) mark(at + step); else if (e.key === 'Home') mark(0); else if (e.key === 'End') mark(now.length - 1);
        else if (e.key === 'Enter' || e.key === ' ') pick(at); else if (e.key === 'Escape') close(); else return;
        e.preventDefault();
      });
      show(b.dataset.list);
    });
    return { show };
  }

  // Карусель: боковая карточка выезжает в центр, на центральную нажимают, чтобы взять. Подпись под фото, а не на нём: на фото бывают свои слова
  function slider(box, { cards, take, label = 'Примеры' }) {
    const N = cards.length; let cur = 0, x0 = null, swiped = false;
    box.classList.add('t-car'); box.setAttribute('role', 'group'); box.setAttribute('aria-label', label);
    box.innerHTML = cards.map((c, i) => `<button type="button" data-i="${i}" aria-pressed="false">${c.pic}<b>${esc(c.title)}</b></button>`).join('');
    box.insertAdjacentHTML('afterend', `<div class="t-cap"></div><div class="t-dots">${cards.map((c, i) => `<button type="button" aria-label="Показать пример ${i + 1}: ${esc(c.title)}"></button>`).join('')}</div>`);
    const cap = box.nextElementSibling, dots = [...cap.nextElementSibling.children], all = [...box.children];
    const show = (i) => { cur = (i + N) % N;
      all.forEach((b, j) => { let d = (j - cur + N) % N; if (d > N / 2) d -= N; b.dataset.pos = d; b.tabIndex = Math.abs(d) > 2 ? -1 : 0; b.setAttribute('aria-label', `${d ? 'Показать' : 'Взять'} пример «${cards[j].title}»`); });
      dots.forEach((b, j) => b.toggleAttribute('aria-current', j === cur));
      cap.innerHTML = `<b>${esc(cards[cur].title)}</b><small>${esc(cards[cur].note)}</small>`; };
    dots.forEach((b, i) => { b.onclick = () => show(i); });
    // Листать можно пальцем и мышью: сдвиг больше 40 px – следующая карточка, а не нажатие
    box.addEventListener('pointerdown', (e) => { x0 = e.clientX; swiped = false; });
    addEventListener('pointerup', (e) => { if (x0 === null) return; const d = e.clientX - x0; x0 = null; if (Math.abs(d) > 40) { swiped = true; show(cur + (d < 0 ? 1 : -1)); } });
    addEventListener('pointercancel', () => { x0 = null; });
    box.onclick = (e) => { const b = e.target.closest('button'); if (!b || swiped) return; if (+b.dataset.i !== cur) show(+b.dataset.i); else take(cur); };
    show(0);
    return { show, mark: (n) => { all.forEach((b, i) => b.setAttribute('aria-pressed', i === n)); if (n >= 0 && n < N) show(n); } };
  }
  return { esc, input, select, prompt, lists, slider };
})();
