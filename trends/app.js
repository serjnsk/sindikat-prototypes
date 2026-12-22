/* Прототип раздела «Тренды» Sindikat: каталог /trends/ и страницы /trends/<slug>/.
   Данные — заглушка; ролики — примеры трендов syntx, stiva и media.io (assets/stiva, assets/ext);
   в assets/trends — только заготовки «ваших фото». Генерация имитируется. */
const A = '/sindikat-prototypes/assets/trends/';
const COIN = '/sindikat-prototypes/assets/brand/coin.svg';
const LANDING = new Set(['bez-nazvaniia', 'bez-nazvaniia-1', 'bez-nazvaniia-2', 'bez-nazvaniia1', 'bez-nazvaniia2', 'bez-nazvaniia3', 'bez-nazvaniia4',
  'bez-nazvaniia5', 'bez-nazvaniia6', 'bez-nazvaniia7', 'bez-nazvaniia8', '18262', 'seedance-card-4s', 'kling-card-4s', 'google-veo-card-4s']);
const posterOf = (b) => A + b + (LANDING.has(b) ? '.poster.webp' : '.webp');
// У тренда могут быть свои файлы (src, posterSrc) — например, пример со stiva
const poster = (t) => t.posterSrc || (t.type === 'video' ? posterOf(t.media) : A + t.media + '.webp');
const video = (t) => t.src || A + t.media + '.mp4';

const CATS = ['Все', 'Новое', 'Новогоднее', 'Праздники', 'Кино', 'Танцы', 'Мультфильмы', 'Питомцы', 'Реализм', 'Для брендов'];

/* Герой — кого ИИ нашёл в ролике: kind — что пользователь загружает вместо него;
   img — готовый кадр героя, иначе p и z — где герой в кадре (для превью-вырезки); hint — кого заменяет. */
const T = [
  { id: 'zvenit-yanvarskaya-vyuga', title: 'Звенит январская вьюга', type: 'video', cat: 'Новогоднее', media: 'zvenit', src: '/sindikat-prototypes/assets/stiva/example.mp4', posterSrc: '/sindikat-prototypes/assets/stiva/poster.webp',
    ar: '9:16', arn: 9 / 16, cost: 56, model: 'WAN 3.0', dur: '14 с', res: '720p', audio: true,
    chars: [
      { nm: 'Барабанщик', kind: 'person', img: '/sindikat-prototypes/assets/stiva/green-character.webp', hint: 'В тёмных очках, с круглым барабаном' },
      { nm: 'Аккордеонист', kind: 'person', img: '/sindikat-prototypes/assets/stiva/red-character.webp', hint: 'С чёрным аккордеоном' },
    ] },
  { id: 'street-meetup', title: 'Уличная встреча', type: 'video', cat: 'Кино', media: 'street-meetup', src: '/sindikat-prototypes/assets/ext/street-meetup/video.mp4', posterSrc: '/sindikat-prototypes/assets/ext/street-meetup/poster.webp',
    ar: '4:3', arn: 4 / 3, cost: 60, model: 'Seedance 2.5 Pro', dur: '14 с', res: '720p', audio: true,
    chars: [
      { nm: 'Ведущий с камерой', kind: 'person', hint: 'Слева в кадре, весь ролик', img: '/sindikat-prototypes/assets/ext/street-meetup/frame-4.jpg', p: '22% 30%', z: '300%' },
      { nm: 'Старец', kind: 'person', hint: 'Справа от ведущего, с 3-й секунды', img: '/sindikat-prototypes/assets/ext/street-meetup/frame-4.jpg', p: '70% 34%', z: '300%' },
      { nm: 'Парень в очках', kind: 'person', hint: 'Справа с краю, с 5-й по 8-ю секунду', img: '/sindikat-prototypes/assets/ext/street-meetup/frame-6.8.jpg', p: '78% 34%', z: '330%' },
    ] },
  { id: 'moi-slezy', title: 'Мои слёзы', type: 'video', cat: 'Новое', media: 'moi-slezy', src: '/sindikat-prototypes/assets/ext/moi-slezy/video.mp4', posterSrc: '/sindikat-prototypes/assets/ext/moi-slezy/poster.webp',
    ar: '9:16', arn: 9 / 16, cost: 48, model: 'WAN 3.0 Prime', dur: '13 с', res: '480p', audio: true,
    chars: [
      { nm: 'Девушка справа', kind: 'person', hint: 'Ниже в кадре, появляется первой', img: '/sindikat-prototypes/assets/ext/moi-slezy/hero-1.webp', p: '50% 50%', z: 'cover' },
      { nm: 'Мужчина слева', kind: 'person', hint: 'Выше в кадре, появляется вторым', img: '/sindikat-prototypes/assets/ext/moi-slezy/hero-2.webp', p: '50% 50%', z: 'cover' },
    ] },
  { id: 'tri-metra-nad-urovnem-neba', title: 'Три метра над уровнем неба', type: 'video', cat: 'Кино', media: 'tri-metra-nad-urovnem-neba', src: '/sindikat-prototypes/assets/ext/tri-metra-nad-urovnem-neba/video.mp4', posterSrc: '/sindikat-prototypes/assets/ext/tri-metra-nad-urovnem-neba/poster.webp',
    ar: '9:16', arn: 9 / 16, cost: 56, model: 'WAN 3.0', dur: '15 с', res: '720p', audio: true,
    chars: [
      { nm: 'На балконе', kind: 'person', hint: 'Герой у перил', img: '/sindikat-prototypes/assets/ext/tri-metra-nad-urovnem-neba/hero-1.webp', p: '50% 50%', z: 'cover' },
      { nm: 'На танцполе', kind: 'person', hint: 'Герой под прожектором', img: '/sindikat-prototypes/assets/ext/tri-metra-nad-urovnem-neba/hero-2.webp', p: '50% 50%', z: 'cover' },
    ] },
  { id: 'console-out-window', title: 'Приставку — в окно', type: 'video', cat: 'Новое', media: 'console-out-window', src: '/sindikat-prototypes/assets/ext/console-out-window/video.mp4', posterSrc: '/sindikat-prototypes/assets/ext/console-out-window/poster.webp',
    ar: '9:16', arn: 9 / 16, cost: 52, model: 'WAN 3.0', dur: '14 с', res: '720p', audio: true,
    chars: [
      { nm: 'Девушка с приставкой', kind: 'person', hint: 'В центре, поднимает приставку', p: '57% 37%', z: '340%' },
      { nm: 'Парень', kind: 'person', hint: 'Слева от неё', p: '37% 39%', z: '340%' },
    ] },
  { id: 'no-rules', title: 'Без правил', type: 'video', cat: 'Танцы', media: 'no-rules', src: '/sindikat-prototypes/assets/ext/no-rules/video.mp4', posterSrc: '/sindikat-prototypes/assets/ext/no-rules/poster.webp',
    ar: '16:9', arn: 16 / 9, cost: 64, model: 'Seedance 2.5 Pro', dur: '22 с', res: '480p', audio: true,
    chars: [
      { nm: 'Парень в пуховике', kind: 'person', hint: 'Впереди, в чёрном пуховике', p: '68% 28%', z: '330%' },
      { nm: 'Девушка', kind: 'person', hint: 'Позади, со светлыми волосами', p: '41% 30%', z: '420%' },
    ] },
  { id: 'snow-drift-run', title: 'Дрифт по снегу', type: 'video', cat: 'Новое', media: 'snow-drift-run', src: '/sindikat-prototypes/assets/ext/snow-drift-run/video.mp4', posterSrc: '/sindikat-prototypes/assets/ext/snow-drift-run/poster.webp',
    ar: '16:9', arn: 16 / 9, cost: 40, model: 'WAN 3.0', dur: '13 с', res: '720p', audio: false,
    chars: [
      { nm: 'Автомобиль', kind: 'car', hint: 'Единственная машина на льду', p: '62% 62%', z: '240%' },
    ] },
  { id: 'frosty-dance-crew', title: 'Танцы на морозе', type: 'video', cat: 'Танцы', media: 'frosty-dance-crew', src: '/sindikat-prototypes/assets/ext/frosty-dance-crew/video.mp4', posterSrc: '/sindikat-prototypes/assets/ext/frosty-dance-crew/poster.webp',
    ar: '4:3', arn: 4 / 3, cost: 60, model: 'Seedance 2.5 Pro', dur: '14 с', res: '720p', audio: true,
    chars: [
      { nm: 'Девушка в красной куртке', kind: 'person', hint: 'Впереди, с двумя пучками', img: '/sindikat-prototypes/assets/ext/frosty-dance-crew/hero-1.jpg' },
      { nm: 'Фигура в маске', kind: 'person', hint: 'В тёмном костюме, слева', img: '/sindikat-prototypes/assets/ext/frosty-dance-crew/hero-2.jpg' },
      { nm: 'Дед в очках', kind: 'person', hint: 'Седая борода, справа', img: '/sindikat-prototypes/assets/ext/frosty-dance-crew/hero-3.jpg' },
    ] },
  { id: 'zombie-wife', title: 'Жена-зомби', type: 'video', cat: 'Кино', media: 'zombie-wife', src: '/sindikat-prototypes/assets/ext/zombie-wife/video.mp4', posterSrc: '/sindikat-prototypes/assets/ext/zombie-wife/poster.webp',
    ar: '16:9', arn: 16 / 9, cost: 72, model: 'Seedance 2.5 Pro', dur: '25 с', res: '480p', audio: true,
    chars: [
      { nm: 'Охотник', kind: 'person', hint: 'Единственный мужчина в ролике', img: '/sindikat-prototypes/assets/ext/zombie-wife/hero-1.jpg' },
      { nm: 'Девушка-зомби', kind: 'person', hint: 'В начале, у дерева', img: '/sindikat-prototypes/assets/ext/zombie-wife/hero-2.jpg' },
      { nm: 'Она же после превращения', kind: 'person', hint: 'Во второй половине ролика', img: '/sindikat-prototypes/assets/ext/zombie-wife/hero-3.jpg' },
    ] },
  { id: 'cake-in-the-fridge', title: 'Торт в холодильнике', type: 'video', cat: 'Праздники', media: 'cake-in-the-fridge', src: '/sindikat-prototypes/assets/ext/cake-in-the-fridge/video.mp4', posterSrc: '/sindikat-prototypes/assets/ext/cake-in-the-fridge/poster.webp',
    ar: '9:16', arn: 9 / 16, cost: 48, model: 'Seedance 2.5 Pro', dur: '17 с', res: '720p', audio: false,
    chars: [
      { nm: 'Девушка у холодильника', kind: 'person', hint: 'Сначала в полотенце, потом в образе', img: '/sindikat-prototypes/assets/ext/cake-in-the-fridge/hero-1.jpg' },
    ] },
  { id: 'flaming-candle-blowout', title: 'Огненные свечи', type: 'video', cat: 'Праздники', media: 'flaming-candle-blowout', src: '/sindikat-prototypes/assets/ext/flaming-candle-blowout/video.mp4', posterSrc: '/sindikat-prototypes/assets/ext/flaming-candle-blowout/poster.webp',
    ar: '9:16', arn: 9 / 16, cost: 36, model: 'WAN 3.0', dur: '8 с', res: '720p', audio: true,
    chars: [
      { nm: 'Именинник', kind: 'person', hint: 'На скамейке, в чёрном', img: '/sindikat-prototypes/assets/ext/flaming-candle-blowout/hero-1.jpg' },
      { nm: 'Торт', kind: 'object', hint: 'Высокий белый торт со свечами', img: '/sindikat-prototypes/assets/ext/flaming-candle-blowout/hero-2.jpg' },
    ] },
  { id: 'fans-go-wild', title: 'Фанаты сходят с ума', type: 'video', cat: 'Новое', media: 'fans-go-wild', src: '/sindikat-prototypes/assets/ext/fans-go-wild/video.mp4', posterSrc: '/sindikat-prototypes/assets/ext/fans-go-wild/poster.webp',
    ar: '9:16', arn: 9 / 16, cost: 44, model: 'Seedance 2.5 Pro', dur: '13 с', res: '720p', audio: false,
    chars: [
      { nm: 'Звезда', kind: 'person', hint: 'В центре толпы', img: '/sindikat-prototypes/assets/ext/fans-go-wild/hero-1.jpg' },
    ] },
  { id: 'na-skutere-s-pesney', title: 'На скутере с песней', type: 'video', cat: 'Новое', media: 'na-skutere-s-pesney', src: '/sindikat-prototypes/assets/ext/na-skutere-s-pesney/video.webm', posterSrc: '/sindikat-prototypes/assets/ext/na-skutere-s-pesney/poster.jpg',
    ar: '16:9', arn: 16 / 9, cost: 52, model: 'WAN 3.0', dur: '15 с', res: '720p', audio: true,
    chars: [
      { nm: 'Водитель', kind: 'person', hint: 'Впереди, в шлеме', img: '/sindikat-prototypes/assets/ext/na-skutere-s-pesney/hero-1.jpg' },
      { nm: 'Пассажирка', kind: 'person', hint: 'Сзади, за водителем', img: '/sindikat-prototypes/assets/ext/na-skutere-s-pesney/hero-2.jpg' },
    ] },
  { id: 'sani-bez-tormozov', title: 'Сани без тормозов', type: 'video', cat: 'Новогоднее', media: 'sani-bez-tormozov', src: '/sindikat-prototypes/assets/ext/sani-bez-tormozov/video.webm', posterSrc: '/sindikat-prototypes/assets/ext/sani-bez-tormozov/poster.jpg',
    ar: '9:16', arn: 9 / 16, cost: 48, model: 'WAN 3.0', dur: '13 с', res: '720p', audio: true,
    chars: [
      { nm: 'Лежащий', kind: 'person', hint: 'На красных санках', img: '/sindikat-prototypes/assets/ext/sani-bez-tormozov/hero-1.jpg' },
      { nm: 'Стоящий', kind: 'person', hint: 'Стоит на полозьях сзади', img: '/sindikat-prototypes/assets/ext/sani-bez-tormozov/hero-2.jpg' },
    ] },
  { id: 'tanec-litvina', title: 'Танец на заправке', type: 'video', cat: 'Танцы', media: 'tanec-litvina', src: '/sindikat-prototypes/assets/ext/tanec-litvina/video.mp4', posterSrc: '/sindikat-prototypes/assets/ext/tanec-litvina/poster.webp',
    ar: '9:16', arn: 9 / 16, cost: 60, model: 'WAN 3.0', dur: '15 с', res: '720p', audio: true,
    chars: [
      { nm: 'В бархатном пиджаке', kind: 'person', hint: 'Начинает танец на парковке', img: '/sindikat-prototypes/assets/ext/tanec-litvina/hero-1.webp' },
      { nm: 'В костюме с галстуком', kind: 'person', hint: 'Танцует, снимая себя с руки', img: '/sindikat-prototypes/assets/ext/tanec-litvina/hero-2.webp' },
      { nm: 'Девушка в зелёном', kind: 'person', hint: 'Выходит из серебристой машины', img: '/sindikat-prototypes/assets/ext/tanec-litvina/hero-3.webp' },
    ] },
  { id: 'lyubimyy-chelovek-zombi', title: 'Любимый человек — зомби', type: 'video', cat: 'Кино', media: 'lyubimyy-chelovek-zombi', src: '/sindikat-prototypes/assets/ext/lyubimyy-chelovek-zombi/video.mp4', posterSrc: '/sindikat-prototypes/assets/ext/lyubimyy-chelovek-zombi/poster.jpg',
    ar: '9:16', arn: 9 / 16, cost: 60, model: 'WAN 3.0', dur: '15 с', res: '720p', audio: true,
    chars: [
      { nm: 'Герой', kind: 'person', hint: 'Узнаёт близкого человека', img: '/sindikat-prototypes/assets/ext/lyubimyy-chelovek-zombi/hero-1.webp' },
      { nm: 'Любимый человек', kind: 'person', hint: 'В двух образах: зомби и человек', img: '/sindikat-prototypes/assets/ext/lyubimyy-chelovek-zombi/hero-2.webp' },
    ] },
  { id: 'zimniy-drift', title: 'Зимний дрифт', type: 'video', cat: 'Новогоднее', media: 'zimniy-drift', src: '/sindikat-prototypes/assets/ext/zimniy-drift/video.mp4', posterSrc: '/sindikat-prototypes/assets/ext/zimniy-drift/poster.webp',
    ar: '9:16', arn: 9 / 16, cost: 60, model: 'WAN 3.0', dur: '15 с', res: '720p', audio: true,
    chars: [
      { nm: 'Водитель', kind: 'person', hint: 'Чёткий портрет, лицо открыто', img: '/sindikat-prototypes/assets/ext/zimniy-drift/hero-1.webp' },
      { nm: 'Машина', kind: 'car', opt: true, hint: 'Без фото — серебристый седан из ролика', img: '/sindikat-prototypes/assets/ext/zimniy-drift/hero-2.webp' },
    ] },
];

/* Что загрузить вместо героя; mocks — «ваши фото» для имитации загрузки */
const KIND = {
  person: { sub: 'ИИ поставит вас на место героя', mocks: ['1-491', 'generated-image-27', 'flux-1-1', 'generated-image-16-2'] },
  car: { sub: 'ИИ заменит машину в ролике на вашу', mocks: ['nano-banana02-1'] },
  object: { sub: 'ИИ заменит предмет в кадре на ваш', mocks: ['generated-image-10-12'] },
};

/* Значки lucide (как в приложении) */
const P = {
  chevDown: '<path d="m6 9 6 6 6-6"/>',
  chevUp: '<path d="m18 15-6-6-6 6"/>',
  chevLeft: '<path d="m15 18-6-6 6-6"/>',
  chevRight: '<path d="m9 18 6-6-6-6"/>',
  arrowUR: '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
  arrowR: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
  menu: '<path d="M4 12h16"/><path d="M4 6h16"/><path d="M4 18h16"/>',
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  flame: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
  film: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M7 3v18"/><path d="M3 7.5h4"/><path d="M3 12h18"/><path d="M3 16.5h4"/><path d="M17 3v18"/><path d="M17 7.5h4"/><path d="M17 16.5h4"/>',
  image: '<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',
  scan: '<path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><path d="M9 9h.01"/><path d="M15 9h.01"/>',
  sparkles: '<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/>',
  download: '<path d="M12 15V3"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/>',
  repeat: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
  play: '<path d="M6 4.5v15a1 1 0 0 0 1.5.86l12-7.5a1 1 0 0 0 0-1.72l-12-7.5A1 1 0 0 0 6 4.5z"/>',
  pause: '<rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/>',
  vol: '<path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/><path d="M16 9a5 5 0 0 1 0 6"/><path d="M19.364 18.364a9 9 0 0 0 0-12.728"/>',
  volX: '<path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/><path d="m22 9-6 6"/><path d="m16 9 6 6"/>',
  max: '<path d="M8 3H5a2 2 0 0 0-2 2v3"/><path d="M21 8V5a2 2 0 0 0-2-2h-3"/><path d="M3 16v3a2 2 0 0 0 2 2h3"/><path d="M16 21h3a2 2 0 0 0 2-2v-3"/>',
  grid: '<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',
  ok: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
  pen: '<path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z"/>',
};
const ic = (n) => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${P[n]}</svg>`;
const coin = () => `<img class="coin" src="${COIN}" alt="">`;
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const plural = (n, one, few, many) => { const a = n % 100, b = n % 10; return a > 10 && a < 20 ? many : b === 1 ? one : b > 1 && b < 5 ? few : many; };
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const meta = (t) => [t.model, t.ar, t.dur, t.res, t.type === 'video' ? (t.audio ? 'звук' : null) : 'фото'].filter(Boolean).join(' · ');

/* ── Шапка, как AppShell: логотип, разделы, баланс с монетой, аккаунт; на телефоне — «≡» ── */
function header(active = 'trends') {
  const sections = [['Чат', '#'], ['Фото', '#'], ['Видео', '/sindikat-prototypes/video/'], ['Аудио', '#']]
    .map(([l, h]) => `<a href="${h}"${active === 'video' && l === 'Видео' ? ' aria-current="page"' : ''}>${l}${ic('chevDown')}</a>`).join('');
  return `<header class="hdr">
    <a class="logo" href="/sindikat-prototypes/trends/" aria-label="Sindikat — на главную"><img src="/sindikat-prototypes/assets/brand/logo.svg" alt="" width="649" height="96"></a>
    <nav class="nav" aria-label="Разделы"><a href="/sindikat-prototypes/trends/"${active === 'trends' ? ' aria-current="page"' : ''}>Тренды<span class="nw">New</span></a>${sections}<a href="#">Тарифы</a></nav>
    <div class="hdr-r">
      <div class="bal"><a class="num" href="#" title="Баланс"><img src="${COIN}" alt="">1 240<span class="sr-only"> кредитов</span></a><a class="plus" href="#" aria-label="Пополнить баланс"><span>${ic('plus')}</span></a></div>
      <div class="acct"><button class="me" aria-label="Аккаунт" aria-haspopup="menu" aria-expanded="false"><span>${ic('user')}</span></button>
        <div class="acct-menu" role="menu" hidden><a role="menuitem" href="/sindikat-prototypes/library/">${ic('grid')}Мои работы</a><a role="menuitem" href="/sindikat-prototypes/library/?f=trends">${ic('flame')}Результаты трендов</a></div></div>
      <button class="burger" aria-label="Меню" aria-expanded="false" aria-controls="mmenu">${ic('menu')}</button>
    </div>
  </header>
  <nav class="mmenu" id="mmenu" aria-label="Меню" hidden>
    <a href="/sindikat-prototypes/trends/"${active === 'trends' ? ' aria-current="page"' : ''}>${ic('flame')}Тренды<span class="nw">New</span></a>
    <a href="#">${ic('pen')}Чат</a><a href="#">${ic('image')}Фото</a><a href="/sindikat-prototypes/video/"${active === 'video' ? ' aria-current="page"' : ''}>${ic('film')}Видео</a><a href="#">${ic('vol')}Аудио</a>
    <a href="/sindikat-prototypes/library/"${active === null ? ' aria-current="page"' : ''}>${ic('grid')}Мои работы</a><a href="#">${ic('sparkles')}Тарифы</a>
  </nav>`;
}

/* ══════════ Каталог ══════════ */
function initGrid(root) {
  let cat = 'Все', type = 'all', n = 0, list = [];
  // Свои результаты по трендам — счётчик у ссылки и метка на карточке
  const mineBy = {};
  (db().runs || []).forEach((r) => { mineBy[r.slug] = (mineBy[r.slug] || 0) + 1; });
  const mineTotal = Object.values(mineBy).reduce((a, b) => a + b, 0);
  root.innerHTML = header() + `<main class="home">
    <div class="hero">
      <h1>Тренды за пару кликов</h1>
      <p>Вдохновляйтесь, добавляйте своё лицо и повторяйте тренд. ИИ сам находит героев в ролике — вам остаётся загрузить фото.</p>
    </div>
    <div class="filters">
      <div class="cats" role="group" aria-label="Категории"></div>
      <div class="typeseg" role="radiogroup" aria-label="Тип"><button role="radio" data-t="all">Все</button><button role="radio" data-t="video">Видео</button><button role="radio" data-t="image">Фото</button></div>
      <a class="mine" href="/sindikat-prototypes/library/?f=trends" aria-label="Мои результаты">${ic('grid')}<span class="lbl">Мои результаты</span>${mineTotal ? `<span class="n">${mineTotal}</span>` : ''}</a>
    </div>
    <div class="grid" id="grid"></div>
  </main>`;
  const cats = root.querySelector('.cats'), seg = root.querySelector('.typeseg'), grid = root.querySelector('#grid');
  // Переключатель «Видео / Фото» нужен, только когда есть оба типа
  seg.hidden = new Set(T.map((t) => t.type)).size < 2;
  const card = (t) => {
    const inner = t.type === 'video'
      ? `<video muted loop playsinline preload="none" poster="${poster(t)}" data-src="${video(t)}"></video>`
      : `<img loading="lazy" src="${A + t.media}.webp" alt="">`;
    return `<a class="card" href="/sindikat-prototypes/trends/${t.id}/">
      <span class="ticon" aria-hidden="true">${ic(t.type === 'video' ? 'film' : 'image')}</span>
      ${mineBy[t.id] ? `<span class="mtag">${ic('ok')}Ваши результаты · ${mineBy[t.id]}</span>` : ''}
      <span class="use" aria-hidden="true">${ic('sparkles')}Повторить тренд</span>
      <span class="media" style="aspect-ratio:${t.arn}">${inner}<span class="scrim"></span></span>
      <span class="cap"><h3>${t.title}</h3>
        <span class="cmeta"><span class="mdl">${t.model}</span><span class="dot">·</span>${t.type === 'video' ? t.dur : t.res}<span class="dot">·</span>${coin()} ${t.cost}</span>
      </span>
    </a>`;
  };
  // Кладка: карточка — в самую короткую колонку (высота карточки пропорциональна 1 / ширина:высота)
  function lay() {
    if (!list.length) { grid.innerHTML = '<p class="empty">В этой категории пока нет трендов</p>'; return; }
    const cols = Array.from({ length: n }, () => ({ h: 0, html: [] }));
    list.forEach((t) => {
      const c = cols.reduce((a, b) => (b.h < a.h - 0.001 ? b : a));
      c.html.push(card(t));
      c.h += 1 / t.arn + 0.06;
    });
    grid.innerHTML = cols.map((c) => `<div class="col">${c.html.join('')}</div>`).join('');
  }
  function render() {
    cats.innerHTML = CATS.filter((c) => c === 'Все' || T.some((t) => t.cat === c)).map((c) => `<button class="cat" aria-pressed="${c === cat}" data-c="${c}">${c}</button>`).join('');
    seg.querySelectorAll('button').forEach((b) => b.setAttribute('aria-checked', String(b.dataset.t === type)));
    list = T.filter((t) => (cat === 'Все' || t.cat === cat) && (type === 'all' || t.type === type));
    lay();
  }
  const columns = () => (innerWidth > 1200 ? 4 : innerWidth > 860 ? 3 : 2);
  addEventListener('resize', () => { const m = columns(); if (m !== n) { n = m; lay(); } });
  cats.addEventListener('click', (e) => { const b = e.target.closest('[data-c]'); if (b) { cat = b.dataset.c; render(); } });
  seg.addEventListener('click', (e) => { const b = e.target.closest('[data-t]'); if (b) { type = b.dataset.t; render(); } });
  // Ролик играет, пока на карточку навели
  grid.addEventListener('pointerover', (e) => {
    const v = e.target.closest('.card')?.querySelector('video');
    if (!v || e.pointerType !== 'mouse') return;
    if (!v.src) v.src = v.dataset.src;
    v.play().catch(() => {});
  });
  grid.addEventListener('pointerout', (e) => {
    const c = e.target.closest('.card');
    if (!c || c.contains(e.relatedTarget)) return;
    const v = c.querySelector('video');
    if (v) { v.pause(); v.currentTime = 0; }
  });
  n = columns();
  render();
}

/* ══════════ Страница тренда ══════════ */
/* Фото героев и результаты хранятся в localStorage: их видят Студия и «Мои работы» */
const KEY = 'sindikat-trends-proto';
const GEN_MS = 5200; // имитация: столько «генерируется» результат
const db = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
const saveDb = (d) => { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch { /* приватный режим */ } };
const isDone = (r) => Date.now() - r.t0 >= GEN_MS;
const S = new Map(); // состояние каждого тренда: фото героев и запуски
const st = (id) => {
  if (!S.has(id)) {
    const d = db();
    const runs = (d.runs || []).filter((r) => r.slug === id).sort((a, b) => b.t0 - a.t0).map((r) => ({ ...r, done: isDone(r) }));
    S.set(id, { photos: (d.photos || {})[id] || [], wish: (d.wish || {})[id] || '', runs, sel: runs[0]?.id ?? null, view: runs.length ? 'grid' : 'sample' });
  }
  return S.get(id);
};
function persist(id) {
  const d = db(), s = S.get(id);
  d.photos = { ...(d.photos || {}), [id]: s.photos };
  d.wish = { ...(d.wish || {}), [id]: s.wish };
  d.runs = [...(d.runs || []).filter((r) => r.slug !== id), ...s.runs.map((r) => ({ id: r.id, slug: id, v: r.v, t0: r.t0, wish: r.wish || '' }))];
  saveDb(d);
}
/* Уведомление внизу экрана */
function toast(html) {
  let el = document.querySelector('.toast');
  if (!el) { el = document.createElement('div'); el.className = 'toast'; el.setAttribute('role', 'status'); document.body.appendChild(el); }
  el.innerHTML = html;
  // По центру над роликом, а не над панелью справа
  const side = document.querySelector('.side, .sside');
  el.style.left = side && innerWidth > 767 ? `${(innerWidth - side.offsetWidth) / 2}px` : '50%';
  el.classList.add('on');
  clearTimeout(el.hideTimer);
  el.hideTimer = setTimeout(() => el.classList.remove('on'), 6000);
}
/* Промпт шаблона для Студии: читаемый, со ссылками @video1 и @imageN */
function templatePrompt(t, wish, photos = []) {
  // Промпт, который менеджер написал в админке, — как есть; пожелание — строкой в конце
  if (t.prompt) return t.prompt + (wish ? '\nПожелание: ' + wish : '');
  const how = { person: 'лицо, причёска и одежда — с этого фото', pet: 'замени питомца на питомца с этого фото', car: 'замени машину на машину с этого фото',
    object: 'замени на предмет с этого фото', place: 'перенеси действие в место с этого фото, движение героев сохрани' };
  return [`Повтори ролик @video1: сохрани сюжет, движение камеры, монтаж и звук.`,
    // необязательный слот без фото в промпт не попадает — останется как в примере
    ...t.chars.map((c, i) => c.opt && !photos[i] ? null : `@image${i + 1} — ${c.nm}${c.hint && !c.opt ? ' (' + c.hint.toLowerCase() + ')' : ''}: ${how[c.kind] || how.object}.`).filter(Boolean),
    'Остальное оставь как в примере.', ...(wish ? ['Пожелание: ' + wish] : [])].join('\n');
}
const studioHref = (t, run) => `/sindikat-prototypes/video/?trend=${t.id}${run ? '&run=' + run.id : ''}`;
const mockIdx = {};
const mockFor = (kind) => { const l = KIND[kind].mocks; mockIdx[kind] = ((mockIdx[kind] ?? -1) + 1) % l.length; return A + l[mockIdx[kind]] + '.webp'; };
const time = (r) => { const s = Math.floor((Date.now() - r.t0) / 1000); return `0:${String(s).padStart(2, '0')}`; };

function initTrend(root, slug) {
  const start = Math.max(0, T.findIndex((t) => t.id === slug));
  const mobile = matchMedia('(max-width: 767px)');
  root.innerHTML = header() + `<div class="ws">
    <div class="stagecol">
      <div class="feed" id="feed">${T.map(slide).join('')}</div>
      <a class="back" href="/sindikat-prototypes/trends/">${ic('chevLeft')}Все тренды</a>
      <div class="arrows">
        <button class="arr msound" id="msound" data-c="mute" aria-label="Включить звук">${ic('volX')}</button>
        <button class="arr" id="prev" aria-label="Предыдущий тренд">${ic('chevUp')}<span class="tip"><span class="label">Назад</span><b></b></span></button>
        <button class="arr" id="next" aria-label="Следующий тренд">${ic('chevDown')}<span class="tip"><span class="label">Дальше</span><b></b></span></button>
      </div>
    </div>
    <div class="scrim" id="scrim"></div>
    <aside class="side" id="side" aria-label="Повторить тренд"><div class="panel">
      <span class="grab" aria-hidden="true"></span>
      <div class="pbody" id="pbody"></div>
      <div class="pfoot" id="pfoot"></div>
    </div></aside>
  </div>`;

  const feed = root.querySelector('#feed'), slides = [...feed.children];
  const prev = root.querySelector('#prev'), next = root.querySelector('#next');
  const side = root.querySelector('#side'), pbody = root.querySelector('#pbody'), pfoot = root.querySelector('#pfoot'), scrim = root.querySelector('#scrim');
  let current = null;
  const idx = () => T.findIndex((t) => t.id === current);
  const slideOf = (id) => slides.find((s) => s.dataset.id === id);

  // Плеер ролика: пауза, перемотка, время, звук, полный экран; на паузе — крупная ▶ по центру
  function player(t) {
    return `<button class="bigplay" data-c="play" aria-label="Воспроизвести">${ic('play')}</button>
    <div class="ctrl">
      <button class="cb" data-c="play" aria-label="Пауза">${ic('pause')}</button>
      <div class="prog" role="slider" tabindex="0" aria-label="Перемотка" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><span class="track"></span><span class="fill"></span><span class="knob"></span></div>
      <span class="time">0:00 / 0:00</span>
      ${t.audio ? `<button class="cb" data-c="mute" aria-label="Включить звук">${ic('volX')}</button>` : ''}
      <button class="cb" data-c="fs" aria-label="На весь экран">${ic('max')}</button>
    </div>`;
  }

  function slide(t, i) {
    const media = t.type === 'video'
      ? `<video class="media" muted loop playsinline preload="none" poster="${poster(t)}" data-src="${video(t)}"></video>`
      : `<img class="media" src="${A + t.media}.webp" alt="${esc(t.title)}" loading="${Math.abs(i - start) < 2 ? 'eager' : 'lazy'}">`;
    return `<section class="slide" data-id="${t.id}" aria-label="${esc(t.title)}">
      <div class="screen" style="--arn:${t.arn}">
        <div class="amb" style="background-image:url('${poster(t)}')"></div>
        <div class="frame">${media}<span class="ftag" data-tag hidden></span><div class="shim gen-shimmer"><div class="in">${ic(t.type === 'video' ? 'film' : 'image')}<span class="tm">Генерируется · 0:00</span></div></div>${t.type === 'video' ? player(t) : ''}</div>
        <div class="vtabs" role="tablist" aria-label="Что показать" data-tabs></div>
        <div class="rgrid" data-grid style="--tw:${t.arn < 1 ? 120 : 200}px"></div>
        <div class="rbar" data-bar></div>
        <div class="mcap"><h2>${t.title}</h2><div class="label">${meta(t)}</div></div>
      </div>
    </section>`;
  }

  const faceStyle = (t, c) => `background-image:url('${c.img || poster(t)}');--p:${c.p || '50% 50%'};--z:${c.z || 'cover'}`;
  function upload(t, s) {
    if (!t.chars.length) return `<div class="ainote">${ic('sparkles')}<span>Этот тренд повторяется через шаблон: в Студии подставятся модель, параметры и промпт.</span></div>`;
    const n = t.chars.length, filled = t.chars.filter((_, i) => s.photos[i]).length;
    const rows = t.chars.map((c, i) => {
      const mine = s.photos[i];
      return `<div class="hwrap">
        <button class="hrow" data-act="pick" data-i="${i}" aria-label="${mine ? 'Заменить фото' : 'Добавить фото'}: ${c.nm}">
          <span class="hface" style="${faceStyle(t, c)}" title="Герой из ролика"><span class="ai">${ic('scan')}</span></span>
          <span class="htx"><b>${c.nm}${c.opt ? '<i class="opt">Необязательно</i>' : ''}</b><span>${c.hint || KIND[c.kind].sub}</span></span>
          <span class="harr">${ic('arrowR')}</span>
          <span class="hslot ${mine ? 'mine' : ''}" ${mine ? `style="background-image:url('${mine}')"` : ''}>${mine ? '' : ic('plus')}</span>
        </button>
        ${mine ? `<button class="rm" data-act="rm" data-i="${i}" aria-label="Убрать фото: ${c.nm}">${ic('x')}</button>` : ''}
      </div>`;
    }).join('');
    return `<div>
      <div class="zhead"><span class="label">${n > 1 ? 'Ваши фото' : 'Ваше фото'}</span><span class="label">${filled}/${n}</span></div>
      <div class="heroes">${rows}</div>
    </div>`;
  }
  // Вкладки над роликом: «Пример» и «Ваши · N» (сетка или открытый вариант)
  function tabs(s) {
    const mine = s.view !== 'sample';
    return `<button role="tab" data-act="tab" data-v="sample" aria-selected="${!mine}">Пример</button>
      <button role="tab" data-act="tab" data-v="grid" aria-selected="${mine}">Ваши · ${s.runs.length}</button>`;
  }
  // Сетка на месте ролика: все варианты крупно, новые первыми; номер — по порядку запуска
  function grid(t, s) {
    const n = s.runs.length;
    return s.runs.map((r, i) => `<button class="gt ${r.done ? '' : 'gen-shimmer'}" data-act="res" data-run="${r.id}" ${r.done ? `data-v="${r.v}"` : ''}
        aria-pressed="${r.id === s.sel}" aria-label="Вариант ${n - i}${r.done ? ', ' + ago(r.t0 + GEN_MS) : ', генерируется'}">
        ${r.done ? `<img class="v${r.v}" src="${poster(t)}" alt="" loading="lazy">` : '<span class="mini"><i></i></span>'}
        <span class="gcap"><b>${n - i}</b>${r.done ? `<span>${ago(r.t0 + GEN_MS)}</span>` : `<span class="tm" data-run="${r.id}">${time(r)}</span>`}</span>
      </button>`).join('') + `<a class="glink" href="/sindikat-prototypes/library/?f=trends">Все в «Мои работы»</a>`;
  }
  // Под открытым вариантом: к сетке, ‹ N из M ›, скачать, ещё вариант, доработать
  function bar(t, s) {
    const i = s.runs.findIndex((r) => r.id === s.sel), sel = s.runs[i], n = s.runs.length;
    if (s.view !== 'result' || !sel) return '';
    const missing = t.chars.some((c, k) => !c.opt && !s.photos[k]);
    return `<div class="racts"><button class="rb wide" data-act="tab" data-v="grid" title="Все результаты" aria-label="Все результаты">${ic('grid')}<span>Все результаты</span></button></div>
      <div class="racts rnav">
        <button class="rb" data-act="step" data-d="-1" ${i === 0 ? 'disabled' : ''} aria-label="Предыдущий вариант">${ic('chevLeft')}</button>
        <span class="rpos"><span class="w">Вариант </span>${n - i} из ${n}</span>
        <button class="rb" data-act="step" data-d="1" ${i === n - 1 ? 'disabled' : ''} aria-label="Следующий вариант">${ic('chevRight')}</button>
      </div>
      ${sel.done ? `<div class="racts"><button class="rb" title="Скачать" aria-label="Скачать">${ic('download')}</button>
        <button class="rb rrep" data-act="gen" ${missing ? 'disabled' : ''} title="Ещё вариант с теми же фото" aria-label="Ещё вариант с теми же фото">${ic('repeat')}</button>
        <a class="rb wide" href="${studioHref(t, sel)}" title="Доработать в Студии" aria-label="Доработать в Студии">${ic('pen')}<span>Доработать в Студии</span></a></div>` : ''}`;
  }
  function body(t) {
    const s = st(t.id);
    return `<button class="ib sheet-x" data-act="close" aria-label="Закрыть">${ic('x')}</button>
      <div class="ptitle"><h2>${t.title}</h2><div class="label">${meta(t)}</div></div>
      ${upload(t, s)}
      ${t.chars.length ? `<textarea class="field" id="wish" rows="4" aria-label="Пожелание" placeholder="Хотите что-то изменить? Опишите — необязательно">${esc(s.wish)}</textarea>` : ''}`;
  }
  function foot(t) {
    const s = st(t.id);
    // Без быстрого режима — только шаблон в Студии
    if (!t.chars.length) return `<a class="btn btn-primary btn-block" href="${studioHref(t)}">${ic('pen')}Использовать шаблон</a>`;
    if (mobile.matches && !side.classList.contains('open'))
      return `<button class="btn btn-primary btn-block" data-act="open">${ic('sparkles')}Повторить тренд · ${coin()}${t.cost}</button>`;
    const missing = t.chars.filter((c, i) => !c.opt && !s.photos[i]).map((c) => c.nm);
    const note = !missing.length ? '' : `<p class="note">Добавьте фото</p>`;
    return `<button class="btn btn-primary btn-block" data-act="gen" ${missing.length ? 'disabled' : ''}>Сгенерировать · ${coin()}${t.cost}</button>${note}
      <a class="btn btn-secondary btn-block tpl" href="${studioHref(t)}" title="Откроется чат модели: промпт, параметры и файлы подставятся">${ic('pen')}Использовать шаблон</a>`;
  }
  function renderPanel(fade) {
    const t = T[idx()];
    const draw = () => { pbody.innerHTML = body(t); pfoot.innerHTML = foot(t); pbody.classList.remove('fade'); };
    if (fade && !reduced) { pbody.classList.add('fade'); setTimeout(draw, 140); } else draw();
  }
  function syncStage(t) {
    const s = st(t.id), sl = slideOf(t.id), media = sl.querySelector('.media');
    const sel = s.runs.find((r) => r.id === s.sel);
    if (s.view === 'result' && !sel) s.view = 'grid';
    const showRes = s.view === 'result' && !!sel, isGrid = s.view === 'grid' && s.runs.length > 0;
    sl.querySelector('.shim').classList.toggle('on', showRes && !sel.done);
    media.classList.remove('v1', 'v2', 'v3', 'v4');
    if (showRes && sel.done) media.classList.add('v' + sel.v);
    const tag = sl.querySelector('[data-tag]');
    tag.textContent = 'Ваш результат';
    tag.hidden = !showRes; // у примера тега нет, метка только у своего результата
    tag.classList.toggle('res', showRes);
    sl.querySelector('[data-tabs]').innerHTML = s.runs.length ? tabs(s) : '';
    if (isGrid) sl.querySelector('[data-grid]').innerHTML = grid(t, s);
    sl.querySelector('[data-bar]').innerHTML = bar(t, s);
    const scr = sl.querySelector('.screen');
    scr.classList.toggle('sw', s.runs.length > 0); // место под вкладки
    scr.classList.toggle('grid', isGrid);
    scr.classList.toggle('res', showRes);
    // В сетке ролик примера стоит на паузе, при возврате — играет дальше
    const v = sl.querySelector('video.media');
    if (v && t.id === current) { if (isGrid) v.pause(); else if (s.wasGrid && !reduced) v.play().catch(() => {}); }
    s.wasGrid = isGrid;
    if (t.id === current) root.querySelector('.stagecol').classList.toggle('gridv', isGrid);
  }
  function generate(t) {
    const s = st(t.id);
    const run = { id: Date.now(), t0: Date.now(), v: (s.runs.length % 4) + 1, done: false, wish: s.wish.trim() };
    s.runs.unshift(run);
    s.sel = run.id;
    s.view = 'grid';
    persist(t.id);
    if (mobile.matches) closeSheet();
    syncStage(t);
    renderPanel(false);
  }
  function setActive(id) {
    if (current === id) return;
    current = id;
    const i = idx(), t = T[i];
    history.replaceState(null, '', '/sindikat-prototypes/trends/' + id + '/');
    document.title = t.title + ' — тренды Sindikat';
    prev.disabled = i === 0;
    next.disabled = i === T.length - 1;
    prev.querySelector('b').textContent = i > 0 ? T[i - 1].title : '';
    next.querySelector('b').textContent = i < T.length - 1 ? T[i + 1].title : '';
    // Ролики грузим только у текущего и соседей; играет — текущий
    slides.forEach((sl, j) => {
      const v = sl.querySelector('video');
      if (!v) return;
      if (Math.abs(j - i) <= 1 && !v.src) v.src = v.dataset.src;
      v.muted = j !== i || !soundOn;
      if (j === i && !reduced) v.play().catch(() => {});
      else v.pause();
    });
    msound.hidden = !t.audio;
    renderPanel(true);
    syncStage(t);
  }
  let soundOn = false;
  const msound = root.querySelector('#msound');
  const fmt = (x) => { x = Math.max(0, Math.floor(x || 0)); return Math.floor(x / 60) + ':' + String(x % 60).padStart(2, '0'); };
  function paintSound() {
    root.querySelectorAll('[data-c="mute"]').forEach((b) => { b.innerHTML = ic(soundOn ? 'vol' : 'volX'); b.setAttribute('aria-label', soundOn ? 'Выключить звук' : 'Включить звук'); });
  }
  function toggleSound() {
    soundOn = !soundOn;
    const v = slideOf(current)?.querySelector('video.media');
    if (v) { v.muted = !soundOn; if (soundOn && v.paused) v.play().catch(() => {}); }
    paintSound();
  }
  function togglePlay(v) {
    if (!v.src) v.src = v.dataset.src;
    if (v.paused) v.play().catch(() => {}); else v.pause();
  }
  slides.forEach((sl) => {
    const v = sl.querySelector('video.media');
    if (!v) return;
    const fr = sl.querySelector('.frame'), prog = sl.querySelector('.prog'), fill = sl.querySelector('.fill'), knob = sl.querySelector('.knob');
    const tm = sl.querySelector('.time'), pb = sl.querySelector('.ctrl [data-c="play"]');
    const paint = () => {
      const p = v.duration ? v.currentTime / v.duration : 0;
      fill.style.width = knob.style.left = p * 100 + '%';
      tm.textContent = fmt(v.currentTime) + ' / ' + fmt(v.duration);
      prog.setAttribute('aria-valuenow', String(Math.round(p * 100)));
    };
    const state = () => {
      fr.classList.toggle('paused', v.paused);
      pb.innerHTML = ic(v.paused ? 'play' : 'pause');
      pb.setAttribute('aria-label', v.paused ? 'Воспроизвести' : 'Пауза');
    };
    v.addEventListener('timeupdate', paint);
    v.addEventListener('loadedmetadata', paint);
    v.addEventListener('play', state);
    v.addEventListener('pause', state);
    state();
    // Перемотка: нажать на полосу и вести; с клавиатуры — стрелки влево и вправо
    const seek = (e) => { const r = prog.getBoundingClientRect(); if (v.duration) v.currentTime = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)) * v.duration; };
    prog.addEventListener('pointerdown', (e) => { prog.setPointerCapture(e.pointerId); seek(e); prog.onpointermove = seek; });
    prog.addEventListener('pointerup', () => { prog.onpointermove = null; });
    prog.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      e.preventDefault();
      v.currentTime = Math.min(v.duration || 0, Math.max(0, v.currentTime + (e.key === 'ArrowRight' ? 2 : -2)));
    });
  });
  msound.addEventListener('click', toggleSound);

  const go = (d) => {
    const j = idx() + d;
    if (j >= 0 && j < slides.length) feed.scrollTo({ top: slides[j].offsetTop, behavior: reduced ? 'auto' : 'smooth' });
  };
  function openSheet() { side.classList.add('open'); scrim.classList.add('on'); pfoot.innerHTML = foot(T[idx()]); }
  function closeSheet() { side.classList.remove('open'); scrim.classList.remove('on'); pfoot.innerHTML = foot(T[idx()]); }

  prev.addEventListener('click', () => go(-1));
  next.addEventListener('click', () => go(1));
  scrim.addEventListener('click', closeSheet);
  mobile.addEventListener('change', () => { closeSheet(); renderPanel(false); });
  feed.addEventListener('click', (e) => {
    const c = e.target.closest('[data-c]');
    if (c) {
      const v = c.closest('.slide').querySelector('video.media');
      if (c.dataset.c === 'play') togglePlay(v);
      else if (c.dataset.c === 'mute') toggleSound();
      else if (c.dataset.c === 'fs') { if (document.fullscreenElement) document.exitFullscreen(); else c.closest('.frame').requestFullscreen?.(); }
      return;
    }
    if (e.target.closest('video.media')) { togglePlay(e.target.closest('video.media')); return; }
    const b = e.target.closest('.screen [data-act]');
    if (!b) return;
    const t = T.find((x) => x.id === b.closest('.slide').dataset.id), s = st(t.id);
    const a = b.dataset.act;
    if (a === 'gen') { generate(t); return; }
    if (a === 'tab') s.view = b.dataset.v;
    else if (a === 'res') { s.sel = Number(b.dataset.run); s.view = 'result'; }
    else if (a === 'step') step(t, Number(b.dataset.d));
    syncStage(t);
  });
  // ‹ › в открытом варианте: по порядку сетки (новые первыми)
  function step(t, d) {
    const s = st(t.id), i = s.runs.findIndex((r) => r.id === s.sel) + d;
    if (i >= 0 && i < s.runs.length) s.sel = s.runs[i].id;
  }
  // Наведение на плитку — вариант беззвучно играет
  feed.addEventListener('pointerover', (e) => {
    const g = e.target.closest('.gt[data-v]');
    if (!g || e.pointerType !== 'mouse' || reduced || g.querySelector('video')) return;
    const t = T.find((x) => x.id === g.closest('.slide').dataset.id);
    if (t.type === 'video') g.insertAdjacentHTML('afterbegin', `<video class="v${g.dataset.v}" src="${video(t)}" muted loop playsinline autoplay></video>`);
  });
  feed.addEventListener('pointerout', (e) => {
    const g = e.target.closest('.gt');
    if (g && !g.contains(e.relatedTarget)) g.querySelector('video')?.remove();
  });
  side.addEventListener('input', (e) => { if (e.target.id === 'wish') { st(current).wish = e.target.value; persist(current); } });
  side.addEventListener('click', (e) => {
    const b = e.target.closest('[data-act]');
    if (!b) return;
    const t = T[idx()], s = st(t.id), i = Number(b.dataset.i);
    switch (b.dataset.act) {
      case 'pick': s.photos[i] = mockFor(t.chars[i].kind); persist(t.id); renderPanel(false); break;
      case 'rm': s.photos[i] = null; persist(t.id); renderPanel(false); break;
      case 'gen': generate(t); break;
      case 'open': openSheet(); break;
      case 'close': closeSheet(); break;
    }
  });
  addEventListener('keydown', (e) => {
    if (e.target.closest('textarea, input')) return;
    if ((e.key === 'ArrowLeft' || e.key === 'ArrowRight') && !e.target.closest('[role="slider"]')) {
      const t = T[idx()];
      if (st(t.id).view === 'result') { e.preventDefault(); step(t, e.key === 'ArrowLeft' ? -1 : 1); syncStage(t); }
      return;
    }
    if (['ArrowDown', 'PageDown', 'j'].includes(e.key)) { e.preventDefault(); go(1); }
    else if (['ArrowUp', 'PageUp', 'k'].includes(e.key)) { e.preventDefault(); go(-1); }
    else if (e.key === 'Escape') closeSheet();
    else if (e.key === ' ' && !e.target.closest('button, [role="slider"]')) {
      const v = slideOf(current)?.querySelector('video.media');
      if (v) { e.preventDefault(); togglePlay(v); }
    } else if (e.key === 'm' || e.key === 'ь') toggleSound();
  });
  // Таймер идущих генераций — на ролике и в плитках сетки
  setInterval(() => {
    // Готовые результаты: в ролик и ленту, плюс уведомление со ссылкой на «Мои работы»
    S.forEach((s, id) => s.runs.forEach((r) => {
      if (r.done || !isDone(r)) return;
      r.done = true;
      const tt = T.find((x) => x.id === id);
      syncStage(tt);
      if (current === id) renderPanel(false);
      toast(`${ic('ok')}<span>«${esc(tt.title)}» — готово</span><a href="/sindikat-prototypes/library/?f=trends">Мои работы</a>`);
    }));
    S.forEach((s, id) => {
      const sel = s.runs.find((r) => r.id === s.sel);
      if (!sel || sel.done) return;
      const tm = slideOf(id)?.querySelector('.shim .tm');
      if (tm) tm.textContent = 'Генерируется · ' + time(sel);
    });
    feed.querySelectorAll('.rgrid .tm[data-run]').forEach((el) => {
      const r = st(el.closest('.slide').dataset.id).runs.find((x) => x.id === Number(el.dataset.run));
      if (r) el.textContent = time(r);
    });
  }, 500);

  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) setActive(e.target.dataset.id); }), { root: feed, threshold: 0.6 });
  feed.scrollTop = slides[start].offsetTop;
  setActive(T[start].id);
  slides.forEach((s) => io.observe(s));
}

/* ══════════ Студия: чат модели с шаблоном тренда (/sindikat-prototypes/video/?trend=…&run=…) ══════════ */
function initStudio(root) {
  const q = new URLSearchParams(location.search);
  const t = T.find((x) => x.id === q.get('trend'));
  const d = db();
  const run = t && (d.runs || []).find((r) => r.slug === t.id && r.id === Number(q.get('run')));
  const photos = t ? (d.photos || {})[t.id] || [] : [];
  const title = t ? 'Тренд: ' + t.title : 'Новый чат';
  root.innerHTML = header('video') + `<div class="studio">
    <aside class="chats" aria-label="Чаты">
      <a class="btn btn-secondary btn-block" href="/sindikat-prototypes/video/">${ic('plus')}Новый чат</a>
      <div class="label chl">Чаты</div>
      <a class="chat on" href="#" aria-current="page">${ic(t ? 'flame' : 'film')}<span>${esc(title)}</span></a>
      <a class="chat" href="#">${ic('film')}<span>Кот-космонавт</span></a>
      <a class="chat" href="#">${ic('film')}<span>Реклама кроссовок</span></a>
      <a class="chat" href="#">${ic('film')}<span>Закат над морем</span></a>
    </aside>
    <section class="sfeed" id="sfeed" aria-label="Генерации"></section>
    <div class="sside"><aside class="panel" aria-label="Новая генерация"><div class="pbody" id="spbody"></div><div class="pfoot" id="spfoot"></div></aside></div>
  </div>`;
  const feed = root.querySelector('#sfeed'), body = root.querySelector('#spbody'), foot = root.querySelector('#spfoot');
  if (!t) {
    feed.innerHTML = `<div class="shero"><h1>Новый чат</h1><p>Опишите ролик или начните с тренда — промпт и параметры подставятся сами.</p><a class="btn btn-secondary" href="/sindikat-prototypes/trends/">${ic('flame')}Выбрать тренд</a></div>`;
    body.innerHTML = `<div class="tile2"><span class="mk">Kl</span><span class="tv"><span class="label">Модель</span><b>Kling 3.0</b></span>${ic('chevDown')}</div>
      <textarea class="field" id="sprompt" rows="6" placeholder="Опишите, что должно быть в ролике…"></textarea>`;
    foot.innerHTML = `<button class="btn btn-primary btn-block" disabled>Сгенерировать</button>`;
    return;
  }
  const refs = ['@video1', ...t.chars.map((_, i) => '@image' + (i + 1))];
  const msg = (inner) => `<article class="msg">${inner}</article>`;
  const answer = (v) => `<div class="ans" style="--arn:${t.arn}"><video class="v${v}" src="${video(t)}" poster="${poster(t)}" muted loop playsinline controls></video>
      <div class="acts"><span class="done">Готово · ${coin()}${t.cost}</span>
        <button class="ib" title="Скачать" aria-label="Скачать">${ic('download')}</button><button class="ib" title="Повторить" aria-label="Повторить">${ic('repeat')}</button></div></div>`;
  feed.innerHTML = `<div class="tcard"><img src="${poster(t)}" alt="">
      <div><div class="label">Шаблон тренда</div><b>${esc(t.title)}</b>
        <p>${run ? 'Результат тренда перенесён сюда. Опишите в промпте, что поменять, и запустите ещё раз.' : 'Модель, параметры, промпт и файлы подставлены из тренда. Поправьте промпт и запустите.'}</p>
        <a class="lnk" href="/sindikat-prototypes/trends/${t.id}/">${ic('chevLeft')}К тренду</a></div></div>`
    + (run ? msg(`<div class="req"><div class="atts">${photos.filter(Boolean).map((p) => `<img src="${p}" alt="">`).join('')}</div><p class="bubble">Тренд «${esc(t.title)}»${run.wish ? '<br>' + esc(run.wish) : ''}</p><span class="label">из трендов</span></div>${answer(run.v)}`) : '');
  body.innerHTML = `
    <div class="tile2"><span class="mk">${esc(t.model.slice(0, 2))}</span><span class="tv"><span class="label">Модель</span><b>${esc(t.model)}</b></span>${ic('chevDown')}</div>
    <div class="tile2"><span class="tv"><span class="label">Режим</span><b>По референсам</b></span>${ic('chevDown')}</div>
    <div><div class="zhead"><span class="label">Референсы</span><span class="label">видео 1 · фото ${photos.filter(Boolean).length}/${t.chars.length}</span></div>
      <div class="refs"><div class="rf"><img src="${poster(t)}" alt=""><span class="bdg">${ic('film')}</span><span class="cap">@video1</span></div>
        ${t.chars.map((c, i) => photos[i]
          ? `<div class="rf" title="${esc(c.nm)}"><img src="${photos[i]}" alt=""><span class="cap">@image${i + 1}</span></div>`
          : `<button class="rf add" title="Добавить фото: ${esc(c.nm)}">${ic('plus')}<span class="cap">@image${i + 1}</span></button>`).join('')}</div></div>
    <div><textarea class="field" id="sprompt" rows="7" aria-label="Промпт">${esc(templatePrompt(t, run ? run.wish : ((d.wish || {})[t.id] || '').trim(), photos))}</textarea>
      <div class="ats">${refs.map((a) => `<button class="at" data-at="${a}" title="Вставить ссылку в промпт">${a}</button>`).join('')}</div></div>
    <div class="params2">${[['Формат', t.ar], ['Длительность', t.dur], ['Разрешение', t.res], ['Звук', t.audio ? 'Вкл' : 'Выкл']]
      .map(([k, v]) => `<div class="tile2"><span class="tv"><span class="label">${k}</span><b>${v}</b></span>${ic('chevDown')}</div>`).join('')}</div>`;
  foot.innerHTML = `<button class="btn btn-primary btn-block" id="sgen">Сгенерировать · ${coin()}${t.cost}</button>`;
  const prompt = body.querySelector('#sprompt');
  body.addEventListener('click', (e) => {
    const a = e.target.closest('[data-at]');
    if (!a) return;
    const p = prompt.selectionStart ?? prompt.value.length;
    prompt.value = prompt.value.slice(0, p) + a.dataset.at + ' ' + prompt.value.slice(p);
    prompt.focus();
  });
  // Запуск в Студии: сообщение-запрос, заглушка с таймером, затем результат
  foot.querySelector('#sgen').addEventListener('click', () => {
    const r = { id: Date.now(), slug: t.id, v: ((d.studio || []).length % 3) + 1, t0: Date.now() };
    const dd = db(); dd.studio = [...(dd.studio || []), r]; saveDb(dd);
    feed.insertAdjacentHTML('beforeend', msg(`<div class="req"><p class="bubble">${esc(prompt.value.split('\n')[0])}…</p><span class="label">только что</span></div>
      <div class="ans" style="--arn:${t.arn}" data-run="${r.id}"><div class="ph gen-shimmer"><span>${ic('film')} Генерируется · <span class="tm">0:00</span></span></div></div>`));
    feed.lastElementChild.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'end' });
    const box = feed.querySelector(`[data-run="${r.id}"]`);
    const tick = setInterval(() => {
      if (!isDone(r)) { box.querySelector('.tm').textContent = time(r); return; }
      clearInterval(tick);
      box.outerHTML = answer(r.v);
      toast(`${ic('ok')}<span>Ролик готов</span><a href="/sindikat-prototypes/library/">Мои работы</a>`);
    }, 500);
  });
}

/* ══════════ Мои работы (/sindikat-prototypes/library/, фильтр «Тренды» — ?f=trends) ══════════ */
const SEED = [
  { img: A + 'generated-image-16-2.webp', title: 'Зимнее утро', model: 'Nano Banana 2.1', ago: 26 * 3600e3 },
  { img: A + '1-491.webp', title: 'Портрет мастера', model: 'Nano Banana 2.1', ago: 50 * 3600e3 },
  { img: A + 'generated-image-27.webp', title: 'Свечи', model: 'Seedream 4.0', ago: 74 * 3600e3 },
  { img: A + 'flux-1-1.webp', title: 'Утро с кофе', model: 'FLUX 3.1', ago: 98 * 3600e3 },
];
function ago(ts) {
  const m = Math.round((Date.now() - ts) / 60e3);
  if (m < 1) return 'только что';
  if (m < 60) return `${m} мин назад`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h} ${plural(h, 'час', 'часа', 'часов')} назад`;
  const dd = Math.round(h / 24);
  return dd === 1 ? 'вчера' : `${dd} ${plural(dd, 'день', 'дня', 'дней')} назад`;
}
function initLibrary(root) {
  const d = db();
  const items = [
    ...(d.runs || []).map((r) => ({ kind: 'trend', type: 'video', t: T.find((x) => x.id === r.slug), r, at: r.t0 })),
    ...(d.studio || []).map((r) => ({ kind: 'studio', type: 'video', t: T.find((x) => x.id === r.slug), r, at: r.t0 })),
    ...SEED.map((s) => ({ kind: 'photo', type: 'image', s, at: Date.now() - s.ago })),
  ].filter((x) => x.t || x.s).filter((x) => x.kind === 'photo' || isDone(x.r)).sort((a, b) => b.at - a.at);
  const F = [['all', 'Все', () => true], ['video', 'Видео', (x) => x.type === 'video'], ['image', 'Фото', (x) => x.type === 'image'], ['trends', 'Тренды', (x) => x.kind === 'trend']];
  let f = new URLSearchParams(location.search).get('f');
  if (!F.some(([k]) => k === f)) f = 'all';
  root.innerHTML = header(null) + `<main class="lib"><h1>Мои работы</h1><div class="cats lfilters" role="group" aria-label="Фильтр"></div><div class="lgrid" id="lgrid"></div></main>`;
  const cats = root.querySelector('.lfilters'), grid = root.querySelector('#lgrid');
  const card = (x) => {
    const img = x.s ? x.s.img : poster(x.t);
    const title = x.s ? x.s.title : x.kind === 'trend' ? x.t.title : 'Тренд: ' + x.t.title;
    const model = x.s ? x.s.model : x.t.model;
    return `<article class="lcard">
      <div class="lmedia"><img class="${x.r ? 'v' + x.r.v : ''}" src="${img}" alt="">${x.kind === 'trend' ? '<span class="ltag">Тренд</span>' : ''}<span class="ltype">${ic(x.type === 'video' ? 'film' : 'image')}</span></div>
      <div class="linfo"><b>${esc(title)}</b><span class="label">${esc(model)} · ${ago(x.at)}</span></div>
      <div class="lacts">${x.t ? `<a class="btn btn-secondary btn-sm" href="${studioHref(x.t, x.kind === 'trend' ? x.r : null)}" aria-label="Доработать в Студии">${ic('pen')}Доработать</a>` : ''}
        <button class="ib" title="Скачать" aria-label="Скачать">${ic('download')}</button></div>
    </article>`;
  };
  function render() {
    cats.innerHTML = F.map(([k, l, fn]) => `<button class="cat" aria-pressed="${k === f}" data-f="${k}">${l}<span class="n">${items.filter(fn).length}</span></button>`).join('');
    const list = items.filter(F.find(([k]) => k === f)[2]);
    grid.innerHTML = list.map(card).join('') || `<div class="lempty"><p>${f === 'trends' ? 'Здесь появятся результаты трендов' : 'Пока пусто'}</p><a class="btn btn-secondary" href="/sindikat-prototypes/trends/">${ic('flame')}Выбрать тренд</a></div>`;
    history.replaceState(null, '', f === 'all' ? '/sindikat-prototypes/library/' : '/sindikat-prototypes/library/?f=' + f);
  }
  cats.addEventListener('click', (e) => { const b = e.target.closest('[data-f]'); if (b) { f = b.dataset.f; render(); } });
  render();
}

/* Меню аккаунта в шапке и «≡» на телефоне */
function wireHeader() {
  const burger = document.querySelector('.burger'), mm = document.getElementById('mmenu');
  if (burger && mm) {
    const set = (open) => { mm.hidden = !open; burger.setAttribute('aria-expanded', String(open)); burger.innerHTML = ic(open ? 'x' : 'menu'); };
    burger.addEventListener('click', (e) => { e.stopPropagation(); set(mm.hidden); });
    document.addEventListener('click', (e) => { if (!mm.hidden && !mm.contains(e.target)) set(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !mm.hidden) { set(false); burger.focus(); } });
  }
  const btn = document.querySelector('.acct .me'), menu = document.querySelector('.acct-menu');
  if (!btn || !menu) return;
  btn.addEventListener('click', (e) => { e.stopPropagation(); const open = menu.hidden; menu.hidden = !open; btn.setAttribute('aria-expanded', String(open)); });
  document.addEventListener('click', (e) => { if (!menu.hidden && !menu.contains(e.target)) { menu.hidden = true; btn.setAttribute('aria-expanded', 'false'); } });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) { menu.hidden = true; btn.focus(); } });
}

// Демо для показа: будто пользователь уже сгенерировал 10 вариантов «Звенит январская вьюга»
(() => {
  const d = db();
  if (d.demoZvenit10) return;
  const id = 'zvenit-yanvarskaya-vyuga', now = Date.now();
  d.photos = { ...(d.photos || {}), [id]: [A + '1-491.webp', A + 'flux-1-1.webp'] };
  d.runs = [...(d.runs || []).filter((r) => r.slug !== id),
    ...[190, 150, 118, 95, 71, 52, 34, 21, 12, 4].map((min, i) => ({ id: now - min * 60e3, slug: id, v: (i % 4) + 1, t0: now - min * 60e3, wish: '' }))];
  d.demoZvenit10 = true;
  saveDb(d);
})();

// Правки менеджера из админки (db().admin) поверх исходных трендов; исходные герои — для «ИИ нашёл в ролике»
window.ORIG_CHARS = new Map(T.map((t) => [t.id, JSON.parse(JSON.stringify(t.chars))]));
Object.entries(db().admin || {}).forEach(([id, o]) => {
  const t = T.find((x) => x.id === id);
  if (t) Object.assign(t, Object.fromEntries(Object.entries(o).filter(([, v]) => v !== null && v !== undefined)));
});

const app = document.getElementById('app');
const page = app.dataset.page;
if (page === 'grid') initGrid(app);
else if (page === 'studio') initStudio(app);
else if (page === 'library') initLibrary(app);
else if (!page.startsWith('admin')) initTrend(app, app.dataset.slug); // админку запускает admin.js
wireHeader();
