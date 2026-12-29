import { motion } from "motion/react";
import { animated, useSprings } from "@react-spring/web";
import { Cites, Head, Show } from "../ui.jsx";
import { STRANDS, spring } from "../theme.js";

const M = STRANDS.model, RED = STRANDS.signal, AMBER = STRANDS.software;
const PATH = [[150, 470], [268, 396], [378, 330], [468, 282], [530, 254], [560, 242]];
const PEAK = PATH.at(-1);
const RINGS = [330, 268, 210, 156, 106, 60];
const FIT = [["Start with a guess", "Before any data: a value for each connection, held loosely."], ["Climb", "Each step raises the score for how well the model explains the data."], ["Report the top", "A best value for each connection, and how sure we can be."]];
export function Fitting({ step }) {
  return (
    <>
      <Head title="Fitting a model is climbing a hill" />
      {FIT.map(([h, t], i) => (
        <Show key={h} on={step >= i} from={[-40, 0]} style={{ left: 90, top: 230 + i * 180, width: 520 }}><h3 style={{ fontSize: 40, color: [AMBER.ink, RED.ink, M.ink][i] }}>{h}</h3><p className="lead" style={{ marginTop: 8 }}>{t}</p></Show>
      ))}
      <svg className="abs" style={{ left: 690, top: 190, overflow: "hidden", borderRadius: 24 }} width="820" height="600" viewBox="0 0 820 600" aria-label="A contour map with a path climbing to its peak">
        <rect width="820" height="600" fill="#dfe5fb" />
        <g transform={`rotate(-22 ${PEAK[0]} ${PEAK[1]})`}>
          {RINGS.map((r, i) => <motion.ellipse key={r} cx={PEAK[0]} cy={PEAK[1]} fill={M.color} fillOpacity={0.13} initial={{ rx: 0, ry: 0 }} animate={{ rx: r * 1.4, ry: r * 0.85 }} transition={{ type: "spring", stiffness: 60, damping: 14, delay: 0.05 * (RINGS.length - i) }} />)}
        </g>
        <motion.ellipse cx={PATH[0][0]} cy={PATH[0][1]} rx="130" ry="92" fill={AMBER.color} fillOpacity="0.5" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ ...spring, delay: 0.3 }} />
        <circle cx={PATH[0][0]} cy={PATH[0][1]} r="11" fill="#14183d" />
        <motion.path d={`M${PATH.map((p) => p.join(" ")).join("L")}`} fill="none" stroke="#14183d" strokeWidth="6" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: step >= 1 ? 1 : 0, opacity: step >= 1 ? 1 : 0 }} transition={{ duration: 1.2, ease: [0.3, 0, 0.2, 1] }} />
        {PATH.slice(1).map(([x, y], i) => <motion.circle key={x} cx={x} cy={y} fill={RED.color} stroke="#fff" strokeWidth="3" initial={{ r: 0 }} animate={{ r: step >= 1 ? 12 : 0 }} transition={{ type: "spring", stiffness: 300, damping: 14, delay: step >= 1 ? 0.2 + i * 0.18 : 0 }} />)}
        <motion.ellipse cx={PEAK[0]} cy={PEAK[1]} fill="#fff" fillOpacity="0.75" transform={`rotate(-22 ${PEAK[0]} ${PEAK[1]})`} initial={{ rx: 0, ry: 0 }} animate={{ rx: step >= 2 ? 62 : 0, ry: step >= 2 ? 34 : 0 }} transition={{ type: "spring", stiffness: 110, damping: 11 }} />
        <motion.circle cx={PEAK[0]} cy={PEAK[1]} fill={M.ink} initial={{ r: 0 }} animate={{ r: step >= 2 ? 12 : 0 }} transition={spring} />
        <text x="28" y="578" fontSize="20" fill="#474d74">strength of one connection</text>
        <text transform="translate(796 572) rotate(-90)" fontSize="20" fill="#474d74">strength of another</text>
      </svg>
      <p className="small abs" style={{ left: 690, top: 804 }}>A drawing of the idea. The hill is not from real data.</p>
      <Cites keys={["friston2002bayes", "friston2007vl", "zeidman2023"]} />
    </>
  );
}

const BINS = 32;
const signal = Array.from({ length: BINS }, (_, i) => 0.5 + 0.27 * Math.sin(i * 0.62) + 0.16 * Math.sin(i * 1.7 + 1));
const spectrum = Array.from({ length: BINS }, (_, i) => 0.98 / (i + 1) ** 0.6);
export function Spectrum({ step }) {
  const bars = useSprings(BINS, signal.map((v, i) => ({ h: (step ? spectrum[i] : v) * 330, config: { tension: 110, friction: 14 }, delay: i * 14 })));
  return (
    <>
      <Head title="Spectral DCM listens to the chord, not the melody" width={1400} lead={step ? "It fits how strongly the regions share each rhythm, from slow to less slow." : "At rest there is no task, only slow drift that never repeats."} />
      <svg className="abs" style={{ left: 680, top: 300, overflow: "visible" }} width="830" height="350" aria-label={step ? "Bars falling from slow to fast rhythms" : "A slow wave sampled as bars"}>
        {bars.map((b, i) => <animated.rect key={i} x={i * 26} width="19" rx="5" y={b.h.to((h) => 350 - h)} height={b.h} fill={step ? M.color : RED.color} style={{ transition: "fill .6s" }} />)}
      </svg>
      <div className="abs p" style={{ left: 680, top: 664, width: 830, display: "flex", justifyContent: "space-between" }}>
        <span>{step ? "1 cycle in 128 seconds" : "time"}</span><span>{step ? "1 cycle in 10 seconds" : ""}</span>
      </div>
      <Show on={step >= 1} style={{ left: 680, top: 712, width: 830 }}><p className="p">32 rhythms by default. Published online in <b>December 2013</b>, and part of <b>SPM12</b> from October 2014.</p></Show>
      <p className="small abs" style={{ left: 680, top: 800 }}>Bar heights are a drawing of the idea, not data.</p>
      <Cites keys={["friston2014spdcm", "razi2015", "[L4]", "[W5]"]} />
    </>
  );
}
