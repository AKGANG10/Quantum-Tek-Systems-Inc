import {
  AdditiveBlending,
  AmbientLight,
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  Color,
  DirectionalLight,
  ExtrudeGeometry,
  Group,
  InstancedMesh,
  LineBasicMaterial,
  LineSegments,
  Mesh,
  MeshStandardMaterial,
  Object3D,
  Path,
  PerspectiveCamera,
  PMREMGenerator,
  PointLight,
  Points,
  PointsMaterial,
  Scene,
  Shape,
  Sprite,
  SpriteMaterial,
  WebGLRenderer,
} from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { buildFormation, formations, roundedSquare, seeded, type Block, type Formation } from "./formations";

export type StageTarget = { formation: Formation; x: number; y: number; scale: number; dim: number };
type Options = { canvas: HTMLCanvasElement; low: boolean; still: boolean };

const NAVY = new Color("#0a2a86");
const BLUE = new Color("#0b46ff");
const PALE = new Color("#b9ccff");
const CYAN = new Color("#5ce1ff");

function glowTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const ctx = c.getContext("2d")!;
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.25, "rgba(255,255,255,.42)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  return new CanvasTexture(c);
}

function ringGeometry(half: number, width: number, depth: number) {
  const r = half * 0.6;
  const draw = <T extends Shape | Path>(p: T, h: number, rad: number) => {
    p.moveTo(-h + rad, -h);
    p.lineTo(h - rad, -h);
    p.absarc(h - rad, -h + rad, rad, -Math.PI / 2, 0, false);
    p.lineTo(h, h - rad);
    p.absarc(h - rad, h - rad, rad, 0, Math.PI / 2, false);
    p.lineTo(-h + rad, h);
    p.absarc(-h + rad, h - rad, rad, Math.PI / 2, Math.PI, false);
    p.lineTo(-h, -h + rad);
    p.absarc(-h + rad, -h + rad, rad, Math.PI, Math.PI * 1.5, false);
    return p;
  };
  const shape = draw(new Shape(), half, r);
  shape.holes.push(draw(new Path(), half - width, r - width));
  const geo = new ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 2, curveSegments: 14 });
  geo.translate(0, 0, -depth / 2);
  return geo;
}

/** One reusable scene. Pages only tell it which formation to show and where to put it. */
export function createScene({ canvas, low, still }: Options) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: !low, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, low ? 1.25 : 1.75));
  renderer.setClearColor(0x000000, 0);

  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  const env = pmrem.fromScene(new RoomEnvironment(), 0.04);
  scene.environment = env.texture;
  scene.environmentIntensity = 0.34;

  const camera = new PerspectiveCamera(36, 1, 0.1, 60);
  camera.position.z = 9;

  const key = new DirectionalLight("#dfe8ff", 2.1);
  key.position.set(-3, 5, 6);
  const rim = new DirectionalLight("#2f66ff", 3.4);
  rim.position.set(5, -2, -4);
  const heart = new PointLight("#2f6bff", 26, 9, 1.8);
  scene.add(key, rim, heart, new AmbientLight("#3450a8", 0.5));

  const root = new Group();
  scene.add(root);

  // Blocks
  const count = low ? 125 : 216;
  const sets = Object.fromEntries(formations.map((f) => [f, buildFormation(f, count)])) as Record<Formation, Block[]>;
  const blockGeo = new RoundedBoxGeometry(0.3, 0.3, 0.3, low ? 1 : 2, 0.05);
  const blockMat = new MeshStandardMaterial({ metalness: 0.55, roughness: 0.24 });
  const blocks = new InstancedMesh(blockGeo, blockMat, count);
  const rnd = seeded(42);
  const tint = new Color();
  const spin = new Float32Array(count);
  const lag = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    const r = rnd();
    tint.copy(r > 0.93 ? CYAN : r > 0.78 ? BLUE : r > 0.7 ? PALE : NAVY);
    if (r <= 0.7) tint.lerp(BLUE, rnd() * 0.25);
    blocks.setColorAt(i, tint);
    spin[i] = (rnd() - 0.5) * 1.4;
    lag[i] = 0.55 + rnd() * 0.9;
  }
  root.add(blocks);

  // Rings, shaped like the logo outline
  const ringMat = new MeshStandardMaterial({ color: "#c9d8ff", metalness: 0.9, roughness: 0.18 });
  const ringBlue = new MeshStandardMaterial({ color: "#0b46ff", metalness: 0.4, roughness: 0.3, emissive: "#0638d8", emissiveIntensity: 0.65 });
  const rings = [
    new Mesh(ringGeometry(2.05, 0.05, 0.05), ringMat),
    new Mesh(ringGeometry(2.4, 0.035, 0.1), ringBlue),
    new Mesh(ringGeometry(2.78, 0.02, 0.02), ringMat),
  ];
  rings.forEach((r) => root.add(r));

  const glow = glowTexture();

  // Comets that run along the rings. Each one is a short row of points that fades toward its end.
  const tailLength = low ? 10 : 18;
  const ringPaths = [
    { half: 2.08, comets: 2, speed: 0.07 },
    { half: 2.45, comets: 2, speed: -0.05 },
    { half: 2.81, comets: low ? 1 : 3, speed: 0.04 },
  ];
  const comets = ringPaths.map(({ comets: n }, k) => {
    const colors = new Float32Array(n * tailLength * 3);
    for (let i = 0; i < n * tailLength; i++) {
      const fade = (1 - (i % tailLength) / tailLength) ** 2;
      tint.copy(CYAN).multiplyScalar(fade).toArray(colors, i * 3);
    }
    const geo = new BufferGeometry();
    geo.setAttribute("position", new BufferAttribute(new Float32Array(n * tailLength * 3), 3));
    geo.setAttribute("color", new BufferAttribute(colors, 3));
    const points = new Points(geo, new PointsMaterial({ map: glow, vertexColors: true, size: 0.26, transparent: true, blending: AdditiveBlending, depthWrite: false }));
    points.frustumCulled = false;
    rings[k].add(points);
    return points;
  });

  // Links between blocks
  const pairs = low ? 90 : 170;
  const linkIndex: [number, number][] = [];
  for (let i = 0; i < pairs; i++) {
    const a = Math.floor(rnd() * count);
    const home = sets.network[a];
    let best = -1;
    let bestD = Infinity;
    for (let k = 0; k < 14; k++) {
      const b = Math.floor(rnd() * count);
      if (b === a) continue;
      const p = sets.network[b];
      const d = (p.x - home.x) ** 2 + (p.y - home.y) ** 2 + (p.z - home.z) ** 2;
      if (d < bestD) [best, bestD] = [b, d];
    }
    linkIndex.push([a, best]);
  }
  const linkPos = new Float32Array(pairs * 6);
  const linkGeo = new BufferGeometry();
  linkGeo.setAttribute("position", new BufferAttribute(linkPos, 3));
  const linkMat = new LineBasicMaterial({ color: "#6f9bff", transparent: true, opacity: 0, blending: AdditiveBlending, depthWrite: false });
  const links = new LineSegments(linkGeo, linkMat);
  links.frustumCulled = false;
  root.add(links);

  // Pulses that travel along the links
  const pulses = low ? 18 : 42;
  const pulsePos = new Float32Array(pulses * 3);
  const pulseGeo = new BufferGeometry();
  pulseGeo.setAttribute("position", new BufferAttribute(pulsePos, 3));
  const pulseMat = new PointsMaterial({ map: glow, color: CYAN, size: 0.2, transparent: true, opacity: 0, blending: AdditiveBlending, depthWrite: false });
  const pulsePoints = new Points(pulseGeo, pulseMat);
  pulsePoints.frustumCulled = false;
  root.add(pulsePoints);

  // Dust, for depth
  const dustCount = low ? 60 : 170;
  const dustPos = new Float32Array(dustCount * 3);
  for (let i = 0; i < dustCount; i++) {
    dustPos[i * 3] = (rnd() - 0.5) * 16;
    dustPos[i * 3 + 1] = (rnd() - 0.5) * 9;
    dustPos[i * 3 + 2] = (rnd() - 0.5) * 8 - 1.5;
  }
  const dustGeo = new BufferGeometry();
  dustGeo.setAttribute("position", new BufferAttribute(dustPos, 3));
  const dust = new Points(dustGeo, new PointsMaterial({ map: glow, color: "#7ea2ff", size: 0.05, transparent: true, opacity: 0.55, blending: AdditiveBlending, depthWrite: false }));
  scene.add(dust);

  const halo = new Sprite(new SpriteMaterial({ map: glow, color: "#1a4dff", transparent: true, opacity: 0.55, blending: AdditiveBlending, depthWrite: false }));
  halo.scale.setScalar(8);
  halo.position.z = -1.6;
  root.add(halo);

  // State
  const now = sets.core.map((b) => ({ ...b }));
  let target: StageTarget = { formation: "core", x: 0, y: 0, scale: 1, dim: 1 };
  const pose = { x: 0, y: 0, scale: 1, linkAlpha: 0, ringAlpha: 1, tiltX: 0.32 };
  const pointer = { x: 0, y: 0, sx: 0, sy: 0 };
  const scroll = { goal: 0, now: 0 };
  let shock = 0;
  let snap = true;
  let aspect = 1;
  let time = 0;
  let frame = 0;
  let last = 0;
  let running = false;
  const dummy = new Object3D();

  const linkAlphaFor: Record<Formation, number> = { core: 0.05, scatter: 0.02, network: 0.5, layers: 0.1, orbit: 0.16 };
  const ringFor: Record<Formation, number> = { core: 1, scatter: 0.55, network: 1.06, layers: 1.04, orbit: 1.12 };

  function step(dt: number) {
    time += dt;
    const goal = sets[target.formation];
    shock = snap ? 0 : shock * Math.exp(-dt * 2.1);
    const front = (time * 1.15) % 7;
    for (let i = 0; i < count; i++) {
      const n = now[i];
      const g = goal[i];
      const k = snap ? 1 : 1 - Math.exp(-dt * 2.9 * lag[i]);
      n.x += (g.x - n.x) * k;
      n.y += (g.y - n.y) * k;
      n.z += (g.z - n.z) * k;
      n.s += (g.s - n.s) * k;
      const drift = target.formation === "scatter" ? 0.14 : 0.018;
      const push = 1 + shock * lag[i] * 1.5;
      dummy.position.set((n.x + Math.sin(time * 0.6 + i) * drift) * push, (n.y + Math.cos(time * 0.5 + i * 1.7) * drift) * push, n.z * push);
      const loose = target.formation === "scatter" ? 1 : 0;
      dummy.rotation.set(loose * spin[i] * (1 + time * 0.16) + shock * spin[i] * 2.4, loose * spin[i] * (1.4 + time * 0.12) + shock * spin[i] * 3, 0);
      // A wave that moves outward from the center and makes each block swell as it passes.
      const away = Math.sqrt(n.x * n.x + n.y * n.y + n.z * n.z) - front;
      dummy.scale.setScalar(Math.max(0.001, n.s * (1 + 0.34 * Math.exp(-away * away * 7))));
      dummy.updateMatrix();
      blocks.setMatrixAt(i, dummy.matrix);
    }
    blocks.instanceMatrix.needsUpdate = true;

    const ease = snap ? 1 : 1 - Math.exp(-dt * 2.4);
    pose.x += (target.x - pose.x) * ease;
    pose.y += (target.y - pose.y) * ease;
    pose.scale += (target.scale - pose.scale) * ease;
    pose.linkAlpha += (linkAlphaFor[target.formation] - pose.linkAlpha) * ease;
    pose.ringAlpha += (ringFor[target.formation] - pose.ringAlpha) * ease;
    pose.tiltX += ((target.formation === "layers" ? 0.52 : 0.3) - pose.tiltX) * ease;
    pointer.sx += (pointer.x - pointer.sx) * (snap ? 1 : 1 - Math.exp(-dt * 3));
    pointer.sy += (pointer.y - pointer.sy) * (snap ? 1 : 1 - Math.exp(-dt * 3));

    scroll.now += (scroll.goal - scroll.now) * (snap ? 1 : 1 - Math.exp(-dt * 4));
    comets.forEach((points, k) => {
      const { half, comets: n, speed } = ringPaths[k];
      const at = points.geometry.attributes.position;
      for (let i = 0; i < n * tailLength; i++) {
        const back = (i % tailLength) * 0.0065 * Math.sign(speed);
        const [x, y] = roundedSquare(time * speed + Math.floor(i / tailLength) / n - back, half, half * 0.6);
        at.setXYZ(i, x, y, 0);
      }
      at.needsUpdate = true;
    });

    for (let i = 0; i < pairs; i++) {
      const [a, b] = linkIndex[i];
      linkPos[i * 6] = now[a].x;
      linkPos[i * 6 + 1] = now[a].y;
      linkPos[i * 6 + 2] = now[a].z;
      linkPos[i * 6 + 3] = now[b].x;
      linkPos[i * 6 + 4] = now[b].y;
      linkPos[i * 6 + 5] = now[b].z;
    }
    linkGeo.attributes.position.needsUpdate = true;
    linkMat.opacity = pose.linkAlpha;
    for (let i = 0; i < pulses; i++) {
      const [a, b] = linkIndex[(i * 4) % pairs];
      const t = (time * 0.35 + i * 0.37) % 1;
      pulsePos[i * 3] = now[a].x + (now[b].x - now[a].x) * t;
      pulsePos[i * 3 + 1] = now[a].y + (now[b].y - now[a].y) * t;
      pulsePos[i * 3 + 2] = now[a].z + (now[b].z - now[a].z) * t;
    }
    pulseGeo.attributes.position.needsUpdate = true;
    pulseMat.opacity = Math.min(1, pose.linkAlpha * 2);

    const viewH = 2 * Math.tan((camera.fov * Math.PI) / 360) * camera.position.z;
    root.position.set(pose.x * viewH * aspect * 0.5, pose.y * viewH * 0.5, 0);
    root.scale.setScalar(pose.scale);
    root.rotation.set(pose.tiltX + pointer.sy * 0.16, time * 0.12 + 0.6 + pointer.sx * 0.3 + scroll.now * 0.0011, 0);
    rings[0].rotation.set(0.3 + time * 0.16, time * 0.22, 0.2);
    rings[1].rotation.set(1.1, time * -0.14, 0.5 + time * 0.1);
    rings[2].rotation.set(time * 0.08, 0.7 + time * 0.1, 0.8);
    rings.forEach((r, k) => r.scale.setScalar(pose.ringAlpha * (1 + shock * (0.2 + k * 0.12))));
    heart.intensity = 26 + Math.sin(time * 1.3) * 7 + shock * 40;
    heart.position.copy(root.position);
    dust.rotation.y = time * 0.012 + pointer.sx * 0.05;
    dust.position.y = pointer.sy * -0.15;
    snap = false;
  }

  const draw = () => renderer.render(scene, camera);

  function loop(t: number) {
    if (!running) return;
    const dt = Math.min(0.05, last ? (t - last) / 1000 : 0.016);
    last = t;
    step(dt);
    draw();
    frame = requestAnimationFrame(loop);
  }

  const still_ = () => {
    snap = true;
    step(0);
    draw();
  };

  return {
    resize(w: number, h: number) {
      aspect = w / Math.max(1, h);
      camera.aspect = aspect;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
      if (still || !running) still_();
    },
    setTarget(next: StageTarget) {
      target = next;
      if (still) still_();
    },
    /** Jump straight to the target, with no glide. Used for the first frame. */
    jump: still_,
    setPointer(x: number, y: number) {
      pointer.x = x;
      pointer.y = y;
    },
    /** Turns the shape a little as the page scrolls. */
    setScroll(y: number) {
      scroll.goal = y;
    },
    /** Pushes the blocks apart. They pull back together on their own. */
    burst() {
      if (running) shock = 1;
    },
    start() {
      if (still || running) return;
      running = true;
      last = 0;
      frame = requestAnimationFrame(loop);
    },
    stop() {
      running = false;
      cancelAnimationFrame(frame);
    },
    dispose() {
      running = false;
      cancelAnimationFrame(frame);
      scene.traverse((o) => {
        const m = o as Mesh;
        m.geometry?.dispose?.();
        const mat = m.material;
        (Array.isArray(mat) ? mat : mat ? [mat] : []).forEach((x) => x.dispose());
      });
      glow.dispose();
      env.dispose();
      pmrem.dispose();
      renderer.dispose();
    },
  };
}

export type QuantumScene = ReturnType<typeof createScene>;
