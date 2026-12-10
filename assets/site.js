/* KPC · scripts communs : menu mobile, apparitions, parallaxe du bandeau, formulaires WhatsApp */
(() => {
  const WA = '22676321992', $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const burger = $('#burger');
  if (burger) {
    const set = o => { document.body.classList.toggle('nav-open', o); burger.setAttribute('aria-expanded', o); document.body.style.overflow = o ? 'hidden' : ''; };
    burger.addEventListener('click', () => set(!document.body.classList.contains('nav-open')));
    $$('#navLinks a').forEach(a => a.addEventListener('click', () => set(false)));
    addEventListener('keydown', e => { if (e.key === 'Escape') set(false); });
    addEventListener('resize', () => { if (innerWidth > 1020) set(false); });
  }
  const onScroll = () => document.body.classList.toggle('scrolled', scrollY > 10);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // apparition douce des blocs
  const rv = $$('.rv');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => { const t = e.target; if (e.isIntersecting) t.classList.add('in'); else { t.classList.remove('in'); t.classList.toggle('up', e.boundingClientRect.top < 0); } }), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    rv.forEach(el => io.observe(el));
  } else rv.forEach(el => el.classList.add('in'));

  // bandeau : l'image avance et glisse avec le défilement
  const bgs = $$('.hero .bg,.pano .pbg');
  if (bgs.length && !matchMedia('(prefers-reduced-motion: reduce)').matches && matchMedia('(min-width:901px) and (hover:hover)').matches) {
    let tick = false;
    const upd = () => { tick = false; const y = Math.min(scrollY, 900); bgs.forEach(b => { b.style.transform = `translate3d(0,${(y * 0.25).toFixed(1)}px,0)`; }); };
    addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(upd); } }, { passive: true }); upd();
  }

  // formulaires : message prérempli envoyé sur WhatsApp
  $$('form.quote').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault(); const d = Object.fromEntries(new FormData(f));
    const txt = `Bonjour KPC, je suis ${d.nom}${d.societe ? ' (' + d.societe + ')' : ''}.\nService : ${d.volet || f.dataset.volet || 'Autre'}\n${d.message}`;
    const u = `https://wa.me/${WA}?text=${encodeURIComponent(txt)}`; if (!window.open(u, '_blank')) location.href = u;
  }));
})();

/* ── motion design ── */
(() => {
  const $$ = (s, r = document) => [...r.querySelectorAll(s)], red = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // barre de progression
  const bar = document.createElement('div'); bar.className = 'progress'; document.body.appendChild(bar);
  const pr = () => { const h = document.documentElement.scrollHeight - innerHeight; bar.style.transform = `scaleX(${h > 0 ? Math.min(1, scrollY / h) : 0})`; };
  addEventListener('scroll', pr, { passive: true }); pr();
  // titre mot par mot
  $$('.hero h1,.home-hero h1,.cine h1').forEach(h => {
    let i = 0;
    const wrap = n => { [...n.childNodes].forEach(c => {
      if (c.nodeType === 3) { const f = document.createDocumentFragment(); c.textContent.split(/(\s+)/).forEach(t => { if (!t) return; if (/^\s+$/.test(t)) f.appendChild(document.createTextNode(' ')); else if (/^[.,!?;:…]+$/.test(t)) { const pv = c.previousSibling, lw = pv && pv.querySelectorAll ? [...pv.querySelectorAll('.w>span')].pop() : null; if (lw) lw.append(t); else f.appendChild(document.createTextNode(t)); } else { const w = document.createElement('span'); w.className = 'w'; w.innerHTML = `<span style="--i:${i++}">${t}</span>`; f.appendChild(w); } }); c.replaceWith(f); }
      else if (c.nodeType === 1) wrap(c); }); };
    wrap(h);
    $$('em', h).forEach(e => { e.style.display = 'inline'; });
  });
  $$('.hero').forEach(h => { ['a', 'b'].forEach(k => { const o = document.createElement('i'); o.className = 'orb ' + k; h.appendChild(o); }); });
  // puces séquencées
  $$('.points').forEach(u => { [...u.children].forEach((li, k) => li.style.setProperty('--k', k)); });
  if ('IntersectionObserver' in window) { const io = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('in', e.isIntersecting)), { threshold: .3 }); $$('.points,.route').forEach(e => io.observe(e)); }
  else $$('.points,.route').forEach(e => e.classList.add('in'));
  // compteurs
  const cnt = el => { const to = +el.dataset.to, t0 = performance.now(), k = el._k = (el._k || 0) + 1; const f = t => { if (el._k !== k) return; const p = Math.min(1, (t - t0) / 1600); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))) + (el.dataset.suf || ''); if (p < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); };
  if ('IntersectionObserver' in window) { const io2 = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) cnt(e.target); else { e.target._k = (e.target._k || 0) + 1; e.target.textContent = '0'; } }), { threshold: .6 }); $$('[data-to]').forEach(e => io2.observe(e)); }
  // inclinaison 3D des cartes + boutons magnétiques
  if (!red && matchMedia('(hover:hover)').matches) {
    $$('.scard').forEach(c => { c.addEventListener('mousemove', e => { const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; c.style.transform = `perspective(800px) rotateY(${x * 9}deg) rotateX(${-y * 9}deg) translateY(-6px)`; }); c.addEventListener('mouseleave', () => { c.style.transform = ''; }); });
    $$('.hero .btn,.band .btn').forEach(b => { b.addEventListener('mousemove', e => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .18}px,${(e.clientY - r.top - r.height / 2) * .25}px)`; }); b.addEventListener('mouseleave', () => { b.style.transform = ''; }); });
  }
  // transition entre pages
  const ptr = document.createElement('div'); ptr.className = 'ptr'; document.body.appendChild(ptr); requestAnimationFrame(() => requestAnimationFrame(() => ptr.classList.add('off')));
  $$('a[href$=".html"],a[href^="index"]').forEach(a => a.addEventListener('click', e => { if (e.metaKey || e.ctrlKey || a.target) return; const u = a.getAttribute('href'); e.preventDefault(); ptr.classList.remove('off'); ptr.classList.add('go'); setTimeout(() => { location.href = u; }, 260); }));
  addEventListener('pageshow', ev => { if (ev.persisted) { ptr.classList.remove('go'); ptr.classList.add('off'); } });
})();

/* ── diaporama du héros ── */
(() => {
  const root = document.querySelector('.cine'); if (!root) return;
  const sl = [...root.querySelectorAll('.sl')], bt = [...root.querySelectorAll('.cine-bar button')], gt = [...root.querySelectorAll('.ghost-t b')];
  const DUR = 7000; let i = 0, timer;
  root.style.setProperty('--dur', DUR / 1000 + 's');
  const show = n => {
    const p = i; i = (n + sl.length) % sl.length;
    sl.forEach((s, k) => s.classList.toggle('on', k === i));
    bt.forEach((b, k) => { b.classList.remove('on', 'done'); if (k < i) b.classList.add('done'); void b.offsetWidth; if (k === i) b.classList.add('on'); });
    gt.forEach((g, k) => { g.classList.remove('on', 'off'); if (k === i) g.classList.add('on'); else if (k === p) g.classList.add('off'); });
    clearTimeout(timer); timer = setTimeout(() => show(i + 1), DUR);
  };
  bt.forEach((b, k) => b.addEventListener('click', () => show(k)));
  document.addEventListener('visibilitychange', () => { if (document.hidden) clearTimeout(timer); else show(i); });
  timer = setTimeout(() => show(1), DUR);
})();
