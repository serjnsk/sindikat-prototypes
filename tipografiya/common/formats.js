// Остальные форматы кластера: баннер, буклет, открытка, грамота, прайс-лист. Краски, шрифты и стили те же, что у этикеток.
const FORMATS = (() => {
  const { MOTIF, SANS, line, name, text, wide, turn } = ART;
  const base = (s, W, H) => { const t = ART.topic(s.what), c = ART.paint(s.style, ART.palette(s.color, t[0]), (s.variant || 0) % 3), F = ART.face(s); return { t, c, F, W, H, g: (k, body) => ART.part(s, k, W, H, body), up: (x) => (F.up ? x.toUpperCase() : x), small: { font: F.font === SANS || !/Georgia/.test(F.font) ? SANS : F.font, weight: 600, fill: c.ink } }; };
  // Рисунок и украшение стиля вокруг него
  const pic = (s, b, x, y, d) => {
    if (s.bare) return '';
    if (s.pos && s.pos.pic) { x += s.pos.pic[0] * b.W; y += s.pos.pic[1] * b.H; }
    if (s.style === 'Черновик') return `<g data-k="pic">${ART.blank(x, y, d, b.c.a)}</g>`;
    const under = s.style === 'Ретро' ? `<g transform="translate(${x} ${y})" opacity=".4">${turn(18, (r) => `<path transform="rotate(${r})" d="M0 0-200-2200H200Z" fill="${b.c.b}"/>`)}</g><circle cx="${x}" cy="${y}" r="${d * .62}" fill="${b.c.bg}"/>`
      : s.style === 'Яркий' ? `<circle cx="${x}" cy="${y}" r="${d * .66}" fill="${b.c.disc}"/>` : s.style === 'Минимализм' ? `<circle cx="${x}" cy="${y}" r="${d * .72}" fill="${b.c.b}" opacity=".5"/>` : '';
    return `${under}<g data-k="pic"><g transform="translate(${x} ${y}) scale(${d / 200})">${MOTIF[b.t[1]](b.c.a, b.c.b, s.style === 'Минимализм' ? b.c.bg : b.c.c)}</g></g>`;
  };
  const edge = (s, c, W, H) => { const r = (i, w, col, d = '') => `<rect x="${i}" y="${i}" width="${W - 2 * i}" height="${H - 2 * i}" fill="none" stroke="${col}" stroke-width="${w}" ${d}/>`; return { 'Черновик': r(28, 3, '#53cfe0', 'stroke-dasharray="12 10"'), 'Премиум': r(34, 3, c.b) + r(48, 6, c.a), 'Крафт': r(32, 6, c.ink) + r(48, 3, c.ink, 'stroke-dasharray="2 11" stroke-linecap="round"'), 'Ретро': r(12, 24, c.a) + r(36, 4, c.a) }[s.style] || ''; };
  const wrap = (t, W, H, box, c, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" ${box} role="img" aria-label="${ART.esc(t)}"><defs></defs><rect width="${W}" height="${H}" fill="${c.bg}"/><svg width="${W}" height="${H}">${body}</svg></svg>`;
  // Абзац: переносит по словам. Не влезло в отведённые строки – уменьшает шрифт, слова не выбрасывает
  const para = (t, x, y, size, w, o, max = 6) => {
    for (let k = size; ; k *= .94) {
      const rows = [''];
      t.split(/\s+/).forEach((q) => { const last = rows.at(-1), next = last ? last + ' ' + q : q; if (last && wide(next, o.font, o.weight, 0) * k > w) rows.push(q); else rows[rows.length - 1] = next; });
      if ((rows.length - 1) * k <= (max - 1) * size || k < size * .4) return rows.map((r, i) => line(r, x, y + i * k * 1.45, k, w, o)).join('');
    }
  };
  const btn = (t, x, y, h, c, o, room, mid) => { if (!t) return ''; const l = wide(t, o.font, 800) * .4 + 1, h0 = h; h = Math.min(h, room / l); y += (h0 - h) / 2; const w = l * h; return `<rect x="${mid ? x - w / 2 : x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="${c.ink}"/>${text(t, mid ? x : x + w / 2, y + h * .64, h * .4, { ...o, weight: 800, fill: c.bg })}`; };
  const L = { anchor: 'start' };

  function banner(s, box = '') {
    const [W, H] = SIZE.banner(s), b = base(s, W, H), { c, F, up, small } = b; let q;
    if (W > H * 1.3) { const x = W * .06, w = W * .5; q = pic(s, b, W * .79, H * .5, Math.min(H * .62, W * .26)) + b.g('name', name(up(s.name || ''), x, H * .13, w, H * .4, { ...F, ...L, fill: c.ink, max: H * .24 })) + b.g('sub', line(s.sub, x, H * .64, H * .062, w, { ...small, ...L })) + b.g('price', line(s.price, x, H * .855, H * .15, W * .24, { ...F, ...L, fill: c.ink })) + b.g('cta', btn(s.cta, W * .33, H * .745, H * .13, c, small, W * .3)); }
    else { const m = W / 2, w = W * .8, U = Math.min(W, H); q = pic(s, b, m, H * .3, Math.min(W * .42, H * .32)) + b.g('name', name(up(s.name || ''), m, H * .52, w, H * .18, { ...F, fill: c.ink, max: U * .14 })) + b.g('sub', line(s.sub, m, H * .75, U * .042, w, small)) + b.g('price', line(s.price, m, H * .835, U * .085, w, { ...F, fill: c.ink })) + b.g('cta', btn(s.cta, m, H * .87, U * .075, c, small, w, true)); }
    return wrap(`Баннер «${s.name}»`, W, H, box, c, q + edge(s, c, W, H));
  }
  function booklet(s, box = '') {
    const [W, H] = SIZE.booklet(s), P = W / 3, u = Math.min(P / 495, H / 1050), Y = (v) => H * v / 1050, M = 60 * u, w = P - 2 * M, b = base(s, W, H), { c, F, up, small } = b, soft = c.b;
    const parts = (s.list || '').split('\n').filter((r) => r.trim()).slice(0, 8), step = Math.min(215, 860 / parts.length), z = u * step / 215;
    const inner = parts.map((r, i) => { const [h, ...d] = r.split(':'), y = Y(160 + i * step) + 30 * z; return line(h.trim(), M, y, 44 * z, w, { ...small, ...L, weight: 800 }) + (d.length ? para(d.join(':').trim(), M, y + 54 * z, 31 * z, w, { ...small, ...L }, 3) : `<path d="M${M} ${y + 42 * z}h${w * .8}M${M} ${y + 78 * z}h${w * .64}" stroke="${c.a}" stroke-width="${8 * z}" opacity=".35"/>`); }).join('');
    return wrap(`Буклет «${s.name}»`, W, H, box, c, `<rect x="${P}" width="${P}" height="${H}" fill="${soft}" opacity="${s.style === 'Премиум' ? .16 : .45}"/>${b.g('list', inner)}${b.g('contacts', s.contacts ? line('Контакты', P * 1.5, Y(420), 44 * u, w, { ...small, weight: 800 }) + para(s.contacts || '', P * 1.5, Y(420) + 80 * u, 33 * u, w, small, 4) : '')}<svg x="${2 * P}" width="${P}" height="${H}">${pic(s, b, P / 2, Y(300), 260 * u)}${b.g('name', name(up(s.name || ''), P / 2, Y(520), P - 90 * u, Y(230), { ...F, fill: c.ink, max: 80 * u }))}${b.g('sub', para(s.sub || '', P / 2, Y(830), 34 * u, w, small, 3))}${edge(s, c, P, H)}</svg><path d="M${P} 0V${H}M${2 * P} 0V${H}" stroke="#53cfe0" stroke-width="3" stroke-dasharray="14 10"/>`);
  }
  function card(s, box = '') {
    const [W, H] = SIZE.card(s), b = base(s, W, H), { c, F, up, small } = b, flat = W > H * 1.2, m = flat ? W * .67 : W / 2, w = flat ? W * .5 : W * .74, sq = !flat && W > H * .85, y = H * (flat ? .2 : sq ? .37 : .5), k = Math.min(W, H * (flat ? 1 : sq ? 1 : .72)) * (sq ? .85 : 1);
    return wrap(`Открытка «${s.name}»`, W, H, box, c, `${pic(s, b, flat ? W * .23 : m, flat ? H * .5 : H * (sq ? .2 : .28), flat ? Math.min(H * .46, W * .3) : sq ? Math.min(W, H) * .26 : Math.min(W, H * .72) * .42)}${b.g('name', name(up(s.name || ''), m, y, w, k * .27, { ...F, fill: c.ink, max: k * .13 }))}${b.g('who', line(s.who, m, y + k * .355, k * .056, w, { ...small, weight: 800 }))}${b.g('sub', para(s.sub || '', m, y + k * .43, k * .04, w, small, 3))}${b.g('from', line(s.from, m, H - k * .1, k * .036, w, small))}${edge(s, c, W, H)}`);
  }
  function diploma(s, box = '') {
    const [W, H] = SIZE.card(s), b = base(s, W, H), { c, F, up, small } = b, m = W / 2, k = Math.min(W, H), Y = (v) => H * v;
    return wrap(`Грамота «${s.name}»`, W, H, box, c, `${pic(s, b, m, Y(.17), k * (W > H ? .19 : .22))}${b.g('title', line(up(s.title || ''), m, Y(.395), k * .115, W * .74, { ...F, fill: c.ink, ls: F.ls || 0 }))}${b.g('name', s.name ? line('награждается', m, Y(.46), k * .034, W * .6, small) + name(s.name || '', m, Y(.485), W * .76, H * .13, { ...F, ls: 0, fill: c.ink, max: k * .085 }) + `<path d="M${W * .2} ${Y(.635)}H${W * .8}" stroke="${c.a}" stroke-width="3"/>` : '')}${b.g('sub', para(s.sub || '', m, Y(.695), k * .036, W * .64, small, 3))}${b.g('from', line(s.from, W * .13, Y(.9), k * .03, W * .36, { ...small, ...L }))}${b.g('date', line(s.date, W * .87, Y(.9), k * .03, W * .3, { ...small, anchor: 'end' }))}${edge(s, c, W, H)}`);
  }
  function price(s, box = '') {
    const [W, H] = SIZE.price(s), side = W > H * 1.15, u = side ? Math.min(W / 1485, H / 1050) : Math.min(W / 1050, H / 1485), M = 110 * u, b = base(s, W, H), { c, F, up, small } = b;
    const rows = (s.list || '').split('\n').filter((r) => r.trim()).slice(0, 16), left = side ? W * .42 : M, right = W - M, from = side ? H * .17 : H * .337, step = Math.min(H * .1, H * (side ? .72 : .56) / rows.length), z = Math.min(36 * u, step * .5), w = right - left;
    const list = rows.map((r, i) => { const [, n, v] = r.match(/^(.*?)\s*[–—-]\s*([^–—-]*)$/) || [0, r, ''], y = from + i * step; return line(n, left, y, z, w * .68, { ...small, ...L }) + line(v, right, y, z * 1.05, w * .29, { ...small, anchor: 'end', weight: 800 }) + `<path d="M${left} ${y + step * .33}H${right}" stroke="${c.a}" stroke-width="2" opacity=".45"/>`; }).join('');
    const head = side ? `<svg width="${left - 40 * u}" height="${H}">${pic(s, b, M + 85 * u, H * .24, 170 * u)}</svg>${b.g('name', name(up(s.name || ''), M, H * .4, W * .27, H * .2, { ...F, ...L, fill: c.ink, max: 84 * u }))}${b.g('sub', line(s.sub, M, H * .67, 30 * u, W * .27, { ...small, ...L }))}${b.g('contacts', para(s.contacts || '', M, H * .84, 27 * u, W * .27, { ...small, ...L, weight: 700 }, 3))}`
      : `<svg width="${W}" height="${H * .276}">${pic(s, b, W - 200 * u, H * .145, 170 * u)}</svg>${b.g('name', name(up(s.name || ''), M, H * .08, W * .53, H * .115, { ...F, ...L, fill: c.ink, max: 92 * u }))}${b.g('sub', line(s.sub, M, H * .236, 32 * u, W * .53, { ...small, ...L }))}${b.g('contacts', line(s.contacts, M, H * .936, 30 * u, W - 2 * M, { ...small, ...L, weight: 700 }))}`;
    return wrap(`Прайс-лист «${s.name}»`, W, H, box, c, head + b.g('list', list) + edge(s, c, W, H));
  }
  // Холст рисунка для листа любых пропорций, площадь постоянная
  const fit = (area) => (s) => { const W = Math.sqrt(area * s.w / s.h); return [Math.round(W), Math.round(W * s.h / s.w)]; }, SIZE = { banner: fit(12e5), card: fit(156e4), booklet: fit(156e4), price: fit(156e4) };
  return { banner, booklet, card, diploma, price, SIZE };
})();
