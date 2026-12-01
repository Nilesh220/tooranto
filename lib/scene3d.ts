/**
 * Tooranto 3D: a hand-built, low-poly Patna diorama and a vehicle showroom.
 * Plain three.js, no add-ons. Both scenes pause when off screen and
 * render a single still frame for people who prefer reduced motion.
 */
import * as THREE from "three";

/* ───────────────────────── Palette ───────────────────────── */

const C = {
  blue: 0x1789e1,
  blueDeep: 0x0f6cc0,
  orange: 0xf36523,
  ink: 0x22262b,
  road: 0x3b4048,
  ground: 0xf4f1ea,
  slabSide: 0xe3ddd0,
  park: 0x8fd3a0,
  parkDark: 0x6fbf84,
  tree: [0x4caf6d, 0x3e9c5c, 0x5dbb7a],
  trunk: 0x8a6a4d,
  water: 0x4aa6ea,
  buildings: [0xffffff, 0xf6efe3, 0xe1eefb, 0xffe3d1, 0xeef1f4, 0xd9ecfb],
  golghar: 0xf3ecdf,
  glass: 0x1d2b3a,
  skin: 0xc68a63,
  white: 0xffffff,
};

const rand = (() => {
  let s = 20261201;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
})();

const std = (color: number, extra: Partial<THREE.MeshStandardMaterialParameters> = {}) =>
  new THREE.MeshStandardMaterial({ color, roughness: 0.75, metalness: 0.02, ...extra });

function shadow<T extends THREE.Object3D>(o: T, cast = true, receive = true): T {
  o.traverse((c) => {
    if ((c as THREE.Mesh).isMesh) {
      c.castShadow = cast;
      c.receiveShadow = receive;
    }
  });
  return o;
}

function mesh(geo: THREE.BufferGeometry, mat: THREE.Material, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  return m;
}

/* ───────────────────────── Vehicles ───────────────────────── */
/* Forward is +z. Units: a bike is about 1.2 long. */

function wheel(r = 0.22, t = 0.08) {
  const g = new THREE.Group();
  const tyre = mesh(new THREE.TorusGeometry(r, t, 10, 22), std(C.ink, { roughness: 0.9 }));
  const hub = mesh(new THREE.CylinderGeometry(r * 0.45, r * 0.45, t * 1.6, 14), std(0xcfd5dc, { metalness: 0.4, roughness: 0.4 }));
  hub.rotation.x = Math.PI / 2;
  g.add(tyre, hub);
  g.rotation.y = Math.PI / 2;
  return g;
}

function rider(jacket: number, helmet: number, opts: { hair?: boolean } = {}) {
  const g = new THREE.Group();
  const torso = mesh(new THREE.CapsuleGeometry(0.15, 0.3, 6, 12), std(jacket), 0, 0.95, -0.08);
  torso.rotation.x = 0.25;
  const head = mesh(new THREE.SphereGeometry(0.13, 16, 12), std(C.skin), 0, 1.32, 0);
  const lid = mesh(new THREE.SphereGeometry(0.155, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.62), std(helmet, { roughness: 0.35 }), 0, 1.34, -0.01);
  const visor = mesh(new THREE.BoxGeometry(0.2, 0.06, 0.04), std(C.glass, { roughness: 0.2 }), 0, 1.32, 0.13);
  const armL = mesh(new THREE.CapsuleGeometry(0.05, 0.32, 4, 8), std(jacket), 0.17, 1.0, 0.14);
  const armR = armL.clone();
  armR.position.x = -0.17;
  armL.rotation.x = armR.rotation.x = 1.1;
  g.add(torso, head, lid, visor, armL, armR);
  if (opts.hair) {
    const hair = mesh(new THREE.CapsuleGeometry(0.07, 0.18, 4, 8), std(0x2a1d17), 0, 1.16, -0.14);
    hair.rotation.x = -0.3;
    g.add(hair);
  }
  return g;
}

export function buildBike(body = C.orange, opts: { night?: boolean; hair?: boolean; jacket?: number } = {}) {
  const g = new THREE.Group();
  const front = wheel();
  front.position.set(0, 0.3, 0.46);
  const back = wheel();
  back.position.set(0, 0.3, -0.42);
  const frame = mesh(new THREE.CapsuleGeometry(0.15, 0.62, 6, 14), std(body, { roughness: 0.4 }), 0, 0.52, 0.02);
  frame.rotation.x = Math.PI / 2;
  const tank = mesh(new THREE.SphereGeometry(0.2, 16, 12), std(body, { roughness: 0.35 }), 0, 0.66, 0.18);
  tank.scale.set(1, 0.7, 1.3);
  const seat = mesh(new THREE.BoxGeometry(0.26, 0.08, 0.44), std(C.ink), 0, 0.72, -0.16);
  const fork = mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.55, 8), std(0x9aa3ad, { metalness: 0.6, roughness: 0.3 }), 0, 0.58, 0.42);
  fork.rotation.x = -0.35;
  const bar = mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.56, 8), std(C.ink), 0, 0.86, 0.33);
  bar.rotation.z = Math.PI / 2;
  const lamp = mesh(new THREE.SphereGeometry(0.07, 12, 10), std(0xfff4d6, { emissive: 0xffe2a0, emissiveIntensity: opts.night ? 2.2 : 0.3 }), 0, 0.74, 0.5);
  const tail = mesh(new THREE.BoxGeometry(0.12, 0.05, 0.04), std(0xff3b30, { emissive: 0xff2a20, emissiveIntensity: opts.night ? 1.6 : 0.2 }), 0, 0.64, -0.62);
  const r = rider(opts.jacket ?? C.blue, body, { hair: opts.hair });
  r.position.z = -0.12;
  g.add(front, back, frame, tank, seat, fork, bar, lamp, tail, r);
  return shadow(g);
}

export function buildAuto(opts: { night?: boolean } = {}) {
  const g = new THREE.Group();
  const bodyMat = std(0xffffff, { roughness: 0.45 });
  const canopyMat = std(C.blue, { roughness: 0.5 });
  const base = mesh(new THREE.BoxGeometry(0.95, 0.42, 1.25), bodyMat, 0, 0.5, -0.05);
  const nose = mesh(new THREE.CylinderGeometry(0.28, 0.42, 0.6, 16, 1, false, 0, Math.PI), bodyMat, 0, 0.58, 0.58);
  nose.rotation.set(Math.PI / 2, 0, Math.PI / 2);
  nose.scale.set(1, 1, 0.7);
  const stripe = mesh(new THREE.BoxGeometry(0.97, 0.08, 1.27), std(C.orange), 0, 0.38, -0.05);
  const canopy = mesh(new THREE.BoxGeometry(1.0, 0.1, 1.15), canopyMat, 0, 1.28, -0.12);
  const back = mesh(new THREE.BoxGeometry(0.96, 0.62, 0.08), canopyMat, 0, 0.98, -0.66);
  const shield = mesh(new THREE.BoxGeometry(0.86, 0.5, 0.04), std(C.glass, { roughness: 0.1, metalness: 0.2, transparent: true, opacity: 0.85 }), 0, 1.0, 0.42);
  shield.rotation.x = -0.18;
  const pillarGeo = new THREE.CylinderGeometry(0.025, 0.025, 0.62, 8);
  const pillarMat = std(C.ink);
  for (const [x, z] of [[0.44, 0.4], [-0.44, 0.4]] as const) {
    g.add(mesh(pillarGeo, pillarMat, x, 0.98, z));
  }
  const seat = mesh(new THREE.BoxGeometry(0.8, 0.12, 0.35), std(C.ink), 0, 0.78, -0.42);
  const fw = wheel(0.2, 0.07);
  fw.position.set(0, 0.24, 0.7);
  const rw1 = wheel(0.2, 0.07);
  rw1.position.set(0.44, 0.24, -0.45);
  const rw2 = rw1.clone();
  rw2.position.x = -0.44;
  const lamp = mesh(new THREE.SphereGeometry(0.07, 12, 10), std(0xfff4d6, { emissive: 0xffe2a0, emissiveIntensity: opts.night ? 2.2 : 0.3 }), 0, 0.72, 0.86);
  g.add(base, nose, stripe, canopy, back, shield, seat, fw, rw1, rw2, lamp);
  const driver = rider(0x2f6f4f, C.ink);
  driver.scale.setScalar(0.9);
  driver.position.set(0, -0.12, 0.18);
  g.add(driver);
  return shadow(g);
}

export function buildCab(opts: { night?: boolean } = {}) {
  const g = new THREE.Group();
  const paint = std(C.blue, { roughness: 0.35, metalness: 0.15 });
  const lower = mesh(new THREE.BoxGeometry(0.92, 0.38, 1.9), paint, 0, 0.42, 0);
  const hood = mesh(new THREE.BoxGeometry(0.9, 0.12, 0.5), paint, 0, 0.62, 0.62);
  const cabin = mesh(new THREE.BoxGeometry(0.84, 0.4, 0.98), std(C.glass, { roughness: 0.15, metalness: 0.3 }), 0, 0.81, -0.12);
  const roof = mesh(new THREE.BoxGeometry(0.86, 0.06, 0.9), paint, 0, 1.03, -0.12);
  const sign = mesh(new THREE.BoxGeometry(0.34, 0.12, 0.16), std(C.orange, { emissive: C.orange, emissiveIntensity: opts.night ? 1.4 : 0.15 }), 0, 1.12, -0.12);
  const stripe = mesh(new THREE.BoxGeometry(0.94, 0.06, 1.92), std(0xffffff), 0, 0.45, 0);
  g.add(lower, hood, cabin, roof, sign, stripe);
  for (const [x, z] of [[0.46, 0.6], [-0.46, 0.6], [0.46, -0.6], [-0.46, -0.6]] as const) {
    const w = wheel(0.19, 0.08);
    w.position.set(x, 0.22, z);
    g.add(w);
  }
  for (const x of [0.3, -0.3]) {
    g.add(mesh(new THREE.BoxGeometry(0.16, 0.08, 0.03), std(0xfff4d6, { emissive: 0xffe2a0, emissiveIntensity: opts.night ? 2.4 : 0.3 }), x, 0.48, 0.96));
    g.add(mesh(new THREE.BoxGeometry(0.16, 0.07, 0.03), std(0xff3b30, { emissive: 0xff2a20, emissiveIntensity: opts.night ? 1.6 : 0.2 }), x, 0.5, -0.96));
  }
  return shadow(g);
}

function buildParcel() {
  const g = new THREE.Group();
  const box = mesh(new THREE.BoxGeometry(1.1, 0.8, 0.9), std(0xd8a16a, { roughness: 0.95 }), 0, 0.6, 0);
  const tape = mesh(new THREE.BoxGeometry(1.12, 0.81, 0.16), std(C.orange, { roughness: 0.6 }), 0, 0.6, 0);
  const tape2 = mesh(new THREE.BoxGeometry(0.16, 0.81, 0.92), std(C.orange, { roughness: 0.6 }), 0, 0.6, 0);
  const label = mesh(new THREE.BoxGeometry(0.34, 0.24, 0.01), std(0xffffff), 0.3, 0.62, 0.456);
  const stripe = mesh(new THREE.BoxGeometry(0.26, 0.03, 0.012), std(C.blue), 0.3, 0.66, 0.462);
  const pin = new THREE.Group();
  pin.add(mesh(new THREE.SphereGeometry(0.2, 18, 14), std(C.blue, { roughness: 0.3 }), 0, 0.3, 0));
  const tip = mesh(new THREE.ConeGeometry(0.17, 0.32, 18), std(C.blue, { roughness: 0.3 }), 0, 0.08, 0);
  tip.rotation.x = Math.PI;
  pin.add(tip, mesh(new THREE.SphereGeometry(0.08, 12, 10), std(0xffffff), 0, 0.3, 0.13));
  pin.position.set(0, 1.25, 0);
  pin.name = "float";
  g.add(box, tape, tape2, label, stripe, pin);
  return shadow(g);
}

function buildPlane() {
  const g = new THREE.Group();
  const white = std(0xffffff, { roughness: 0.35 });
  const body = mesh(new THREE.CapsuleGeometry(0.28, 2.4, 8, 18), white, 0, 1.2, 0);
  body.rotation.x = Math.PI / 2;
  const nose = mesh(new THREE.SphereGeometry(0.22, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2), std(C.glass, { roughness: 0.1 }), 0, 1.3, 1.25);
  nose.rotation.x = Math.PI / 2.4;
  const wing = mesh(new THREE.BoxGeometry(3.0, 0.06, 0.7), white, 0, 1.12, 0.05);
  const stripe = mesh(new THREE.BoxGeometry(0.58, 0.07, 2.6), std(C.blue), 0, 1.22, 0);
  stripe.scale.set(1.01, 1, 1);
  const tail = mesh(new THREE.BoxGeometry(0.06, 0.6, 0.5), std(C.orange), 0, 1.6, -1.3);
  const stab = mesh(new THREE.BoxGeometry(1.1, 0.05, 0.36), white, 0, 1.26, -1.35);
  g.add(body, nose, wing, stripe, tail, stab);
  for (const x of [0.8, -0.8]) {
    const eng = mesh(new THREE.CylinderGeometry(0.14, 0.12, 0.5, 14), std(0xdfe5ec, { metalness: 0.3, roughness: 0.4 }), x, 0.96, 0.15);
    eng.rotation.x = Math.PI / 2;
    g.add(eng);
  }
  g.add(mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.9, 8), std(C.ink), 0, 0.5, 0.6));
  g.add(mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.9, 8), std(C.ink), 0, 0.5, -0.4));
  return shadow(g);
}

function buildWomenCaptain() {
  const g = new THREE.Group();
  const bike = buildBike(C.orange, { night: true, hair: true, jacket: 0x7a3fa0 });
  g.add(bike);
  const halo = mesh(new THREE.TorusGeometry(1.15, 0.035, 10, 64), std(C.orange, { emissive: C.orange, emissiveIntensity: 1.4 }), 0, 0.02, 0);
  halo.rotation.x = Math.PI / 2;
  halo.name = "halo";
  const shieldShape = new THREE.Shape();
  shieldShape.moveTo(0, 0.42);
  shieldShape.lineTo(0.32, 0.3);
  shieldShape.quadraticCurveTo(0.32, -0.18, 0, -0.42);
  shieldShape.quadraticCurveTo(-0.32, -0.18, -0.32, 0.3);
  shieldShape.lineTo(0, 0.42);
  const shield = mesh(new THREE.ExtrudeGeometry(shieldShape, { depth: 0.08, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 3 }), std(C.blue, { roughness: 0.3, emissive: C.blue, emissiveIntensity: 0.35 }), 0, 2.05, 0);
  shield.name = "float";
  shield.userData.face = true;
  shield.geometry.translate(0, 0, -0.04);
  g.add(halo, shield);
  return shadow(g);
}

export type ShowroomModel = "bike" | "auto" | "cab" | "parcel" | "airport" | "women";

/* ───────────────────────── City pieces ───────────────────────── */

function windowTexture(base: string, lit: boolean, night: boolean) {
  const cv = document.createElement("canvas");
  cv.width = 64;
  cv.height = 64;
  const g = cv.getContext("2d")!;
  g.fillStyle = lit ? "#000" : base;
  g.fillRect(0, 0, 64, 64);
  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < 2; c++) {
      const on = rand() > (night ? 0.45 : 1);
      g.fillStyle = lit ? (on ? "#ffd38a" : "#000") : night ? "#2a3446" : "#8fbfe8";
      g.fillRect(8 + c * 30, 10 + r * 30, 18, 18);
    }
  }
  const t = new THREE.CanvasTexture(cv);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = lit ? THREE.NoColorSpace : THREE.SRGBColorSpace;
  return t;
}

function building(w: number, d: number, h: number, color: number, night: boolean) {
  const hex = "#" + color.toString(16).padStart(6, "0");
  const map = windowTexture(hex, false, night);
  map.repeat.set(Math.max(1, Math.round(w / 1.1)), Math.max(1, Math.round(h / 1.1)));
  const side = std(color, { map, roughness: 0.8 });
  if (night) {
    const em = windowTexture(hex, true, true);
    em.repeat.copy(map.repeat);
    side.emissiveMap = em;
    side.emissive = new THREE.Color(0xffc477);
    side.emissiveIntensity = 1.1;
  }
  const sideD = side.clone();
  if (sideD.map) {
    sideD.map = map.clone();
    sideD.map.repeat.set(Math.max(1, Math.round(d / 1.1)), map.repeat.y);
    sideD.map.needsUpdate = true;
  }
  const roof = std(new THREE.Color(color).multiplyScalar(0.92).getHex(), { roughness: 0.9 });
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), [side, side, roof, roof, sideD, sideD]);
  m.position.y = h / 2 + 0.3;
  const g = new THREE.Group();
  g.add(m);
  // Rooftop details: a water tank on some roofs, very Patna.
  if (rand() > 0.45) {
    const tank = mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.38, 12), std(0x2f3a45, { roughness: 0.6 }), (rand() - 0.5) * w * 0.5, h + 0.5, (rand() - 0.5) * d * 0.5);
    g.add(tank);
  }
  if (rand() > 0.6) {
    const rail = mesh(new THREE.BoxGeometry(w * 1.0, 0.12, d * 1.0), roof, 0, h + 0.36, 0);
    g.add(rail);
  }
  return shadow(g);
}

function tree(x: number, z: number, s = 1) {
  const g = new THREE.Group();
  g.add(mesh(new THREE.CylinderGeometry(0.07 * s, 0.1 * s, 0.6 * s, 6), std(C.trunk), 0, 0.3 * s + 0.3, 0));
  const leaves = mesh(new THREE.IcosahedronGeometry(0.5 * s, 0), std(C.tree[Math.floor(rand() * 3)], { roughness: 0.9, flatShading: true }), 0, 0.95 * s + 0.3, 0);
  leaves.scale.y = 1.15;
  g.add(leaves);
  g.position.set(x, 0, z);
  g.rotation.y = rand() * Math.PI;
  return shadow(g);
}

function golghar(night: boolean) {
  // Golghar: Patna's beehive-shaped granary (1786), with its outer spiral stairway.
  const g = new THREE.Group();
  const pts: THREE.Vector2[] = [];
  for (let i = 0; i <= 24; i++) {
    const t = i / 24;
    const r = 2.6 * Math.cos(t * Math.PI * 0.5) ** 0.75;
    pts.push(new THREE.Vector2(Math.max(0.12, r), t * 3.4));
  }
  const dome = mesh(new THREE.LatheGeometry(pts, 48), std(C.golghar, { roughness: 0.85 }), 0, 0.3, 0);
  const base = mesh(new THREE.CylinderGeometry(2.85, 2.95, 0.3, 48), std(0xe2d9c7), 0, 0.45, 0);
  const stairPts: THREE.Vector3[] = [];
  for (let i = 0; i <= 80; i++) {
    const t = i / 80;
    const y = t * 3.3;
    const r = 2.62 * Math.cos(t * Math.PI * 0.5) ** 0.75 + 0.12;
    const a = t * Math.PI * 1.6 + 0.6;
    stairPts.push(new THREE.Vector3(Math.cos(a) * Math.max(0.3, r), y + 0.4, Math.sin(a) * Math.max(0.3, r)));
  }
  const stair = mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(stairPts), 160, 0.09, 6, false), std(0xc9b99c), 0, 0, 0);
  const top = mesh(new THREE.CylinderGeometry(0.22, 0.28, 0.2, 16), std(0xd9cdb6), 0, 3.8, 0);
  g.add(dome, base, stair, top);
  if (night) {
    const glow = mesh(new THREE.SphereGeometry(0.08, 10, 8), std(0xffd38a, { emissive: 0xffc070, emissiveIntensity: 3 }), 0, 3.95, 0);
    g.add(glow);
  }
  return shadow(g);
}

function cloud(x: number, y: number, z: number, s: number) {
  const g = new THREE.Group();
  const mat = std(0xffffff, { roughness: 1, flatShading: true });
  for (const [dx, dy, r] of [[0, 0, 0.9], [0.9, -0.1, 0.7], [-0.9, -0.15, 0.65], [0.35, 0.4, 0.6]] as const) {
    g.add(mesh(new THREE.IcosahedronGeometry(r, 1), mat, dx, dy, 0));
  }
  g.position.set(x, y, z);
  g.scale.setScalar(s);
  return g;
}

function roundedRect(w: number, h: number, r: number) {
  const s = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

/** Closed loop around a rectangle of road centre-lines, with rounded corners, offset into a lane. */
function loop(x1: number, z1: number, x2: number, z2: number, lane: number) {
  const a = x1 + lane;
  const b = x2 - lane;
  const c = z1 + lane;
  const d = z2 - lane;
  const r = 0.9;
  const pts: THREE.Vector3[] = [];
  const corner = (cx: number, cz: number, start: number) => {
    for (let i = 0; i <= 4; i++) {
      const t = start + (i / 4) * (Math.PI / 2);
      pts.push(new THREE.Vector3(cx + Math.cos(t) * r, 0.3, cz + Math.sin(t) * r));
    }
  };
  corner(b - r, c + r, -Math.PI / 2);
  corner(b - r, d - r, 0);
  corner(a + r, d - r, Math.PI / 2);
  corner(a + r, c + r, Math.PI);
  return new THREE.CatmullRomCurve3(pts, true, "centripetal");
}

/* ───────────────────────── Shared renderer setup ───────────────────────── */

type Running = { dispose: () => void };

function setup(canvas: HTMLCanvasElement) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  const phone = window.innerWidth < 760;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, phone ? 1.5 : 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  return renderer;
}

function runLoop(
  canvas: HTMLCanvasElement,
  renderer: THREE.WebGLRenderer,
  camera: THREE.PerspectiveCamera,
  onResize: (w: number, h: number) => void,
  frame: (t: number, dt: number) => void,
  scene: THREE.Scene,
): Running {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let visible = true;
  let raf = 0;
  let last = performance.now();
  let t = 0;

  const resize = () => {
    const w = canvas.clientWidth || 1;
    const h = canvas.clientHeight || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    onResize(w, h);
    if (reduce) {
      frame(6, 0);
      renderer.render(scene, camera);
    }
  };
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  const io = new IntersectionObserver(([e]) => {
    visible = !!e?.isIntersecting;
    if (visible && !raf && !reduce) {
      try {
        frame(t, 0);
        renderer.render(scene, camera); // paint right away, don't wait a frame
      } catch (err) {
        console.error("[Tooranto 3D] frame failed", err);
      }
      last = performance.now();
      raf = requestAnimationFrame(tick);
    }
  });
  io.observe(canvas);

  function tick(now: number) {
    raf = 0;
    if (!visible) return;
    // rAF timestamps can be slightly older than performance.now(), so never let dt go negative.
    const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
    last = now;
    t += dt;
    try {
      frame(t, dt);
      renderer.render(scene, camera);
    } catch (err) {
      console.error("[Tooranto 3D] frame failed", err);
      return; // stop this scene rather than throwing every frame
    }
    raf = requestAnimationFrame(tick);
  }

  resize();
  if (reduce) {
    frame(6, 0);
    renderer.render(scene, camera);
  } else {
    raf = requestAnimationFrame(tick);
  }

  return {
    dispose() {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        if (m.isMesh) {
          m.geometry.dispose();
          const mats = Array.isArray(m.material) ? m.material : [m.material];
          mats.forEach((mm) => {
            const sm = mm as THREE.MeshStandardMaterial;
            sm.map?.dispose();
            sm.emissiveMap?.dispose();
            mm.dispose();
          });
        }
      });
      renderer.dispose();
    },
  };
}

/* ───────────────────────── The city ───────────────────────── */

export type CityLabel = { el: HTMLElement; anchor: "pickup" | "drop" | "captain" };

export type CityOptions = {
  night?: boolean;
  /** Shift the city sideways on wide screens, in world units (negative moves it right). */
  focusX?: number;
  labels?: CityLabel[];
  /** Camera distance multiplier: below 1 moves closer. */
  zoom?: number;
};

export function createCity(canvas: HTMLCanvasElement, opts: CityOptions = {}): Running {
  const night = !!opts.night;
  const renderer = setup(canvas);
  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(night ? 0x0b1830 : 0xeaf3fd, 60, 120);

  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 300);

  /* Lights */
  const hemi = new THREE.HemisphereLight(night ? 0x4a6aa8 : 0xdfeeff, night ? 0x0b1222 : 0xe9e1d2, night ? 0.55 : 1.45);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight(night ? 0xa9bfff : 0xfff1dc, night ? 0.75 : 2.3);
  sun.position.set(-18, 30, 16);
  sun.castShadow = true;
  const big = window.innerWidth >= 760;
  sun.shadow.mapSize.set(big ? 2048 : 1024, big ? 2048 : 1024);
  sun.shadow.camera.left = -28;
  sun.shadow.camera.right = 28;
  sun.shadow.camera.top = 24;
  sun.shadow.camera.bottom = -24;
  sun.shadow.camera.near = 1;
  sun.shadow.camera.far = 90;
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.02;
  scene.add(sun);

  /* Ground slab */
  const slab = new THREE.Mesh(
    new THREE.ExtrudeGeometry(roundedRect(46, 34, 2.4), { depth: 1.2, bevelEnabled: true, bevelSize: 0.3, bevelThickness: 0.3, bevelSegments: 4 }),
    [std(night ? 0x2a3140 : C.ground, { roughness: 0.95 }), std(night ? 0x1c2230 : C.slabSide, { roughness: 0.95 })],
  );
  slab.rotation.x = -Math.PI / 2;
  slab.position.y = -1.5;
  slab.receiveShadow = true;
  scene.add(slab);

  const world = new THREE.Group();
  scene.add(world);

  /* River Ganga along the north edge */
  const riverGeo = new THREE.PlaneGeometry(46.5, 5, 60, 6);
  riverGeo.rotateX(-Math.PI / 2);
  const river = new THREE.Mesh(riverGeo, std(night ? 0x123a66 : C.water, { roughness: 0.25, metalness: 0.1, transparent: true, opacity: 0.95 }));
  river.position.set(0, 0.06, -14.2);
  river.receiveShadow = true;
  world.add(river);
  const riverBase = river.geometry.attributes.position.array.slice() as Float32Array;
  const bank = mesh(new THREE.BoxGeometry(46, 0.25, 0.5), std(night ? 0x3a4458 : 0xe6dccb), 0, 0.2, -11.6);
  world.add(shadow(bank, false, true));

  /* Roads */
  const roadMat = std(night ? 0x232934 : C.road, { roughness: 0.9 });
  const dashMat = std(0xffffff, { roughness: 0.6, emissive: night ? 0x445066 : 0x000000 });
  const roadsZ = [-6, 4, 13];
  const roadsX = [-12, 0, 12];
  for (const z of roadsZ) {
    world.add(shadow(mesh(new THREE.BoxGeometry(46, 0.06, 2.4), roadMat, 0, 0.03, z), false, true));
    for (let x = -21; x <= 21; x += 1.6) {
      if (roadsX.some((rx) => Math.abs(rx - x) < 1.4)) continue;
      world.add(mesh(new THREE.BoxGeometry(0.7, 0.07, 0.08), dashMat, x, 0.04, z));
    }
  }
  for (const x of roadsX) {
    world.add(shadow(mesh(new THREE.BoxGeometry(2.4, 0.061, 21.4), roadMat, x, 0.031, 3.5), false, true));
    for (let z = -8.5; z <= 13.5; z += 1.6) {
      if (roadsZ.some((rz) => Math.abs(rz - z) < 1.4)) continue;
      world.add(mesh(new THREE.BoxGeometry(0.08, 0.071, 0.7), dashMat, x, 0.041, z));
    }
  }
  // Zebra crossings near the busiest junction
  for (let i = 0; i < 6; i++) world.add(mesh(new THREE.BoxGeometry(0.28, 0.075, 1.6), dashMat, -1.6 + i * 0.64 - 0.0, 0.045, 5.8));

  /* Gandhi Maidan */
  const maidan = mesh(new THREE.BoxGeometry(9.4, 0.3, 7.4), std(night ? 0x1f4a35 : C.park, { roughness: 1 }), 6, 0.15, -1);
  world.add(shadow(maidan, false, true));
  const path = mesh(new THREE.TorusGeometry(2.2, 0.12, 6, 48), std(night ? 0x5a6474 : 0xf1ead9), 6, 0.31, -1);
  path.rotation.x = Math.PI / 2;
  world.add(path);
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    world.add(tree(6 + Math.cos(a) * 3.9, -1 + Math.sin(a) * 2.9, 0.8 + rand() * 0.3));
  }

  /* Golghar, west of the Maidan */
  const gh = golghar(night);
  gh.position.set(-6, 0, -9);
  gh.scale.setScalar(0.62);
  world.add(gh);

  /* City blocks */
  const blocks: [number, number, number, number][] = [
    [-22, -10.6, -13.4, -7.4],
    [1.4, -10.6, 10.6, -7.4],
    [13.4, -10.6, 22, -7.4],
    [-22, -4.6, -13.4, 2.6],
    [-10.6, -4.6, -1.4, 2.6],
    [13.4, -4.6, 22, 2.6],
    [-22, 5.4, -13.4, 11.6],
    [-10.6, 5.4, -1.4, 11.6],
    [1.4, 5.4, 10.6, 11.6],
    [13.4, 5.4, 22, 11.6],
  ];
  /* Raised pavements (kerbs) under every block */
  const kerbMat = std(night ? 0x343c4c : 0xfbf8f1, { roughness: 0.9 });
  const plinth = (x1: number, z1: number, x2: number, z2: number) =>
    world.add(shadow(mesh(new THREE.BoxGeometry(x2 - x1 + 0.3, 0.3, z2 - z1 + 0.3), kerbMat, (x1 + x2) / 2, 0.15, (z1 + z2) / 2), false, true));
  for (const [x1, z1, x2, z2] of blocks) plinth(x1, z1, x2, z2);
  plinth(-10.6, -10.6, -1.4, -7.4);
  plinth(-22, 14.4, 22, 16.2);

  for (const [x1, z1, x2, z2] of blocks) {
    const cols = Math.max(1, Math.round((x2 - x1) / 3.2));
    const rows = Math.max(1, Math.round((z2 - z1) / 3.2));
    const cw = (x2 - x1) / cols;
    const rh = (z2 - z1) / rows;
    for (let i = 0; i < cols; i++) {
      for (let j = 0; j < rows; j++) {
        if (rand() < 0.18) {
          world.add(tree(x1 + cw * (i + 0.5), z1 + rh * (j + 0.5), 0.9));
          continue;
        }
        const w = cw * (0.62 + rand() * 0.22);
        const d = rh * (0.62 + rand() * 0.22);
        const h = 1.2 + rand() * rand() * 6.5;
        const b = building(w, d, h, C.buildings[Math.floor(rand() * C.buildings.length)]!, night);
        b.position.set(x1 + cw * (i + 0.5), 0, z1 + rh * (j + 0.5));
        world.add(b);
      }
    }
  }
  // A row of trees along the southern edge
  for (let x = -21; x <= 21; x += 2.2) {
    if (roadsX.some((rx) => Math.abs(rx - x) < 1.6)) continue;
    world.add(tree(x + (rand() - 0.5) * 0.6, 15.3 + (rand() - 0.5) * 0.8, 0.75 + rand() * 0.3));
  }

  /* Street lights */
  const lampPts: [number, number][] = [[-13.6, -4.4], [-1.6, -4.4], [10.4, -4.4], [-13.6, 5.6], [-1.6, 5.6], [10.4, 5.6], [1.6, 2.4], [13.6, 2.4]];
  const lampHeadMat = std(0xfff2d0, { emissive: 0xffd28a, emissiveIntensity: night ? 3 : 0.1 });
  lampPts.forEach(([x, z], i) => {
    world.add(shadow(mesh(new THREE.CylinderGeometry(0.05, 0.06, 2, 8), std(0x56606c), x, 1.3, z), true, false));
    world.add(mesh(new THREE.SphereGeometry(0.16, 12, 10), lampHeadMat, x, 2.35, z));
    if (night && i % 2 === 0) {
      const pl = new THREE.PointLight(0xffc27a, 9, 9, 1.6);
      pl.position.set(x, 2.2, z);
      world.add(pl);
    }
  });

  /* Clouds (day) */
  const clouds: THREE.Group[] = [];
  if (!night) {
    for (const [x, y, z, s] of [[-14, 9, -4, 1.2], [8, 11, 6, 1.0], [18, 8.5, -9, 0.9]] as const) {
      const c = cloud(x, y, z, s);
      clouds.push(c);
      scene.add(c);
    }
  }

  /* Traffic */
  type Mover = { obj: THREE.Object3D; curve: THREE.CatmullRomCurve3; u: number; speed: number };
  const movers: Mover[] = [];
  const loops = [
    loop(-12, -6, 12, 4, 0.55),
    loop(-12, -6, 12, 4, -0.55),
    loop(0, 4, 12, 13, 0.55),
    loop(-12, -6, 0, 4, 0.55),
    loop(-12, 4, 12, 13, -0.55),
  ];
  const fleet: [() => THREE.Object3D, number, number][] = [
    [() => buildBike(C.orange, { night }), 0, 0.022],
    [() => buildCab({ night }), 0, 0.016],
    [() => buildAuto({ night }), 1, 0.014],
    [() => buildBike(C.orange, { night }), 1, 0.02],
    [() => buildCab({ night }), 2, 0.018],
    [() => buildAuto({ night }), 2, 0.013],
    [() => buildBike(C.orange, { night }), 3, 0.024],
    [() => buildCab({ night }), 4, 0.015],
    [() => buildAuto({ night }), 0, 0.012],
    [() => buildBike(C.blue, { night }), 4, 0.02],
  ];
  fleet.forEach(([make, li, speed], i) => {
    const obj = make();
    obj.scale.setScalar(1);
    world.add(obj);
    movers.push({ obj, curve: loops[li]!, u: (i * 0.37) % 1, speed });
  });

  /* The highlighted ride: pickup at Patna Junction side, drop at Gandhi Maidan */
  const routePts = [
    new THREE.Vector3(11.4, 0.12, 11.6),
    new THREE.Vector3(11.4, 0.12, 6),
    new THREE.Vector3(11, 0.12, 4.6),
    new THREE.Vector3(9.5, 0.12, 4.6),
    new THREE.Vector3(1.4, 0.12, 4.6),
    new THREE.Vector3(0.6, 0.12, 3.8),
    new THREE.Vector3(0.6, 0.12, -4.5),
    new THREE.Vector3(1.2, 0.12, -5.4),
    new THREE.Vector3(2.4, 0.12, -5.4),
    new THREE.Vector3(5.4, 0.12, -5.4),
  ];
  const route = new THREE.CatmullRomCurve3(routePts, false, "catmullrom", 0.1);
  const tubeGeo = new THREE.TubeGeometry(route, 240, 0.16, 8, false);
  const tube = new THREE.Mesh(tubeGeo, std(C.orange, { emissive: C.orange, emissiveIntensity: night ? 1.6 : 0.55, roughness: 0.4 }));
  world.add(tube);
  const tubeCount = tubeGeo.index ? tubeGeo.index.count : 0;

  const makePin = (color: number) => {
    const g = new THREE.Group();
    const m = std(color, { roughness: 0.3, emissive: color, emissiveIntensity: night ? 0.8 : 0.15 });
    g.add(mesh(new THREE.SphereGeometry(0.42, 22, 16), m, 0, 1.55, 0));
    const tip = mesh(new THREE.ConeGeometry(0.36, 0.8, 22), m, 0, 1.0, 0);
    tip.rotation.x = Math.PI;
    g.add(tip, mesh(new THREE.SphereGeometry(0.16, 14, 10), std(0xffffff), 0, 1.55, 0.36));
    const ring = mesh(new THREE.RingGeometry(0.5, 0.72, 40), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.6, side: THREE.DoubleSide }), 0, 0.09, 0);
    ring.rotation.x = -Math.PI / 2;
    ring.name = "ring";
    g.add(ring);
    return shadow(g, true, false);
  };
  const pickup = makePin(C.orange);
  pickup.position.copy(routePts[0]!).setY(0);
  const drop = makePin(C.blue);
  drop.position.copy(routePts[routePts.length - 1]!).setY(0);
  world.add(pickup, drop);

  const captain = buildBike(C.orange, { night });
  captain.scale.setScalar(1.15);
  world.add(captain);

  /* Camera and pointer */
  const target = new THREE.Vector3();
  let focusX = opts.focusX ?? 0;
  let radius = 62;
  let px = 0;
  let py = 0;
  let pxs = 0;
  let pys = 0;
  const onPointer = (e: PointerEvent) => {
    px = (e.clientX / window.innerWidth) * 2 - 1;
    py = (e.clientY / window.innerHeight) * 2 - 1;
  };
  window.addEventListener("pointermove", onPointer, { passive: true });

  const tmp = new THREE.Vector3();
  const anchors: Record<CityLabel["anchor"], THREE.Object3D> = { pickup, drop, captain };
  const project = (obj: THREE.Object3D, lift: number, el: HTMLElement, w: number, h: number) => {
    obj.getWorldPosition(tmp);
    tmp.y += lift;
    tmp.project(camera);
    const x = (tmp.x * 0.5 + 0.5) * w;
    const y = (-tmp.y * 0.5 + 0.5) * h;
    el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    el.style.opacity = tmp.z < 1 ? "" : "0";
  };

  let W = 1;
  let H = 1;
  const running = runLoop(
    canvas,
    renderer,
    camera,
    (w, h) => {
      W = w;
      H = h;
      const narrow = w < 760;
      // Narrow or tall frames need the camera further back to fit the whole city.
      const aspectFix = Math.max(1, 1.15 / (w / h));
      radius = (narrow ? 84 : w < 1100 ? 84 : 80) * aspectFix * (opts.zoom ?? 1);
      focusX = narrow ? 0 : (opts.focusX ?? 0);
    },
    (t, dt) => {
      /* Camera drift + pointer parallax */
      pxs += (px - pxs) * 0.04;
      pys += (py - pys) * 0.04;
      const az = THREE.MathUtils.degToRad(38 + Math.sin(t * 0.12) * 5 + pxs * 6);
      const pol = THREE.MathUtils.degToRad(52 + pys * 3);
      target.set(focusX, 0, 4.5);
      camera.position.set(
        target.x + radius * Math.sin(pol) * Math.sin(az),
        radius * Math.cos(pol),
        target.z + radius * Math.sin(pol) * Math.cos(az),
      );
      camera.lookAt(target);

      /* River ripples */
      const pos = river.geometry.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < pos.count; i++) {
        const x = riverBase[i * 3]!;
        const z = riverBase[i * 3 + 2]!;
        pos.setY(i, Math.sin(x * 0.55 + t * 1.6) * 0.06 + Math.cos(z * 1.3 + t * 1.1) * 0.04);
      }
      pos.needsUpdate = true;
      river.geometry.computeVertexNormals();

      /* Traffic */
      for (const m of movers) {
        m.u = (((m.u + m.speed * dt * 2.2) % 1) + 1) % 1;
        const p = m.curve.getPointAt(m.u);
        const tg = m.curve.getTangentAt(m.u);
        m.obj.position.set(p.x, 0.06, p.z);
        m.obj.rotation.y = Math.atan2(tg.x, tg.z);
      }

      /* Ride story: draw route (0–2.2s), captain rides it (2.2–8s), hold, repeat */
      const cycle = 10;
      const s = t % cycle;
      const draw = THREE.MathUtils.clamp(s / 2.2, 0, 1);
      const eased = 1 - Math.pow(1 - draw, 3);
      tubeGeo.setDrawRange(0, Math.floor((tubeCount * eased) / 3) * 3);
      const ride = THREE.MathUtils.clamp((s - 2.2) / 5.8, 0, 1);
      const re = ride < 0.5 ? 2 * ride * ride : 1 - Math.pow(-2 * ride + 2, 2) / 2;
      const cp = route.getPointAt(re);
      const ct = route.getTangentAt(Math.min(0.999, Math.max(0.001, re)));
      captain.position.set(cp.x, 0.06, cp.z);
      captain.rotation.y = Math.atan2(ct.x, ct.z);

      /* Pins bob and ring pulse */
      for (const [pin, ph] of [[pickup, 0], [drop, 1.4]] as const) {
        const ring = pin.getObjectByName("ring")!;
        const k = (t * 0.8 + ph) % 1;
        ring.scale.setScalar(1 + k * 1.6);
        ((ring as THREE.Mesh).material as THREE.MeshBasicMaterial).opacity = 0.6 * (1 - k);
        pin.children[0]!.position.y = 1.55 + Math.sin(t * 2 + ph) * 0.08;
        pin.children[2]!.position.y = 1.55 + Math.sin(t * 2 + ph) * 0.08;
      }

      clouds.forEach((c, i) => {
        c.position.x += 0.004 * (i + 1);
        if (c.position.x > 26) c.position.x = -26;
      });

      /* HTML labels follow their 3D anchors */
      if (opts.labels) {
        scene.updateMatrixWorld();
        for (const l of opts.labels) project(anchors[l.anchor], l.anchor === "captain" ? 1.9 : 2.3, l.el, W, H);
      }
    },
    scene,
  );

  return {
    dispose() {
      window.removeEventListener("pointermove", onPointer);
      running.dispose();
    },
  };
}

/* ───────────────────────── Showroom (services turntable) ───────────────────────── */

export type Showroom = Running & { show: (model: ShowroomModel) => void };

export function createShowroom(canvas: HTMLCanvasElement, initial: ShowroomModel = "bike"): Showroom {
  const renderer = setup(canvas);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 100);

  scene.add(new THREE.HemisphereLight(0xffffff, 0xe7dfd0, 1.2));
  const key = new THREE.DirectionalLight(0xfff3e2, 2.4);
  key.position.set(4, 8, 6);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.left = key.shadow.camera.bottom = -4;
  key.shadow.camera.right = key.shadow.camera.top = 4;
  key.shadow.bias = -0.0005;
  scene.add(key);
  const rim = new THREE.DirectionalLight(0x9fd0ff, 1.4);
  rim.position.set(-6, 3, -5);
  scene.add(rim);

  /* Pedestal */
  const ped = new THREE.Group();
  const top = mesh(new THREE.CylinderGeometry(2.4, 2.4, 0.18, 64), std(0xffffff, { roughness: 0.5 }), 0, -0.09, 0);
  top.receiveShadow = true;
  const ringMat = std(C.orange, { emissive: C.orange, emissiveIntensity: 0.6 });
  const ring = mesh(new THREE.TorusGeometry(2.42, 0.035, 8, 96), ringMat, 0, -0.02, 0);
  ring.rotation.x = Math.PI / 2;
  const base = mesh(new THREE.CylinderGeometry(2.5, 2.6, 0.4, 64), std(0xeef3f8, { roughness: 0.7 }), 0, -0.38, 0);
  ped.add(top, ring, base);
  scene.add(ped);

  const stage = new THREE.Group();
  scene.add(stage);

  const builders: Record<ShowroomModel, () => THREE.Object3D> = {
    bike: () => buildBike(C.orange),
    auto: () => buildAuto(),
    cab: () => buildCab(),
    parcel: () => buildParcel(),
    airport: () => {
      const p = buildPlane();
      p.scale.setScalar(0.62);
      return p;
    },
    women: () => buildWomenCaptain(),
  };
  const scales: Record<ShowroomModel, number> = { bike: 1.7, auto: 1.45, cab: 1.25, parcel: 1.35, airport: 1, women: 1.45 };

  let current: THREE.Object3D | null = null;
  let leaving: THREE.Object3D | null = null;
  let enterT = 1;
  let spin = 0.6;
  let drag = false;
  let lastX = 0;
  let vel = 0;

  const show = (m: ShowroomModel) => {
    if (leaving) stage.remove(leaving);
    leaving = current;
    const obj = builders[m]();
    obj.userData.base = scales[m];
    obj.scale.setScalar(0.001);
    stage.add(obj);
    current = obj;
    enterT = 0;
  };
  show(initial);

  const down = (e: PointerEvent) => {
    drag = true;
    lastX = e.clientX;
    canvas.setPointerCapture(e.pointerId);
  };
  const move = (e: PointerEvent) => {
    if (!drag) return;
    vel = (e.clientX - lastX) * 0.012;
    spin += vel;
    lastX = e.clientX;
  };
  const up = () => {
    drag = false;
  };
  canvas.addEventListener("pointerdown", down);
  canvas.addEventListener("pointermove", move);
  canvas.addEventListener("pointerup", up);
  canvas.addEventListener("pointercancel", up);

  const running = runLoop(
    canvas,
    renderer,
    camera,
    (w, h) => {
      const r = w / h < 0.9 ? 17 : 14.5;
      camera.position.set(0, r * 0.34, r);
      camera.lookAt(0, 0.85, 0);
    },
    (t, dt) => {
      if (!drag) {
        vel *= 0.94;
        spin += dt * 0.5 + vel;
      }
      stage.rotation.y = spin;
      ringMat.emissiveIntensity = 0.5 + Math.sin(t * 2) * 0.25;

      enterT = Math.min(1, enterT + dt * 1.8);
      const e = 1 + 2.7 * Math.pow(enterT - 1, 3) + 1.7 * Math.pow(enterT - 1, 2); // easeOutBack
      if (current) {
        current.scale.setScalar(Math.max(0.001, (current.userData.base as number) * e));
        const f = current.getObjectByName("float");
        if (f) {
          f.position.y = (f.userData.y0 ??= f.position.y) + Math.sin(t * 2.2) * 0.12;
          if (f.userData.face) f.rotation.y = -spin; // keep the badge facing the viewer
        }
        const halo = current.getObjectByName("halo");
        if (halo) {
          const k = (t * 0.6) % 1;
          halo.scale.setScalar(1 + k * 0.5);
          ((halo as THREE.Mesh).material as THREE.MeshStandardMaterial).opacity = 1 - k;
          ((halo as THREE.Mesh).material as THREE.MeshStandardMaterial).transparent = true;
        }
      }
      if (leaving) {
        const s = leaving.scale.x * 0.82;
        leaving.scale.setScalar(s);
        if (s < 0.02) {
          stage.remove(leaving);
          leaving = null;
        }
      }
    },
    scene,
  );

  return {
    show,
    dispose() {
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerup", up);
      canvas.removeEventListener("pointercancel", up);
      running.dispose();
    },
  };
}
