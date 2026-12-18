// Carte de l'Arabie en relief 3D, vue d'avion. Altitudes : Terrarium (Mapzen / AWS Open Data), relief exagéré.
// window.Carte3D(root, {lieux:[[nom,lon,lat]], chemin:[[lon,lat]], etoile:bool, routes:[[nom,[[lon,lat]]]], txt:{survol,stop,aide,vue}})
(function () {
  const LON0 = 32, LON1 = 52, LAT0 = 12, LAT1 = 35, CS = Math.cos(23.5 * Math.PI / 180);
  const WU = (LON1 - LON0) * CS, HU = LAT1 - LAT0, EX = 10 / 111000; // exagération ×10
  let HM = null; // {w,h,d}
  function loadHM() {
    if (HM) return Promise.resolve(HM);
    return new Promise((ok, ko) => {
      const im = new Image(); im.onload = () => {
        const c = document.createElement('canvas'); c.width = im.width; c.height = im.height;
        const g = c.getContext('2d'); g.drawImage(im, 0, 0);
        const p = g.getImageData(0, 0, im.width, im.height).data, d = new Float32Array(im.width * im.height);
        for (let i = 0; i < d.length; i++) d[i] = p[i * 4 + 2] > 128 ? -1 : p[i * 4] * 256 + p[i * 4 + 1];
        HM = { w: im.width, h: im.height, d }; ok(HM);
      }; im.onerror = ko; im.src = 'carte3d-haut.png';
    });
  }
  const X = lon => (lon - (LON0 + LON1) / 2) * CS, Z = lat => ((LAT0 + LAT1) / 2 - lat);
  function elev(lon, lat) {
    const fx = (lon - LON0) / (LON1 - LON0) * (HM.w - 1), fy = (LAT1 - lat) / (LAT1 - LAT0) * (HM.h - 1);
    const x = Math.max(0, Math.min(HM.w - 2, Math.floor(fx))), y = Math.max(0, Math.min(HM.h - 2, Math.floor(fy))), a = fx - x, b = fy - y;
    const v = (i, j) => Math.max(0, HM.d[j * HM.w + i]);
    return v(x, y) * (1 - a) * (1 - b) + v(x + 1, y) * a * (1 - b) + v(x, y + 1) * (1 - a) * b + v(x + 1, y + 1) * a * b;
  }
  const Y = (lon, lat) => elev(lon, lat) * EX;

  window.Carte3D = function (root, o) {
    const T = window.THREE; root.innerHTML = '<p class="g">…</p>';
    return loadHM().then(() => build(T, root, o));
  };

  function build(T, root, o) {
    root.innerHTML = '';
    const W = () => root.clientWidth || 600, H = () => Math.round(Math.min(560, Math.max(340, W() * 0.66)));
    const ren = new T.WebGLRenderer({ antialias: true });
    ren.setPixelRatio(Math.min(2, window.devicePixelRatio || 1)); ren.setSize(W(), H());
    root.appendChild(ren.domElement);
    ren.domElement.style.cssText = 'display:block;width:100%;border-radius:6px;touch-action:none;cursor:grab';
    const lab = document.createElement('div'); lab.className = 'k3lab'; root.appendChild(lab);
    const bar = document.createElement('div'); bar.className = 'c3bar'; root.appendChild(bar);
    const scene = new T.Scene();
    const SKY = 0xcfdde3; scene.background = new T.Color(SKY); scene.fog = new T.Fog(SKY, 9, 30);
    const cam = new T.PerspectiveCamera(42, W() / H(), 0.02, 80);
    scene.add(new T.HemisphereLight(0xfff6e0, 0x9a8060, 0.75));
    const sun = new T.DirectionalLight(0xfff0d8, 0.55); sun.position.set(-6, 8, -4); scene.add(sun);

    // terrain
    const g = new T.PlaneGeometry(WU, HU, HM.w - 1, HM.h - 1); g.rotateX(-Math.PI / 2);
    const pos = g.attributes.position;
    for (let i = 0; i < pos.count; i++) { const v = HM.d[i]; pos.setY(i, v < 0 ? -0.004 : v * EX); }
    g.computeVertexNormals();
    const tex = new T.TextureLoader().load('carte3d.webp', () => draw());
    tex.anisotropy = Math.min(8, ren.capabilities.getMaxAnisotropy());
    scene.add(new T.Mesh(g, new T.MeshLambertMaterial({ map: tex })));
    // socle (bords) pour l'effet maquette
    const sk = new T.Mesh(new T.BoxGeometry(WU, 0.12, HU), new T.MeshLambertMaterial({ color: 0x8a6a48 })); sk.position.y = -0.065; scene.add(sk);

    // tracés posés sur le relief
    function tube(pts, r, col, step) {
      const v = []; for (let k = 0; k < pts.length - 1; k++) {
        const [a, b] = [pts[k], pts[k + 1]], n = Math.max(2, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / step));
        for (let s = 0; s < n; s++) { const t = s / n, lo = a[0] + (b[0] - a[0]) * t, la = a[1] + (b[1] - a[1]) * t; v.push(new T.Vector3(X(lo), Y(lo, la) + r * 1.5 + 0.004, Z(la))); }
      }
      const e = pts[pts.length - 1]; v.push(new T.Vector3(X(e[0]), Y(e[0], e[1]) + r * 1.5 + 0.004, Z(e[1])));
      if (v.length < 2) return;
      const m = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(v), v.length * 2, r, 6, false), new T.MeshBasicMaterial({ color: col }));
      scene.add(m); return v;
    }
    (o.routes || []).forEach(rt => tube(rt[1], 0.004, 0x7a5a32, 0.05));
    let path = null;
    if (o.chemin && o.chemin.length > 1) path = tube(o.chemin, 0.009, 0xc0281e, 0.02);
    else if (o.lieux.length > 1) {
      if (o.etoile) o.lieux.slice(1).forEach(l => tube([o.lieux[0].slice(1), l.slice(1)], 0.007, 0xc0281e, 0.03));
      else path = tube(o.lieux.map(l => l.slice(1)), 0.008, 0xc0281e, 0.03);
    }
    // lieux : épingle + étiquette
    const pins = o.lieux.map(([n, lo, la]) => {
      const y = Y(lo, la), p = new T.Mesh(new T.CylinderGeometry(0.004, 0.004, 0.1, 6), new T.MeshBasicMaterial({ color: 0x3b2a18 }));
      p.position.set(X(lo), y + 0.05, Z(la)); scene.add(p);
      const b = new T.Mesh(new T.SphereGeometry(0.015, 12, 8), new T.MeshBasicMaterial({ color: 0xc0281e })); b.position.set(X(lo), y + 0.1, Z(la)); scene.add(b);
      const s = document.createElement('span'); s.textContent = n; lab.appendChild(s);
      return { v: new T.Vector3(X(lo), y + 0.13, Z(la)), s };
    });

    // caméra orbitale
    const tgt = new T.Vector3(); let dist = 6, az = 0.25, pol = 0.95;
    function frame() {
      const L = o.lieux.length ? o.lieux : [['', 39.8, 21.4]];
      let a = 1e9, b = -1e9, c = 1e9, d = -1e9; L.forEach(l => { a = Math.min(a, l[1]); b = Math.max(b, l[1]); c = Math.min(c, l[2]); d = Math.max(d, l[2]); });
      tgt.set(X((a + b) / 2), 0.15, Z((c + d) / 2));
      dist = Math.max(2.2, Math.min(18, Math.max((b - a) * CS, d - c) * 1.6 + 1.2)); az = 0.25; pol = 0.95;
    }
    function place() {
      pol = Math.max(0.15, Math.min(1.35, pol)); dist = Math.max(0.6, Math.min(24, dist));
      cam.position.set(tgt.x + dist * Math.sin(pol) * Math.sin(az), tgt.y + dist * Math.cos(pol), tgt.z + dist * Math.sin(pol) * Math.cos(az));
      cam.lookAt(tgt); scene.fog.near = dist * 1.2; scene.fog.far = dist * 4 + 6;
    }
    frame();

    // survol (dirigeable) le long du trajet
    let fly = null;
    const route = path || (o.lieux.length > 1 ? o.lieux.map(([, lo, la]) => new T.Vector3(X(lo), Y(lo, la), Z(la))) : null);
    const curve = route && route.length > 1 ? new T.CatmullRomCurve3(route) : null;
    function flyStep(now) {
      const t = Math.min(1, (now - fly.t0) / fly.dur), u = t * t * (3 - 2 * t);
      const p = curve.getPointAt(Math.min(1, u)), q = curve.getPointAt(Math.min(1, u + 0.08));
      const dir = q.clone().sub(p); dir.y = 0; if (dir.lengthSq() < 1e-8) dir.set(0, 0, -1); dir.normalize();
      cam.position.set(p.x - dir.x * 1.5, Math.max(p.y, q.y) + 1.0, p.z - dir.z * 1.5);
      cam.lookAt(q.x, q.y, q.z); scene.fog.near = 3; scene.fog.far = 14;
      if (t >= 1) { stopFly(true); }
    }
    function stopFly(keep) {
      if (!fly) return; fly = null; btnF.textContent = o.txt.survol;
      if (keep) { const d = new T.Vector3(); cam.getWorldDirection(d); tgt.copy(cam.position).addScaledVector(d, 1.2); dist = 1.2;
        const off = cam.position.clone().sub(tgt); pol = Math.acos(off.y / off.length()); az = Math.atan2(off.x, off.z); }
      draw();
    }
    const btnF = document.createElement('button'); btnF.type = 'button'; btnF.className = 'pill'; btnF.textContent = o.txt.survol;
    btnF.onclick = () => { if (fly) return stopFly(true); if (!curve) return; fly = { t0: performance.now(), dur: Math.max(14000, curve.getLength() * 9000) }; btnF.textContent = o.txt.stop; loop(); };
    if (curve) bar.appendChild(btnF);
    const btnV = document.createElement('button'); btnV.type = 'button'; btnV.className = 'pill'; btnV.textContent = o.txt.vue;
    btnV.onclick = () => { stopFly(false); frame(); draw(); }; bar.appendChild(btnV);
    const help = document.createElement('p'); help.className = 'g c3help'; help.textContent = o.txt.aide; root.after(help);

    // rendu
    let raf = 0;
    function draw() {
      if (!fly) place();
      ren.render(scene, cam);
      const w = ren.domElement.clientWidth, h = ren.domElement.clientHeight, cp = cam.position;
      const used = [];
      pins.forEach(p => {
        const v = p.v.clone().project(cam), far = p.v.distanceTo(cp), sx = (v.x + 1) / 2 * w, sy = (1 - v.y) / 2 * h;
        let ok = v.z < 1 && Math.abs(v.x) < 1.1 && Math.abs(v.y) < 1.1 && far < 22;
        if (ok && used.some(u => Math.abs(u[0] - sx) < 70 && Math.abs(u[1] - sy) < 22)) ok = false;
        if (ok) used.push([sx, sy]);
        p.s.style.display = ok ? '' : 'none';
        if (ok) { p.s.style.left = ((v.x + 1) / 2 * w) + 'px'; p.s.style.top = ((1 - v.y) / 2 * h) + 'px'; p.s.style.opacity = far > 12 ? 0.6 : 1; }
      });
    }
    function loop() { cancelAnimationFrame(raf); const f = now => { if (!fly) return; flyStep(now); draw(); raf = requestAnimationFrame(f); }; raf = requestAnimationFrame(f); }

    // gestes : 1 doigt / clic gauche = tourner, clic droit ou 2 doigts = déplacer, molette ou pincer = zoomer
    const el = ren.domElement, P = new Map(); let last = null;
    el.addEventListener('contextmenu', e => e.preventDefault());
    el.addEventListener('pointerdown', e => { stopFly(true); el.setPointerCapture(e.pointerId); P.set(e.pointerId, { x: e.clientX, y: e.clientY, b: e.button }); el.style.cursor = 'grabbing'; last = null; });
    el.addEventListener('pointerup', e => { P.delete(e.pointerId); el.style.cursor = 'grab'; last = null; });
    el.addEventListener('pointercancel', e => { P.delete(e.pointerId); last = null; });
    function pan(dx, dy) {
      const k = dist * 0.0016, s = Math.sin(az), c = Math.cos(az);
      tgt.x += (-dx * c - dy * s) * k; tgt.z += (dx * s - dy * c) * k;
      tgt.x = Math.max(-WU / 2, Math.min(WU / 2, tgt.x)); tgt.z = Math.max(-HU / 2, Math.min(HU / 2, tgt.z));
    }
    el.addEventListener('pointermove', e => {
      const p = P.get(e.pointerId); if (!p) return;
      const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY;
      if (P.size === 1) {
        if (p.b === 2 || e.shiftKey) pan(dx, dy); else { az -= dx * 0.006; pol -= dy * 0.005; }
      } else if (P.size === 2) {
        const [a, b] = [...P.values()], d = Math.hypot(a.x - b.x, a.y - b.y), m = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
        if (last) { dist *= last.d / d; pan(m.x - last.m.x, m.y - last.m.y); }
        last = { d, m };
      }
      draw();
    });
    el.addEventListener('wheel', e => { e.preventDefault(); stopFly(true); dist *= Math.exp(e.deltaY * 0.0012); draw(); }, { passive: false });
    window.addEventListener('resize', () => { if (!root.isConnected) return; ren.setSize(W(), H()); cam.aspect = W() / H(); cam.updateProjectionMatrix(); draw(); });
    draw();
    return { draw };
  }
})();
