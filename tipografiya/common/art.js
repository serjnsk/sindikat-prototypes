// Рисунки макета: SVG собирается из настроек, нейросеть не вызывается.
// ART.flat(s) – этикетка, ART.scene(s) – она же на упаковке. Стиль «Черновик» – лист без рисунка. Остальные форматы – formats.js.
const ART = (() => {
  const SANS = 'Manrope, Arial, sans-serif', WIDE = 'Unbounded, Arial, sans-serif', SERIF = 'Georgia, "Times New Roman", serif';
  // light – бумага, ink – текст, a и b – краски, dark – тёмная бумага, on – текст поверх краски a
  const PAL = {
    'Тёплые': { light: '#fff4dc', ink: '#3b2208', a: '#e08a00', b: '#ffc84a', dark: '#2a1807', on: '#3b2208' },
    'Ягодные': { light: '#fff0ec', ink: '#4a0d1c', a: '#cf2440', b: '#ffa79f', dark: '#35091a', on: '#fff0ec' },
    'Зелёные': { light: '#f2f5e4', ink: '#1d3418', a: '#47803a', b: '#b9d483', dark: '#12271a', on: '#f2f5e4' },
    'Синие': { light: '#eaf3fb', ink: '#0f2a47', a: '#1f67b0', b: '#93cbf0', dark: '#0b1d33', on: '#eaf3fb' },
    'Сиреневые': { light: '#f5effb', ink: '#2f1d4d', a: '#7654b8', b: '#cdb7f0', dark: '#1f1433', on: '#f5effb' },
    'Кофейные': { light: '#f6ece0', ink: '#2e1a10', a: '#85502d', b: '#dcae80', dark: '#22130c', on: '#f6ece0' },
    'Чёрно-белые': { light: '#ffffff', ink: '#111111', a: '#222222', b: '#cfcfcf', dark: '#0d0d0d', on: '#ffffff', metal: '#e6e6e6' },
  };
  // Товар: своя палитра, рисунок, упаковка и цвет содержимого
  const GOODS = {
    'Мёд': ['Тёплые', 'honey', 'jar', '#e79a16', '#4fd6e8'], 'Варенье': ['Ягодные', 'berry', 'jar', '#a3162e', '#ffc6d0'], 'Соус': ['Ягодные', 'chili', 'jar', '#c23a17', '#ffdc7a'],
    'Кофе': ['Кофейные', 'bean', 'pouch', '#3a2a22', '#f0cfa0'], 'Чай': ['Зелёные', 'leaf', 'pouch', '#dfe3cf', '#1d7a55'], 'Выпечка': ['Тёплые', 'wheat', 'pouch', '#caa06c', '#3c4fa8'],
    'Лимонад': ['Тёплые', 'lemon', 'bottle', '#f3cf52', '#7a5cf0'], 'Свеча': ['Сиреневые', 'flame', 'glass', '#efe6da', '#b0446a'], 'Мыло': ['Сиреневые', 'lavender', 'box', '#d9cfe6', '#4b3590'],
    'Крем': ['Зелёные', 'drop', 'jar', '#eef0ea', '#0f8f87'], 'Подарок': ['Синие', 'snow', 'box', '#1c4a78', '#ffb39c'], 'Другое': ['Синие', 'star', 'box', '#c9d3dc', '#e0533d'],
  };
  // Темы остальных форматов: палитра и рисунок
  const TOPICS = {
    'Кофейня': ['Кофейные', 'bean'], 'Пекарня': ['Тёплые', 'wheat'], 'Спа и массаж': ['Зелёные', 'drop'], 'Салон красоты': ['Сиреневые', 'lavender'], 'Распродажа': ['Ягодные', 'star'], 'Чайная': ['Зелёные', 'leaf'],
    'День рождения': ['Ягодные', 'flame'], 'Новый год': ['Синие', 'snow'], '8 Марта': ['Сиреневые', 'lavender'], 'Просто так': ['Ягодные', 'berry'],
    'Ученику': ['Синие', 'star'], 'Сотруднику': ['Зелёные', 'leaf'], 'Победителю': ['Тёплые', 'star'],
  };
  // Тему и товар пишут своими словами. Макет узнаёт их по корню слова, незнакомому даёт нейтральный рисунок. На сайте этим займётся нейросеть
  const box = (pal, art, pack = 'box', color = '#c9d3dc', back = '#e0533d') => [pal, art, pack, color, back];
  const ROOTS = [
    ['шампун|гел[ья]|бальзам|лосьон|тоник|дух[иа]|парфюм|пен[аы]', box('Зелёные', 'drop', 'bottle', '#dfe6d2', '#0f8f87')], ['мыл', GOODS['Мыло']], ['свеч', GOODS['Свеча']], ['крем|скраб|маск|сыворотк|маз[ьи]|космет', GOODS['Крем']],
    ['спа|массаж|бан[яию]|сауна', TOPICS['Спа и массаж']], ['салон|маникюр|парикмах|барбер|цвет|букет|свадьб|8 март|мам[аеы]', TOPICS['Салон красоты']],
    ['м[её]д(ов[а-я]*)?(?![а-яё])|пасек|прополис', GOODS['Мёд']], ['варень|джем|повидл|сироп|конфитюр|ягод|клубник|малин|вишн|компот|любов|валентин', GOODS['Варенье']],
    ['кофе|какао|шоколад|конфет', GOODS['Кофе']], ['ча[йяе]|трав|огур|солен|овощ|зелен', GOODS['Чай']], ['соус|кетчуп|аджик|горчиц|перец|перц|специ|приправ|хрен|шашлык', GOODS['Соус']],
    ['хлеб|выпеч|пекар|печень|пряник|торт|пиро[гж]|бул[кочн]|круп|мук[аи]|каш|гранол|мюсли|орех|корм|кафе|столов', GOODS['Выпечка']], ['масл', box('Тёплые', 'drop', 'bottle', '#e3b23c', '#2f6b3a')],
    ['лимон|сок|морс|напит|квас|пив|вин[оа]|сидр', GOODS['Лимонад']], ['вод[аыу]|молок|кефир|йогурт', box('Синие', 'drop', 'bottle', '#cfe4f3', '#1c55a8')],
    ['нов(ый|ым|ого) год|новогод|рождеств|зим', GOODS['Подарок']], ['день рожд|юбиле', TOPICS['День рождения']], ['распрод|скид|акци', TOPICS['Распродажа']], ['побед|чемпион|тренер', TOPICS['Победителю']],
  ].map(([re, t]) => [new RegExp(`(^|[^а-яё])(${re})`), t]);
  const kind = (w) => { const t = String(w || '').trim(), q = t.toLowerCase(), [a, b, c = 'box', d = '#c9d3dc', e = '#e0533d'] = GOODS[t] || TOPICS[t] || (ROOTS.find(([re]) => re.test(q)) || [])[1] || GOODS['Другое']; return [a, b, c, d, e]; };
  const SHAPES = ['Прямоугольная', 'Арка', 'Круглая', 'Овальная'];
  // Лист любых пропорций: площадь рисунка одна и та же, поэтому рамки и шрифты не зависят от размера в миллиметрах
  const size = (s) => { const q = s.shape === 'Круглая' ? 1 : s.w / s.h, W = Math.sqrt(86e4 * q); return [Math.round(W), Math.round(W / q)]; };
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const ctx = document.createElement('canvas').getContext('2d');
  const wide = (t, font, weight, ls = 0) => { ctx.font = `${weight} 100px ${font}`; return ctx.measureText(t).width / 100 + ls * t.length; };
  const text = (t, x, y, size, o) => `<text x="${x}" y="${y}" font-family='${o.font}' font-size="${size.toFixed(1)}" font-weight="${o.weight || 700}"${o.italic ? ' font-style="italic"' : ''} fill="${o.fill}" text-anchor="${o.anchor || 'middle'}"${o.ls ? ` letter-spacing="${(o.ls * size).toFixed(1)}"` : ''}>${esc(t)}</text>`;
  const line = (t, x, y, size, w, o) => (t ? text(t, x, y, Math.min(size, w / wide(t, o.font, o.weight || 700, o.ls)), o) : '');
  // Название: пробуем одну, две и три строки, берём вариант с самым крупным шрифтом
  function name(t, x, y, w, h, o) {
    if (!t) return '';
    const words = t.split(/\s+/), lh = 1.08; let best = null;
    const cuts = (from, n) => (n === 1 ? [[words.slice(from).join(' ')]] : words.slice(from + 1).flatMap((_, i) => cuts(from + i + 1, n - 1).map((r) => [words.slice(from, from + i + 1).join(' '), ...r])));
    for (let n = 1; n <= Math.min(3, words.length); n++) for (const rows of cuts(0, n)) {
      const size = Math.min(h / (n * lh), w / Math.max(...rows.map((r) => wide(r, o.font, o.weight || 700, o.ls))), o.max || 999);
      if (!best || size > best.size) best = { size, rows };
    }
    const { size, rows } = best, top = y + (h - rows.length * size * lh) / 2;
    return rows.map((r, i) => text(r, x, (top + size * (.86 + i * lh)).toFixed(1), size, o)).join('');
  }
  const leafP = 'M0 0C-34-30-30-84 0-120C30-84 34-30 0 0Z';
  const turn = (n, f) => Array.from({ length: n }, (_, i) => f((360 / n) * i, i)).join('');
  // Рисунки в квадрате 200×200 вокруг нуля: a – основная краска, b – вторая, c – детали
  const MOTIF = {
    honey: (a, b, c) => { const h = (x, y, f) => `<path transform="translate(${x} ${y})" d="M0-43 37.5-21.5V21.5L0 43-37.5 21.5V-21.5Z" fill="${f}" stroke="${a}" stroke-width="7" stroke-linejoin="round"/>`; return h(-39, -48, b) + h(39, -48, a) + h(0, 19, b) + `<path d="M0 66C16 84 15 100 0 100S-16 84 0 66Z" fill="${a}"/><path d="M26-58 39-66" stroke="${c}" stroke-width="7" stroke-linecap="round"/>`; },
    berry: (a, b, c) => `<path d="M0 96C-62 56-82 2-66-28C-50-54-18-50 0-38C18-50 50-54 66-28C82 2 62 56 0 96Z" fill="${a}"/>${[[-34, -6], [0, 0], [34, -6], [-20, 28], [20, 28], [0, 58]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="4.5" ry="8" fill="${c}"/>`).join('')}<g transform="translate(0 -40)">${[-78, -40, 0, 40, 78].map((r) => `<path d="${leafP}" transform="rotate(${r}) scale(.42 .46)" fill="${b}" stroke="${c}" stroke-width="7"/>`).join('')}</g>`,
    bean: (a, b, c) => { const n = (x, y, r, f) => `<g transform="translate(${x} ${y}) rotate(${r})"><ellipse rx="42" ry="62" fill="${f}"/><path d="M0-60C-26-22 26 22 0 60" fill="none" stroke="${c}" stroke-width="8"/></g>`; return n(40, -26, 32, b) + n(-32, 24, -28, a); },
    leaf: (a, b, c) => `<g transform="translate(0 78)">${[[-52, b, .95], [52, b, .95], [0, a, 1.38]].map(([r, f, s]) => `<g transform="rotate(${r}) scale(${s})"><path d="${leafP}" fill="${f}"/><path d="M0-8V-98M0-40-14-58M0-40 14-58M0-64-12-80M0-64 12-80" stroke="${c}" stroke-width="3.5" fill="none" stroke-linecap="round"/></g>`).join('')}</g>`,
    chili: (a, b, c) => `<path d="M-56-48C-24-78 22-62 28-20C34 28 62 54 92 60C44 94-22 74-48 22C-60-4-68-30-56-48Z" fill="${a}"/><path d="M-46-56C-58-72-52-88-34-96" fill="none" stroke="${b}" stroke-width="14" stroke-linecap="round"/><path d="M-36-24C-34 8-14 36 12 48" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round"/>`,
    wheat: (a, b) => `<path d="M0 98V-60" stroke="${a}" stroke-width="7" stroke-linecap="round"/><ellipse cy="-78" rx="12" ry="22" fill="${a}"/>${[-46, -14, 18, 50].map((y, i) => [-1, 1].map((s) => `<ellipse transform="translate(${s * 24} ${y}) rotate(${s * 34})" rx="12" ry="25" fill="${i % 2 ? a : b}"/>`).join('')).join('')}`,
    lemon: (a, b, c) => `<circle r="88" fill="${a}"/><circle r="75" fill="${c}"/>${turn(8, (r) => `<path transform="rotate(${r})" d="M0-10 22-58Q0-76-22-58Z" fill="${b}"/>`)}`,
    flame: (a, b, c) => `<rect x="-46" y="8" width="92" height="88" rx="12" fill="${a}"/><path d="M0 10V-14" stroke="${a}" stroke-width="6"/><path d="M0-98C38-54 32-14 0-10C-32-14-38-54 0-98Z" fill="${b}"/><path d="M0-58C17-36 14-18 0-16C-14-18-17-36 0-58Z" fill="${c}"/>`,
    lavender: (a, b) => [[-34, -16, b], [34, 16, b], [0, 0, a]].map(([x, r, f]) => `<g transform="translate(${x * .35} 96) rotate(${r})"><path d="M0 0V-120" stroke="${a}" stroke-width="5" stroke-linecap="round"/>${[-84, -106, -128, -150].map((y, i) => `<ellipse transform="translate(-11 ${y}) rotate(-34)" rx="${11 - i}" ry="${16 - i}" fill="${f}"/><ellipse transform="translate(11 ${y}) rotate(34)" rx="${11 - i}" ry="${16 - i}" fill="${f}"/>`).join('')}<ellipse cy="-172" rx="8" ry="13" fill="${f}"/></g>`).join(''),
    drop: (a, b, c) => `<path d="M0-98C42-38 66-4 66 30A66 66 0 0 1-66 30C-66-4-42-38 0-98Z" fill="${a}"/><g transform="translate(-4 76) rotate(14) scale(.86)"><path d="${leafP}" fill="${b}"/><path d="M0-6V-92" stroke="${c}" stroke-width="5" stroke-linecap="round"/></g>`,
    snow: (a, b) => turn(6, (r) => `<path transform="rotate(${r})" d="M0 0V-92M0-40-22-62M0-40 22-62M0-66-15-82M0-66 15-82" stroke="${r % 120 ? b : a}" stroke-width="9" stroke-linecap="round" fill="none"/>`) + `<circle r="12" fill="${a}"/>`,
    star: (a, b, c) => turn(12, (r, i) => `<path transform="rotate(${r})" d="M-15-50 0-96 15-50Z" fill="${i % 2 ? b : a}"/>`) + `<circle r="46" fill="${a}"/><circle r="26" fill="${c}"/>`,
  };
  const arc = (W, H) => Math.min(W / 2, H * .55);
  const outline = (shape, W, H, i, attr) => ({
    'Круглая': `<circle cx="${W / 2}" cy="${H / 2}" r="${W / 2 - i}" ${attr}/>`,
    'Овальная': `<ellipse cx="${W / 2}" cy="${H / 2}" rx="${W / 2 - i}" ry="${H / 2 - i}" ${attr}/>`,
    'Арка': `<path d="M${i} ${H - i}V${arc(W, H)}A${W / 2 - i} ${arc(W, H) - i} 0 0 1 ${W - i} ${arc(W, H)}V${H - i}Z" stroke-linejoin="round" ${attr}/>`,
  }[shape] || `<rect x="${i}" y="${i}" width="${W - 2 * i}" height="${H - 2 * i}" rx="${Math.max(4, 30 - i / 2)}" ${attr}/>`);
  // Яркость и контраст двух цветов по WCAG
  const lum = (x) => [1, 3, 5].map((i) => parseInt(x.slice(i, i + 2), 16) / 255).reduce((n, v, i) => n + [.2126, .7152, .0722][i] * (v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4), 0);
  const contrast = (x, y) => { const [p, q] = [lum(x), lum(y)].sort((m, n) => n - m); return (p + .05) / (q + .05); };
  // Свой цвет: сам он не меняется, а бумага, текст и вторая краска подбираются к нему. Для светлого цвета бумага тёмная
  function own(hex) {
    const [R, G, B] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255), mx = Math.max(R, G, B), mn = Math.min(R, G, B), d = mx - mn, l = (mx + mn) / 2;
    const h = !d ? 0 : 60 * (mx === R ? ((G - B) / d + 6) % 6 : mx === G ? (B - R) / d + 2 : (R - G) / d + 4), sat = d ? d / (1 - Math.abs(2 * l - 1)) : 0;
    const tone = (L, S) => { const c = Math.min(sat, S), t = c * Math.min(L, 1 - L); return '#' + [0, 8, 4].map((n) => { const k = (n + h / 30) % 12; return Math.round(255 * (L - t * Math.max(-1, Math.min(k - 3, 9 - k, 1)))).toString(16).padStart(2, '0'); }).join(''); };
    const pale = tone(.95, .6), deep = tone(.11, .55), on = contrast(hex, pale) > contrast(hex, deep) ? pale : deep;
    return contrast(hex, pale) >= 3 ? { own: 1, light: pale, ink: tone(.14, .6), a: hex, b: tone(.8, .75), dark: deep, deep, on } : { own: 1, light: deep, ink: pale, a: hex, b: tone(.3, .5), dark: pale, deep, on };
  }
  const palette = (color, topic) => (/^#[0-9a-f]{6}$/i.test(color) ? own(color.toLowerCase()) : PAL[color] || PAL[topic]);
  // Краски по стилю. v – номер варианта: светлая, цветная или тёмная бумага
  const face = (s) => FONT[s.look || s.style];
  function paint(style, p, v) {
    if (style === 'Черновик') return { bg: p.light, ink: p.ink, a: p.a, b: p.b, c: p.light, disc: p.light };
    if (p.own && style === 'Крафт') { // одна краска на бумаге, где её видно
      const papers = ['#cda678', '#f1e7d3', '#2c2119'].filter((x) => contrast(p.a, x) >= 3), bg = papers[v % papers.length] || '#f1e7d3';
      return { bg, ink: contrast(p.a, bg) >= 4.5 ? p.a : bg === '#2c2119' ? '#e9d5b3' : '#38220f', a: p.a, b: bg === '#2c2119' ? '#a5855c' : '#7d5732', c: bg };
    }
    const gold = p.metal || '#d8b36a';
    if (p.own && style === 'Премиум' && !v) { // светлый цвет рисует вместо золота, тёмный становится фоном под золото
      if (contrast(p.a, p.deep) >= 4.5) return { bg: p.deep, ink: p.a, a: p.a, b: p.light === p.deep ? p.b : p.light, c: p.deep };
      if (contrast(gold, p.a) >= 4.5) return { bg: p.a, ink: gold, a: gold, b: '#b8924a', c: p.a };
    }
    const paper = [{ bg: p.light, ink: p.ink, a: p.a, b: p.b, c: p.light }, { bg: p.b, ink: p.ink, a: p.ink, b: p.light, c: p.b }, { bg: p.dark, ink: p.light, a: p.b, b: p.a, c: p.dark }][v];
    return {
      'Крафт': [{ bg: '#cda678', ink: '#38220f', a: '#38220f', b: '#7d5732', c: '#cda678' }, { bg: '#f1e7d3', ink: '#38220f', a: '#38220f', b: '#a98a63', c: '#f1e7d3' }, { bg: '#2c2119', ink: '#e9d5b3', a: '#e9d5b3', b: '#a5855c', c: '#2c2119' }][v],
      'Премиум': [{ bg: p.deep || p.dark, ink: gold, a: gold, b: '#8f7339', c: p.deep || p.dark }, { bg: p.light, ink: p.ink, a: p.ink, b: '#b8924a', c: p.light }, { bg: p.ink, ink: p.light, a: p.light, b: gold, c: p.ink }][v],
      'Яркий': [{ bg: p.a, ink: p.on, a: p.a, b: p.b, c: p.light, disc: p.light }, { bg: p.b, ink: p.ink, a: p.a, b: p.b, c: p.light, disc: p.light }, { bg: p.dark, ink: p.light, a: p.a, b: p.light, c: p.b, disc: p.own ? p.light : p.b }][v],
    }[style] || paper;
  }
  // Место под рисунок в черновике
  const blank = (x, y, d, col) => `<g transform="translate(${x} ${y})" stroke="${col}" stroke-width="${d / 70}" fill="none"><rect x="${-d / 2}" y="${-d / 2}" width="${d}" height="${d}" stroke-dasharray="${d / 22}"/><path d="M${-d / 2} ${-d / 2} ${d / 2} ${d / 2}M${d / 2} ${-d / 2} ${-d / 2} ${d / 2}" opacity=".45"/></g>`;
  const FONT = { 'Черновик': { font: SANS, weight: 800 }, 'Минимализм': { font: SANS, weight: 800 }, 'Крафт': { font: WIDE, weight: 800, up: 1 }, 'Ретро': { font: WIDE, weight: 800, up: 1 }, 'Ботаника': { font: SERIF, weight: 700, italic: 1 }, 'Премиум': { font: SERIF, weight: 400, up: 1, ls: .08 }, 'Яркий': { font: WIDE, weight: 800 } };
  // Часть листа, которую можно двигать. s.pos – сдвиги по ключам полей, в долях ширины и высоты листа
  const part = (s, k, W, H, body) => { const p = s.pos && s.pos[k]; return !body ? '' : `<g data-k="${k}">${p ? `<g transform="translate(${(p[0] * W).toFixed(1)} ${(p[1] * H).toFixed(1)})">${body}</g>` : body}</g>`; };
  let uid = 0;
  function flat(s, box = '') {
    const good = kind(s.what), pal = palette(s.color, good[0]), v = (s.variant || 0) % 3, c = paint(s.style, pal, v);
    const [W, H] = size(s), id = 'e' + (++uid), side = s.shape === 'Прямоугольная' && W > H * 1.25, soft = s.shape === 'Круглая' || s.shape === 'Овальная';
    const title = s.name || '', sub = s.sub, st = s.look || s.style, go = (s.pos && s.pos.pic) || [0, 0];
    // Поле текста: у круга и овала уже, у широкой этикетки справа от рисунка
    const d = Math.min(H * .44, W * .3), sx = Math.min(W * .25, H * .54), tx = sx + d * .67 + W * .04; // широкая: рисунок слева, текст справа
    const B = side ? [tx, H * .1375, W * .93 - tx, H * .725] : soft ? [W * .19, H * .12, W * .62, H * .76] : s.shape === 'Арка' ? [W * .125, H * .15, W * .75, H * .75] : [W * .115, H * .1, W * .77, H * .8];
    const [x, y, w, h] = B, cx = x + w / 2, mx = (side ? sx : cx) + go[0] * W, my = (side ? H / 2 : y + h * .3) + go[1] * H, ms = side ? d / 200 : Math.min(h * .36, w * .8) / 200;
    const at = side ? { brand: .06, n: [.17, .5], sub: .8, w: .97 } : { brand: .05, n: [.53, .27], sub: .885, w: .985 };
    const wreath = soft && st === 'Ботаника', ends = wreath ? .54 : soft ? .72 : 1, motif = (k = 1) => s.style === 'Черновик' ? blank(mx, my, 176 * ms, c.a) : `<g transform="translate(${mx} ${my}) scale(${(ms * k).toFixed(3)})">${MOTIF[good[1]](c.a, c.b, c.c)}</g>`;
    const T = face(s);
    let under = '', nameFill = c.ink, frame = '', brandFill = c.ink;
    if (s.style === 'Черновик') frame = outline(s.shape, W, H, 28, `fill="none" stroke="#53cfe0" stroke-width="3" stroke-dasharray="12 10"`);
    else if (s.style === 'Минимализм') {
      under = side ? `<rect width="${tx - W * .03}" height="${H}" fill="${v ? c.a : pal.b}" opacity="${v ? .16 : .55}"/>` : `<rect width="${W}" height="${y + h * .505}" fill="${v ? c.a : pal.b}" opacity="${v ? .16 : .55}"/>`;
    } else if (s.style === 'Крафт') {
      let n = 7; const r = () => (n = (n * 16807) % 2147483647) / 2147483647;
      under = Array.from({ length: 90 }, () => `<ellipse cx="${(r() * W).toFixed()}" cy="${(r() * H).toFixed()}" rx="${(1 + r() * 5).toFixed(1)}" ry="1.2" transform="rotate(${(r() * 40 - 20).toFixed()})" fill="${c.ink}" opacity=".16"/>`).join('');
      frame = outline(s.shape, W, H, 30, `fill="none" stroke="${c.ink}" stroke-width="7"`) + outline(s.shape, W, H, 46, `fill="none" stroke="${c.ink}" stroke-width="3" stroke-dasharray="2 11" stroke-linecap="round"`);
    } else if (s.style === 'Ретро') {
      under = `<g transform="translate(${mx} ${my})" opacity=".42">${turn(18, (r) => `<path transform="rotate(${r})" d="M0 0-125-1400H125Z" fill="${c.b}"/>`)}</g><circle cx="${mx}" cy="${my}" r="${124 * ms}" fill="${c.bg}"/>`;
      const ry = y + h * at.n[0] - h * .015 + (s.pos && s.pos.name ? s.pos.name[1] * H : 0), rh = h * at.n[1] + h * .03;
      under += `<rect x="${side ? tx - W * .03 : 0}" y="${ry}" width="${W}" height="${rh}" fill="${c.a}"/>`; nameFill = [c.bg, c.ink].find((x) => contrast(x, c.a) >= 3) || (contrast("#ffffff", c.a) > contrast("#1b1b1f", c.a) ? "#ffffff" : "#1b1b1f");
      frame = outline(s.shape, W, H, 13, `fill="none" stroke="${c.a}" stroke-width="26"`) + outline(s.shape, W, H, 38, `fill="none" stroke="${c.a}" stroke-width="4"`);
    } else if (s.style === 'Ботаника') {
      const sprig = (X, Y, r, k) => `<g transform="translate(${X} ${Y}) rotate(${r}) scale(${k})"><path d="M0 0C20-90-10-180 10-270" fill="none" stroke="${c.a}" stroke-width="6"/>${[0, 1, 2, 3, 4].map((i) => [-1, 1].map((d) => `<path transform="translate(6 ${-30 - i * 50}) rotate(${d * 58}) scale(${.72 - i * .07})" d="${leafP}" fill="${(i + (d > 0)) % 2 ? c.a : c.b}"/>`).join('')).join('')}<path transform="translate(10 -262) scale(.45)" d="${leafP}" fill="${c.a}"/></g>`;
      if (soft) { const rx = W / 2 - 62, ry = H / 2 - 62; under = turn(40, (r, i) => { const t = r * Math.PI / 180; return `<path transform="translate(${(W / 2 + rx * Math.sin(t)).toFixed(1)} ${(H / 2 - ry * Math.cos(t)).toFixed(1)}) rotate(${(r + (i % 2 ? 62 : 118)).toFixed()}) scale(.62)" d="${leafP}" fill="${i % 2 ? c.a : c.b}"/>`; }); }
      else { const k = Math.min(.95, W / 941, H / 842); under = sprig(-6, H + 6, 24, k) + sprig(W + 6, H + 6, -24, k) + (s.shape === 'Арка' ? '' : sprig(-6, -6, 156, k) + sprig(W + 6, -6, -156, k)); }
    } else if (s.style === 'Премиум') {
      frame = outline(s.shape, W, H, 32, `fill="none" stroke="${c.b}" stroke-width="3"`) + outline(s.shape, W, H, 44, `fill="none" stroke="${c.a}" stroke-width="7"`);
    } else {
      under = `<circle cx="${mx}" cy="${my}" r="${134 * ms}" fill="${c.disc}"/>` + [[.08, .14, 26], [.93, .2, 40], [.05, .56, 38], [.95, .6, 22], [.12, .93, 44], [.9, .92, 30]].map(([X, Y, r]) => `<circle cx="${X * W}" cy="${Y * H}" r="${r}" fill="${c.b}" opacity="${v === 1 ? 0 : .75}"/>`).join('');
    }
    // Уголки ботаники занимают низ, поэтому нижние строки уже
    const low = st === 'Ботаника' && !soft ? .56 : ends, bs = h * (side ? .062 : .047);
    const cap = (t) => (T.up ? t.toUpperCase() : t), small = { font: T.font === WIDE ? SANS : T.font, weight: 700, fill: brandFill };
    const top = s.logo ? `<image href="${s.logo}" x="${cx - w * .25}" y="${y - h * .03}" width="${w * .5}" height="${h * .1}" preserveAspectRatio="xMidYMid meet"/>` : line(s.brand ? s.brand.toUpperCase() : '', cx, y + h * (at.brand + (wreath ? .035 : 0)), bs, w * (st === 'Ботаника' && !soft ? .62 : ends), { ...small, ls: .1 });
    const n = name(cap(title), cx, y + h * at.n[0], w, h * at.n[1], { ...T, fill: nameFill, max: h * .2 });
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" ${box} role="img" aria-label="${esc(`Этикетка «${title || s.what}»`)}"><defs><clipPath id="${id}">${outline(s.shape, W, H, 0, '')}</clipPath></defs><g clip-path="url(#${id})"><rect width="${W}" height="${H}" fill="${c.bg}"/>${under}${frame}${s.bare ? '' : `<g data-k="pic">${motif(s.style === 'Минимализм' ? .92 : s.style === 'Яркий' ? .98 : 1)}</g>`}${part(s, 'brand', W, H, top)}${part(s, 'name', W, H, n)}${part(s, 'sub', W, H, line(sub, cx, y + h * at.sub, bs * 1.12, w * (low < 1 ? low + .08 : 1), { ...small, weight: 600 }))}${part(s, 'weight', W, H, line(s.weight, cx, y + h * at.w, bs * 1.12, w * low, { ...small, weight: 800 }))}</g></svg>`;
  }
  // Упаковка: рисунок и место под этикетку [ширина, высота, середина по вертикали]
  const PACK = {
    jar: (f) => [[404, 440, 560], `<rect x="246" y="150" width="308" height="104" rx="20" fill="#2c2f36"/><path d="M246 214H554M246 230H554" stroke="#ffffff22" stroke-width="3"/><path d="M262 254H538V274C588 288 616 316 616 368V764C616 818 584 846 532 846H268C216 846 184 818 184 764V368C184 316 212 288 262 274Z" fill="${f}"/>`],
    pouch: (f) => [[376, 480, 552], `<path d="M206 150H594L622 838C622 852 612 860 598 860H202C188 860 178 852 178 838Z" fill="${f}"/><path d="M204 206H596" stroke="#00000033" stroke-width="5"/><path d="M206 150H594L596 206H204Z" fill="#ffffff1f"/>`],
    bottle: (f) => [[268, 360, 640], `<rect x="352" y="70" width="96" height="60" rx="12" fill="#2c2f36"/><path d="M360 130H440V260C440 330 540 350 540 440V812C540 844 522 862 490 862H310C278 862 260 844 260 812V440C260 350 360 330 360 260Z" fill="${f}"/>`],
    glass: (f) => [[362, 420, 592], `<path d="M400 128C432 176 426 214 400 222C374 214 368 176 400 128Z" fill="#ffbe4d"/><path d="M400 164C412 188 410 208 400 212C390 208 388 188 400 164Z" fill="#fff4cf"/><path d="M400 218V262" stroke="#4a3a2c" stroke-width="6"/><rect x="204" y="254" width="392" height="606" rx="44" fill="${f}"/><rect x="204" y="254" width="392" height="60" rx="30" fill="#ffffff66"/>`],
    box: (f) => [[404, 450, 590], `<rect x="172" y="270" width="456" height="590" rx="14" fill="${f}"/><rect x="156" y="226" width="488" height="96" rx="12" fill="${f}"/><path d="M156 322H644" stroke="#00000038" stroke-width="8"/><rect x="156" y="226" width="488" height="96" rx="12" fill="#ffffff1c"/>`],
  };
  function scene(s) {
    const good = kind(s.what), id = 'p' + (++uid), [[bw, bh, by], pack] = PACK[good[2]](good[3]), [W, H] = size(s), k = Math.min(bw / W, bh / H), w = W * k, h = H * k;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1000" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${esc(`Этикетка «${s.name || s.what}» на упаковке`)}"><defs><radialGradient id="${id}b" cx=".5" cy=".46" r=".62"><stop stop-color="#fff" stop-opacity=".38"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><linearGradient id="${id}s"><stop stop-opacity=".42"/><stop offset=".2" stop-opacity="0"/><stop offset=".34" stop-color="#fff" stop-opacity=".2"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset=".78" stop-opacity=".04"/><stop offset="1" stop-opacity=".46"/></linearGradient><radialGradient id="${id}f"><stop stop-opacity=".5"/><stop offset="1" stop-opacity="0"/></radialGradient><clipPath id="${id}c">${pack.replace(/ fill="[^"]*"/g, '')}</clipPath></defs><rect width="800" height="1000" fill="${good[4]}"/><rect width="800" height="1000" fill="url(#${id}b)"/><rect y="742" width="800" height="258" fill="#000" opacity=".13"/><g transform="translate(40 -14) scale(.9)"><ellipse cx="400" cy="862" rx="330" ry="46" fill="url(#${id}f)"/>${pack}${flat(s, `x="${400 - w / 2}" y="${by - h / 2}" width="${w}" height="${h}"`)}<rect x="140" y="60" width="520" height="810" clip-path="url(#${id}c)" fill="url(#${id}s)"/></g></svg>`;
  }
  return { flat, scene, size, goods: Object.keys(GOODS).filter((k) => k !== 'Другое'), colors: Object.keys(PAL), shapes: SHAPES, PAL, palette, contrast, MOTIF, FONT, face, SANS, topic: kind, paint, blank, part, text, line, name, wide, turn, esc };
})();
