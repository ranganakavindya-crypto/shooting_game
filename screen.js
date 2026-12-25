/* Always plays sideways on phones. If the phone is held upright the whole game is turned a quarter, so it fills the screen in landscape
   even where the browser cannot lock rotation (iPhone). SCREEN.W and SCREEN.H are the size of the game; x(e) and y(e) are where a finger is in the game. */
const SCREEN = {
  touch: matchMedia('(pointer:coarse)').matches, W: 0, H: 0, turned: false,
  x: e => SCREEN.turned ? e.clientY : e.clientX, y: e => SCREEN.turned ? innerWidth - e.clientX : e.clientY,
  box(el) { const r = el.getBoundingClientRect(); return SCREEN.turned ? {left:r.top, top:innerWidth - r.right, right:r.bottom, bottom:innerWidth - r.left, width:r.height, height:r.width} : r; },
  fit() {
    const w = innerWidth, h = innerHeight, S = SCREEN, t = S.turned = S.touch && h > w, W = S.W = t ? h : w, H = S.H = t ? w : h, r = document.documentElement, c = r.classList;
    c.toggle('is-turned', t); c.toggle('is-big', W >= 900 && H > 560); c.toggle('is-side', W >= 620); c.toggle('is-short', H <= 560 && W >= 560); c.toggle('is-slim', W < 560);
    for (const [k, v] of [['--W', W + 'px'], ['--H', H + 'px'], ['--vw', W / 100 + 'px'], ['--vmin', Math.min(W, H) / 100 + 'px'], ['--shift', w + 'px']]) r.style.setProperty(k, v);
  }
};
SCREEN.fit(); addEventListener('resize', SCREEN.fit); addEventListener('orientationchange', () => setTimeout(() => dispatchEvent(new Event('resize')), 250));
// While turned, lists and panels are scrolled by hand, because browsers disagree about which way a turned list should move
{ let d = null; const pane = t => { for (let e = t; e && e !== document.body; e = e.parentElement) if (e.scrollHeight > e.clientHeight + 2 && /auto|scroll/.test(getComputedStyle(e).overflowY) || e.scrollWidth > e.clientWidth + 2 && /auto|scroll/.test(getComputedStyle(e).overflowX)) return e; };
  addEventListener('pointerdown', e => { if (!SCREEN.turned) return; const p = pane(e.target); d = p && {id:e.pointerId, p, x:SCREEN.x(e), y:SCREEN.y(e), l:p.scrollLeft, t:p.scrollTop, far:0, v:0, u:0, at:e.timeStamp}; }, true);
  addEventListener('pointermove', e => { if (!d || e.pointerId !== d.id) return; const x = SCREEN.x(e), y = SCREEN.y(e), l = d.l + d.x - x, t = d.t + d.y - y, dt = Math.max(1, e.timeStamp - d.at); d.v = (l - d.p.scrollLeft) / dt; d.u = (t - d.p.scrollTop) / dt; d.at = e.timeStamp; d.far = Math.max(d.far, Math.hypot(d.x - x, d.y - y)); if (d.far > 8) { d.p.scrollLeft = l; d.p.scrollTop = t; } }, true);
  const end = e => { if (!d || e.pointerId !== d.id) return; const q = d; d = null; if (q.far <= 8) return; const stop = c => { c.stopPropagation(); c.preventDefault(); }; addEventListener('click', stop, {capture:true, once:true}); setTimeout(() => removeEventListener('click', stop, true), 60); let last = performance.now(); const glide = n => { const dt = Math.min(40, n - last); last = n; q.p.scrollLeft += q.v * dt; q.p.scrollTop += q.u * dt; q.v *= .94; q.u *= .94; if (!d && Math.hypot(q.v, q.u) > .03) requestAnimationFrame(glide); }; if (e.timeStamp - q.at < 60) requestAnimationFrame(glide); };
  addEventListener('pointerup', end, true); addEventListener('pointercancel', end, true); }
