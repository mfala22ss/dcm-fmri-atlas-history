import { animated, to, useSpring } from "@react-spring/web";
import { KEYS, STRANDS } from "./theme.js";

const LINES = 13;
const MID = (LINES - 1) / 2;
// Fixed pseudo-random wander per fibre, so a loose bundle looks like fibres and a tight one like a ribbon.
const wander = (k, i) => 1 + 0.55 * Math.sin(k * 2.399 + i * 1.7);

function fibre(k, v) {
  const pt = (i) => [v[i * 3], v[i * 3 + 1] + (k - MID) * v[i * 3 + 2] * (v[i * 3 + 2] > 4 ? wander(k, i) : 1)];
  let [px, py] = pt(0);
  let d = `M${px.toFixed(1)} ${py.toFixed(1)}`;
  for (let i = 1; i < 4; i += 1) {
    const [x, y] = pt(i);
    const mx = (px + x) / 2;
    d += `C${mx.toFixed(1)} ${py.toFixed(1)} ${mx.toFixed(1)} ${y.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}`;
    px = x; py = y;
  }
  return d;
}

function Bundle({ cfg, color, index, still }) {
  const s = useSpring({ v: cfg.v, w: cfg.w ?? 3, o: cfg.o ?? 1, config: { mass: 1.2, tension: 70 - index * 6, friction: 21 }, immediate: still });
  const paint = cfg.color ?? color;
  return (
    <animated.g opacity={s.o}>
      {Array.from({ length: LINES }, (_, k) => (
        <animated.path key={k} d={to([s.v], (...v) => fibre(k, v.flat()))} fill="none" stroke={paint} strokeWidth={s.w}
          strokeOpacity={0.55 + 0.45 * Math.abs(Math.sin(k * 1.9))} strokeLinecap="round" style={{ transition: "stroke .5s" }} />
      ))}
    </animated.g>
  );
}

export default function Strands({ layout, still }) {
  return (
    <svg className="layer" width="1600" height="900" viewBox="0 0 1600 900" aria-hidden="true">
      {KEYS.map((k, i) => <Bundle key={k} index={i} cfg={layout[k]} color={STRANDS[k].color} still={still} />)}
    </svg>
  );
}

/* ---------- layouts: each knot is x, y, spread ---------- */
const flat = (y, spread) => [-60, y, spread, 500, y, spread, 1100, y, spread, 1660, y, spread];
const railY = (i) => 12 + i * 13;

/** All four parked along the top edge; the current chapter's strand is thicker. */
export function rail(active) {
  return Object.fromEntries(KEYS.map((k, i) => [k, { v: flat(railY(i), k === active ? 0.75 : 0.25), w: k === active ? 1.6 : 1, o: !active || k === active ? 1 : 0.45 }]));
}
/** The chapter's strand drops down and becomes the time axis. */
export function axis(active, y = 520) {
  return { ...rail(active), [active]: { v: flat(y, 1.5), w: 2.6 } };
}
/** The chapter's strand sweeps loosely behind the content. */
export function sweep(active, a, b, spread = 14) {
  return { ...rail(active), [active]: { v: [-80, a, spread, 420, a + 40, spread * 1.4, 1080, b - 30, spread, 1680, b, spread * 1.6], w: 2, o: 0.5 } };
}
/** Four parallel bands at the given heights. */
export function bands(ys, spread = 1.7) {
  return Object.fromEntries(KEYS.map((k, i) => [k, { v: flat(ys[i], spread), w: 2.8 }]));
}
/** All four run in from the left and disappear into the brain at x, y. */
export function converge(x, y, { spread = 11, from = [610, 690, 770, 850], hold = 0.42 } = {}) {
  return Object.fromEntries(KEYS.map((k, i) => {
    const off = (i - 1.5) * 46;
    return [k, { v: [-80, from[i], spread, x * hold, from[i] + (i % 2 ? 14 : -14), spread * 1.1, x * 0.72, y + off * 2.1, spread * 0.5, x, y + off, 1.6], w: 2.8 }];
  }));
}
/** Chapter opening: the strand turns white and fans across the coloured ground. */
export function chapter(active, on) {
  return Object.fromEntries(KEYS.map((k, i) => [k, k === active
    ? { v: [-80, 760, 5, 420, 800, 16, 900, 620, 22, 1240, 450, 3], w: 2.6, color: on, o: 0.85 }
    : { v: flat(railY(i), 0.25), w: 1, color: on, o: 0.4 }]));
}
