// Maquette 3D de la mosquée du Prophète ﷺ à Médine et des chambres de ses épouses, après le changement de qibla (an 2).
// D'après al-Bukhârî 446 (briques crues, toit de palmes, colonnes de troncs de palmiers), 428, 917 (minbar), 3584 (tronc qui pleure) ;
// dimensions approximatives d'après les historiens (environ 70 × 60 coudées au début ; agrandie après Khaybar).
window.Mosquee = function (root) {
  const T = window.THREE;
  root.innerHTML = '';
  const W = () => root.clientWidth || 600, H = () => Math.round(Math.min(540, Math.max(320, W() * 0.64)));
  const ren = new T.WebGLRenderer({ antialias: true, alpha: true });
  ren.setPixelRatio(Math.min(2, window.devicePixelRatio || 1)); ren.setSize(W(), H());
  root.appendChild(ren.domElement);
  ren.domElement.style.cssText = 'display:block;width:100%;border-radius:6px;touch-action:none;cursor:grab';
  const labels = document.createElement('div'); labels.className = 'k3lab'; root.appendChild(labels);
  const scene = new T.Scene(); scene.background = new T.Color(0xd9c9a3); scene.fog = new T.Fog(0xd9c9a3, 90, 200);
  const cam = new T.PerspectiveCamera(40, W() / H(), 0.1, 500);
  scene.add(new T.HemisphereLight(0xfff4dc, 0x8a6f4a, 0.75));
  const sun = new T.DirectionalLight(0xfff0d0, 0.85); sun.position.set(25, 40, 18); scene.add(sun);
  let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  function tex(draw, w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; return t; }
  const brickT = () => tex((g, w, h) => { g.fillStyle = '#9b7a55'; g.fillRect(0, 0, w, h); for (let r = 0; r < 8; r++) { let x = r % 2 ? -32 : 0; while (x < w) { const v = 140 + rnd() * 30 | 0; g.fillStyle = `rgb(${v + 30},${v + 5},${v - 35})`; g.fillRect(x + 2, r * 32 + 2, 60, 28); x += 64; } } }, 256, 256);
  const frondT = () => tex((g, w, h) => { g.fillStyle = '#7d6a3e'; g.fillRect(0, 0, w, h); for (let i = 0; i < 500; i++) { const v = 90 + rnd() * 70 | 0; g.strokeStyle = `rgb(${v + 30},${v + 20},${v - 20})`; g.lineWidth = 2; g.beginPath(); const x = rnd() * w, y = rnd() * h; g.moveTo(x, y); g.lineTo(x + 30 - rnd() * 60, y + 6 - rnd() * 12); g.stroke(); } }, 256, 256);
  const sandT = tex((g, w, h) => { g.fillStyle = '#cdb58a'; g.fillRect(0, 0, w, h); for (let i = 0; i < 4000; i++) { const v = 170 + rnd() * 50 | 0; g.fillStyle = `rgb(${v},${v - 20},${v - 60})`; g.fillRect(rnd() * w, rnd() * h, 2, 2); } }, 256, 256);
  sandT.repeat.set(40, 40);
  const ground = new T.Mesh(new T.PlaneGeometry(220, 220), new T.MeshLambertMaterial({ map: sandT })); ground.rotation.x = -Math.PI / 2; scene.add(ground);
  const group = new T.Group(); scene.add(group);
  const L = []; const lab = (t, x, y, z) => L.push([(window.L3D && window.L3D[t]) || t, new T.Vector3(x, y, z)]);
  function box(x0, x1, y0, y1, z0, z1, mat) { const m = new T.Mesh(new T.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), mat); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); group.add(m); return m; }
  const brick = (w, h) => { const t = brickT(); t.repeat.set(w / 3, h / 3); return new T.MeshLambertMaterial({ map: t }); };
  const frond = (w, d) => { const t = frondT(); t.repeat.set(w / 4, d / 4); return new T.MeshLambertMaterial({ map: t }); };
  const trunkM = new T.MeshLambertMaterial({ color: 0x6b4f33 });
  function trunk(x, z, h) { const m = new T.Mesh(new T.CylinderGeometry(0.22, 0.28, h, 8), trunkM); m.position.set(x, h / 2, z); group.add(m); }

  // repère : x vers l'est, z vers le nord ; la qibla (La Mecque) est au sud (z négatif).
  const X0 = -17.5, X1 = 17.5, Z0 = -15, Z1 = 15, HW = 3.2, t = 0.6; // ≈ 35 × 30 m, murs ≈ 3,2 m
  // murs en briques crues, avec des portes à l'ouest, à l'est et au nord
  function wallX(z0, z1, doors) { let s = [[X0, X1]]; for (const [a, b] of doors) { box(a, b, 2.4, HW, z0, z1, brick(b - a, 1)); s = s.flatMap(([p, q]) => q <= a || p >= b ? [[p, q]] : [[p, a], [b, q]]); } for (const [p, q] of s) if (q - p > 0.01) box(p, q, 0, HW, z0, z1, brick(q - p, HW)); }
  function wallZ(x0, x1, doors) { let s = [[Z0, Z1]]; for (const [a, b] of doors) { box(x0, x1, 2.4, HW, a, b, brick(b - a, 1)); s = s.flatMap(([p, q]) => q <= a || p >= b ? [[p, q]] : [[p, a], [b, q]]); } for (const [p, q] of s) if (q - p > 0.01) box(x0, x1, 0, HW, p, q, brick(q - p, HW)); }
  wallX(Z0, Z0 + t, []);                 // mur de la qibla (sud), sans porte après le changement
  wallX(Z1 - t, Z1, [[-1, 1]]);          // porte nord
  wallZ(X0, X0 + t, [[0, 2]]);           // porte ouest
  wallZ(X1 - t, X1, [[-6, -4]]);         // porte est
  // partie couverte côté qibla : troncs de palmiers + toit de palmes
  for (let x = X0 + 2.5; x < X1 - 1; x += 3.5) for (const z of [Z0 + 2.5, Z0 + 5.5, Z0 + 8.5]) trunk(x, z, HW);
  box(X0 + t, X1 - t, HW - 0.1, HW + 0.15, Z0 + t, Z0 + 10, frond(X1 - X0, 10));
  // la Suffa : auvent au nord, pour ceux qui n'avaient pas de maison
  for (let x = -9; x <= 9; x += 3.6) trunk(x, Z1 - 4, HW);
  box(-10, 10, HW - 0.1, HW + 0.15, Z1 - 5.2, Z1 - t, frond(20, 5));
  // minbar de trois marches, et le tronc sur lequel il s'appuyait avant
  const wood = new T.MeshLambertMaterial({ color: 0x8a5a33 });
  for (let i = 0; i < 3; i++) box(-3.6, -2.8, 0, 0.35 * (i + 1), Z0 + t + 1.4 - i * 0.45, Z0 + t + 1.85 - i * 0.45, wood);
  trunk(-1.2, Z0 + t + 1.2, 2.2);
  // les chambres des épouses, le long du mur est ; celle de 'Â'isha au sud, avec sa porte sur la mosquée
  const roomM = (w, h) => brick(w, h);
  for (let i = 0; i < 5; i++) {
    const z0 = Z0 + i * 4.6, z1 = z0 + 4.2;
    box(X1, X1 + 4, 0, 2.4, z0, z0 + 0.4, roomM(4, 2.4)); box(X1, X1 + 4, 0, 2.4, z1 - 0.4, z1, roomM(4, 2.4)); box(X1 + 3.6, X1 + 4, 0, 2.4, z0, z1, roomM(4.2, 2.4));
    box(X1, X1 + 4, 2.4, 2.6, z0, z1, frond(4, 4.2));
  }
  // rideau (porte de la chambre de 'Â'isha donnant sur la mosquée)
  box(X1 - t - 0.05, X1 - t + 0.02, 0, 2.1, Z0 + 1.6, Z0 + 2.6, new T.MeshLambertMaterial({ color: 0x3b3b3b }));
  // palmiers autour
  for (let i = 0; i < 14; i++) { const a = rnd() * Math.PI * 2, r = 32 + rnd() * 25, x = Math.cos(a) * r, z = Math.sin(a) * r, h = 6 + rnd() * 4; trunk(x, z, h); const c = new T.Mesh(new T.ConeGeometry(2.2, 1.6, 7), new T.MeshLambertMaterial({ color: 0x4f6b2e })); c.position.set(x, h + 0.3, z); c.rotation.x = Math.PI; group.add(c); }
  lab('Mur de la qibla (vers La Mecque)', 0, HW + 0.6, Z0); lab('Partie couverte : troncs de palmiers, toit de palmes', -9, HW + 0.6, Z0 + 6);
  lab('Cour à ciel ouvert', 0, 0.5, 2); lab('La Suffa', 0, HW + 0.6, Z1 - 3); lab('Minbar (3 marches)', -3.2, 1.6, Z0 + 1.6);
  lab('Le tronc qui pleurait', -1.2, 2.6, Z0 + 1.6); lab("Chambre de 'Â'isha", X1 + 2, 2.9, Z0 + 2); lab('Chambres des épouses (ajoutées au fil des ans)', X1 + 2, 2.9, Z0 + 12);
  lab('Porte ouest', X0, 2.7, 1); lab('Porte est', X1, 2.7, -5); lab('Porte nord', 0, 2.7, Z1);

  let th = 0.35, ph = 0.42, dist = 42; const tg = new T.Vector3(0, 1, -6);
  const place = () => { cam.position.set(tg.x + dist * Math.cos(ph) * Math.sin(th), tg.y + dist * Math.sin(ph), tg.z + dist * Math.cos(ph) * Math.cos(th)); cam.lookAt(tg); };
  const el = ren.domElement; let drag = null; const pins = new Map(); let auto = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.addEventListener('pointerdown', e => { el.setPointerCapture(e.pointerId); pins.set(e.pointerId, [e.clientX, e.clientY]); drag = [e.clientX, e.clientY, th, ph]; auto = false; });
  el.addEventListener('pointermove', e => {
    if (!pins.has(e.pointerId)) return; pins.set(e.pointerId, [e.clientX, e.clientY]);
    if (pins.size === 2) { const [a, b] = [...pins.values()]; const d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (el._d) dist = Math.min(120, Math.max(18, dist * el._d / d)); el._d = d; return; }
    if (!drag) return; th = drag[2] - (e.clientX - drag[0]) * 0.008; ph = Math.min(1.45, Math.max(0.08, drag[3] + (e.clientY - drag[1]) * 0.006));
  });
  const up = e => { pins.delete(e.pointerId); drag = null; el._d = 0; }; el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  el.addEventListener('wheel', e => { e.preventDefault(); dist = Math.min(120, Math.max(18, dist * (e.deltaY > 0 ? 1.1 : 0.9))); auto = false; }, { passive: false });
  const v = new T.Vector3(), ray = new T.Raycaster(); let alive = true;
  function frame() {
    if (!alive) return; if (!root.isConnected) { alive = false; ren.dispose(); return; }
    if (auto) th += 0.002; place(); ren.render(scene, cam);
    const w = el.clientWidth, h = el.clientHeight;
    labels.innerHTML = L.map(([t, p]) => { const dv = p.clone().sub(cam.position), dl = dv.length(); ray.set(cam.position, dv.normalize()); const hit = ray.intersectObjects(group.children, false)[0]; if (hit && hit.distance < dl - 0.8) return ''; v.copy(p).project(cam); if (v.z > 1) return ''; return `<span style="left:${((v.x + 1) / 2 * w).toFixed(0)}px;top:${((1 - v.y) / 2 * h).toFixed(0)}px">${t}</span>`; }).join('');
    requestAnimationFrame(frame);
  }
  new ResizeObserver(() => { ren.setSize(W(), H()); cam.aspect = W() / H(); cam.updateProjectionMatrix(); }).observe(root);
  frame();
};
