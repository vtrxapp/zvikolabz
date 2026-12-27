// The rotating phone showcase. Drawn live in 3D with three.js, no video.
import * as T from 'three';

export const apps = [
  { id: 'tariro', tint: '#E8674F', body: '#5b4a44', back: '#2a1f1b' },
  { id: 'vtrx', tint: '#00A3FF', body: '#3b4148', back: '#0b0e12' },
  { id: 'riply', tint: '#7C6CFF', body: '#b9c4d2', back: '#dfe7f0' },
  { id: 'vaultex', tint: '#CDF83C', body: '#5c6352', back: '#b9e02f' },
];
const PI = Math.PI, clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), smooth = (t) => { t = clamp(t); return t * t * t * (t * (t * 6 - 15) + 10); }, mix = (a, b, t) => a + (b - a) * t;
const W = 1.43, H = 2.99, D = 0.15;

const rounded = (w, h, r) => {
  const s = new T.Shape(), x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -PI / 2, 0); s.lineTo(x + w, y + h - r); s.absarc(x + w - r, y + h - r, r, 0, PI / 2);
  s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, PI / 2, PI); s.lineTo(x, y + r); s.absarc(x + r, y + r, r, PI, PI * 1.5); return s;
};
const face = (w, h, r) => {
  const g = new T.ShapeGeometry(rounded(w, h, r), 14), p = g.attributes.position, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / w + 0.5, p.getY(i) / h + 0.5);
  return g;
};
const slab = (w, h, r, d, b) => { const g = new T.ExtrudeGeometry(rounded(w - b * 2, h - b * 2, r - b), { depth: d - b * 2, bevelThickness: b, bevelSize: b, bevelSegments: 5, curveSegments: 14 }); g.translate(0, 0, -(d - b * 2) / 2); return g; };

export async function start(canvas, { small = false, onReady } = {}) {
  const renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setClearColor(0, 0); renderer.toneMapping = T.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.15;
  const scene = new T.Scene(), camera = new T.PerspectiveCamera(26, 1, 0.1, 60);

  // A small photo studio: soft boxes that the metal and glass reflect.
  const studio = new T.Scene(); studio.background = new T.Color('#05090f');
  const box = (x, y, z, w, h, c, k) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(k), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); studio.add(m); };
  box(-6, 2, 3, 1.6, 9, '#ffffff', 9); box(6, 3, 1, 1, 8, '#cfe6ff', 11); box(0, 8, 0, 8, 2, '#ffffff', 5); box(0, 1, -8, 10, 5, '#5b8fc0', 1.3); box(2, -7, 3, 7, 2, '#224', 2);
  const pm = new T.PMREMGenerator(renderer); scene.environment = pm.fromScene(studio, 0.02).texture; pm.dispose();
  const key = new T.DirectionalLight('#fff', 1.6); key.position.set(-3, 4, 6); scene.add(key);
  const rims = [-1, 1].map((s) => { const l = new T.PointLight('#fff', 0, 14, 1.6); l.position.set(s * 3.1, s * 0.7, -1.6); scene.add(l); return l; });

  const loader = new T.TextureLoader(), aniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const tex = (n, srgb) => loader.loadAsync(`/apps/${n}.webp?v=2`).then((t) => { t.anisotropy = aniso; if (srgb) t.colorSpace = T.SRGBColorSpace; return t; });
  const maps = await Promise.all(apps.map(async (a) => { const [A, B, C, I, P] = await Promise.all([tex(a.id + '-a'), tex(a.id + '-b'), tex(a.id + '-c'), tex(a.id + '-i', 1), tex(a.id + '-p', 1)]); return { A, B, C, I, P }; }));

  const G = { body: slab(W, H, 0.235, D, 0.03), glass: face(W - 0.03, H - 0.03, 0.22), screen: face(W - 0.1, H - 0.1, 0.185), isle: face(0.37, 0.108, 0.054), bump: slab(0.62, 0.62, 0.17, 0.05, 0.018), ring: new T.CylinderGeometry(0.125, 0.13, 0.05, 32), lens: new T.CircleGeometry(0.096, 32), flash: new T.CircleGeometry(0.034, 20), tile: slab(0.66, 0.66, 0.17, 0.12, 0.022), icon: face(0.63, 0.63, 0.158) };
  G.ring.rotateX(PI / 2);
  const bezel = new T.MeshBasicMaterial({ color: '#020304' }), lens = new T.MeshPhysicalMaterial({ color: '#05070c', roughness: 0.08, clearcoat: 1 }), flash = new T.MeshBasicMaterial({ color: '#fff3d6' });
  const gloss = new T.MeshPhysicalMaterial({ color: '#000', roughness: 0.09, envMap: scene.environment, transparent: true, blending: T.AdditiveBlending, depthWrite: false, envMapIntensity: 0.16, specularIntensity: 0.5 });
  const screenMat = (a, b) => new T.ShaderMaterial({
    uniforms: { a: { value: a }, b: { value: b }, m: { value: 0 }, dim: { value: 1 } },
    vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    // The next screen slides over the first one, the way a real app moves.
    fragmentShader: 'uniform sampler2D a,b;uniform float m,dim;varying vec2 v;void main(){float e=1.-m;vec3 c=texture2D(a,vec2(v.x+m*.28,v.y)).rgb*(1.-m*.45);c*=1.-.35*m*exp(-max(0.,e-v.x)*14.)*step(.001,m);if(m>.0005&&v.x>=e)c=texture2D(b,vec2(v.x-e,v.y)).rgb;gl_FragColor=vec4(c*dim,1.);}',
  });
  const phone = (app, a, b) => {
    const g = new T.Group(), metal = new T.MeshStandardMaterial({ color: app.body, envMap: scene.environment, metalness: 1, roughness: 0.27 }), rear = new T.MeshPhysicalMaterial({ color: app.back, envMap: scene.environment, roughness: 0.42, metalness: 0.15, clearcoat: 0.5, clearcoatRoughness: 0.35 });
    const add = (geo, m, x, y, z, flip) => { const o = new T.Mesh(geo, m); o.position.set(x, y, z); if (flip) o.rotation.y = PI; g.add(o); return o; };
    const s = screenMat(a, b), f = D / 2;
    add(G.body, metal, 0, 0, 0); add(G.glass, bezel, 0, 0, f + 0.001); add(G.screen, s, 0, 0, f + 0.0025); add(G.isle, bezel, 0, H / 2 - 0.165, f + 0.004); add(G.glass, gloss, 0, 0, f + 0.006);
    add(G.glass, rear, 0, 0, -f - 0.001, 1); add(G.bump, rear, 0.33, 1.1, -f - 0.02);
    [[0.46, 1.24], [0.46, 0.96], [0.2, 1.1]].forEach(([x, y]) => { add(G.ring, metal, x, y, -f - 0.055); add(G.lens, lens, x, y, -f - 0.082, 1); }); add(G.flash, flash, 0.2, 1.3, -f - 0.047, 1);
    [[-1, 0.72, 0.2], [-1, 0.42, 0.2], [-1, 1.02, 0.1], [1, 0.55, 0.34]].forEach(([sd, y, h]) => add(new T.BoxGeometry(0.022, h, 0.045), metal, sd * (W / 2 + 0.006), y, 0));
    g.userData = { s, metal, rear }; return g;
  };
  // Soft shadow that sits between the front phone and whatever is behind it.
  const sc = document.createElement('canvas'); sc.width = 128; sc.height = 192; const cx = sc.getContext('2d'); cx.filter = 'blur(17px)'; cx.fillStyle = '#000'; cx.beginPath(); cx.roundRect(38, 40, 52, 112, 12); cx.fill();
  const shadowMap = new T.CanvasTexture(sc);

  const sets = apps.map((app, i) => {
    const root = new T.Group(), M = maps[i], front = phone(app, M.A, M.B), second = phone(app, M.C, M.C), tile = new T.Group();
    tile.add(new T.Mesh(G.tile, new T.MeshPhysicalMaterial({ color: app.id === 'tariro' ? '#fff4ee' : app.id === 'riply' ? '#0a7bff' : app.id === 'vtrx' ? '#0a0a0a' : '#10130f', roughness: 0.25, clearcoat: 1 })));
    [0, 1].forEach((b) => { const f = new T.Mesh(G.icon, new T.MeshBasicMaterial({ map: M.I, toneMapped: false })); f.position.z = b ? -0.0615 : 0.0615; if (b) f.rotation.y = PI; tile.add(f); });
    const pw = M.P.image.width / 480, pill = new T.Mesh(new T.PlaneGeometry(pw, pw * M.P.image.height / M.P.image.width), new T.MeshBasicMaterial({ map: M.P, transparent: true, depthWrite: false, toneMapped: false }));
    const shadow = new T.Mesh(new T.PlaneGeometry(3.4, 5.1), new T.MeshBasicMaterial({ map: shadowMap, transparent: true, depthWrite: false, opacity: 0 }));
    pill.renderOrder = 3; shadow.renderOrder = -1; root.add(front, second, tile, pill, shadow); scene.add(root);
    return { root, front, second, tile, pill, shadow, color: new T.Color(app.tint) };
  });

  let wide = 1, vh = 1;
  const size = () => { const r = canvas.getBoundingClientRect(); if (!r.width) return; renderer.setPixelRatio(Math.min(devicePixelRatio || 1, small ? 1.75 : 2)); renderer.setSize(r.width, r.height, false); camera.aspect = r.width / r.height; wide = clamp((camera.aspect - 0.45) / 0.95); vh = r.height; camera.updateProjectionMatrix(); };
  size();
  // Send everything to the graphics card before it is needed, so the first scroll is smooth.
  for (const m of maps) for (const t of Object.values(m)) { renderer.initTexture(t); await new Promise((r) => setTimeout(r)); }
  await renderer.compileAsync(scene, camera); onReady?.();

  const tint = new T.Color();
  // k: which app is in front (0 to 3, with fractions while they change). cur: the app being shown.
  // swap: 0 to 1, from its first screen to its second.
  const draw = (k, cur, swap, enter, t, mx = 0, my = 0) => {
    const w = wide, z0 = mix(10.2, 9.35, w); camera.position.set(mx * 0.35, my * 0.22, z0); camera.lookAt(0, mix(0.06, 0.03, w), 0);
    tint.set(0); let sum = 0;
    sets.forEach((s, i) => {
      const r = i - k, a = Math.abs(r), sg = Math.sign(r) || 1, on = clamp(1 - a), near = smooth(on);
      s.root.visible = a < 1.72 && enter > 0.001; if (!s.root.visible) return;
      const turn = smooth((a - 0.02) / 0.98), th = r * 1.72, m = i < cur ? 1 : i === cur ? smooth(swap) : 0;
      // A spiral, not a row: each phone comes up from behind, turns to face you, then leaves over the other side.
      const R = mix(1.75, 3.1, w), x = Math.sin(th) * R, z = (Math.cos(th) - 1) * mix(2.6, 3.1, w), y = -r * mix(1.35, 0.95, w) + Math.sin(t * 0.9 + i) * 0.035 * near;
      const e = smooth(enter), lift = (1 - e) * -4.2;
      s.root.position.set(x, y + lift, z);
      const dim = mix(0.16, 1, near);
      s.front.rotation.set(0.05 + Math.sin(t * 0.7 + i) * 0.02 - my * 0.06 + sg * turn * 0.16, mix(-0.3, -0.36, w) + Math.sin(t * 0.55 + i) * 0.055 + mx * 0.14 + (m - 0.5) * 0.42 - sg * turn * PI * 1.22 + (1 - e) * -2.4, 0.055 - sg * turn * 0.24);
      s.front.position.set(mix(-0.2, -0.42, w) * near, 0, 0.35 * near);
      s.front.userData.s.uniforms.m.value = m; s.front.userData.s.uniforms.dim.value = dim;
      // The second phone slides out from behind the first.
      const out = smooth((on - 0.42) / 0.58) * e; s.second.visible = out > 0.002; s.second.scale.setScalar(mix(0.8, 0.94, out));
      s.second.position.set(mix(0, mix(0.58, 1.32, w), out), mix(0, 0.16, out) + Math.sin(t * 0.8 + 2) * 0.03, mix(-0.5, -1.25, out)); s.second.rotation.set(0.04, mix(0.2, -0.62, out) + mx * 0.1, -0.075 * out); s.second.userData.s.uniforms.dim.value = dim * mix(0.3, 0.84, out);
      s.shadow.position.set(s.front.position.x + 0.16, -0.12, -0.42); s.shadow.material.opacity = 0.85 * near * e;
      // The logo circles its own phone, in front and then behind, and arrives before it.
      const lead = r < 0 ? clamp(1.3 - a * 1.5) : clamp(1.5 - a * 1.15), ph = 2.62 + r * PI * 1.9 + Math.sin(t * 0.45 + i) * 0.13, or = mix(0.8, 1.4, w);
      s.tile.visible = lead > 0.01; s.tile.position.set(s.front.position.x + Math.cos(ph) * or, mix(1.18, 0.86, w) + Math.sin(ph) * 0.18 - r * 0.7 + Math.sin(t * 1.1 + i) * 0.045, Math.sin(ph) * 1.35 + 0.25);
      s.tile.scale.setScalar(smooth(lead) * mix(0.72, 1, w)); s.tile.rotation.set(-0.1 + Math.sin(t * 0.8) * 0.06, 0.34 + Math.sin(t * 0.6 + i) * 0.16 + r * PI * 2, 0.09);
      const pin = smooth((on - 0.62) / 0.38) * e; s.pill.visible = pin > 0.01; s.pill.material.opacity = pin; s.pill.position.set(mix(0.42, 0.62, w), mix(-0.98, -0.86, w) - (1 - pin) * 0.5 + Math.sin(t * 1.2 + i * 2) * 0.04, mix(0.75, 0.95, w)); s.pill.rotation.set(0, -0.2 + mx * 0.12, 0.03); s.pill.scale.setScalar(mix(0.66, 0.92, w));
      const env = mix(0.3, 1.15, near); [s.front, s.second].forEach((p) => { p.userData.metal.envMapIntensity = env; p.userData.rear.envMapIntensity = env; });
      if (near > 0) { tint.r += s.color.r * near; tint.g += s.color.g * near; tint.b += s.color.b * near; sum += near; }
    });
    if (sum) tint.multiplyScalar(1 / sum); rims.forEach((l) => { l.color.copy(tint); l.intensity = 46 * enter; });
    renderer.render(scene, camera);
  };
  return { draw, size };
}
