/* ─── 1. PARTICLES ──────────────────── */
(function () {
  const cv = document.getElementById('bg-canvas');
  const cx = cv.getContext('2d');
  let W, H, pts = [];
  const N = 55;

  function resize() {
    W = cv.width  = window.innerWidth;
    H = cv.height = window.innerHeight;
  }

  function init() {
    pts = Array.from({ length: N }, () => ({
      x:  Math.random() * W,
      y:  Math.random() * H,
      vx: (Math.random() - .5) * .28,
      vy: (Math.random() - .5) * .28,
      r:  Math.random() * 1.2 + .3,
    }));
  }

  function tick() {
    cx.clearRect(0, 0, W, H);

    pts.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0) p.x = W; if (p.x > W) p.x = 0;
      if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;

      cx.beginPath();
      cx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      cx.fillStyle = 'rgba(200,169,110,0.15)';
      cx.fill();
    });

    for (let i = 0; i < N; i++) {
      for (let j = i + 1; j < N; j++) {
        const dx = pts[i].x - pts[j].x;
        const dy = pts[i].y - pts[j].y;
        const d  = Math.hypot(dx, dy);
        if (d < 110) {
          cx.beginPath();
          cx.moveTo(pts[i].x, pts[i].y);
          cx.lineTo(pts[j].x, pts[j].y);
          cx.strokeStyle = `rgba(200,169,110,${.05 * (1 - d / 110)})`;
          cx.lineWidth   = .5;
          cx.stroke();
        }
      }
    }

    requestAnimationFrame(tick);
  }

  resize(); init(); tick();
  window.addEventListener('resize', () => { resize(); init(); });
})();


/* ─── 2. TYPEWRITER ──────────────────── */
(function () {
  const el = document.getElementById('tw');
  const lines = [
    'Rəqəmlərin arxasındakı hekayəni tapıram.',
    'Data analitika üzrə inkişaf edirəm.',
    'Vizual həllərlə mürəkkəbliyi sadələşdirirəm.',
  ];
  let ti = 0, ci = 0, del = false;

  function run() {
    const cur = lines[ti];
    if (!del) {
      if (ci < cur.length) {
        el.textContent = cur.slice(0, ++ci);
        setTimeout(run, 62);
      } else {
        setTimeout(() => { del = true; run(); }, 2200);
      }
    } else {
      if (ci > 0) {
        el.textContent = cur.slice(0, --ci);
        setTimeout(run, 28);
      } else {
        del = false;
        ti  = (ti + 1) % lines.length;
        setTimeout(run, 400);
      }
    }
  }

  run();
})();


/* ─── 3. SCROLL REVEAL ───────────────── */
(function () {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: .1, rootMargin: '0px 0px -35px 0px' });

  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
})();


/* ─── 4. SKILL BARS ──────────────────── */
(function () {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const w = e.target.getAttribute('data-w');
        setTimeout(() => { e.target.style.width = w + '%'; }, 180);
        io.unobserve(e.target);
      }
    });
  }, { threshold: .3 });

  document.querySelectorAll('.si-fill').forEach(b => io.observe(b));
})();


/* ─── 5. TERMINAL ────────────────────── */
(function () {
  const out = document.getElementById('t-out');
  const inp = document.getElementById('t-in');

  const CMDS = {
    'kömək': `
  GitHub    →  github.com/atrax369
  E-mail    →  abbasovrman@gmail.com
  nömrə     →  +994 50 629 41 45
  Şəhər    →  Bakı, Azərbaycan
  Uni      →  ADNSU — Kompüter Elmləri
  ─────────────────────────────────────
  Əmrlər:  haqqimda · bacariqlar · temizle`,

    'haqqimda': `  Ad       :  Abbasov Rəman
  Doğum    :  2008, Sabirabadda
  Oxuyur   :  ADNSU, Kompüter Elmləri
  Maraq    :  Data analitika, qrafik dizayn`,

    'bacariqlar': `  Python · SQL · C/C++ · HTML/CSS/JS · Excel
  Analitik düşüncə · Problem həll · Komanda işi
  Figma · Tableau · Power BI · Matplotlib`,

    'temizle': '__CLR__',
    'clear':   '__CLR__',
    'salam':   '  Salam! Necəsən? 👋',
    'github':  '  github.com/atrax369',
    'help':    '  "kömək" yazın.',
  };

  function line(txt, cls) {
    if (txt === '__CLR__') {
      out.innerHTML = '<div class="tl tm">Terminal sıfırlandı.</div>';
      return;
    }
    txt.split('\n').forEach(t => {
      const d = document.createElement('div');
      d.className   = 'tl ' + cls;
      d.textContent = t;
      out.appendChild(d);
    });
    out.scrollTop = out.scrollHeight;
  }

  inp.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter') return;
    const raw = this.value.trim();
    if (!raw) return;
    line('❯ ' + raw, 'tc2');
    const cmd = raw.toLowerCase();
    line(CMDS[cmd] ?? `  "${raw}" tapılmadı. "kömək" yazın.`,
         CMDS[cmd] ? 'to' : 'te');
    this.value = '';
  });
})();
