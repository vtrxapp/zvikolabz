// Homepage opening: paper mess that sorts itself into an app. q runs from 0 (mess) to 1 (app).
const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), io = (t) => (t < 0.5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2);
// Where each paper lies: [x, y, turn, size]. Wide screens use pixels from the middle, phones use parts of the space.
const WIDE = [[-120, -190, -9, 1.12], [130, -235, 7, 1.08], [185, 15, 11, 1.12], [-190, 60, -13, 1.15], [5, 215, 5, 1.1]];
const FEW = [[-0.2, 0.05, -9, 0.8], [0.08, -0.36, 5, 0.8], [0.29, 0.13, 10, 0.72]], MANY = [[-0.24, -0.3, -9, 0.9], [0.18, -0.38, 7, 0.9], [0.28, 0.02, 11, 0.92], [-0.3, 0.12, -12, 0.92], [0, 0.38, 5, 0.9]];
const ROW = 84, TOP = 72;

export function startDesk(calm, delay) {
  const desk = document.getElementById('desk'), panel = desk.querySelector('.panel'), btn = document.getElementById('mess');
  const its = [...desk.querySelectorAll('.it')].map((e) => ({ e, paper: e.firstElementChild, ui: e.lastElementChild }));
  let q = calm ? 1 : 0, raf = 0, W, H, n, fit, wide, k, h;
  const size = () => {
    W = desk.clientWidth; H = desk.clientHeight - 56; n = H < 250 ? 2 : H < 440 ? 3 : 5; h = TOP + n * ROW + 10; fit = Math.min(1.08, W / 420, H / h); wide = innerWidth > 820; k = Math.min(1.2, H / 640, W / 600);
    panel.style.height = `${h}px`; panel.style.marginTop = `${-h / 2 - 28}px`; its.forEach(({ e }, i) => { e.style.display = i < n ? '' : 'none'; });
  };
  const lay = () => {
    const o = cl((q - 0.12) / 0.4); panel.style.opacity = o; panel.style.transform = `scale(${fit * (0.94 + 0.06 * io(o))})`;
    its.forEach(({ e, paper, ui }, i) => {
      if (i >= n) return;
      const t = io(cl((q - i * 0.075) / 0.64)), s = wide ? WIDE[i] : (n < 5 ? FEW : MANY)[i], u = 1 - t, m = wide ? k : 1, f = cl((t - 0.5) / 0.2);
      const x = (wide ? s[0] * k : s[0] * W) * u, y = (wide ? s[1] * k : s[1] * H) * u + (-h / 2 + TOP + 37 + i * ROW) * fit * t - 65;
      e.style.transform = `translate3d(${x}px,${y}px,0) rotate(${s[2] * u}deg) scale(${s[3] * m * u + fit * t})`; paper.style.opacity = 1 - f; ui.style.opacity = f;
    });
  };
  const run = (to, wait = 0) => {
    cancelAnimationFrame(raf); btn.textContent = to ? 'Make a mess' : 'Sort it out';
    if (calm) { q = to; return lay(); }
    const from = q, t0 = performance.now() + wait, D = to ? 2300 : 1500;
    const step = (t) => { const p = cl((t - t0) / D); q = from + (to - from) * p; lay(); if (p < 1) raf = requestAnimationFrame(step); else btn.hidden = false; };
    raf = requestAnimationFrame(step);
  };
  let goal = 1; btn.hidden = !calm; desk.onclick = () => { if (!btn.hidden) run((goal = 1 - goal)); };
  addEventListener('resize', () => { size(); lay(); });
  size(); lay(); desk.classList.add('on'); if (!calm) run(1, delay);
}
