/* Case studies · Funnel v3. Gentle reveals, nav colour over navy sections, copy email, screenshot lightbox. */
(() => {
  /* gentle reveal on view (CSS hides .rv only when JS runs and motion is allowed) */
  const rvs = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
    rvs.forEach(el => io.observe(el));
  } else rvs.forEach(el => el.classList.add('in'));

  /* nav turns navy over the navy sections */
  const nav = document.getElementById('nav');
  const darkZones = [...document.querySelectorAll('section.dark')];
  const frame = () => nav.classList.toggle('dark', darkZones.some(z => { const r = z.getBoundingClientRect(); return r.top <= 28 && r.bottom >= 28; }));
  let ticking = false;
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { frame(); ticking = false; }); } }, { passive: true });
  addEventListener('resize', frame);
  frame();

  /* copy email */
  const copyBtn = document.getElementById('copy-email'), status = document.getElementById('copy-status');
  if (copyBtn) {
    const addr = copyBtn.dataset.email;
    const fallback = () => { const t = document.createElement('textarea'); t.value = addr; t.setAttribute('readonly', ''); t.style.position = 'fixed'; t.style.opacity = '0'; document.body.appendChild(t); t.select(); let ok = false; try { ok = document.execCommand('copy'); } catch (e) {} t.remove(); return ok; };
    const done = ok => { status.textContent = ok ? 'Copied' : 'Press Cmd+C to copy'; copyBtn.textContent = ok ? 'Copied' : 'Copy'; setTimeout(() => { copyBtn.textContent = 'Copy'; status.textContent = ''; }, 2200); };
    copyBtn.addEventListener('click', () => {
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(addr).then(() => done(true), () => done(fallback()));
      else done(fallback());
    });
  }

  /* screenshot lightbox: links open the full image without JS; with JS they open a native dialog */
  const lb = document.getElementById('lb');
  if (lb && typeof lb.showModal === 'function') {
    const img = lb.querySelector('img'), cap = lb.querySelector('figcaption');
    let opener = null;
    document.querySelectorAll('a.shot').forEach(a => a.addEventListener('click', ev => {
      ev.preventDefault(); opener = a;
      const t = a.querySelector('img');
      img.src = a.href; img.alt = t.alt; cap.textContent = a.dataset.cap || '';
      lb.showModal();
    }));
    lb.querySelector('.lb-close').addEventListener('click', () => lb.close());
    lb.addEventListener('click', ev => { if (ev.target === lb) lb.close(); });
    lb.addEventListener('close', () => { img.removeAttribute('src'); if (opener) opener.focus(); });
  }
})();
