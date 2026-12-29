import { motion } from "motion/react";
import { Cites, Head, Roll, Show } from "../ui.jsx";
import { STRANDS, spring } from "../theme.js";
import { rail } from "../Strands.jsx";
import GLASS from "../brain/glass.json";
import { chapterSlide } from "./opening.jsx";

const W = STRANDS.software, M = STRANDS.model;

/* Areas are proportional to the number of lines of code. */
function Rewrite({ step }) {
  const side = 520;
  const small = side * Math.sqrt(5700 / 33500);
  return (
    <>
      <Head title="SPM was rewritten at a sixth of its size" width={760} />
      <div className="abs" style={{ left: 90, top: 270 }}>
        <Roll value={step ? 5700 : 33500} style={{ fontSize: 190, color: W.ink }} />
        <p className="lead" style={{ marginTop: 14, width: 640 }}>{step ? "lines of code in SPM94, after Karl Friston's complete rewrite" : "lines of code in SPM91, written by Karl Friston for PET scans in west London"}</p>
        <Show on={step >= 1} style={{ position: "relative", width: 620, marginTop: 50 }}><p className="p">The same year, 1994, the paper on the <b>general linear model</b> set out the statistics SPM still uses.</p></Show>
      </div>
      <motion.div className="abs" style={{ right: 130, bottom: 130, borderRadius: 14, background: W.color, transformOrigin: "100% 100%" }} initial={{ width: 0, height: 0 }} animate={{ width: side, height: side, opacity: step ? 0.28 : 1 }} transition={{ type: "spring", stiffness: 80, damping: 15 }} />
      {step >= 1 && <motion.div className="abs" style={{ right: 130, bottom: 130, borderRadius: 14, background: W.color }} initial={{ width: side, height: side }} animate={{ width: small, height: small }} transition={{ type: "spring", stiffness: 60, damping: 13 }} />}
      <p className="small abs" style={{ right: 130, top: 784, width: 520, textAlign: "right" }}>Areas are drawn to scale.</p>
      <Cites keys={["ashburner2012", "friston1994spm"]} />
    </>
  );
}

const RELEASES = [["SPM91", 1991, "for PET"], ["SPM94", 1994, "rewritten"], ["SPM95", 1995, "first tools for fMRI"], ["SPM96", 1996, "3D alignment"], ["SPM99", 2000, "Linux, Windows"], ["SPM2", 2003, "Bayesian methods", "brings DCM"], ["SPM5", 2005.95, "unified segmentation"], ["SPM8", 2009.3, "3D spatial priors"], ["SPM12", 2014.75, "", "brings spectral DCM"], ["SPM25", 2025, "open development"]];
/* Each bar lasts until the next release, so its length is the time that version was the newest. */
function Releases({ step }) {
  const X = (y) => 100 + ((y - 1990) / 36) * 1400;
  return (
    <>
      <Head title="Ten releases in thirty-four years" lead={step ? "Two of them carried the model this story ends with." : "Each bar runs until the next version replaced it."} />
      {RELEASES.map(([v, y, note, dcm], i) => {
        const end = RELEASES[i + 1]?.[1] ?? 2026;
        const hot = step >= 1 && dcm;
        const left = X(y), w = X(end) - X(y), top = 282 + i * 48;
        const flip = i > 7;
        return (
          <div key={v}>
            <motion.div className="abs" style={{ left, top, height: 34, borderRadius: 8, transformOrigin: "left" }} initial={{ width: 0 }} animate={{ width: Math.max(w, 12), background: hot ? M.color : W.color, opacity: step && !dcm ? 0.45 : 1 }} transition={{ ...spring, delay: step ? 0 : i * 0.05 }} />
            <div className="abs" style={{ top: top + 1, ...(flip ? { right: 1600 - left + 14, textAlign: "right" } : { left: left + Math.max(w, 12) + 14 }), fontSize: 22, whiteSpace: "nowrap" }}>
              <b style={{ fontWeight: 800 }}>{v}</b> <span style={{ color: hot ? M.ink : "#474d74", fontWeight: hot ? 700 : 400 }}>{hot ? dcm : note}</span>
            </div>
          </div>
        );
      })}
      {[1991, 1995, 2000, 2005, 2010, 2015, 2020, 2025].map((t) => <div key={t} className="tick" style={{ left: X(t), top: 776, transform: "translateX(-50%)" }}>{t}</div>)}
      <Cites keys={["ashburner2012", "[W1]", "[W5]", "[W6]", "tierney2025"]} />
    </>
  );
}

const JOBS = [
  ["Head movement", [[1996, "movement effects described"], [2002, "MCFLIRT"], [2012, "the motion crisis", 1], [2015, "ICA-AROMA"]]],
  ["Heartbeat and breathing", [[2000, "RETROICOR", 1], [2007, "CompCor"], [2017, "PhysIO"]]],
  ["Bent images", [[1995, "field maps"], [2003, "reversed scans (topup)"]]],
  ["Lining brains up", [[2001, "FLIRT"], [2005, "unified segmentation"], [2009.6, "boundary-based"]]],
  ["Whole toolkits", [[1996, "AFNI"], [2004, "FSL"], [2012, "CONN"], [2019, "fMRIPrep", 1]]],
];
function Cleaning() {
  const X = (y) => 430 + ((y - 1995) / 27) * 1080;
  return (
    <>
      <Head title="A raw scan holds far more than brain activity" width={1400} lead="Each kind of unwanted signal got its own set of tools." />
      {JOBS.map(([job, tools], r) => (
        <div key={job}>
          <h3 className="abs" style={{ left: 90, top: 290 + r * 100, width: 310, fontSize: 26 }}>{job}</h3>
          <motion.div className="abs" style={{ left: X(tools[0][0]), top: 302 + r * 100, height: 10, borderRadius: 5, background: W.color, opacity: 0.45 }} initial={{ width: 0 }} animate={{ width: X(tools.at(-1)[0]) - X(tools[0][0]) }} transition={{ ...spring, delay: r * 0.07 }} />
          {tools.map(([y, t, big], i) => (
            <motion.div key={t} className="abs" style={{ left: X(y), top: 307 + r * 100 }} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 240, damping: 16, delay: 0.12 + r * 0.07 + i * 0.05 }}>
              <div style={{ position: "absolute", width: 26, height: 26, left: -13, top: -13, borderRadius: "50%", background: big ? W.ink : W.color }} />
              <div style={{ position: "absolute", top: y === 2012 && big ? -44 : 17, left: -13, width: 205, fontSize: 19, lineHeight: 1.18 }}><b>{Math.floor(y)}</b> {t}</div>
            </motion.div>
          ))}
        </div>
      ))}
      <Cites keys={["friston1996mov", "jenkinson2002", "power2012", "pruim2015", "glover2000", "behzadi2007", "kasper2017", "jezzard1995", "andersson2003", "jenkinson2001", "ashburner2005", "greve2009", "cox1996", "smith2004", "whitfield2012", "esteban2019"]} />
    </>
  );
}

/* The same outline printed out of register: what a small head movement does to an average. */
function Motion({ step }) {
  const { extent: [u0, u1, v0, v1], outline } = GLASS.sagittal;
  const ghosts = [[STRANDS.signal.color, -7, 3, -3], [W.color, 0, 0, 0], [M.color, 7, -3, 3]];
  return (
    <>
      <Head title="2012: head movement was posing as connectivity" width={1400} />
      <svg className="abs" style={{ left: 700, top: 185 }} width="830" height="610" viewBox={`${u0 - 8} ${v0 - 6} ${u1 - u0 + 16} ${v1 - v0 + 12}`} aria-label="Three copies of one brain outline, slightly displaced">
        {ghosts.map(([c, dx, dy, rot]) => (
          <motion.path key={c} d={outline[0]} fill={c} fillOpacity={step && c !== M.color ? 0 : 0.2} stroke={c} strokeWidth="1.6" style={{ transformOrigin: "center" }} initial={{ scaleY: -1, x: 0, y: 0, rotate: 0 }} animate={{ scaleY: -1, x: step ? 0 : dx, y: step ? 0 : dy, rotate: step ? 0 : rot }} transition={{ type: "spring", stiffness: 130, damping: 8 }} />
        ))}
      </svg>
      <div className="abs" style={{ left: 90, top: 240, width: 560 }}>
        <p className="lead">Three teams showed that tiny head movements create false links between regions.</p>
        <p style={{ fontSize: 40, lineHeight: 1.15, fontWeight: 750, letterSpacing: "-.02em", marginTop: 34, color: W.ink }}>“systematic but spurious correlation structures”</p>
        <p className="small" style={{ marginTop: 12 }}>Power and colleagues, 2012</p>
        <Show on={step >= 1} style={{ position: "relative", marginTop: 40 }}><p className="p">Groups that move more, such as many patient groups, can look different when their brains are not. Since then, measuring and removing movement has been a standard step.</p></Show>
      </div>
      <p className="small abs" style={{ left: 760, top: 806 }}>Displacement exaggerated so it can be seen.</p>
      <Cites keys={["power2012", "vandijk2012", "satterthwaite2012"]} />
    </>
  );
}

const CHECKS = [
  ["2016", "3 million", "random group comparisons", "Common cluster statistics in SPM, FSL and AFNI gave far more than the promised 5% of false alarms."],
  ["2020", "70 teams", "one dataset, nine questions", "No two teams used the same workflow, and their answers varied."],
  ["2022", "thousands", "of people are needed", "to link brain scans to behaviour across a population. The typical study had about 25."],
];
const Reckoning = ({ step }) => (
  <>
    <Head title="Then the field tested itself" />
    {CHECKS.map(([y, n, u, t], i) => (
      <Show key={y} on={step >= i} from={[-60, 0]} style={{ left: 90, top: 210 + i * 200, width: 1400, display: "grid", gridTemplateColumns: "120px 540px 1fr", columnGap: 30, alignItems: "start" }}>
        <h3 style={{ paddingTop: 22 }}>{y}</h3>
        <div><div className="num" style={{ fontSize: 100, color: W.ink, paddingBottom: 8 }}>{n}</div><p className="p">{u}</p></div>
        <p className="lead" style={{ paddingTop: 14, maxWidth: 640 }}>{t}</p>
      </Show>
    ))}
    <Cites keys={["eklund2016", "botvinik2020", "marek2022"].slice(0, step + 1)} />
  </>
);

export const SOFTWARE = [
  chapterSlide("software", { years: "1991 to 2025", text: "A raw scan mixes brain activity with movement, heartbeat and noise.", view: { az: 0.9, el: 0.35, tint: "#fff0c8" }, say: "Chapter two, the software. Between the scanner and any conclusion sits a long chain of processing, and every choice in it changes the result." }),
  { id: "rewrite", C: Rewrite, strands: () => rail("software"),
    say: ["SPM began around 1991. Karl Friston wrote it in MATLAB for PET studies at the MRC Cyclotron Unit at Hammersmith Hospital. It had 33,500 lines, and it was shared freely with other groups.", "For SPM94 he rewrote it completely, down to 5,700 lines, about a sixth. That year the general linear model paper set out the framework that SPM still uses."],
    terms: [["General linear model", "Explaining a signal as a weighted sum of known influences plus noise."], ["MATLAB", "The programming environment SPM runs in."]] },
  { id: "releases", C: Releases, strands: () => rail("software"),
    say: ["The name of each version roughly follows its year, from SPM91 to SPM25. SPM99 came out in January 2000. SPM12 stayed the newest version for more than ten years.", "SPM2 in 2003 brought Bayesian methods and dynamic causal modelling. SPM12, on 1 October 2014, was the first release with spectral DCM. The group tools followed in an update in June 2015."],
    terms: [["Bayesian", "Updating a prior belief with evidence to give a new belief with its uncertainty."]] },
  { id: "cleaning", C: Cleaning, strands: () => rail("software"),
    say: ["Head movement, heartbeat, breathing and distortion all change the image, and each got its own methods. RETROICOR in 2000 predicts the noise caused by each heartbeat and breath from recordings of the pulse and breathing, so it can be subtracted. CompCor in 2007 estimates noise from tissue that should hold no brain signal. fMRIPrep, published in 2019, joins the steps into one standard pipeline. This is a selection, not every tool."],
    terms: [["RETROICOR", "RETRO-ee-cor. Removes heartbeat and breathing noise using where each image falls in the cardiac and breathing cycles."], ["CompCor", "Noise removal using the main patterns found in white matter and fluid."], ["ICA-AROMA", "Automatic removal of components that look like head movement."]] },
  { id: "motion", C: Motion, strands: () => rail("software"),
    say: ["In 2012 three groups reported the same thing: small head movements create false patterns of connectivity. The three outlines are one brain in three slightly different positions.", "It matters most when groups are compared. If one group moves more, movement alone can make the groups look different. When the images are lined up, position is corrected, but the change in signal caused by movement remains, so it also has to be modelled."],
    terms: [["Spurious", "Looking real but caused by something else."]] },
  { id: "reckoning", C: Reckoning, strands: () => rail("software"),
    say: ["In 2016 Eklund and colleagues ran about three million random group comparisons, where nothing should be found. Common cluster-level statistics found something much too often.", "In 2020 seventy teams analysed the same dataset. No two workflows were identical, and conclusions varied.", "In 2022 Marek and colleagues showed that linking brain scans to behaviour across a population needs thousands of people. The median study had about 25."],
    terms: [["False alarm", "A test that reports an effect when there is none. Usually allowed 5% of the time."]] },
];
