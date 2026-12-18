// Maquettes 3D de la Ka'ba : celle d'Ibrâhîm (paix sur lui) et celle reconstruite par Quraysh (le Prophète ﷺ avait 35 ans).
// Dimensions approximatives (1 coudée ≈ 0,5 m), d'après al-Bukhârî 1584, 1586 et Muslim 1333 ; le reste d'après les historiens (al-Azraqî, Ibn Ishâq).
window.Kaaba = function (root, mode) {
  const T = window.THREE;
  root.innerHTML = '';
  const W = () => root.clientWidth || 600, H = () => Math.round(Math.min(520, Math.max(320, W() * 0.62)));
  const ren = new T.WebGLRenderer({ antialias: true, alpha: true });
  ren.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  ren.setSize(W(), H());
  root.appendChild(ren.domElement);
  ren.domElement.style.cssText = 'display:block;width:100%;border-radius:6px;touch-action:none;cursor:grab';
  const labels = document.createElement('div');
  labels.className = 'k3lab';
  root.appendChild(labels);
  const scene = new T.Scene();
  scene.background = new T.Color(0xd9c9a3);
  scene.fog = new T.Fog(0xd9c9a3, 60, 140);
  const cam = new T.PerspectiveCamera(40, W() / H(), 0.1, 400);
  scene.add(new T.HemisphereLight(0xfff4dc, 0x8a6f4a, 0.75));
  const sun = new T.DirectionalLight(0xfff0d0, 0.85);
  sun.position.set(18, 30, 22);
  scene.add(sun);

  // textures dessinées en canvas
  function tex(draw, w, h, rx, ry) {
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    draw(c.getContext('2d'), w, h);
    const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rx, ry); return t;
  }
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const stone = (bands) => tex((g, w, h) => {
    g.fillStyle = '#8b7b66'; g.fillRect(0, 0, w, h);
    const rows = 8;
    for (let r = 0; r < rows; r++) {
      const y = r * h / rows;
      if (bands && r % 2 === 1) { // assise de bois (Quraysh)
        g.fillStyle = '#5a3b22'; g.fillRect(0, y, w, h / rows);
        g.strokeStyle = '#3e2715'; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(0, y + rnd() * h / rows); g.lineTo(w, y + rnd() * h / rows); g.stroke(); }
        continue;
      }
      let x = -rnd() * 40;
      while (x < w) {
        const bw = 40 + rnd() * 50, v = 100 + rnd() * 50 | 0;
        g.fillStyle = `rgb(${v + 20},${v + 8},${v - 12})`;
        g.fillRect(x + 2, y + 2, bw - 4, h / rows - 4);
        x += bw;
      }
    }
  }, 256, 256, 1, 1);
  const sand = tex((g, w, h) => { g.fillStyle = '#cdb58a'; g.fillRect(0, 0, w, h); for (let i = 0; i < 4000; i++) { const v = 170 + rnd() * 50 | 0; g.fillStyle = `rgb(${v},${v - 20},${v - 60})`; g.fillRect(rnd() * w, rnd() * h, 2, 2); } }, 256, 256, 30, 30);

  const ground = new T.Mesh(new T.PlaneGeometry(160, 160), new T.MeshLambertMaterial({ map: sand }));
  ground.rotation.x = -Math.PI / 2; scene.add(ground);

  const group = new T.Group(); scene.add(group);
  const L = []; // étiquettes [texte, Vector3]
  const lab = (t, x, y, z) => L.push([(window.L3D && window.L3D[t]) || t, new T.Vector3(x, y, z)]);

  // mur : boîte texturée, avec répétition selon la taille
  function wall(x0, x1, z0, z1, y0, y1, bands) {
    const w = x1 - x0, d = z1 - z0, h = y1 - y0;
    const m = stone(bands); m.repeat.set(Math.max(w, d) / 4, h / 4);
    const mesh = new T.Mesh(new T.BoxGeometry(w, h, d), new T.MeshLambertMaterial({ map: m }));
    mesh.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); group.add(mesh); return mesh;
  }
  // un mur percé de portes : on découpe en morceaux
  function wallX(x0, x1, z0, z1, h, doors, bands) { // mur le long de x, doors = [[xa,xb,ya,yb]]
    let segs = [[x0, x1]];
    for (const [a, b, ya, yb] of doors) {
      wall(a, b, z0, z1, 0, ya, bands); // sous la porte
      wall(a, b, z0, z1, yb, h, bands); // au-dessus
      segs = segs.flatMap(([s, e]) => e <= a || s >= b ? [[s, e]] : [[s, a], [b, e]].filter(([p, q]) => q - p > 0.01));
    }
    for (const [s, e] of segs) wall(s, e, z0, z1, 0, h, bands);
  }
  const dark = new T.MeshLambertMaterial({ color: 0x1b1410 });
  function doorLeaf(x0, x1, z, y0, y1, gold) {
    const m = new T.Mesh(new T.BoxGeometry(x1 - x0, y1 - y0, 0.15), gold ? new T.MeshLambertMaterial({ color: 0x8a6a2a }) : dark);
    m.position.set((x0 + x1) / 2, (y0 + y1) / 2, z); group.add(m);
  }
  function blackStone(x, y, z) {
    const s = new T.Mesh(new T.SphereGeometry(0.28, 16, 12), new T.MeshPhongMaterial({ color: 0x111111, shininess: 60 }));
    s.scale.set(1, 1.2, 0.6); s.position.set(x, y, z); group.add(s);
    const r = new T.Mesh(new T.TorusGeometry(0.33, 0.06, 8, 20), new T.MeshLambertMaterial({ color: 0x9a9a9a }));
    r.position.copy(s.position); r.lookAt(x + 3, y, z + 3); group.add(r);
  }

  // fondations d'Ibrâhîm « comme des bosses de chameaux » (al-Bukhârî 1586), tout autour ; bare = x à partir duquel elles sont nues
  function humps(x0, x1, z, bare) {
    const mat = new T.MeshLambertMaterial({ color: 0x7d6e5c }), pts = [];
    for (let x = x0 + 0.5; x < x1; x += 0.95) { pts.push([x, z + 0.55], [x, -z - 0.55]); }
    for (let zz = -z + 0.3; zz < z; zz += 0.95) { pts.push([x0 - 0.55, zz], [x1 + 0.55, zz]); }
    for (const [x, zz] of pts) { const b = new T.Mesh(new T.SphereGeometry(0.55, 10, 8), mat); b.scale.set(1.2, 0.55, 1); b.position.set(x, 0.12, zz); group.add(b); }
  }
  function dashed(p, color) {
    const g = new T.BufferGeometry().setFromPoints(p.map(a => new T.Vector3(...a)));
    group.add(new T.Line(g, new T.LineDashedMaterial({ color, dashSize: 0.5, gapSize: 0.3 })).computeLineDistances());
  }
  // Maqâm Ibrâhîm : la pierre sur laquelle il se tenait, face à la porte, au même endroit dans les deux maquettes
  function maqam() {
    const mq = new T.Mesh(new T.BoxGeometry(0.6, 0.5, 0.6), new T.MeshLambertMaterial({ color: 0xa08c6c })); mq.position.set(2.8, 0.25, Z + 6); group.add(mq);
    lab('Maqâm Ibrâhîm', 2.8, 0.8, Z + 6);
  }
  // repère : x le long du mur de la porte (nord-est), z vers l'extérieur de ce mur.
  // Coin de la Pierre noire (est) à x=+6, coin irakien (nord) à x=-6 (Quraysh) ou -9 (Ibrâhîm), Hijr côté x négatif.
  const Z = 5, t = 1; // demi-profondeur et épaisseur des murs
  if (mode === 'ibrahim') {
    const xa = -9, xb = 6, h = 4.5; // 9 coudées, sans toit, Hijr inclus (~6 coudées de plus)
    wallX(xa, xb, Z - t, Z, h, [[2, 3.6, 0, 3]]);         // porte est, au ras du sol
    wallX(xa, xb, -Z, -Z + t, h, [[2, 3.6, 0, 3]]);       // porte ouest, au ras du sol
    wall(xa, xa + t, -Z + t, Z - t, 0, h);                 // mur nord-ouest
    wall(xb - t, xb, -Z + t, Z - t, 0, h);                 // mur sud-est
    blackStone(xb + 0.05, 1.5, Z + 0.05);
    // fondations « comme des bosses de chameaux » (al-Bukhârî 1586)
    humps(xa, xb, Z);
    // où s'arrêtera plus tard la Ka'ba de Quraysh
    dashed([[-6, 0.06, Z + 0.9], [-6, 0.06, -Z - 0.9]], 0xa3471d);
    lab('Ici s\'arrêtera la Ka\'ba de Quraysh', -6, 0.3, Z + 1.6);
    // Maqâm Ibrâhîm : la pierre sur laquelle il se tenait
    maqam();
    lab('Pierre noire', xb, 1.9, Z); lab('Porte est, au ras du sol', 2.8, 3.3, Z); lab('Porte ouest, au ras du sol', 2.8, 3.3, -Z);
    lab('Sans toit', -1.5, h + 0.6, 0); lab('≈ 4,5 m (9 coudées)', xa, h + 0.3, Z);
    lab('Partie devenue le Hijr', -7.5, 1.6, Z); lab('Fondations d\'Ibrâhîm', -4, 0.6, Z + 0.8);
    cam.userData.target = new T.Vector3(-1.5, 2, 0);
  } else {
    const xa = -6, xb = 6, h = 9; // 18 coudées, avec toit, Hijr laissé dehors, porte surélevée
    wallX(xa, xb, Z - t, Z, h, [[2, 3.6, 2.1, 5.3]], true);
    wallX(xa, xb, -Z, -Z + t, h, [], true);
    wall(xa, xa + t, -Z + t, Z - t, 0, h, true);
    wall(xb - t, xb, -Z + t, Z - t, 0, h, true);
    const roof = new T.Mesh(new T.BoxGeometry(xb - xa, 0.4, 2 * Z), new T.MeshLambertMaterial({ color: 0x6b5a45 })); roof.position.set(0, h + 0.2, 0); group.add(roof);
    doorLeaf(2, 3.6, Z + 0.02, 2.1, 5.3, true);
    // gouttière (mîzâb) au-dessus du Hijr
    const mz = new T.Mesh(new T.BoxGeometry(1.4, 0.25, 0.35), new T.MeshLambertMaterial({ color: 0x8a6a2a })); mz.position.set(xa - 0.6, h - 0.1, 0); group.add(mz);
    // le Hijr : mur bas en demi-cercle
    for (let i = 0; i <= 28; i++) {
      const a = Math.PI / 2 + (i / 28) * Math.PI; if (i < 2 || i > 26) continue;
      const r = 8.5, s = new T.Mesh(new T.BoxGeometry(1.05, 1.3, 0.5), new T.MeshLambertMaterial({ color: 0x9b8a72 }));
      s.position.set(xa + Math.cos(a) * r, 0.65, Math.sin(a) * r * 0.62); s.lookAt(xa, 0.65, 0); group.add(s);
    }
    // tracé des fondations d'Ibrâhîm laissées dehors (~6 coudées)
    humps(xa - 3, xb, Z, xa); // mêmes fondations ; la partie du Hijr reste à nu
    dashed([[xa, 0.06, Z + 0.9], [xa - 3, 0.06, Z + 0.9], [xa - 3, 0.06, -Z - 0.9], [xa, 0.06, -Z - 0.9]], 0xa3471d);
    maqam();
    blackStone(xb + 0.05, 1.5, Z + 0.05);
    lab('Pierre noire, posée par le Prophète ﷺ', xb, 1.9, Z); lab('Porte surélevée', 2.8, 5.8, Z); lab('Toit', 0, h + 0.8, 0);
    lab('≈ 9 m (18 coudées)', xb, h, Z); lab('Hijr (laissé dehors)', xa - 6, 1.6, 0); lab('Fondations d\'Ibrâhîm laissées dehors', xa - 3, 0.6, Z + 0.8);
    lab('Assises de pierre et de bois', -3, 6.5, Z); lab('Mîzâb', xa - 1.2, h + 0.4, 0);
    cam.userData.target = new T.Vector3(-1, 3, 0);
  }

  // caméra en orbite (glisser pour tourner, molette ou pincement pour zoomer)
  let th = -0.55, ph = 0.4, dist = 36;
  const place = () => { const tg = cam.userData.target; cam.position.set(tg.x + dist * Math.cos(ph) * Math.sin(th), tg.y + dist * Math.sin(ph), tg.z + dist * Math.cos(ph) * Math.cos(th)); cam.lookAt(tg); };
  const el = ren.domElement; let drag = null, pins = new Map();
  el.addEventListener('pointerdown', e => { el.setPointerCapture(e.pointerId); pins.set(e.pointerId, [e.clientX, e.clientY]); drag = [e.clientX, e.clientY, th, ph]; auto = false; });
  el.addEventListener('pointermove', e => {
    if (!pins.has(e.pointerId)) return;
    const prev = pins.get(e.pointerId); pins.set(e.pointerId, [e.clientX, e.clientY]);
    if (pins.size === 2) { const [a, b] = [...pins.values()]; const d1 = Math.hypot(a[0] - b[0], a[1] - b[1]); const d0 = Math.hypot(prev[0] - (a === prev ? b[0] : a[0]), prev[1] - (a === prev ? b[1] : a[1])); if (d0 > 0) dist = Math.min(70, Math.max(12, dist * d0 / d1)); return; }
    if (!drag) return; th = drag[2] - (e.clientX - drag[0]) * 0.008; ph = Math.min(1.35, Math.max(0.05, drag[3] + (e.clientY - drag[1]) * 0.006));
  });
  const up = e => { pins.delete(e.pointerId); drag = null; }; el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  el.addEventListener('wheel', e => { e.preventDefault(); dist = Math.min(70, Math.max(12, dist * (e.deltaY > 0 ? 1.1 : 0.9))); auto = false; }, { passive: false });
  let auto = !matchMedia('(prefers-reduced-motion: reduce)').matches, alive = true;
  const v = new T.Vector3(), ray = new T.Raycaster();
  function frame() {
    if (!alive) return;
    if (!root.isConnected) { alive = false; ren.dispose(); return; }
    if (auto) th += 0.0025;
    place(); ren.render(scene, cam);
    const w = el.clientWidth, h = el.clientHeight;
    labels.innerHTML = L.map(([t, p]) => { const dv = p.clone().sub(cam.position), dl = dv.length(); ray.set(cam.position, dv.normalize()); const hit = ray.intersectObjects(group.children, false)[0]; if (hit && hit.distance < dl - 0.6) return ''; v.copy(p).project(cam); if (v.z > 1) return ''; return `<span style="left:${((v.x + 1) / 2 * w).toFixed(0)}px;top:${((1 - v.y) / 2 * h).toFixed(0)}px">${t}</span>`; }).join('');
    requestAnimationFrame(frame);
  }
  new ResizeObserver(() => { ren.setSize(W(), H()); cam.aspect = W() / H(); cam.updateProjectionMatrix(); }).observe(root);
  frame();
};
