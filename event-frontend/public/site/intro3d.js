/* ==========================================================================
   intro3d.js — the aisle glide, in WebGL (three.js, vendored in ./vendor)
   --------------------------------------------------------------------------
   The camera really moves down a curtained aisle: real fold geometry on the
   drapes, chandeliers that ignite one by one and light the floor, marigold
   garlands built from instanced beads that part at the end.

   Everything is a pure function of time: __seek(t) sets the whole scene from
   a single number, so a frame-accurate recording is possible even where the
   software renderer is slow. Live playback just calls the same apply() from
   requestAnimationFrame.

   If WebGL is missing, nothing here runs and the CSS intro in site.js plays.
   ========================================================================== */
import * as THREE from './three.module.min.js';

const DUR = 4.0;
let renderer, scene, camera, canvas, backdrop, farWall, garL, garR, refls = [], drapes = [], chands = [], glows = [];
let ready = false, raf = 0, started = 0, live = false;
const root = () => document.getElementById('intro');

function gradientTexture(stops, size = 256) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d');
  const rad = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  stops.forEach(([p, col]) => rad.addColorStop(p, col));
  g.fillStyle = rad;
  g.fillRect(0, 0, size, size);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function drapePanel(w, h, seg) {
  const geo = new THREE.PlaneGeometry(w, h, seg, 1);
  const mat = new THREE.MeshStandardMaterial({
    color: 0x4a1608, roughness: 0.74, metalness: 0.04, side: THREE.DoubleSide,
    emissive: 0x2e1006, emissiveIntensity: 1.15
  });
  const m = new THREE.Mesh(geo, mat);
  m.userData.base = Float32Array.from(geo.attributes.position.array);
  m.userData.seg = seg;
  return m;
}

function chandelier() {
  const g = new THREE.Group();
  const gold = new THREE.MeshStandardMaterial({ color: 0x4a2e12, roughness: 0.4, metalness: 0.4, emissive: 0x3a1e0a, emissiveIntensity: 1.6 });
  const bulb = new THREE.MeshBasicMaterial({ color: 0xffcf8a, toneMapped: false, depthTest: false, depthWrite: false });
  const bloomTex = gradientTexture([[0, 'rgba(255,196,118,0.95)'], [0.24, 'rgba(255,150,56,0.42)'], [1, 'rgba(255,120,30,0)']]);
  const ringGeo = new THREE.TorusGeometry(0.34, 0.019, 8, 56);
  const beadGeo = new THREE.SphereGeometry(0.016, 10, 8);
  const bloom = (x, y, z, s, o) => {
    const bl = new THREE.Sprite(new THREE.SpriteMaterial({ map: bloomTex, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false, transparent: true, opacity: o, toneMapped: false }));
    bl.scale.setScalar(s); bl.position.set(x, y, z); bl.renderOrder = 21; g.add(bl);
  };
  for (let r = 0; r < 3; r++) {
    const ring = new THREE.Mesh(ringGeo, gold);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = -r * 0.22;
    ring.scale.setScalar(1 - r * 0.22);
    g.add(ring);
    const n = 12 - r * 3;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      const bx = Math.cos(a) * (0.34 - r * 0.075), by = -r * 0.22 - 0.05, bz = Math.sin(a) * (0.34 - r * 0.075);
      const b = new THREE.Mesh(beadGeo, bulb);
      b.position.set(bx, by, bz);
      g.add(b);
      if (r === 0) bloom(bx, by, bz, 0.075, 0.65);
    }
  }
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + 0.26;
    const cx = Math.cos(a) * 0.34, cz = Math.sin(a) * 0.34;
    const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.12, 8), gold);
    stick.position.set(cx, 0.07, cz);
    g.add(stick);
    const tip = new THREE.Mesh(beadGeo, bulb);
    tip.position.set(cx, 0.14, cz);
    g.add(tip);
    bloom(cx, 0.14, cz, 0.12, 0.9);
  }
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + 0.7;
    const ax = Math.cos(a) * 0.3, az = Math.sin(a) * 0.3;
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.48, 8), gold);
    arm.position.set(ax * 0.72, -0.2, az * 0.72);
    arm.rotation.z = Math.cos(a) * 0.22;
    arm.rotation.x = -Math.sin(a) * 0.22;
    g.add(arm);
  }
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 1.15, 8), gold);
  stem.position.y = 0.62;
  g.add(stem);
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({
    map: gradientTexture([[0, 'rgba(255,206,140,0.40)'], [0.4, 'rgba(255,160,70,0.10)'], [1, 'rgba(255,140,40,0)']]),
    blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0.8, toneMapped: false
  }));
  glow.scale.setScalar(0.8);
  glow.position.y = -0.2;
  g.add(glow);
  const light = new THREE.PointLight(0xffab5c, 0, 13, 2);
  light.position.y = -0.3;
  g.add(light);
  g.traverse(o => { o.renderOrder = 20; });
  glow.renderOrder = 19;
  g.userData = { light, glow };
  return g;
}

// merge many beads into one geometry: one draw call, per-bead colour
const BEAD_GEO = new THREE.SphereGeometry(1, 12, 8);
function mergeBeads(list, geo) {
  const G = geo || BEAD_GEO;
  const pos = [], nor = [], col = [], idx = [];
  const m = new THREE.Matrix4(), nm = new THREE.Matrix3(), v = new THREE.Vector3();
  const p = G.attributes.position, nn = G.attributes.normal, ix = G.index;
  for (const b of list) {
    m.compose(b.p, b.q, b.s);
    nm.getNormalMatrix(m);
    const off = pos.length / 3;
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i).applyMatrix4(m); pos.push(v.x, v.y, v.z);
      v.fromBufferAttribute(nn, i).applyMatrix3(nm).normalize(); nor.push(v.x, v.y, v.z);
      const t = 0.5 + 0.5 * v.y;
      col.push(b.c.r * (0.34 + 0.8 * t), b.c.g * (0.26 + 0.9 * t), b.c.b * (0.18 + 0.95 * t));
    }
    for (let i = 0; i < ix.count; i++) idx.push(ix.getX(i) + off);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx);
  return g;
}

const MARIGOLD_MAT = () => new THREE.MeshStandardMaterial({
  vertexColors: true, roughness: 0.55, metalness: 0.0,
  emissive: 0x8a3a06, emissiveIntensity: 0.85,
  transparent: true, depthTest: false, depthWrite: false
});

function beadList(columns) {
  const list = [];
  const q = new THREE.Quaternion(), e = new THREE.Euler();
  const bright = new THREE.Color(0xffc23a), deep = new THREE.Color(0xa8400c), tmp = new THREE.Color();
  const rnd = (a, b) => a + Math.random() * (b - a);
  for (const colSpec of columns) {
    const { x, top, bottom, curve, seed } = colSpec;
    const n = Math.max(4, Math.round((top - bottom) / 0.15));
    for (let k = 0; k < n; k++) {
      const u = k / n;
      e.set(rnd(0, 3), rnd(0, 3), rnd(0, 3));
      q.setFromEuler(e);
      const r = 0.072 * rnd(0.88, 1.12);
      list.push({
        p: new THREE.Vector3(
          x + curve * Math.sin(Math.PI * u) + Math.sin(k * 0.5 + seed) * 0.03,
          top - k * 0.15,
          Math.sin(u * 2.1 + seed) * 0.06 + rnd(-0.03, 0.03)
        ),
        q: q.clone(),
        s: new THREE.Vector3(r, r, r),
        c: tmp.copy(bright).lerp(deep, Math.min(1, u * 1.35)).clone()
      });
    }
  }
  return list;
}

function garlandWall(side) {
  const group = new THREE.Group();
  const cols = [];
  const rnd = (a, b) => a + Math.random() * (b - a);
  for (let i = 0; i < 15; i++) {
    cols.push({
      x: (i - 7) * 0.31 + rnd(-0.04, 0.04),
      top: 5.9 - rnd(0, 0.55),
      bottom: 0.35 + rnd(0, 0.9),
      curve: rnd(-0.1, 0.1),
      seed: i * 0.9 + (side > 0 ? 2.1 : 0)
    });
  }
  const list = beadList(cols);
  group.userData.list = list;
  const m = new THREE.Mesh(mergeBeads(list), MARIGOLD_MAT());
  m.renderOrder = 12;
  group.add(m);
  return group;
}

// a single garland strand hanging in the near field, for parallax
function hangStrand(x, z, top, bottom, seed) {
  const list = beadList([{ x: 0, top, bottom, curve: 0.08, seed }]);
  const mesh = new THREE.Mesh(mergeBeads(list), MARIGOLD_MAT());
  mesh.renderOrder = 12;
  mesh.position.set(x, 0, z);
  return mesh;
}

function build() {
  canvas = document.createElement('canvas');
  canvas.className = 'intro3d';
  renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 3));
  renderer.setSize(innerWidth, innerHeight, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.3;

  scene = new THREE.Scene();
  scene.fog = null;
  camera = new THREE.PerspectiveCamera(68, innerWidth / innerHeight, 0.1, 140);
  camera.position.set(0, 1.58, 0.6);
  scene.add(camera);
  const camLight = new THREE.PointLight(0xffa860, 5.5, 7.5, 2);
  camLight.position.set(0, 0.4, -0.4);
  camera.add(camLight);

  // backdrop rides with the camera so it always fills the frame; it fades at the end
  backdrop = new THREE.Mesh(
    new THREE.PlaneGeometry(60, 60),
    new THREE.MeshBasicMaterial({
      map: gradientTexture([[0, '#170c05'], [0.4, '#0b0603'], [1, '#030201']]),
      transparent: true, depthWrite: false, depthTest: false, fog: false
    })
  );
  backdrop.position.set(0, 0, -42);
  backdrop.renderOrder = -10;
  camera.add(backdrop);

  // floor
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(26, 90),
    new THREE.MeshStandardMaterial({ color: 0x120a04, roughness: 0.3, metalness: 0.5 })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(0, 0, -30);
  scene.add(floor);

  // drapes: panels down both sides, folds displaced per frame
  for (const side of [-1, 1]) {
    for (let i = 0; i < 8; i++) {
      const p = drapePanel(2.2, 9.4, 30);
      p.position.set(side * 2.95, 4.1, -2.2 - i * 1.6);
      p.rotation.y = side * 0.42;
      p.userData.phase = i * 0.7 + (side > 0 ? 1.7 : 0);
      scene.add(p);
      drapes.push(p);
    }
  }

  // ceiling valance: fabric across the top of the frame
  const ceil = new THREE.Mesh(
    new THREE.PlaneGeometry(26, 26, 40, 1),
    new THREE.MeshStandardMaterial({ color: 0x3d1309, roughness: 0.8, metalness: 0.03, side: THREE.DoubleSide, emissive: 0x1e0b04, emissiveIntensity: 1.0 })
  );
  ceil.rotation.x = Math.PI / 2;
  ceil.position.set(0, 6.4, -6);
  ceil.userData.base = Float32Array.from(ceil.geometry.attributes.position.array);
  ceil.userData.phase = 0.4;
  scene.add(ceil);
  drapes.push(ceil);

  // chandeliers
  const zs = [-5.6, -9.1, -12.6];
  zs.forEach((z, i) => {
    const c = chandelier();
    c.position.set(0, 3.5, z);
    scene.add(c);
    c.userData.order = i;
    chands.push(c);
  });

  // warm light wall at the far end: backlights the closing garlands
  farWall = new THREE.Mesh(
    new THREE.PlaneGeometry(24, 15),
    new THREE.MeshBasicMaterial({
      map: gradientTexture([[0, 'rgba(255,196,120,1)'], [0.18, 'rgba(240,150,70,0.92)'], [0.42, 'rgba(150,64,22,0.6)'], [0.72, 'rgba(60,22,8,0.25)'], [1, 'rgba(10,5,2,0)']]),
      transparent: true, depthWrite: false, fog: false, opacity: 0
    })
  );
  farWall.scale.set(0.62, 0.5, 1);
  farWall.position.set(0, 2.9, -22.0);
  scene.add(farWall);

  // marigold garlands closing the aisle
  garL = garlandWall(-1);
  garR = garlandWall(1);
  garL.position.set(-3.1, 0, -14.4); garL.scale.set(0.85, 1.12, 1);
  garR.position.set(3.1, 0, -14.4); garR.scale.set(0.85, 1.12, 1);
  scene.add(garL, garR);
  for (const [x, z, s] of [[-1.95, -3.2, 0.3], [1.95, -4.6, 1.1], [-2.05, -6.6, 2.2], [2.0, -8.4, 3.4]]) {
    scene.add(hangStrand(x, z, 6.4, 2.4, s));
  }

  // the polished floor mirrors the garlands: same geometry, flipped below y=0
  const COARSE = new THREE.SphereGeometry(1, 6, 5);
  for (const g of [garL, garR]) {
    const r = new THREE.Mesh(mergeBeads(g.userData.list, COARSE), new THREE.MeshStandardMaterial({
      vertexColors: true, roughness: 0.7, metalness: 0.0, emissive: 0x5a1e04, emissiveIntensity: 0.22,
      transparent: true, opacity: 0.13, depthTest: false, depthWrite: false
    }));
    r.scale.set(g.scale.x, -g.scale.y * 0.24, 1);
    r.position.set(g.position.x, 0, g.position.z);
    r.renderOrder = 11;
    scene.add(r);
    refls.push([g, r]);
  }
  // the polished floor mirrors the garlands: same geometry, flipped below y=0
  for (const g of [garL, garR]) {
    const src = g.children[0];
    const r = new THREE.Mesh(src.geometry, new THREE.MeshStandardMaterial({
      vertexColors: true, roughness: 0.6, metalness: 0.0, emissive: 0x6b2606, emissiveIntensity: 0.35,
      transparent: true, opacity: 0.26, depthTest: false, depthWrite: false
    }));
    r.scale.set(g.scale.x, -g.scale.y, 1);
    r.position.set(g.position.x, 0, g.position.z);
    r.renderOrder = 11;
    scene.add(r);
    refls.push([g, r]);
  }
  for (const g of [garL, garR]) {
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({
      map: gradientTexture([[0, 'rgba(255,170,80,0.55)'], [0.5, 'rgba(255,130,40,0.16)'], [1, 'rgba(255,110,30,0)']]),
      blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0.9, toneMapped: false
    }));
    halo.scale.set(9, 9, 1);
    halo.position.set(0, 3, -1.2);
    g.add(halo);
  }

  scene.add(new THREE.AmbientLight(0x6b4426, 1.05));
  scene.add(new THREE.HemisphereLight(0xffd9a0, 0x1a0a04, 0.28));
  for (const z of [-2.5, -6.5, -10.5]) {
    const fill = new THREE.PointLight(0xffb877, 7, 14, 2);
    fill.position.set(0, 3.1, z);
    scene.add(fill);
  }
  const key = new THREE.DirectionalLight(0xffd9a0, 0.8);
  key.position.set(0.5, 6, 2);
  scene.add(key);

  window.__introScene = scene; window.__introRenderer = renderer; window.__introCam = camera;
  ready = true;
}

const ease = t => t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
const smooth = (a, b, t) => { const x = Math.min(1, Math.max(0, (t - a) / (b - a))); return x * x * (3 - 2 * x); };

function apply(t) {
  if (!ready) return;
  const k = Math.min(1, Math.max(0, t / DUR));

  // camera glide: forward, with a slow rise
  const travel = ease(smooth(0, 2.85, t));
  camera.position.z = 0.6 - 7.2 * travel;
  camera.position.y = 1.58 + 0.18 * travel;
  camera.rotation.x = -0.02 - 0.02 * travel;

  // chandeliers ignite one by one
  chands.forEach((c, i) => {
    const on = smooth(0.16 + i * 0.38, 0.62 + i * 0.38, t);
    c.userData.light.intensity = on * 14;
    c.userData.glow.material.opacity = on * 0.8;
    c.userData.glow.scale.setScalar(0.9 + on * 0.45);
  });

  // drapes breathe as they pass
  for (const p of drapes) {
    const pos = p.geometry.attributes.position;
    const base = p.userData.base;
    const ph = p.userData.phase;
    for (let i = 0; i < pos.count; i++) {
      const x = base[i * 3], y = base[i * 3 + 1];
      pos.setZ(i, Math.sin(x * 5.4 + ph + t * 1.1) * 0.16 + Math.sin(y * 0.7 + ph) * 0.04);
    }
    pos.needsUpdate = true;
  }

  // garlands part, and the backdrop lifts to let the site through
  const part = smooth(2.95, 3.85, t);
  garL.position.x = -3.1 - part * 4.6;
  garR.position.x = 3.1 + part * 4.6;
  for (const [g, r] of refls) r.position.x = g.position.x;
  if (farWall) farWall.material.opacity = 0.22 + 0.34 * smooth(0.1, 1.8, t);
  const lift = smooth(3.15, 3.75, t);
  backdrop.material.opacity = 1 - lift;
  if (canvas) canvas.style.opacity = String(1 - smooth(3.55, 4.0, t));
}

function render() { if (ready) renderer.render(scene, camera); }

function tick() {
  if (!live) return;
  const t = (performance.now() - started) / 1000;
  apply(t);
  render();
  if (t < DUR + 0.1) raf = requestAnimationFrame(tick);
}

function supported() {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch (e) { return false; }
}

function mount(host) {
  build();
  host.appendChild(canvas);
  host.classList.add('is-gl');
  apply(0); render();
  window.__introSeek = t => { apply(t); render(); };
  return true;
}

function start() {
  live = true; started = performance.now();
  raf = requestAnimationFrame(tick);
}
function stop() { live = false; cancelAnimationFrame(raf); if (canvas) canvas.remove(); }

window.ShreeramIntro3D = { supported, mount, start, stop, seek: t => { apply(t); render(); }, DUR };
window.dispatchEvent(new Event('intro3d-ready'));
