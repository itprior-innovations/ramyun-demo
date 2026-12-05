/* RAMYUN hero engine: scroll-scrubbed WebP frame sequence on a canvas (vanilla JS) */
(() => {
  const $ = s => document.querySelector(s);
  const hero = $('#hero'), cv = $('#asm');
  if (!hero || !cv || typeof CONFIG === 'undefined') return;
  const F = CONFIG.frames.hero, N = F.count;
  const isMobile = () => innerWidth < 768;
  const url = i => (isMobile() ? F.mobilePath : F.path).replace('%04d', String(i + 1).padStart(4, '0'));
  const st = { images: [], loaded: 0, current: 0, target: 0, last: -1, mobile: isMobile() };
  const ctx = cv.getContext('2d', { alpha: false });
  const bar = $('.bar u'), steps = [...document.querySelectorAll('.st')];
  const pre = $('#pre'), preN = $('#pre-n');
  hero.style.height = isMobile() ? CONFIG.heroHeight.mobile : CONFIG.heroHeight.desktop;

  function load(from, to) {
    const jobs = [];
    for (let i = from; i < to && i < N; i++) {
      if (st.images[i]) continue;
      jobs.push(new Promise(res => {
        const im = new Image(); im.src = url(i);
        const done = ok => { if (ok) st.images[i] = im; st.loaded++; if (preN) preN.textContent = Math.round(st.loaded / N * 100) + '%'; res(); };
        im.onload = () => (im.decode ? im.decode().then(() => done(true), () => done(true)) : done(true));
        im.onerror = () => done(false);
      }));
    }
    return Promise.all(jobs);
  }

  function draw() {
    const idx = Math.round(st.current);
    if (idx === st.last) return;
    let im = st.images[idx];
    for (let d = 1; d < 12 && !im; d++) im = st.images[idx - d] || st.images[idx + d];
    if (!im) return;
    st.last = idx;
    const dpr = Math.min(devicePixelRatio || 1, 2), w = cv.clientWidth, h = cv.clientHeight;
    if (cv.width !== Math.round(w * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); }
    ctx.fillStyle = CONFIG.bg; ctx.fillRect(0, 0, cv.width, cv.height);
    const iw = im.naturalWidth, ih = im.naturalHeight;
    const s = cv.width >= cv.height ? Math.max(cv.width / iw, cv.height / ih) : cv.width / iw; // cover on landscape, width-fit on portrait
    const dw = iw * s, dh = ih * s;
    ctx.drawImage(im, (cv.width - dw) / 2, (cv.height - dh) / 2, dw, dh);
  }

  const progress = () => {
    const r = hero.getBoundingClientRect(), tot = hero.offsetHeight - innerHeight;
    return tot <= 0 ? 0 : Math.max(0, Math.min(1, -r.top / tot));
  };

  function tick() {
    const p = progress();
    st.target = p * (N - 1);
    st.current += (st.target - st.current) * CONFIG.ease;
    if (Math.abs(st.target - st.current) < 0.01) st.current = st.target;
    draw();
    if (bar) bar.style.width = p * 100 + '%';
    const b = CONFIG.beats.findIndex(c => p >= c.from && p < c.to + (c.to >= 1 ? 1 : 0));
    steps.forEach((el, j) => el.classList.toggle('on', j === b));
    requestAnimationFrame(tick);
  }

  addEventListener('resize', () => {
    const m = isMobile();
    hero.style.height = m ? CONFIG.heroHeight.mobile : CONFIG.heroHeight.desktop;
    if (m !== st.mobile) { st.mobile = m; st.images = []; st.loaded = 0; st.last = -1; load(0, N); }
    st.last = -1;
  });

  // first 30 frames gate the preloader, the rest stream in behind it
  load(0, 30).then(() => {
    st.last = -1; draw(); if (pre) pre.classList.add('gone');
    requestAnimationFrame(tick);
    load(30, N);
  });
})();
