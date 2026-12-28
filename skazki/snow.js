// Падающий снег за содержимым страницы. Чтобы вернуть обычный фон, уберите класс ln-winter у body и этот файл.
(() => {
  const cv = document.getElementById('snow'), c = cv.getContext('2d');
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const rnd = (a, b) => a + Math.random() * (b - a);
  let W, H, flakes = [], last = 0, raf = 0;

  // Рисунки снежинок готовим один раз: мягкая точка и шестилучевая снежинка
  const sprite = (draw) => { const s = document.createElement('canvas'); s.width = s.height = 64; const x = s.getContext('2d'); x.translate(32, 32); draw(x); return s; };
  const dot = sprite((x) => { const g = x.createRadialGradient(0, 0, 0, 0, 0, 30); g.addColorStop(0, '#fff'); g.addColorStop(.35, '#ffffffd9'); g.addColorStop(1, '#fff0'); x.fillStyle = g; x.fillRect(-32, -32, 64, 64); });
  const star = sprite((x) => {
    x.strokeStyle = '#e3f4ff'; x.lineWidth = 3; x.lineCap = 'round';
    for (let i = 0; i < 6; i++) { x.beginPath(); x.moveTo(0, 0); x.lineTo(0, -27); x.moveTo(-7, -23); x.lineTo(0, -16); x.lineTo(7, -23); x.moveTo(-5, -13); x.lineTo(0, -8); x.lineTo(5, -13); x.stroke(); x.rotate(Math.PI / 3); }
  });

  // near: 0 – далёкая и медленная, 1 – близкая и быстрая
  const make = () => {
    const near = Math.random() ** 1.6, big = near > .45 && Math.random() < .45;
    return { x: rnd(0, W), y: rnd(-20, H), size: big ? rnd(14, 24) : 3 + near * 7, v: 16 + near * 38, sway: rnd(6, 22), t: rnd(0, 6.3), turn: rnd(-.5, .5), a: big ? rnd(.35, .6) : .3 + near * .5, img: big ? star : dot };
  };
  function size() {
    const k = Math.min(devicePixelRatio || 1, 2), w = innerWidth, h = innerHeight;
    if (w === W && Math.abs(h - H) < 120) return; // на телефоне высота прыгает вместе с адресной строкой
    W = w; H = h + 120; cv.width = W * k; cv.height = H * k; cv.style.height = H + 'px'; c.setTransform(k, 0, 0, k, 0, 0);
    flakes = Array.from({ length: Math.max(36, Math.min(130, Math.round(W * H / 12000))) }, make);
    if (calm.matches) paint(0);
  }
  function paint(dt) {
    c.clearRect(0, 0, W, H);
    for (const f of flakes) {
      f.y += f.v * dt; f.t += dt * .8;
      if (f.y > H + 20) { f.y = -20; f.x = rnd(0, W); }
      const x = f.x + Math.sin(f.t) * f.sway, text = Math.abs(x - W / 2) < 530; // над колонкой с текстом снег бледнее
      c.save(); c.globalAlpha = f.a * (text ? .4 : 1); c.translate(x, f.y);
      if (f.img === star) c.rotate(f.t * f.turn);
      c.drawImage(f.img, -f.size / 2, -f.size / 2, f.size, f.size); c.restore();
    }
  }
  const tick = (now) => { paint(Math.min((now - last) / 1000, .05)); last = now; raf = requestAnimationFrame(tick); };
  const run = () => { cancelAnimationFrame(raf); if (calm.matches) paint(0); else { last = performance.now(); raf = requestAnimationFrame(tick); } };
  addEventListener('resize', size); calm.addEventListener('change', run);
  size(); run();
})();
