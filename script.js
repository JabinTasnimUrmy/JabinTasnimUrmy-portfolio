/* Jabin Tasnim Urmy — portfolio v3 interactions */
(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- mobile nav ---------- */
  const toggle = document.getElementById('navToggle');
  const links = document.getElementById('navLinks');
  toggle.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
  });
  links.addEventListener('click', e => {
    if (e.target.tagName === 'A') { links.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); }
  });

  /* ---------- typed roles ---------- */
  const roles = ['HPC Engineer', 'AI / ML Engineer', 'Software Engineer', 'DevOps Engineer' , 'Data Engineer'];
  const roleEl = document.getElementById('roleType');
  if (reduced) roleEl.textContent = 'HPC & AI/ML Engineer';
  else {
    let r = 0, i = 0, del = false;
    (function tick() {
      const w = roles[r];
      roleEl.textContent = w.slice(0, i);
      if (!del && i < w.length) { i++; setTimeout(tick, 70); }
      else if (!del) { del = true; setTimeout(tick, 1700); }
      else if (i > 0) { i--; setTimeout(tick, 32); }
      else { del = false; r = (r + 1) % roles.length; setTimeout(tick, 350); }
    })();
  }

  /* ---------- scroll: progress bar + aurora hue shift ---------- */
  const bar = document.getElementById('progressBar');
  const aurora = document.querySelector('.aurora');
  function onScroll() {
    const max = document.documentElement.scrollHeight - innerHeight;
    const p = max > 0 ? scrollY / max : 0;
    bar.style.width = (p * 100).toFixed(2) + '%';
    if (!reduced) aurora.style.setProperty('--hue', (p * 140).toFixed(1) + 'deg');
  }
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- reveal on scroll (in + out) ---------- */
  const revealables = document.querySelectorAll('.reveal-up,.reveal-left,.reveal-right');
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => e.target.classList.toggle('in', e.isIntersecting));
  }, { threshold: 0.12, rootMargin: '0px 0px -4% 0px' });
  revealables.forEach(el => io.observe(el));

  /* ---------- animated counters ---------- */
  const counters = document.querySelectorAll('.stat-num');
  const cio = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting || e.target.dataset.done) return;
      e.target.dataset.done = '1';
      const target = parseFloat(e.target.dataset.target);
      const dec = parseInt(e.target.dataset.decimal || '0', 10);
      if (reduced) { e.target.textContent = target.toFixed(dec); return; }
      const t0 = performance.now(), dur = 1600;
      (function step(t) {
        const k = Math.min(1, (t - t0) / dur);
        const eased = 1 - Math.pow(1 - k, 3);
        e.target.textContent = (target * eased).toFixed(dec);
        if (k < 1) requestAnimationFrame(step);
      })(t0);
    });
  }, { threshold: 0.5 });
  counters.forEach(c => cio.observe(c));

  /* ---------- project filters ---------- */
  const filters = document.querySelectorAll('.filter');
  const projects = document.querySelectorAll('.project');
  filters.forEach(f => f.addEventListener('click', () => {
    filters.forEach(x => x.classList.remove('is-active'));
    f.classList.add('is-active');
    const cat = f.dataset.filter;
    projects.forEach(p => {
      const show = cat === 'all' || (p.dataset.cat || '').split(' ').includes(cat);
      p.classList.toggle('hidden', !show);
      if (show) requestAnimationFrame(() => p.classList.add('in'));
    });
  }));

  /* ---------- 3D tilt on cards ---------- */
  if (!reduced && matchMedia('(pointer:fine)').matches) {
    document.querySelectorAll('.card-3d').forEach(card => {
      const shine = document.createElement('span');
      shine.className = 'shine';
      card.appendChild(shine);
      let raf = null;
      card.addEventListener('mousemove', e => {
        if (raf) return;
        raf = requestAnimationFrame(() => {
          const r = card.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width;
          const py = (e.clientY - r.top) / r.height;
          const max = r.width > 500 ? 4 : 7;
          card.style.transform =
            `perspective(900px) rotateY(${(px - .5) * max * 2}deg) rotateX(${(.5 - py) * max * 2}deg) translateY(-3px)`;
          card.style.setProperty('--mx', (px * 100) + '%');
          card.style.setProperty('--my', (py * 100) + '%');
          raf = null;
        });
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });

    /* subtle parallax on hero portrait */
    const portrait = document.getElementById('portrait3d');
    const heroSec = document.querySelector('.hero');
    if (portrait && heroSec) {
      heroSec.addEventListener('mousemove', e => {
        const r = heroSec.getBoundingClientRect();
        const dx = (e.clientX - r.left) / r.width - .5;
        const dy = (e.clientY - r.top) / r.height - .5;
        portrait.style.transform = `rotateY(${dx * 10}deg) rotateX(${-dy * 10}deg)`;
      });
      heroSec.addEventListener('mouseleave', () => { portrait.style.transform = ''; });
    }
  }

  /* ---------- footer year ---------- */
  document.getElementById('year').textContent = new Date().getFullYear();
})();
