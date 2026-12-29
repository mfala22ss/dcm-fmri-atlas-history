import { motion } from "motion/react";
import { Show, Head } from "../ui.jsx";
import { KEYS, STRANDS, spring } from "../theme.js";
import { bands, chapter, converge } from "../Strands.jsx";

function Title() {
  return (
    <>
      <motion.h1 className="abs" style={{ left: 90, top: 112, width: 830 }} initial={{ x: -60 }} animate={{ x: 0 }} transition={spring}>From blood flow to brain networks</motion.h1>
      <motion.p className="lead abs" style={{ left: 94, top: 446, width: 520 }} initial={{ x: -40 }} animate={{ x: 0 }} transition={{ ...spring, delay: 0.08 }}>
        How brain imaging learned to ask which region drives which. A history in four strands, 1890 to 2025.
      </motion.p>
    </>
  );
}

const JOBS = {
  signal: "Why a scan changes when neurons fire. This is the data.",
  software: "Turning raw scans into clean regional signals.",
  atlas: "A shared space, and names for the places in it.",
  model: "Which region drives which, and how strongly.",
};
const YS = [285, 425, 565, 705];
function FourStrands() {
  return (
    <>
      <Head title="Four histories meet in one analysis" />
      {KEYS.map((k, i) => (
        <Show key={k} from={[-50, 0]} delay={0.1 + i * 0.09} style={{ left: 90, top: YS[i] + 20, width: 1000, display: "grid", gridTemplateColumns: "250px 1fr", alignItems: "baseline" }}>
          <h3 style={{ color: STRANDS[k].ink }}>{STRANDS[k].name}</h3><p className="p">{JOBS[k]}</p>
        </Show>
      ))}
      <p className="small abs" style={{ left: 90, top: 815 }}>Grouping the story into four strands is this presentation's own choice, not a claim from a source.</p>
    </>
  );
}

/** Chapter opening: the colour takes over the screen and the brain turns to a new side. */
function Chapter({ k, years, text }) {
  const { name, on } = STRANDS[k];
  return (
    <div style={{ color: on }}>
      <motion.h1 style={{ margin: "120px 0 0 90px", width: 760, fontSize: 150 }} initial={{ x: -90 }} animate={{ x: 0 }} transition={spring}>{name}</motion.h1>
      <motion.p style={{ margin: "36px 0 0 96px", width: 560, fontSize: 32, lineHeight: 1.32 }} initial={{ x: -60 }} animate={{ x: 0 }} transition={{ ...spring, delay: 0.06 }}>{text}</motion.p>
      <motion.p className="num" style={{ margin: "34px 0 0 96px", fontSize: 40, letterSpacing: "-.02em" }} initial={{ x: -40 }} animate={{ x: 0 }} transition={{ ...spring, delay: 0.1 }}>{years}</motion.p>
    </div>
  );
}
export const chapterSlide = (k, { years, text, view, say }) => ({
  id: `chapter-${k}`, ground: k, C: () => <Chapter k={k} years={years} text={text} />,
  strands: () => chapter(k, STRANDS[k].on),
  brain: () => ({ x: 1170, y: 440, s: 800, ...view }), say: [say],
});

export const OPENING = [
  {
    id: "title", C: Title, strands: () => converge(1190, 455, { spread: 7, from: [672, 736, 800, 864] }), brain: () => ({ x: 1190, y: 440, s: 690, az: 0.35, el: 0.18 }),
    say: ["This is the story of how brain imaging went from measuring blood to asking which region drives which. Four histories run side by side and meet in one kind of analysis: the signal, the software, the atlases and the model. The brain is SPM's own template surface. Every paper named was checked against its DOI."],
    terms: [["SPM", "Statistical Parametric Mapping: a method, and the free software that runs it."], ["DOI", "A permanent identifier for a published paper."]],
  },
  {
    id: "four-strands", C: FourStrands, strands: () => bands(YS), brain: () => ({ x: 1330, y: 505, s: 480, az: 0.6, el: 0.25 }),
    say: ["The signal explains why an MRI image changes when neurons fire. The software turns raw scans into clean signals from each region. The atlases supply a shared coordinate space and names for places. The model, dynamic causal modelling, estimates directed influence. They are not independent: choosing a template, an atlas decision, is also a processing decision, and it moves the region the model listens to."],
    terms: [["fMRI", "Functional magnetic resonance imaging: repeated scans that follow changes in blood oxygen."], ["Template", "A reference brain that defines a coordinate system."], ["Dynamic causal modelling (DCM)", "A model of hidden coupling between regions that could have produced the measured signals."]],
  },
];
