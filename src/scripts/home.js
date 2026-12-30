// Homepage only: logo intro, scroll scenes and the phone showcase.
const $ = (i) => document.getElementById(i), R = document.documentElement;
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, small = matchMedia('(max-width:820px)').matches;
const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), io = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2), sm = (t) => { t = cl(t); return t * t * (3 - 2 * t); };
if (!calm) R.classList.add('m');

// ---------- logo intro
window.zlReady = true;
const intro = $('intro'), full = R.classList.contains('i1');
const finish = () => { R.classList.remove('i1', 'i2'); intro.remove(); };
if (full || R.classList.contains('i2')) {
  const lk = intro.querySelector('.lk'), [p1, p2] = lk.querySelectorAll('path'), word = lk.querySelector('b'), brand = document.querySelector('.brand'), out = 'cubic-bezier(.22,1,.36,1)', inOut = 'cubic-bezier(.72,0,.18,1)', all = [];
  const an = (e, k, o) => { const a = e.animate(k, { fill: 'both', ...o }); all.push(a); return a; };
  const T0 = full ? 1330 : 120;
  if (full) {
    [[p1, -30, -12], [p2, 30, 12]].forEach(([p, x, y]) => {
      an(p, [{ strokeDasharray: '1 1', strokeDashoffset: 1 }, { strokeDasharray: '1 1', strokeDashoffset: 0 }], { duration: 560, easing: 'cubic-bezier(.5,0,.2,1)' });
      an(p, [{ transform: `translate(${x}px,${y}px)` }, { transform: 'none' }], { duration: 620, delay: 300, easing: inOut });
      an(p, [{ fillOpacity: 0 }, { fillOpacity: 1 }], { duration: 260, delay: 700 });
    });
    an(word, [{ transform: 'translateX(-102%)' }, { transform: 'none' }], { duration: 620, delay: 860, easing: out });
    // Before the name appears the mark sits in the middle, then makes room for it.
    const shift = word.parentNode.offsetWidth / 2 + 20; an(lk.querySelector('svg'), [{ transform: `translateX(${shift}px) scale(.94)` }, { transform: 'none' }], { duration: 460, delay: 740, easing: out });
  } else { [p1, p2].forEach((p) => (p.style.fillOpacity = 1)); an(lk, [{ opacity: 0 }, { opacity: 1 }], { duration: 160 }); }
  const a = lk.getBoundingClientRect(), b = brand.getBoundingClientRect(), svg = brand.querySelector('svg').getBoundingClientRect(), mk = lk.querySelector('svg'), s = svg.width / mk.clientWidth;
  an(lk, [{ transform: 'none' }, { transform: `translate(${svg.left - a.left}px,${b.top + b.height / 2 - a.top - (a.height * s) / 2}px) scale(${s})` }], { duration: full ? 720 : 480, delay: T0, easing: inOut });
  const [ha, hb] = intro.querySelectorAll('i');
  an(ha, [{ transform: 'none' }, { transform: 'translateY(-56%)' }], { duration: full ? 780 : 520, delay: T0 + 40, easing: inOut });
  an(hb, [{ transform: 'none' }, { transform: 'translateY(56%)' }], { duration: full ? 780 : 520, delay: T0 + 40, easing: inOut }).finished.then(finish, finish);
  // Any scroll, tap or key press hurries it along.
  const skip = () => { all.forEach((x) => (x.playbackRate = 5)); R.style.setProperty('--d', '0s'); };
  ['wheel', 'touchstart', 'pointerdown', 'keydown'].forEach((e) => addEventListener(e, skip, { once: true, passive: true }));
} else finish();

// One button stops the clock words. With reduced motion they never move.
const ps = $('ps'); let held = false, seen = true;
ps.hidden = calm; ps.onclick = () => { held = !held; ps.textContent = `${held ? 'Play' : 'Pause'} motion`; };
new IntersectionObserver(([e]) => { seen = e.isIntersecting; }).observe($('hero'));

// ---------- clock words: each letter of the headline's last line changes like a digit on a digital clock
const OFFERS = ['useful software', 'websites', 'online stores', 'mobile apps', 'online software', 'chatbots', 'automation', 'custom tools'];
if (!calm) {
  const clk = $('clk'), now = clk.firstElementChild, dot = $('dot'), REST = 2300, GAP = 38, FALL = 150, LAND = 230, H = 0.47, UP = -0.12, DOWN = 1.12;
  let n = 0, busy = false;
  const cut = (el, a, b) => { el.style.clipPath = `inset(${a}em -1em calc(100% - ${b}em) -1em)`; };
  const spots = () => { const t = now.firstChild, r = document.createRange(), o = clk.getBoundingClientRect().left; return [...t.data].map((_, i) => { r.setStart(t, i); r.setEnd(t, i + 1); return r.getBoundingClientRect().left - o; }); };
  const turn = () => {
    busy = true;
    const from = OFFERS[n], xa = spots(), wa = dot.offsetLeft; n = (n + 1) % OFFERS.length;
    const to = (now.textContent = OFFERS[n]); clk.classList.add('go'); measure();
    const xb = spots(), wb = dot.offsetLeft, L = Math.max(from.length, to.length), T = GAP * (L - 1) + FALL + LAND;
    // One digit per letter, each with four layers: the new letter, the old lower half, and the two halves of the falling leaf.
    const set = Array.from({ length: L }, (_, i) => {
      const o = from[i] || ' ', w = to[i] || ' ', d = document.createElement('i'), v = [w, o, o, w].map((c) => { const e = d.appendChild(document.createElement('b')); e.textContent = c; return e; });
      cut(v[2], UP, H + 0.008); cut(v[3], H - 0.008, DOWN); clk.append(d);
      // Old halves stay where the old word was, new halves sit where the new word will be.
      [xb, xa, xa, xb].forEach((x, k) => { v[k].style.left = `${x[i] ?? 0}px`; });
      return { d, v, q: -1 };
    });
    const t0 = performance.now();
    const step = (t) => {
      // A longer word needs the square out of the way first. A shorter one lets it follow the last letter.
      const e = io(cl(wb > wa ? (t - t0) / (T * 0.62) : ((t - t0) / T - 0.42) / 0.58));
      dot.style.transform = `translateX(${(wa - wb) * (1 - e)}px)`;
      set.forEach((s, i) => {
        const k = cl(t - t0 - i * GAP, 0, FALL + LAND); if (k === s.q) return; s.q = k;
        const [next, low, top, bot] = s.v, a = cl(k / FALL), b = cl((k - FALL) / LAND), c = Math.cos((a * a * Math.PI) / 2);
        // The leaf drops, lands at 45% of the second part, then knocks back once.
        const f = b < 0.45 ? Math.sin(((b / 0.45) * Math.PI) / 2) : 1 - 0.1 * Math.sin(((b - 0.45) / 0.55) * Math.PI) * (1 - b);
        top.style.transform = `scaleY(${c})`; top.style.opacity = c < 0.02 ? 0 : 0.45 + 0.55 * c; cut(next, UP, H - (H - UP) * c);
        bot.style.transform = `scaleY(${f})`; bot.style.opacity = b ? 0.55 + 0.45 * f : 0; cut(low, b < 0.45 ? H + (DOWN - H) * f : DOWN, DOWN);
      });
      if (t - t0 < T) requestAnimationFrame(step); else { set.forEach((s) => s.d.remove()); clk.classList.remove('go'); dot.style.transform = ''; busy = false; }
    };
    step(t0); requestAnimationFrame(step);
  };
  let due = 0;
  setInterval(() => {
    const idle = held || !seen || document.hidden || intro.isConnected || scrollY > innerHeight * 0.04;
    due = idle || busy ? 0 : due + 100; if (due >= REST) { due = 0; turn(); }
  }, 100);
}

// ---------- scroll scenes
const work = $('work'), dk = [...document.querySelectorAll('[data-dk]')], names = [...document.querySelectorAll('.names b')], caps = [...document.querySelectorAll('.cap-i')], tints = [...document.querySelectorAll('.tints i')], tabs = [...document.querySelectorAll('.tabs button')], N = 4;
let gl = false; if (!calm) try { gl = !!document.createElement('canvas').getContext('webgl2'); } catch { /* flat phones stay */ }
if (gl) work.classList.add('live');
// Websites: each window moves to its next screen, rests, then moves on as it passes up the page.
const webs = [...document.querySelectorAll('.web')].map((e) => ({ e, reels: [...e.querySelectorAll('.reel')].map((r) => [r, r.children.length - 1]), top: 0, h: 0 }));
const roll = (w) => { const t = cl((y + vh * 0.72 - w.top - w.h * 0.5) / (vh * 0.62)); w.reels.forEach(([r, n]) => { const u = Math.min(n, t * 2), i = Math.min(n - 1, Math.floor(u)); r.style.transform = `translate3d(0,${-100 * (i + io(cl((u - i - 0.2) / 0.6)))}%,0)`; }); };
if (!calm) { const o = new IntersectionObserver((s) => s.forEach((x) => { if (x.isIntersecting) { x.target.querySelectorAll('img').forEach((m) => { m.loading = 'eager'; }); o.unobserve(x.target); } }), { rootMargin: '100% 0px' }); webs.forEach((w) => o.observe(w.e)); }
let vw, vh, box, d, y = scrollY, run = false, last = 0, stage = null, near = false, mx = 0, my = 0, tx = 0, ty = 0;
const measure = () => { vw = R.clientWidth; vh = innerHeight; box = ['hero', 'work', 'approach'].map((i) => { const e = $(i); return [e.offsetTop, e.offsetHeight]; }); webs.forEach((w) => { w.top = w.e.getBoundingClientRect().top + scrollY; w.h = w.e.offsetHeight; }); let e = $('dot'), x = 0, t = 0; const w = e.offsetWidth, h = e.offsetHeight; while (e && e !== $('hero').firstElementChild) { x += e.offsetLeft; t += e.offsetTop; e = e.offsetParent; } d = [x, t, w, h]; stage?.size(); };
const prog = (i) => cl((y - box[i][0]) / (box[i][1] - vh));
const wipe = (el, p) => { if (p <= 0) { el.style.display = 'none'; return; } const q = 1 - io(p); el.style.display = 'block'; el.style.clipPath = `inset(${d[1] * q}px ${(vw - d[0] - d[2]) * q}px ${(vh - d[1] - d[3]) * q}px ${d[0] * q}px round ${d[2] * 0.13 * q}px)`; };
const START = 0.1;
const phones = (t) => {
  const p = (y - box[1][0]) / (box[1][1] - vh), title = 1 - sm((p - 0.045) / 0.06), enter = cl((p - 0.05) / 0.1), u = cl((p - START) / (1 - START)) * N, cur = Math.min(N - 1, Math.floor(u)), f = u - cur, k = cur + (cur < N - 1 ? io(cl((f - 0.6) / 0.4)) : 0) + (f - 0.3) * 0.05 * (1 - cl((f - 0.6) / 0.4));
  $('ghost').style.opacity = title * cl((p + 0.09) / 0.07); $('ghost').style.transform = `scale(${1 + (1 - title) * 0.12})`;
  const on = Math.round(cl(k, 0, N - 1)), e2 = sm((p - 0.1) / 0.05);
  names.forEach((n, i) => { const r = i - k, a = cl(1 - Math.abs(r) * 1.9) * e2; n.style.opacity = a * 0.17; n.style.transform = `translate3d(${r * 46}vw,0,0)`; });
  tints.forEach((n, i) => { n.style.opacity = cl(1 - Math.abs(i - k)) * enter; });
  caps.forEach((n, i) => { const r = i - k, a = cl(1 - Math.abs(r) * 3.2) * e2; n.style.opacity = a; n.style.visibility = a > 0.02 ? 'visible' : 'hidden'; n.style.transform = `translate3d(0,${r * 60}px,0)`; });
  tabs.forEach((n, i) => n.setAttribute('aria-pressed', i === on)); tabs[0].parentNode.style.opacity = e2; tabs[0].parentNode.style.visibility = e2 > 0.02 ? 'visible' : 'hidden';
  $('ct').textContent = `0${on + 1} / 0${N}`;
  mx += (tx - mx) * 0.06; my += (ty - my) * 0.06;
  stage?.draw(k, cur, cl((f - 0.24) / 0.17), enter, t / 1000, mx, my);
};
const draw = (t) => {
  if (!calm) { const a = prog(0); wipe($('w1'), cl(a / 0.82)); wipe($('w2'), cl((a - 0.035) / 0.82)); const b = prog(2); $('slide').style.transform = vw > 820 ? `translate3d(${-b * 75}%,0,0)` : ''; $('bar').style.transform = `scaleX(${b})`; if (gl && near) phones(t); webs.forEach((w) => { if (y + vh > w.top - 200 && y < w.top + w.h + 200) roll(w); }); }
  const at = y + 30, h = $('hd'), inHero = y < box[0][0] + box[0][1] - vh * 0.6 && (calm || prog(0) < 0.5); h.classList.toggle('film', inHero); h.classList.toggle('in', (!calm && y < box[0][0] + box[0][1] && prog(0) >= 0.5) || dk.some((e) => { const o = e.offsetTop; return at >= o && at < o + e.offsetHeight; }));
};
const tick = (t) => { const f = 1 - Math.exp(-(Math.min(50, t - last) || 16) / 85); last = t; y += (scrollY - y) * f; if (Math.abs(scrollY - y) < 0.3) y = scrollY; draw(t); if (y !== scrollY || (near && gl)) requestAnimationFrame(tick); else run = false; };
const go = () => { if (!run) { run = true; last = performance.now(); requestAnimationFrame(tick); } };
addEventListener('scroll', go, { passive: true }); addEventListener('resize', () => { measure(); go(); });
if (gl) {
  addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') { tx = (e.clientX / vw) * 2 - 1; ty = 1 - (e.clientY / vh) * 2; } }, { passive: true });
  new IntersectionObserver(([e]) => { near = e.isIntersecting; if (near) go(); }).observe(work);
  const flat = () => { gl = false; stage = null; work.classList.remove('live'); measure(); go(); };
  // The 3D code and screens load once the visitor starts to scroll, or shortly after the page settles.
  let asked = false; const get = () => { if (asked) return; asked = true; import('./showcase.js').then((m) => m.start($('stage'), { small })).then((s) => { stage = s; s.size(); go(); }).catch(flat); };
  addEventListener('scroll', get, { once: true, passive: true }); setTimeout(get, 3200); $('stage').addEventListener('webglcontextlost', flat);
  tabs.forEach((b, i) => { b.onclick = () => { const span = box[1][1] - vh; scrollTo({ top: box[1][0] + span * (START + ((1 - START) * (i + (i ? 0.14 : 0.12))) / N), behavior: 'smooth' }); }; });
}
document.fonts.ready.then(() => { measure(); y = scrollY; draw(performance.now()); }); measure(); draw(performance.now());
