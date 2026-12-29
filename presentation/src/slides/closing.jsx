import { motion } from "motion/react";
import { animated, to, useSpring } from "@react-spring/web";
import { Cites, Head, Link, REPO, Show } from "../ui.jsx";
import { KEYS, STRANDS, spring } from "../theme.js";
import { bands, converge, rail } from "../Strands.jsx";
import { REFERENCES } from "./references.jsx";

/* [year, label, important]. All four histories on one shared time axis. */
const ALL = {
  signal: [[1890, "Roy and Sherrington", 1], [1936, "Pauling and Coryell", 1], [1946, "magnetic resonance", 1], [1973, "first MR image", 1], [1977, "echo-planar imaging"], [1986, "flow outruns oxygen use"], [1990.95, "BOLD named", 1], [1992.5, "human BOLD"], [1995.5, "resting state"], [2001, "default mode"], [2010, "1000 connectomes"], [2016.2, "ds000030 shared"], [2021, "OpenNeuro"]],
  software: [[1991, "SPM", 1], [1994, "SPM94"], [1996, "AFNI"], [2000, "RETROICOR"], [2004, "FSL"], [2007, "CompCor"], [2012, "motion crisis"], [2014.75, "SPM12"], [2019, "fMRIPrep"], [2025, "SPM25"]],
  atlas: [[1909, "Brodmann", 1], [1925, "von Economo", 1], [1988, "Talairach", 1], [1993, "MNI305"], [1998, "Colin27"], [2002, "AAL"], [2006, "Desikan"], [2009, "MNI 2009"], [2013, "BigBrain"], [2016.3, "HCP-MMP"], [2020, "Julich-Brain"]],
  model: [[1989, "effective connectivity"], [1994, "influence defined"], [1998, "Balloon model"], [2003.6, "DCM", 1], [2009.5, "spectra, for electrical data"], [2013.96, "spectral DCM"], [2017.2, "regression DCM"], [2024.3, "spectral DCM explained"]],
};
const YS = [270, 420, 570, 720];
const VIEWS = [[1885, 2028], [1987, 2005.5], [2002.5, 2026]];
const L = 110, W = 1390;
function Whole({ step }) {
  const view = VIEWS[step];
  const cam = useSpring({ a: view[0], b: view[1], config: { mass: 1.3, tension: 75, friction: 24 } });
  const X = (y) => to([cam.a, cam.b], (a, b) => `translateX(${L + ((y - a) / (b - a)) * W}px)`);
  const every = step ? 5 : 20;
  return (
    <>
      <Head title={["135 years on one page", "The nineties: everything starts at once", "After 2003: the strands work together"][step]} width={1400} />
      {KEYS.map((k, r) => {
        const ends = [-1e9, -1e9]; // right-hand end of the last label above and below the band
        return ALL[k].map(([y, t, big]) => {
          const on = y >= view[0] && y <= view[1] && (step > 0 || big);
          const x = L + ((y - view[0]) / (view[1] - view[0])) * W;
          const width = t.length * 12.8 + 14;
          const right = x + width > 1575;
          const start = right ? x - width : x - 12;
          let side = 0;
          if (on) { side = ends[0] < start ? 0 : 1; if (ends[side] >= start) throw new Error(`Label clash: ${t}`); ends[side] = start + width; }
          return (
            <animated.div key={k + t} className="abs" style={{ left: 0, top: YS[r], transform: X(y) }}>
              <motion.div className="abs" style={{ left: -10, top: -10, width: 20, height: 20, borderRadius: "50%", background: "#fff", border: `5px solid ${STRANDS[k].ink}` }} animate={{ opacity: y >= view[0] && y <= view[1] ? 1 : 0 }} />
              <motion.div className="abs" initial={{ opacity: 0 }} animate={{ opacity: on ? 1 : 0 }} transition={{ duration: 0.3, delay: on ? 0.25 : 0 }} style={{ whiteSpace: "nowrap", fontSize: 24, fontWeight: 650, color: STRANDS[k].ink, top: side ? 16 : -48, ...(right ? { right: -10 } : { left: -12 }) }}>{t}</motion.div>
            </animated.div>
          );
        });
      })}
      {Array.from({ length: 32 }, (_, i) => 1880 + i * 5).filter((t) => t % every === 0).map((t) => <animated.div key={t} className="tick" style={{ top: 800, transform: X(t), opacity: t >= view[0] && t <= view[1] ? 1 : 0 }}><span style={{ position: "absolute", transform: "translateX(-50%)" }}>{t}</span></animated.div>)}
      <p className="cite">Sources are on the reference slides at the end, and with the full text at <Link href={REPO} /></p>
    </>
  );
}

const LESSONS = [["Say which space", "Talairach and MNI coordinates can differ by over a centimetre at the front of the brain.", "atlas"], ["Question the 8 mm sphere", "It goes back to the first DCM paper. Nothing shows it suits a small nucleus.", "model"], ["Clean for movement", "Spectral DCM did not remove the problem that came to light in 2012.", "software"], ["Treat small groups with care", "Few studies test how repeatable spectral DCM is on real data.", "signal"]];
const Lessons = () => (
  <>
    <Head title="What the history teaches anyone starting now" width={1300} />
    {LESSONS.map(([h, t, k], i) => (
      <motion.div key={h} className="abs" style={{ left: 90 + (i % 2) * 720, top: 210 + Math.floor(i / 2) * 300, width: 700, height: 275, padding: "34px 40px", background: STRANDS[k].ground, color: STRANDS[k].on, borderRadius: 24 }} initial={{ scale: 0.86 }} animate={{ scale: 1 }} transition={{ ...spring, delay: i * 0.06 }}>
        <h3 style={{ fontSize: 44 }}>{h}</h3><p style={{ fontSize: 28, lineHeight: 1.32, marginTop: 16 }}>{t}</p>
      </motion.div>
    ))}
    <p className="small abs" style={{ left: 90, top: 806 }}>These four points are this presentation's own reading of the history.</p>
    <Cites keys={["lancaster2007", "[L6]", "power2012", "almgren2018"]} />
  </>
);

const WORDS = [["BOLD", "The blood oxygen signal that fMRI measures"], ["Voxel", "One small cube of a brain image"], ["General linear model", "Explains a signal as a sum of known influences plus noise"], ["Template", "A reference brain that defines a coordinate system"], ["Parcellation", "A division of the brain into named regions"], ["Functional connectivity", "Two signals moving together, with no direction"], ["Effective connectivity", "The influence of one region on another"], ["DCM", "Dynamic causal modelling: estimates effective connectivity"], ["Spectral DCM", "DCM for the resting brain, fitted to shared rhythms"], ["Free energy", "The score used to fit and compare models"], ["PEB", "A group-level model over each person's connections"], ["RETROICOR", "Removes heartbeat and breathing noise"]];
const Glossary = () => (
  <>
    <Head title="Words used here" />
    <dl className="gloss abs" style={{ left: 90, top: 215, width: 1420 }}>{WORDS.map(([t, d], i) => <Show key={t} className="" delay={i * 0.025}><dt>{t}</dt><dd>{d}</dd></Show>)}</dl>
  </>
);

const End = () => (
  <>
    <motion.h1 className="abs" style={{ left: 90, top: 112, width: 760 }} initial={{ x: -60 }} animate={{ x: 0 }} transition={spring}>Four strands, one question</motion.h1>
    <p className="abs" style={{ left: 94, top: 346, width: 560, fontSize: 40, lineHeight: 1.15, fontWeight: 700, letterSpacing: "-.02em" }}>Which part of the brain is driving which?</p>
    <p className="small abs" style={{ left: 94, top: 462, width: 620 }}>Meshaal Alenezi, 2026<br />Full text, sources and code:<br /><Link href={REPO} /></p>
  </>
);

export const CLOSING = [
  { id: "whole", C: Whole, strands: () => bands(YS, 1.1),
    say: ["All four histories on one scale. For a century they run separately: physics, and maps drawn from tissue.", "Between 1988 and 2003 everything starts at once. BOLD, SPM, the MNI template and the idea of effective connectivity all appear within a few years of each other.", "After DCM in 2003 the strands depend on each other. Spectral DCM needs resting-state data, clean signals and well-placed regions before it can say anything."] },
  { id: "lessons", C: Lessons, strands: () => rail(),
    say: ["Four practical lessons. State the coordinate space. Do not take the 8 millimetre sphere for granted: the 2003 paper used 4 millimetres for one dataset and 8 for the other. Treat head movement as part of the analysis. And be careful with small groups, because repeatability has rarely been tested on real data."] },
  { id: "glossary", C: Glossary, strands: () => rail(), say: ["The main words from this talk, in plain language."] },
  ...REFERENCES,
  { id: "end", C: End, strands: () => converge(1190, 455, { spread: 7, from: [652, 722, 792, 862] }), brain: () => ({ x: 1190, y: 440, s: 690, az: Math.PI + 0.35, el: 0.18 }),
    say: ["Blood flow, software, maps and models: four histories that meet in one question. Thank you for listening."] },
];
