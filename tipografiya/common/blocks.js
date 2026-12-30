// Блоки под формой: порядок одобрен на странице сказок и одинаков для всех шести тем.
// Шаги → кому подойдёт → примеры «запрос и результат» → текст → тарифы → вопросы → остальные темы.
// Шаг – всегда подзаголовок, картинка, текст. Для новой темы: тексты в texts.js и шесть файлов 16:9 в common/shagi (тема-1.webp … тема-6.webp), код не меняется.
const PAGE_KEY = window.KEY || (PAGES[location.hash.slice(1)] ? location.hash.slice(1) : 'bannery'), PAGE = PAGES[PAGE_KEY];
// Открытые темы и черновики живут отдельно и друг на друга не ссылаются. Чтобы вернуть тему в кластер, допишите её в OPEN (pages.js)
const MATES = Object.keys(PAGES).filter((k) => OPEN.includes(k) === OPEN.includes(PAGE_KEY)), STORE = `tipografiya-history${OPEN.includes(PAGE_KEY) ? '' : '-chernoviki'}`;
const photo = (k) => `<img src="../common/primery/${PAGE_KEY}-${k}.webp" alt="" loading="lazy" ${PAGE.scene ? 'width="600" height="800"' : 'width="800" height="640"'}/>`;
(() => {
  const T = TEXTS[PAGE_KEY], { how, about } = T, head = (h, p = '') => `<div class="t-head"><h2>${h}</h2>${p && `<p class="t-note">${p}</p>`}</div>`;
  document.getElementById('blocks').innerHTML = `
<section>${head(how.title, how.lead)}<ol class="t-steps">${how.steps.map(([h, p], i) => `<li><h3>${h}</h3><img src="../common/shagi/${PAGE_KEY}-${i + 1}.webp" alt="" width="1024" height="576" loading="lazy"/><p>${p}</p></li>`).join('')}</ol><button type="button" class="t-go t-cta" data-top>${how.cta}</button></section>
<section>${head('Кому подойдёт')}<ul class="t-who">${T.who.map(([h, p, k]) => `<li><svg viewBox="0 0 64 64" aria-hidden="true">${ZNACHKI[k]}</svg><div><h3>${h}</h3><p class="t-note">${p}</p></div></li>`).join('')}</ul></section>
<section>${head(T.exTitle, 'Слова запроса и то, что получилось. Любой можно взять за основу и поменять под себя.')}<div class="t-reqs${PAGE.scene ? ' tall' : ''}">${T.ex.map((k) => { const it = PAGE.items[k]; return `<article>${photo(k)}<div><p class="t-tag">${it.what} · ${it.style}</p><h3>${it.name}</h3><blockquote>«${it.wish}»</blockquote><button type="button" data-ex="${k}" aria-label="Взять за основу «${it.name}»">Взять за основу</button></div></article>`; }).join('')}</div></section>
<section class="t-text t-about"><h2>${about.title}</h2><div>${about.text.map((p) => `<p>${p}</p>`).join('')}<div id="about-more" hidden="until-found">${about.more}</div><button type="button" id="about-btn" aria-expanded="false" aria-controls="about-more">Читать дальше</button></div></section>
${PLANS_HTML.replaceAll('для печати до 8 см', PAGE.unit.note)}
<section class="t-text t-faq"><h2>Вопросы и ответы</h2><div>${T.faq.map(([q, a], i) => `<details${i ? '' : ' open'}><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></section>
${MATES.length > 1 ? `<section>${head('Что ещё сделать для печати')}<div class="t-grid five" id="more"></div></section>` : ''}`;
})();
