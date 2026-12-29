import { motion } from "motion/react";
import { animated, to, useSpring } from "@react-spring/web";

const LEFT = 100, WIDTH = 1400, LABEL = 290;
const CHOICES = [[1, false], [-1, false], [1, true], [-1, true], [2, false], [2, true]]; // lane, label to the left of its line
const clash = (p, q) => {
  if (p.lane === q.lane) return p.hi > q.lo - 8 && q.hi > p.lo - 8;
  // A tall line must not run through a label in the lane beneath it.
  const [tall, low] = p.lane > q.lane ? [p, q] : [q, p];
  return tall.lane === 2 && low.lane === 1 && tall.x > low.lo - 14 && tall.x < low.hi + 14;
};

/* Finds a side and a lane for every visible label so that nothing overlaps; stops the slide if it cannot. */
function pack(events, [a, b]) {
  const shown = events.map((e, i) => ({ e, i, x: ((e.y - a) / (b - a)) * WIDTH })).filter(({ e }) => e.y >= a && e.y <= b);
  const placed = [];
  const place = (n) => {
    if (n === shown.length) return true;
    const { e, i, x } = shown[n];
    return CHOICES.some(([lane, flip]) => {
      const c = { i, x, lane, flip, lo: flip ? x - LABEL : x, hi: flip ? x : x + LABEL };
      if ((e.lane && e.lane !== lane) || c.lo < -60 || c.hi > WIDTH + 70 || placed.some((p) => clash(p, c))) return false;
      placed.push(c);
      if (place(n + 1)) return true;
      placed.pop();
      return false;
    });
  };
  if (!place(0)) throw new Error(`Timeline labels do not fit between ${a} and ${b}`);
  return Object.fromEntries(placed.map((p) => [p.i, p]));
}

/* A camera over the chapter's strand: the view is a pair of years on a spring, so moving on glides through time. */
export default function Timeline({ events, view, strand, axisY = 520, gap = 165, tick = 5 }) {
  const cam = useSpring({ a: view[0], b: view[1], config: { mass: 1.3, tension: 85, friction: 24 } });
  const lanes = pack(events, view);
  const X = (y) => to([cam.a, cam.b], (a, b) => `translateX(${LEFT + ((y - a) / (b - a)) * WIDTH}px)`);
  const ticks = [];
  for (let t = 1880; t <= 2030; t += 1) if (t % tick === 0) ticks.push(t);
  return (
    <div className="layer">
      {ticks.map((t) => {
        const near = events.some((e) => (Math.abs(e.y - t) / (view[1] - view[0])) * WIDTH < 46);
        const on = t >= view[0] && t <= view[1] && !near;
        return <animated.div key={t} className="tick" style={{ top: axisY - 11, transform: X(t), opacity: on ? 1 : 0, color: strand.on, transition: "opacity .4s", zIndex: 2 }}><span style={{ position: "absolute", transform: "translateX(-50%)", background: strand.ground, borderRadius: 8, padding: "0 8px", lineHeight: "23px" }}>{t}</span></animated.div>;
      })}
      {events.map((e, i) => {
        const at = lanes[i];
        const lane = at?.lane ?? 1;
        const up = lane > 0;
        const top = 30 + (Math.abs(lane) - 1) * gap; // labels below the line hang from here
        const reach = up ? 24 + Math.abs(lane) * gap : top + 104;
        return (
          <animated.div key={e.t} className="abs" style={{ left: 0, top: axisY, transform: X(e.y), zIndex: 3 }}>
            <motion.div className="abs" style={{ width: 3, left: -1.5, background: strand.ink, transformOrigin: up ? "bottom" : "top", top: up ? -reach : 0, height: reach }}
              initial={{ scaleY: 0 }} animate={{ scaleY: at ? 1 : 0 }} transition={{ type: "spring", stiffness: 120, damping: 20, delay: 0.03 * (i % 8) }} />
            <motion.div className="abs" style={{ width: 26, height: 26, left: -13, top: -13, borderRadius: "50%", background: e.big ? strand.ink : "#fff", border: `6px solid ${strand.ink}` }}
              initial={{ scale: 0 }} animate={{ scale: at ? 1 : 0 }} transition={{ type: "spring", stiffness: 260, damping: 15, delay: 0.03 * (i % 8) }} />
            <motion.div className={`lab${e.big ? " big" : ""}`} style={{ left: at?.flip ? -LABEL - 10 : 12, textAlign: at?.flip ? "right" : "left", top: up ? -reach - 4 : top }}
              initial={{ opacity: 0 }} animate={{ opacity: at ? 1 : 0 }} transition={{ duration: 0.35, delay: at ? 0.12 + 0.03 * (i % 8) : 0 }}>
              <b style={{ color: strand.ink }}>{e.d}</b>{e.t}
            </motion.div>
          </animated.div>
        );
      })}
    </div>
  );
}
export const citesIn = (events, [a, b]) => [...new Set(events.filter((e) => e.y >= a && e.y <= b).flatMap((e) => e.k))];
