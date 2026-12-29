import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import CORTEX from "./brain/cortex.json";
import { STAGE } from "./theme.js";

/* One brain for the whole talk. SPM's canonical cortex, shaded light on the gyri and dark in the sulci.
   Slides describe where it sits, which way it faces and what is on it; it glides between those states. */
const FOV = 20;
const CAM = 1000;
const UNIT = (2 * CAM * Math.tan((FOV * Math.PI) / 360)) / STAGE.h; // world units per stage pixel
const BRAIN_LENGTH = 172;
// Facing the screen: left side of the brain, front of the head to the left. az = PI shows the right side.
export const toThree = ([x, y, z]) => new THREE.Vector3(-(y + 18), z - 15, -x);

function buildCortex() {
  const n = CORTEX.v.length / 3;
  const pos = new Float32Array(n * 3);
  for (let i = 0; i < n; i += 1) toThree([CORTEX.v[i * 3], CORTEX.v[i * 3 + 1], CORTEX.v[i * 3 + 2]]).toArray(pos, i * 3);
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  g.setIndex(CORTEX.f);
  g.computeVertexNormals();
  const nor = g.attributes.normal.array;
  const sum = new Float32Array(n * 3), cnt = new Float32Array(n);
  for (let f = 0; f < CORTEX.f.length; f += 3) {
    for (let a = 0; a < 3; a += 1) {
      const i = CORTEX.f[f + a], j = CORTEX.f[f + ((a + 1) % 3)];
      for (let c = 0; c < 3; c += 1) { sum[i * 3 + c] += pos[j * 3 + c]; sum[j * 3 + c] += pos[i * 3 + c]; }
      cnt[i] += 1; cnt[j] += 1;
    }
  }
  // Neighbours sitting above the surface mean a fold inwards (sulcus); below it, a ridge (gyrus).
  let outward = 0;
  let depth = new Float32Array(n);
  for (let i = 0; i < n; i += 1) {
    for (let c = 0; c < 3; c += 1) {
      depth[i] += (sum[i * 3 + c] / cnt[i] - pos[i * 3 + c]) * nor[i * 3 + c];
      outward += pos[i * 3 + c] * nor[i * 3 + c];
    }
  }
  if (outward < 0) { depth = depth.map((d) => -d); }
  const smooth = new Float32Array(n);
  for (let f = 0; f < CORTEX.f.length; f += 3) for (let a = 0; a < 3; a += 1) smooth[CORTEX.f[f + a]] += depth[CORTEX.f[f + ((a + 1) % 3)]];
  const col = new Float32Array(n * 3);
  const gyrus = new THREE.Color("#ffffff"), sulcus = new THREE.Color("#8d96b8"), c = new THREE.Color();
  for (let i = 0; i < n; i += 1) {
    const d = (smooth[i] / (cnt[i] / 2) + depth[i]) / 2;
    c.copy(gyrus).lerp(sulcus, THREE.MathUtils.smoothstep(d, -0.12, 0.3)).toArray(col, i * 3);
  }
  g.setAttribute("color", new THREE.BufferAttribute(col, 3));
  return { geo: g, flip: outward < 0 };
}

const ease = (cur, target, dt, rate = 3.2) => cur + (target - cur) * (1 - Math.exp(-dt * rate));

function Edge({ a, b, color, r = 1.5, bend = 1, delay = 0, az, el, still }) {
  const born = useRef(null);
  const tube = useRef();
  const head = useRef();
  const { geo, tip, quat } = useMemo(() => {
    const p = toThree(a), q = toThree(b);
    const mid = p.clone().add(q).multiplyScalar(0.5);
    const arch = bend * Math.min(1, p.distanceTo(q) / 70);
    // Bow sideways as seen from the slide's viewpoint, so a pair of arrows opens up instead of overlapping.
    const eye = new THREE.Vector3(-Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el));
    const ctrl = mid.add(q.clone().sub(p).cross(eye).normalize().multiplyScalar(22 * arch));
    const back = ctrl.clone().sub(q).normalize();
    const end = q.clone().add(back.clone().multiplyScalar(8 + r * 2));
    const start = p.clone().add(ctrl.clone().sub(p).normalize().multiplyScalar(6));
    return {
      geo: new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(start, ctrl, end), 48, r, 10),
      tip: end, quat: new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), back.negate()),
    };
  }, [a, b, r, bend, az, el]);
  useEffect(() => () => geo.dispose(), [geo]);
  useFrame(({ clock, invalidate }) => {
    born.current ??= clock.elapsedTime;
    const t = still ? 1 : THREE.MathUtils.clamp((clock.elapsedTime - born.current - delay) / 0.7, 0, 1);
    const k = 1 - (1 - t) ** 3;
    geo.setDrawRange(0, Math.floor((geo.index.count * k) / 60) * 60);
    if (head.current) head.current.scale.setScalar(t > 0.85 ? (t - 0.85) / 0.15 : 0.001);
    if (t < 1) invalidate();
  });
  const mat = <meshBasicMaterial color={color} depthTest={false} transparent toneMapped={false} />;
  return (
    <>
      <mesh ref={tube} geometry={geo} renderOrder={11}>{mat}</mesh>
      <mesh ref={head} position={tip} quaternion={quat} renderOrder={12}><coneGeometry args={[r * 2.5 + 0.8, r * 4 + 3, 20]} />{mat}</mesh>
    </>
  );
}

function Region({ p, color, r = 5, delay = 0, halo = true, still }) {
  const ref = useRef();
  const born = useRef(null);
  useFrame(({ clock, invalidate }) => {
    born.current ??= clock.elapsedTime;
    const t = still ? 9 : Math.max(0, clock.elapsedTime - born.current - delay);
    ref.current.scale.setScalar(Math.max(0.001, 1 - Math.exp(-7 * t) * Math.cos(11 * t)));
    if (t < 1.4) invalidate();
  });
  return (
    <group ref={ref} position={toThree(p)}>
      {halo && <mesh renderOrder={13}><sphereGeometry args={[r * 1.7, 24, 24]} /><meshBasicMaterial color={color} transparent opacity={0.25} depthTest={false} toneMapped={false} /></mesh>}
      <mesh renderOrder={14}><sphereGeometry args={[r, 24, 24]} /><meshBasicMaterial color={color} transparent depthTest={false} toneMapped={false} /></mesh>
    </group>
  );
}

function Cloud({ points, color }) {
  const ref = useRef();
  useEffect(() => {
    const m = new THREE.Matrix4();
    points.forEach((p, i) => ref.current.setMatrixAt(i, m.setPosition(toThree(p).multiplyScalar(1.015))));
    ref.current.instanceMatrix.needsUpdate = true;
  }, [points]);
  return <instancedMesh key={points.length} ref={ref} args={[undefined, undefined, points.length]} renderOrder={5} frustumCulled={false}><sphereGeometry args={[2.3, 14, 14]} /><meshBasicMaterial color={color} transparent depthTest={false} toneMapped={false} /></instancedMesh>;
}

function Scene({ cfg, still, labels, drag }) {
  const { invalidate } = useThree();
  const { geo, flip } = useMemo(buildCortex, []);
  const g = useRef(), mat = useRef();
  const cur = useRef(null);
  const tint = useMemo(() => new THREE.Color(), []);
  useEffect(() => { invalidate(); }, [cfg, invalidate]);
  const v = useMemo(() => new THREE.Vector3(), []);
  useFrame(({ camera }, rawDt) => {
    const dt = still || !cur.current ? 1000 : Math.min(rawDt, 0.05);
    const want = { x: (cfg.x - STAGE.w / 2) * UNIT, y: (STAGE.h / 2 - cfg.y) * UNIT, s: (cfg.s * UNIT) / BRAIN_LENGTH, az: cfg.az + drag.current.az, el: cfg.el + drag.current.el, o: cfg.o ?? 1 };
    const c = cur.current ?? { ...want };
    let moving = 0;
    Object.keys(want).forEach((k) => { c[k] = ease(c[k], want[k], dt); moving += Math.abs(c[k] - want[k]); });
    cur.current = c;
    g.current.position.set(c.x, c.y, 0);
    g.current.scale.setScalar(Math.max(c.s, 0.0001));
    g.current.rotation.set(c.el, c.az, 0);
    g.current.visible = c.o > 0.01 || (cfg.nodes?.length ?? 0) > 0;
    mat.current.opacity = c.o;
    mat.current.color.lerp(tint.set(cfg.tint ?? "#ffffff"), 1 - Math.exp(-dt * 4));
    (cfg.nodes ?? []).forEach((n, i) => {
      const el = labels.current[i];
      if (!el) return;
      g.current.updateMatrixWorld();
      v.copy(toThree(n.p)); g.current.localToWorld(v); v.project(camera);
      el.style.transform = `translate(${(v.x * 0.5 + 0.5) * STAGE.w + (n.dx ?? 0)}px, ${(-v.y * 0.5 + 0.5) * STAGE.h + (n.dy ?? -26)}px) translate(-50%, -100%)`;
    });
    if (moving > 0.002) invalidate();
  });
  return (
    <group ref={g}>
      <mesh geometry={geo} renderOrder={1}><meshStandardMaterial ref={mat} vertexColors roughness={0.72} metalness={0} transparent side={flip ? THREE.BackSide : THREE.FrontSide} /></mesh>
      {cfg.points && <Cloud points={cfg.points} color={cfg.pointColor} />}
      {(cfg.edges ?? []).map((e) => <Edge key={`${e.a}-${e.b}-${e.r}-${e.color}`} {...e} az={cfg.az} el={cfg.el} still={still} />)}
      {(cfg.nodes ?? []).map((n, i) => <Region key={`${cfg.key}-${n.id}`} {...n} delay={0.25 + i * 0.09} still={still} />)}
    </group>
  );
}

export const CORTEX_POINTS = Array.from({ length: Math.floor(CORTEX.v.length / 3 / 37) }, (_, i) => [0, 1, 2].map((c) => CORTEX.v[i * 111 + c]));

export default function Brain({ cfg, still }) {
  const labels = useRef([]);
  const drag = useRef({ az: 0, el: 0 });
  useEffect(() => { drag.current = { az: 0, el: 0 }; }, [cfg.key]);
  const nodes = cfg.nodes ?? [];
  return (
    <div className="layer" aria-hidden="true">
      <Canvas frameloop="demand" resize={{ offsetSize: true }} dpr={[1, 2]} camera={{ fov: FOV, near: 10, far: 3000, position: [0, 0, CAM] }} gl={{ antialias: true, alpha: true }}>
        <hemisphereLight args={["#ffffff", "#aab4dc", 2.1]} />
        <directionalLight position={[-300, 500, 500]} intensity={1.9} />
        <directionalLight position={[500, -100, 200]} intensity={0.5} color="#cdd8ff" />
        <Scene cfg={cfg} still={still} labels={labels} drag={drag} />
      </Canvas>
      {nodes.map((n, i) => n.label !== false && (
        <div key={`${cfg.key}-${n.id}`} ref={(el) => { labels.current[i] = el; }} className="region">{n.id}</div>
      ))}
    </div>
  );
}
