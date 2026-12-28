// Макет на обычном хостинге: страницы и данные сайта лежат рядом в site/, запросы к серверу сюда не уходят
(() => {
  const base = document.baseURI, hist = History.prototype, real = location.href, nativeFetch = window.fetch.bind(window);
  // Адрес в строке не меняем: страницы /models/… на этом хостинге нет, обновление вкладки дало бы ошибку
  for (const m of ['pushState', 'replaceState']) history[m] = (state, title) => hist[m].call(history, state, title);
  hist.replaceState.call(history, null, '', '/models/kling-3-omni');
  addEventListener('load', () => setTimeout(() => hist.replaceState.call(history, history.state, '', real), 200));

  const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });
  window.fetch = async (input, init = {}) => {
    const url = new URL(typeof input === 'string' ? input : input.url || String(input), location.origin), path = url.pathname;
    if (url.href.startsWith(new URL('site/', base).href)) return nativeFetch(input, init);
    if ((init.method || 'GET') !== 'GET') return json({ error: { code: 'mockup', message: 'Это макет: генерации здесь не запускаются' } }, 403);
    if (path === '/api/catalog') {
      const get = (s) => nativeFetch(new URL(`site/catalog-${s}.json`, base)), section = url.searchParams.get('section');
      if (section) return get(section);
      // Меню в шапке просит каталог целиком: складываем его из четырёх разделов
      const all = await Promise.all(['text', 'image', 'video', 'audio'].map((s) => get(s).then((r) => r.json())));
      return json({ ...all[0], models: all.flatMap((c) => c.models) });
    }
    if (path === '/api/ab-trial/context') return json({ variant: 'none', userId: null });
    if (path.startsWith('/api/')) return json({ error: 'Нужен вход' }, 401);
    const page = path.match(/^\/(?:models\/([\w.-]+)|(image|video|audio|text))$/), h = new Headers(init.headers);
    if (!page || h.has('next-router-prefetch') || h.has('next-router-segment-prefetch')) return new Response('', { status: 404 });
    const r = await nativeFetch(new URL(`site/pages/${page[1] || page[2]}.txt`, base));
    const out = new Response(await r.text(), { status: r.status, headers: { 'content-type': 'text/x-component' } });
    Object.defineProperty(out, 'url', { value: url.href });
    return out;
  };
  // Остальные страницы (вход, тарифы, тренды) открываем на самом сайте
  document.addEventListener('click', (e) => {
    const a = e.target.closest?.('a[href]');
    if (!a) return;
    const u = new URL(a.getAttribute('href'), location.origin);
    if (u.origin !== location.origin || /^\/(models\/|(image|video|audio|text)$)/.test(u.pathname)) return;
    e.preventDefault();
    e.stopPropagation();
    window.open(`https://sindikat.ai${u.pathname}${u.hash}`, '_blank', 'noopener');
  }, true);
})();
