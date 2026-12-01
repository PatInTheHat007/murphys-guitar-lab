// Murphy's Guitar Lab — interactive 3D guitar.
// Loaded on demand by lessons.html when a <div class="g3d" data-mode="..."> scrolls into view.
// Modes:
//   parts — a whole guitar to turn around; buttons zoom in on each part (Lesson 1)
//   tab   — a sheet of tab folds down onto the strings, then the numbers fly to their frets (Lesson 3)
//   chord — a chord shape on the neck, swinging between "your view" and "diagram view" (Lessons 4, 11)
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;
const C = { ink: "#0E1C21", paper: "#F7F3EC", rust: "#C2511F", soft: "#F4A47A", muted: "#B7C4C6", green: "#7FD3A0", red: "#F07C6B" };
const NAMES = ["E", "A", "D", "G", "B", "e"];
const LONG = ["low E", "A", "D", "G", "B", "high e"];

// ---- Guitar geometry (units are roughly inches) -----------------------------------
const SCALE = 25;                                    // nut to saddle
const fx = (n) => SCALE * (1 - Math.pow(2, -n / 12)); // fret n position along the neck
const fingerX = (n) => (n <= 0 ? -0.5 : fx(n) - 0.36 * (fx(n) - fx(n - 1)));
const nutZ = (i) => 0.7 - i * 0.28;                  // i: 0 = low E … 5 = high e
const sadZ = (i) => 1.05 - i * 0.42;
const strZ = (i, x) => nutZ(i) + (sadZ(i) - nutZ(i)) * Math.max(0, x) / SCALE;
const strY = (x) => 0.16 + 0.16 * Math.max(0, x) / SCALE;
const boardHalf = (x) => 0.95 + 0.25 * Math.min(1, Math.max(0, x) / 17);
const GAUGE = [0.055, 0.046, 0.038, 0.031, 0.022, 0.018];

let G = {}; // { CHORDS, OPEN_MIDI, pluck } handed over by lessons.html

export function init(hooks) {
  G = hooks || {};
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      const host = e.target;
      if (e.isIntersecting && !host._g3d) {
        try { host._g3d = new Viewer(host); } catch (err) { console.warn(err); fail(host); }
      }
      if (host._g3d) host._g3d.setVisible(e.isIntersecting);
    }
  }, { rootMargin: "120px" });
  document.querySelectorAll(".g3d").forEach((h) => io.observe(h));
}
function fail(host) {
  host.innerHTML = `<p class="g3d-off">The 3D view isn't available on this device. The pictures on this page show the same thing.</p>`;
}

// ---- Small helpers --------------------------------------------------------------
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
function std(color, o = {}) { return new THREE.MeshStandardMaterial({ color, roughness: 0.55, metalness: 0, ...o }); }
function phys(color, o = {}) { return new THREE.MeshPhysicalMaterial({ color, roughness: 0.4, clearcoat: 1, clearcoatRoughness: 0.12, ...o }); }
function between(a, b, r, mat, seg = 8) {
  const d = b.clone().sub(a), len = d.length();
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, seg), mat);
  m.position.copy(a).addScaledVector(d, 0.5);
  m.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize());
  return m;
}
function canvasTex(c) { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }
function rr(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }

// A text label that always faces the camera. `h` is its height in world units.
function label(text, h, o = {}) {
  const px = 96, pad = o.circle ? 0 : 34, font = `${o.weight || 650} ${px}px ${o.serif ? "Fraunces, Georgia, serif" : "Outfit, system-ui, sans-serif"}`;
  const c = document.createElement("canvas"), g = c.getContext("2d");
  g.font = font;
  const tw = Math.ceil(g.measureText(text).width);
  const H = Math.round(px * 1.5), W = o.circle ? H : tw + pad * 2;
  c.width = W; c.height = H;
  g.font = font;
  if (o.bg !== null) {
    g.fillStyle = o.bg || "rgba(14,28,33,.86)";
    if (o.circle) { g.beginPath(); g.arc(W / 2, H / 2, H / 2 - 4, 0, Math.PI * 2); g.fill(); }
    else { rr(g, 2, 2, W - 4, H - 4, H / 2 - 2); g.fill(); }
    if (o.ring) { g.lineWidth = 8; g.strokeStyle = o.ring; g.stroke(); }
  }
  g.fillStyle = o.fg || C.paper; g.textAlign = "center"; g.textBaseline = "middle";
  g.fillText(text, W / 2, H / 2 + px * 0.05);
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: canvasTex(c), depthTest: false, transparent: true }));
  s.renderOrder = 20; s.scale.set(h * W / H, h, 1); s.userData.h = h;
  return s;
}

// ---- The guitar model -------------------------------------------------------------
function buildGuitar() {
  const root = new THREE.Group(), parts = {}, add = (key, m) => { (parts[key] = parts[key] || []).push(m); root.add(m); return m; };

  // Body: an extruded two-bout outline with a sunburst top.
  const s = new THREE.Shape();
  s.moveTo(14, 0);
  s.bezierCurveTo(14, 4.2, 16.5, 5.6, 19, 5.4); s.bezierCurveTo(21, 5.2, 21.5, 4.2, 23, 4.3);
  s.bezierCurveTo(25, 4.4, 27, 7.6, 30.5, 7.2); s.bezierCurveTo(33.5, 6.9, 34, 3, 34, 0);
  s.bezierCurveTo(34, -3, 33.5, -6.9, 30.5, -7.2); s.bezierCurveTo(27, -7.6, 25, -4.4, 23, -4.3);
  s.bezierCurveTo(21.5, -4.2, 21, -5.2, 19, -5.4); s.bezierCurveTo(16.5, -5.6, 14, -4.2, 14, 0);
  const bodyGeo = new THREE.ExtrudeGeometry(s, { depth: 3.6, bevelEnabled: true, bevelThickness: 0.25, bevelSize: 0.25, bevelSegments: 4, curveSegments: 40 });
  bodyGeo.rotateX(-Math.PI / 2); bodyGeo.translate(0, -4.2, 0);
  const sb = document.createElement("canvas"); sb.width = sb.height = 512;
  const sg = sb.getContext("2d"), grd = sg.createRadialGradient(282, 256, 20, 282, 256, 290);
  grd.addColorStop(0, "#F6C46E"); grd.addColorStop(0.42, "#E39A3B"); grd.addColorStop(0.7, "#9A4517"); grd.addColorStop(0.9, "#3A1709"); grd.addColorStop(1, "#1E0C05");
  sg.fillStyle = grd; sg.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 90; i++) { sg.strokeStyle = `rgba(80,40,10,${Math.random() * 0.06})`; sg.lineWidth = 1 + Math.random() * 2; const y = Math.random() * 512; sg.beginPath(); sg.moveTo(0, y); sg.lineTo(512, y + Math.random() * 6 - 3); sg.stroke(); }
  const topTex = canvasTex(sb); topTex.repeat.set(1 / 20, 1 / 15.2); topTex.offset.set(-14 / 20, 7.6 / 15.2);
  add("body", new THREE.Mesh(bodyGeo, [phys("#ffffff", { map: topTex, roughness: 0.35 }), phys("#3B1A0B", { roughness: 0.45 })]));

  // Sound hole, rosette and pickguard.
  const flat = (geo, mat, x, y, z) => { const m = new THREE.Mesh(geo, mat); m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); return m; };
  add("hole", flat(new THREE.CircleGeometry(1.9, 64), std("#0B0604", { roughness: 1 }), 19.3, -0.345, 0));
  add("hole", flat(new THREE.RingGeometry(2.0, 2.4, 64), phys("#EFE3C8", { roughness: 0.3 }), 19.3, -0.343, 0));
  add("hole", flat(new THREE.RingGeometry(2.14, 2.24, 64), std("#2A160B"), 19.3, -0.341, 0));
  const pg = new THREE.Shape(); pg.moveTo(18.2, -2.3); pg.bezierCurveTo(19.5, -4.8, 23.5, -5.2, 24, -3.2); pg.bezierCurveTo(24.3, -2.1, 22.6, -1.6, 21.6, -2.2); pg.bezierCurveTo(21, -2.6, 20.6, -2.6, 20.1, -2.3); pg.closePath();
  const pgm = new THREE.Mesh(new THREE.ShapeGeometry(pg, 24), phys("#1A0E08", { roughness: 0.25 }));
  pgm.rotation.x = Math.PI / 2; pgm.position.y = -0.342; add("body", pgm);

  // Bridge, saddle and pins.
  add("bridge", new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.32, 5.4), phys("#1E110A", { roughness: 0.35 }))).position.set(25.6, -0.19, 0);
  add("bridge", new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.34, 3.5), std("#F1E8D4", { roughness: 0.35 }))).position.set(25.0, 0.14, 0);
  for (let i = 0; i < 6; i++) add("bridge", new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 10), std("#F1E8D4", { roughness: 0.3 }))).position.set(25.85, -0.03, sadZ(i) * 1.02);

  // Fretboard (tapered), neck shaft and heel.
  const fb = new THREE.BoxGeometry(17.4, 0.36, 2, 40, 1, 1);
  const p = fb.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i) + 8.7; p.setZ(i, Math.sign(p.getZ(i)) * boardHalf(x)); }
  fb.translate(8.7, -0.18, 0); fb.computeVertexNormals();
  add("neck", new THREE.Mesh(fb, std("#2E1C12", { roughness: 0.75 })));
  const shaft = new THREE.CylinderGeometry(1, 1, 14.6, 40, 1, true, Math.PI, Math.PI);
  shaft.rotateZ(Math.PI / 2); shaft.scale(1, 0.8, 1.02);
  const sh = add("neck", new THREE.Mesh(shaft, phys("#7A4320", { roughness: 0.4, side: THREE.DoubleSide })));
  sh.position.set(7.1, -0.36, 0);
  for (const n of [3, 5, 7, 9, 15, 17]) add("neck", flat(new THREE.CircleGeometry(0.14, 24), std("#F3EAD8", { roughness: 0.25, emissive: "#3a352c" }), (fx(n) + fx(n - 1)) / 2, 0.002, 0));
  for (const z of [-0.45, 0.45]) add("neck", flat(new THREE.CircleGeometry(0.14, 24), std("#F3EAD8", { roughness: 0.25, emissive: "#3a352c" }), (fx(12) + fx(11)) / 2, 0.002, z));

  // Frets and nut.
  const fretMat = std("#DCD6CA", { metalness: 1, roughness: 0.22 });
  for (let n = 1; n <= 19; n++) add("frets", new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.09, 2 * boardHalf(fx(n))), fretMat)).position.set(fx(n), 0.045, 0);
  add("nut", new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.25, 1.96), std("#F4ECDA", { roughness: 0.3 }))).position.set(-0.11, 0.06, 0);

  // Headstock with a logo, tuning posts and buttons.
  const hs = new THREE.BoxGeometry(7, 0.5, 2, 20, 1, 1), hp = hs.attributes.position;
  for (let i = 0; i < hp.count; i++) { const t = (-(hp.getX(i) - 3.5) + 0) / 7; hp.setZ(i, Math.sign(hp.getZ(i)) * (1.02 + 0.42 * t)); }
  hs.translate(-3.75, -0.23, 0); hs.computeVertexNormals();
  add("headstock", new THREE.Mesh(hs, phys("#1B100A", { roughness: 0.3 })));
  const lc = document.createElement("canvas"); lc.width = 512; lc.height = 128;
  const lg = lc.getContext("2d"); lg.fillStyle = "#EBD9B4"; lg.font = "italic 560 78px Fraunces, Georgia, serif"; lg.textAlign = "center"; lg.textBaseline = "middle"; lg.fillText("Murphy's", 256, 68);
  const logo = flat(new THREE.PlaneGeometry(2.8, 0.7), new THREE.MeshBasicMaterial({ map: canvasTex(lc), transparent: true }), -5.9, 0.024, 0);
  add("headstock", logo);
  const chrome = std("#E7E7EA", { metalness: 1, roughness: 0.18 });
  const POST = [[-1.5, 1], [-3.2, 1], [-4.9, 1], [-4.9, -1], [-3.2, -1], [-1.5, -1]]; // per string: [x, side]
  POST.forEach(([x, side]) => {
    const half = 1.02 + 0.42 * ((-x - 0.25) / 7);
    add("tuners", new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 0.42, 16), chrome)).position.set(x, 0.2, side * 0.76);
    add("tuners", between(V(x, -0.23, side * half), V(x, -0.23, side * (half + 0.55)), 0.07, chrome, 12));
    const btn = add("tuners", new THREE.Mesh(new THREE.SphereGeometry(0.34, 24, 16), phys("#F2EBDD", { roughness: 0.3 })));
    btn.scale.set(0.75, 0.45, 1); btn.position.set(x, -0.23, side * (half + 0.78));
  });

  // Strings: the part between nut and saddle can vibrate, so it's a tube we can bend.
  const wound = std("#CDA466", { metalness: 0.9, roughness: 0.32 }), plain = std("#EDEDED", { metalness: 1, roughness: 0.2 });
  const strings = [];
  for (let i = 0; i < 6; i++) {
    const mat = (i < 4 ? wound : plain).clone();
    const a = V(-0.12, strY(0), nutZ(i)), b = V(SCALE, strY(SCALE), sadZ(i));
    const geo = new THREE.TubeGeometry(new THREE.LineCurve3(a, b), 120, GAUGE[i], 6, false);
    const mesh = add("strings", new THREE.Mesh(geo, mat));
    const post = POST[i];
    const tail = add("strings", between(a, V(post[0], 0.36, post[1] * 0.76), GAUGE[i], mat, 6));
    for (const m of [mesh, tail]) { m.userData.own = true; m.userData.em = 0; } // already one material per string
    const hit = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, a.distanceTo(b), 6), new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false }));
    hit.position.copy(a).lerp(b, 0.5); hit.quaternion.setFromUnitVectors(V(0, 1, 0), b.clone().sub(a).normalize());
    hit.userData.string = i; root.add(hit);
    strings.push({ mesh, mat, base: Float32Array.from(geo.attributes.position.array), hit, t0: -1, from: 0, amp: 0 });
  }

  // Soft contact shadow under the whole guitar.
  // A round gradient that fades to nothing well inside the canvas, stretched into an oval.
  const shc = document.createElement("canvas"); shc.width = shc.height = 256;
  const shg = shc.getContext("2d"), sgrd = shg.createRadialGradient(128, 128, 4, 128, 128, 124);
  sgrd.addColorStop(0, "rgba(0,0,0,.6)"); sgrd.addColorStop(0.55, "rgba(0,0,0,.28)"); sgrd.addColorStop(1, "rgba(0,0,0,0)");
  shg.fillStyle = sgrd; shg.fillRect(0, 0, 256, 256);
  const shadow = flat(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: canvasTex(shc), transparent: true, depthWrite: false }), 17, -4.75, 0);
  shadow.scale.set(50, 20, 1); root.add(shadow);

  return { root, parts, strings, shadow };
}

// ---- The viewer ----------------------------------------------------------------
const DIR_34 = V(0.12, 0.84, 0.53).normalize();
const DIR_PLAYER = V(0, 1, 0.36).normalize();
const DIR_DIAGRAM = V(0.1, 1, 0.08).normalize();
const UP = V(0, 1, 0), UP_DIAGRAM = V(-1, 0, 0);
const CLOSE = { target: V(2.1, 0.1, 0.1), dir: DIR_PLAYER, up: UP, w: 7.6, h: 3.4 };
const DIAGRAM = { target: V(1.85, 0.1, 0.1), dir: DIR_DIAGRAM, up: UP_DIAGRAM, w: 3.6, h: 6.4 };

const PARTS = [
  { key: "all", name: "Whole guitar", view: { target: V(13.5, -1.2, 0), w: 44, h: 17 }, text: "This is an acoustic guitar. Drag it to turn it around, or pick a part to zoom in." },
  { key: "headstock", name: "Headstock", at: V(-4.2, 0.4, 0), view: { target: V(-3.6, 0, 0), w: 10, h: 5 }, text: "The <strong>headstock</strong> is the end of the guitar that holds the tuning pegs." },
  { key: "tuners", name: "Tuning pegs", at: V(-3.2, 0.5, 1.9), view: { target: V(-3.4, 0, 0), w: 9, h: 5 }, text: "<strong>Tuning pegs</strong> tighten or loosen each string. Tighter makes the note higher, looser makes it lower." },
  { key: "nut", name: "Nut", at: V(-0.1, 0.5, 0), view: { target: V(0.2, 0, 0), w: 5, h: 3 }, text: "The <strong>nut</strong> is the little white ridge where the strings leave the headstock. Frets are counted from here." },
  { key: "frets", name: "Frets", at: V(fx(2), 0.5, -1.1), view: { target: V(3.2, 0, 0), w: 9, h: 4 }, text: "<strong>Frets</strong> are the metal bars across the neck. \"Fret 1\" is the gap between the nut and the first bar." },
  { key: "neck", name: "Neck", at: V(8, 0.5, 1.3), view: { target: V(8, 0, 0), w: 19, h: 6 }, text: "The <strong>neck</strong> is where your fretting hand works. The dots mark frets 3, 5, 7, 9 and 12, so you can find your place." },
  { key: "body", name: "Body", at: V(29, 0.6, 4), view: { target: V(24, -1.5, 0), w: 24, h: 17 }, text: "The <strong>body</strong> is a hollow wooden box. It makes the strings loud enough to hear." },
  { key: "hole", name: "Sound hole", at: V(19.3, 0.6, 2.6), view: { target: V(19.8, -0.5, 0), w: 9, h: 7 }, text: "The sound comes out of the <strong>sound hole</strong>. Your strumming hand works just over it." },
  { key: "bridge", name: "Bridge", at: V(25.7, 0.6, -2.9), view: { target: V(25.3, -0.2, 0), w: 7, h: 6 }, text: "The <strong>bridge</strong> holds the strings at the body end. The white strip on it is the saddle." },
  { key: "strings", name: "Strings", at: V(8.3, 0.7, -1.3), view: { target: V(4.9, 0, 0.05), dir: V(0.04, 1, 0.3).normalize(), w: 10.5, h: 4.2 }, text: "Six <strong>strings</strong>, thick to thin: <strong>E A D G B e</strong>. Tap a string to hear it." },
];

class Viewer {
  constructor(host) {
    this.host = host; this.mode = host.dataset.mode || "parts";
    host.classList.add("g3d-on"); host.innerHTML = "";
    const stage = this.stage = document.createElement("div"); stage.className = "g3d-stage";
    const hint = document.createElement("div"); hint.className = "g3d-hint"; hint.textContent = this.mode === "parts" ? "Drag to turn · tap a string" : "Drag to tilt · tap a string";
    this.bar = document.createElement("div"); this.bar.className = "g3d-bar";
    this.cap = document.createElement("p"); this.cap.className = "g3d-cap"; this.cap.setAttribute("aria-live", "polite");
    host.append(stage, this.bar, this.cap); stage.append(hint);

    const r = this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
    r.setPixelRatio(Math.min(devicePixelRatio, 2)); r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.05;
    r.outputColorSpace = THREE.SRGBColorSpace;
    r.domElement.setAttribute("role", "img");
    r.domElement.setAttribute("aria-label", { parts: "A 3D acoustic guitar you can turn around", tab: "A 3D guitar neck with guitar tab laid over the strings", chord: "A 3D guitar neck showing where your fingers go for a chord" }[this.mode]);
    stage.prepend(r.domElement);

    const scene = this.scene = new THREE.Scene();
    const pm = new THREE.PMREMGenerator(r); scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; pm.dispose();
    const key = new THREE.DirectionalLight("#FFE3C4", 1.6); key.position.set(-8, 30, 18); scene.add(key);
    const rim = new THREE.DirectionalLight("#9FD0E0", 0.7); rim.position.set(20, 10, -25); scene.add(rim);
    scene.add(new THREE.HemisphereLight("#F7F3EC", "#13262C", 0.35));
    this.cam = new THREE.PerspectiveCamera(35, 1.6, 0.1, 400);

    this.g = buildGuitar(); scene.add(this.g.root);
    this.extra = new THREE.Group(); scene.add(this.extra);
    this.tweens = []; this.yaw = 0; this.pitch = 0; this.touched = false; this.clock = new THREE.Clock(); this.visible = false;
    this.view = null; this.highlight = null;

    new ResizeObserver(() => this.resize()).observe(stage); this.resize();
    this.bindPointer();
    ({ parts: () => this.setupParts(), tab: () => this.setupTab(), chord: () => this.setupChord() })[this.mode]();
    this.loop = this.loop.bind(this);
    // Pause while the tab is in the background, and pick up again when it's back.
    document.addEventListener("visibilitychange", () => { if (!document.hidden) this.setVisible(this.visible); });
  }

  // -- framing --
  setView(v, dur = 1.1) {
    const to = { target: v.target.clone(), dir: (v.dir || DIR_34).clone(), up: (v.up || UP).clone(), w: v.w, h: v.h };
    if (!this.view || dur === 0 || REDUCED) { this.view = to; this.yaw = this.pitch = 0; return Promise.resolve(); }
    const from = { target: this.view.target.clone(), dir: this.view.dir.clone(), up: this.view.up.clone(), w: this.view.w, h: this.view.h };
    const y0 = this.yaw, p0 = this.pitch;
    return this.tween(dur, (k) => {
      this.view = {
        target: from.target.clone().lerp(to.target, k), dir: from.dir.clone().lerp(to.dir, k).normalize(),
        up: from.up.clone().lerp(to.up, k).normalize(), w: from.w + (to.w - from.w) * k, h: from.h + (to.h - from.h) * k,
      };
      this.yaw = y0 * (1 - k); this.pitch = p0 * (1 - k);
    });
  }
  placeCamera() {
    const v = this.view, cam = this.cam, t = Math.tan(THREE.MathUtils.degToRad(cam.fov) / 2);
    const dist = Math.max(v.h / 2 / t, v.w / 2 / (t * cam.aspect)) * 1.12;
    const right = v.dir.clone().cross(v.up).normalize();
    const q = new THREE.Quaternion().setFromAxisAngle(v.up, this.yaw).multiply(new THREE.Quaternion().setFromAxisAngle(right, this.pitch));
    const dir = v.dir.clone().applyQuaternion(q);
    cam.position.copy(v.target).addScaledVector(dir, dist); cam.up.copy(v.up); cam.lookAt(v.target);
  }
  resize() {
    const w = this.stage.clientWidth, h = this.stage.clientHeight; if (!w || !h) return;
    this.renderer.setSize(w, h, false); this.cam.aspect = w / h; this.cam.updateProjectionMatrix();
  }
  tween(dur, fn) {
    return new Promise((res) => this.tweens.push({ t0: performance.now(), dur: REDUCED ? 1 : dur * 1000, fn, res }));
  }
  setVisible(v) { this.visible = v; if (v && !this.raf) { this.clock.getDelta(); this.raf = requestAnimationFrame(this.loop); } }
  loop() {
    this.raf = 0; if (!this.visible || document.hidden) return;
    const now = performance.now(), dt = this.clock.getDelta();
    this.tweens = this.tweens.filter((tw) => { const k = Math.min(1, (now - tw.t0) / tw.dur); tw.fn(ease(k)); if (k >= 1) { tw.res(); return false; } return true; });
    if (this.mode === "parts" && !this.touched && !REDUCED && this.part === "all") this.yaw = Math.sin(now / 3200) * 0.32;
    this.animateStrings(now);
    if (this.highlight) for (const m of this.highlight) { if (m.material.emissive) m.material.emissiveIntensity = 0.18 + 0.22 * (1 + Math.sin(now / 260)); }
    this.onFrame && this.onFrame(now, dt);
    this.placeCamera(); this.renderer.render(this.scene, this.cam);
    this.raf = requestAnimationFrame(this.loop);
  }

  // -- strings --
  vibrate(i, from = 0) { const s = this.g.strings[i]; s.t0 = performance.now(); s.from = Math.max(0, from); s.amp = REDUCED ? 0.03 : 0.09; }
  animateStrings(now) {
    for (const s of this.g.strings) {
      if (s.t0 < 0) continue;
      const e = (now - s.t0) / 1000, env = Math.exp(-e * 2.4), pos = s.mesh.geometry.attributes.position, b = s.base;
      if (env < 0.02) { pos.array.set(b); pos.needsUpdate = true; s.t0 = -1; s.mat.emissiveIntensity = 0; continue; }
      const w = s.amp * env * Math.sin(e * 75), span = SCALE - s.from;
      for (let k = 0; k < pos.count; k++) {
        const x = b[k * 3];
        pos.array[k * 3 + 2] = b[k * 3 + 2] + (x > s.from ? w * Math.sin(Math.PI * (x - s.from) / span) : 0);
      }
      pos.needsUpdate = true;
      s.mat.emissive.set(C.soft); s.mat.emissiveIntensity = 0.7 * env;
    }
  }
  play(i, fret, when = 0) {
    if (G.pluck && G.OPEN_MIDI) { try { G.pluck(G.OPEN_MIDI[i] + fret, 1.9, 0.14, when / 1000); } catch (e) {} }
    setTimeout(() => this.vibrate(i, fret > 0 ? fx(fret) : 0), when);
  }

  // -- pointer: drag to turn, tap to pluck --
  bindPointer() {
    const el = this.renderer.domElement; let down = null;
    el.addEventListener("pointerdown", (e) => { down = { x: e.clientX, y: e.clientY, yaw: this.yaw, pitch: this.pitch, moved: false }; el.setPointerCapture(e.pointerId); });
    el.addEventListener("pointermove", (e) => {
      if (!down) return; const dx = e.clientX - down.x, dy = e.clientY - down.y;
      if (Math.abs(dx) + Math.abs(dy) > 6) { down.moved = true; this.touched = true; this.stage.classList.add("used"); }
      if (!down.moved) return;
      const lim = this.mode === "parts" ? Math.PI : 0.7;
      this.yaw = Math.max(-lim, Math.min(lim, down.yaw - dx * 0.006));
      this.pitch = Math.max(-0.5, Math.min(0.45, down.pitch - dy * 0.004));
    });
    const up = (e) => { if (down && !down.moved) this.tap(e); down = null; };
    el.addEventListener("pointerup", up); el.addEventListener("pointercancel", () => (down = null));
  }
  tap(e) {
    const r = this.renderer.domElement.getBoundingClientRect();
    const ray = new THREE.Raycaster(); ray.setFromCamera(new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1), this.cam);
    const hit = ray.intersectObjects(this.g.strings.map((s) => s.hit))[0];
    if (hit) this.onString && this.onString(hit.object.userData.string);
  }

  // -- UI helpers --
  button(text, fn, cls = "") { const b = document.createElement("button"); b.type = "button"; b.textContent = text; if (cls) b.className = cls; b.onclick = fn; this.bar.append(b); return b; }
  say(html) { this.cap.innerHTML = html; }
  clearExtra() { while (this.extra.children.length) this.extra.remove(this.extra.children[0]); }
  stringLabels(x = -1.05, h = 0.3) { NAMES.forEach((n, i) => { const l = label(n, h, { bg: "rgba(14,28,33,.75)" }); l.position.set(x, strY(0) + 0.05, nutZ(i)); this.extra.add(l); }); }
  fretLabels() { for (let n = 1; n <= 5; n++) { const l = label(String(n), 0.34, { bg: null, fg: C.muted }); l.position.set((fx(n) + fx(n - 1)) / 2, 0, 1.45); this.extra.add(l); } }

  // ---- Lesson 1: the parts of the guitar ----
  setupParts() {
    this.g.shadow.visible = true;
    const btns = {};
    PARTS.forEach((p) => { btns[p.key] = this.button(p.name, () => this.showPart(p.key, btns)); });
    this.onString = (i) => { this.play(i, 0); this.say(`That's the <strong>${LONG[i]}</strong> string. ${i === 0 ? "It's the thickest, closest to your face when you play." : i === 5 ? "It's the thinnest, closest to the floor when you play." : ""}`); };
    this.showPart("all", btns, 0);
  }
  showPart(key, btns, dur = 1.1) {
    const p = PARTS.find((x) => x.key === key); this.part = key;
    Object.entries(btns).forEach(([k, b]) => b.classList.toggle("on", k === key));
    if (this.highlight) for (const m of this.highlight) if (m.material.emissive) { m.material.emissive.setHex(m.userData.em ?? 0); m.material.emissiveIntensity = 1; }
    this.highlight = null; this.clearExtra();
    if (key !== "all") {
      const ms = (this.g.parts[key] || []).filter((m) => m.material && !Array.isArray(m.material));
      ms.forEach((m) => { if (!m.userData.own) { m.material = m.material.clone(); m.userData.own = true; m.userData.em = m.material.emissive ? m.material.emissive.getHex() : 0; } m.material.emissive && m.material.emissive.set(C.soft); });
      if (key === "body") { const body = this.g.parts.body[0]; if (!body.userData.own) { body.material = body.material.map((m) => m.clone()); body.userData.own = true; } body.material.forEach((m) => m.emissive.set("#6b2a10")); ms.push(...body.material.map((m) => ({ material: m, userData: { em: 0 } }))); }
      this.highlight = ms;
      const l = label(p.name, p.view.w * 0.055, { bg: C.rust }); l.position.copy(p.at); this.extra.add(l);
      if (key === "strings") NAMES.forEach((n, i) => { // a staircase of names, one on each string, so none overlap
        const x = 1.4 + i * 1.35, l = label(n, 0.5, { bg: "rgba(14,28,33,.85)", ring: C.soft }); l.position.set(x, strY(x) + 0.12, strZ(i, x)); this.extra.add(l); });
    }
    this.say(p.text);
    return this.setView(p.view, dur);
  }

  // ---- Lesson 3: tab is a picture of the strings ----
  setupTab() {
    this.g.shadow.visible = false; this.fretLabels(); // the tab sheet carries its own string letters
    const X0 = -1.7, X1 = 6.3, Z0 = -1.15, Z1 = 1.15, W = X1 - X0, D = Z1 - Z0;
    const c = document.createElement("canvas"); c.width = 1600; c.height = Math.round(1600 * D / W);
    const g = c.getContext("2d"), px = (x) => ((x - X0) / W) * c.width, pz = (z) => ((z - Z0) / D) * c.height;
    g.fillStyle = "rgba(14,28,33,.9)"; rr(g, 4, 4, c.width - 8, c.height - 8, 36); g.fill();
    g.strokeStyle = "rgba(244,164,122,.55)"; g.lineWidth = 4; rr(g, 4, 4, c.width - 8, c.height - 8, 36); g.stroke();
    g.font = "650 44px Outfit, system-ui, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
    for (let i = 0; i < 6; i++) {
      g.strokeStyle = "#C9D3D5"; g.lineWidth = 4; g.beginPath(); g.moveTo(px(-1.25), pz(strZ(i, -1))); g.lineTo(px(6.1), pz(strZ(i, 6))); g.stroke();
      g.fillStyle = C.soft; g.fillText(NAMES[i] + "|", px(-1.45), pz(nutZ(i)));
    }
    const sheet = this.sheet = new THREE.Mesh(new THREE.PlaneGeometry(W, D), new THREE.MeshBasicMaterial({ map: canvasTex(c), transparent: true, opacity: 0.96, depthWrite: false, side: THREE.DoubleSide }));
    sheet.renderOrder = 5; this.scene.add(sheet);
    const UPPOSE = { pos: V((X0 + X1) / 2, 1.7, -0.9), rx: -1.2, s: 0.8 }, DOWN = { pos: V((X0 + X1) / 2, 0.42, 0), rx: -Math.PI / 2 };
    const pose = (k) => { sheet.position.copy(UPPOSE.pos).lerp(DOWN.pos, k); sheet.rotation.set(UPPOSE.rx + (DOWN.rx - UPPOSE.rx) * k, 0, 0); sheet.scale.setScalar(UPPOSE.s + (1 - UPPOSE.s) * k); sheet.material.opacity = 0.96 - 0.38 * k; };
    pose(0); this.folded = false;
    // Sheet-local positions: x along the sheet, y "up" the sheet (toward high e).
    const local = (x, i) => V(x - (X0 + X1) / 2, -nutZ(i), 0.01);
    const makeNums = (list) => list.map(([x, i, f]) => { const s = label(String(f), 0.3, { circle: true, bg: C.rust }); s.position.copy(local(x, i)); s.userData.home = s.position.clone(); s.userData.str = i; s.userData.fret = f; sheet.add(s); return s; });
    const view = { ...CLOSE, target: V(2.2, 0.45, -0.05), w: 8.8, h: 4.2 };
    this.setView(view, 0);

    const fold = (down) => { if (this.folded === down) return Promise.resolve(); this.folded = down; return this.tween(1.4, (k) => pose(down ? k : 1 - k)); };
    const reset = () => { this.nums && this.nums.forEach((s) => s.removeFromParent()); this.nums = null; };
    const fly = (s, to, dur) => { this.scene.attach(s); const from = s.position.clone(); return this.tween(dur, (k) => { s.position.copy(from).lerp(to, k); s.position.y += Math.sin(Math.PI * k) * 0.9; }); };
    const spot = (i, f) => V(fingerX(f), strY(fingerX(f)) + 0.26, strZ(i, fingerX(f)));
    let busy = false;
    const run = async (which) => {
      if (busy) return; busy = true; bFold.disabled = bA.disabled = bEm.disabled = true;
      reset(); await fold(true);
      if (which === "A") {
        this.say("Read left to right. Each number flies to its fret on the <strong>A string</strong>.");
        this.nums = makeNums([[0.6, 1, 0], [2.3, 1, 2], [4.0, 1, 3]]);
        await new Promise((r) => setTimeout(r, 400));
        for (const s of this.nums) {
          const f = s.userData.fret; await fly(s, spot(1, f), 0.7);
          this.play(1, f); this.say(f === 0 ? "<code>0</code> on the A line: play the <strong>A string open</strong>, no finger." : `<code>${f}</code> on the A line: <strong>A string, fret ${f}</strong>.`);
          await new Promise((r) => setTimeout(r, 750));
        }
        this.say("Same three notes as the tab: <strong>A string open, fret 2, fret 3</strong>. Numbers on a line tell you which fret on that string.");
      } else {
        this.say("Numbers stacked straight up and down are played <strong>together</strong>. That's a chord: Em.");
        const em = [0, 2, 2, 0, 0, 0];
        this.nums = makeNums(em.map((f, i) => [2.3, i, f]));
        await new Promise((r) => setTimeout(r, 500));
        await Promise.all(this.nums.map((s, k) => new Promise((r) => setTimeout(r, k * 70)).then(() => fly(s, spot(s.userData.str, s.userData.fret), 0.8))));
        em.forEach((f, i) => this.play(i, f, i * 35));
        this.say("All six numbers landed at once: fret 2 on the <strong>A</strong> and <strong>D</strong> strings, the rest open. Strum them together and you're playing <strong>Em</strong>.");
      }
      busy = false; bFold.disabled = bA.disabled = bEm.disabled = false; bFold.textContent = "Lift the tab up";
    };
    const bFold = this.button("1 · Lay the tab on the strings", async () => {
      if (busy) return; reset();
      const down = !this.folded; bFold.disabled = true; await fold(down); bFold.disabled = false;
      bFold.textContent = down ? "Lift the tab up" : "1 · Lay the tab on the strings";
      this.say(down ? "See it? The six lines of tab sit right on the six strings. <strong>Thin e on top, thick E on the bottom</strong>, just like the neck from where you sit." : "Tab is drawn as six lines. Press <strong>Lay the tab on the strings</strong> to see what they mean.");
    }, "primary");
    const bA = this.button("2 · Play the A-string tab", () => run("A"));
    const bEm = this.button("3 · Stack: the Em chord", () => run("Em"));
    this.onString = (i) => { this.play(i, 0); this.say(`That's the <strong>${LONG[i]}</strong> string. On the tab it's the <strong>${NAMES[i]}</strong> line.`); };
    this.say("Tab is drawn as six lines. Press <strong>Lay the tab on the strings</strong> to see what they mean.");
  }

  // ---- Lessons 4 and 11: chord shapes ----
  setupChord() {
    this.g.shadow.visible = false; this.fretLabels();
    const CH = G.CHORDS || {};
    const list = (this.host.dataset.chords || "Em").split(/\s+/).filter((k) => CH[k]);
    this.chord = this.host.dataset.chord && CH[this.host.dataset.chord] ? this.host.dataset.chord : list[0];
    this.setView(CLOSE, 0); this.diagram = false;
    const row = document.createElement("div"); row.className = "g3d-views"; this.bar.append(row);
    const mk = (t, fn) => { const b = document.createElement("button"); b.type = "button"; b.textContent = t; b.onclick = fn; row.append(b); return b; };
    const bYou = mk("Your view", () => this.flip(false)), bDia = mk("Diagram view", () => this.flip(true));
    this.viewBtns = [bYou, bDia];
    const strum = document.createElement("button"); strum.type = "button"; strum.className = "primary"; strum.textContent = "▶ Strum it"; strum.onclick = () => this.strum(); row.append(strum);
    if (list.length > 1) {
      const chips = document.createElement("div"); chips.className = "g3d-chips"; this.bar.append(chips);
      this.chips = list.map((k) => { const b = document.createElement("button"); b.type = "button"; b.textContent = CH[k].name; b.onclick = () => this.showChord(k, true); chips.append(b); return b; });
      this.chipKeys = list;
    }
    this.onString = (i) => {
      const ch = CH[this.chord], g = ch.grid[i];
      if (g === "x") { this.flashMute(i); this.say(`Don't play the <strong>${LONG[i]}</strong> string in ${ch.name}. Let your strum skip it.`); return; }
      this.play(i, +g); this.say(+g === 0 ? `<strong>${LONG[i]}</strong> string, played open.` : `<strong>${LONG[i]}</strong> string, fret ${g}, with finger ${ch.fingers[i]}.`);
    };
    this.showChord(this.chord);
    this.flip(false, 0);
  }
  flip(diagram, dur = 1.4) {
    this.diagram = diagram; this.viewBtns.forEach((b, k) => b.classList.toggle("on", k === (diagram ? 1 : 0)));
    this.say(diagram
      ? "<strong>Diagram view:</strong> the guitar standing up, facing you. The thick low E is on the <strong>left</strong> and the nut is at the top. This is how every chord diagram is drawn."
      : "<strong>Your view:</strong> what you see when you look down at the guitar while you play. The thin high e is on <strong>top</strong>, like tab.");
    return this.setView(diagram ? DIAGRAM : CLOSE, dur);
  }
  showChord(k, sound = false) {
    const CH = G.CHORDS, ch = CH[k]; this.chord = k;
    if (this.chips) this.chips.forEach((b, j) => b.classList.toggle("on", this.chipKeys[j] === k));
    this.clearExtra(); this.fretLabels();
    const spot = (i, f) => V(fingerX(f), strY(fingerX(f)) + 0.2, strZ(i, fingerX(f)));
    const dotMat = phys(C.rust, { roughness: 0.3, emissive: "#5a1d05", emissiveIntensity: 0.6 });
    const byFinger = {};
    ch.grid.forEach((g, i) => {
      const nl = label(NAMES[i], 0.36, { bg: null, fg: g === "x" ? "rgba(183,196,198,.55)" : C.paper }); nl.position.set(-1.15, strY(0) + 0.05, nutZ(i)); this.extra.add(nl);
      if (g === "x") { const x = label("×", 0.42, { bg: null, fg: C.red }); x.position.set(-0.55, strY(0) + 0.1, nutZ(i)); this.extra.add(x); return; }
      if (g === "0") { const o = label("○", 0.42, { bg: null, fg: C.green }); o.position.set(-0.55, strY(0) + 0.1, nutZ(i)); this.extra.add(o); return; }
      const f = +g, p = spot(i, f);
      const dot = new THREE.Mesh(new THREE.SphereGeometry(0.2, 32, 20), dotMat); dot.position.copy(p); dot.scale.set(1, 0.7, 1); this.extra.add(dot);
      const n = label(ch.fingers[i], 0.34, { circle: true, bg: "rgba(0,0,0,0)", fg: "#fff", weight: 700 }); n.position.copy(p).add(V(0, 0.28, 0)); this.extra.add(n);
      (byFinger[ch.fingers[i] + "@" + f] = byFinger[ch.fingers[i] + "@" + f] || []).push(p);
    });
    // A finger lying across several strings (like F's first finger) is drawn as one bar.
    Object.values(byFinger).forEach((ps) => { if (ps.length > 1) this.extra.add(between(ps[0], ps[ps.length - 1], 0.15, dotMat, 20)); });
    // Light up the strings that ring; dim the ones you skip.
    this.g.strings.forEach((s, i) => { s.mat.color.set(ch.grid[i] === "x" ? "#5c5a55" : i < 4 ? "#CDA466" : "#EDEDED"); });
    if (!this.cap.innerHTML || this.chips) this.say(`<strong>${ch.name}</strong>: ${ch.how.join(". ")}.`);
    if (sound) this.strum();
  }
  flashMute(i) { const s = this.g.strings[i]; s.mat.emissive.set(C.red); s.mat.emissiveIntensity = 0.8; setTimeout(() => (s.mat.emissiveIntensity = 0), 400); }
  strum() {
    const ch = G.CHORDS[this.chord]; let k = 0;
    ch.grid.forEach((g, i) => { if (g === "x") return; this.play(i, +g, k * 38); k++; });
  }
}
