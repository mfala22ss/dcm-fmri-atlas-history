import { motion } from "motion/react";
import { Cites, Head, Show } from "../ui.jsx";
import Timeline, { citesIn } from "../Timeline.jsx";
import { STRANDS, spring } from "../theme.js";
import { axis, rail } from "../Strands.jsx";
import { CORTEX_POINTS } from "../Brain.jsx";
import { ATT, AUD, DMN, nodesOf } from "../coords.js";
import { chapterSlide } from "./opening.jsx";
import { Fitting, Spectrum } from "./model-figures.jsx";

const M = STRANDS.model, RED = STRANDS.signal;
const RIGHT = Math.PI;
const attNodes = nodesOf(ATT, { color: M.color }).map((n) => ({ ...n, ...(n.id === "V1" ? { dy: 58 } : {}) }));
const link = (a, b, extra = {}) => ({ a: ATT[a], b: ATT[b], color: M.color, r: 1.1, ...extra });
const LADDER = [link("V1", "V5"), link("V5", "V1"), link("V5", "SPC"), link("SPC", "V5"), link("SPC", "IFG"), link("IFG", "SPC")];

const Influence = ({ step }) => (
  <>
    <Head title="Moving together is not the same as driving" width={1300} />
    {[["Functional connectivity", "Two signals rise and fall together. That is a correlation: it has no direction.", STRANDS.signal.ink], ["Effective connectivity", "One region influences another. That has a direction, and it is what DCM estimates.", M.ink]].map(([h, t, c], i) => (
      <Show key={h} on={step >= i} from={[-40, 0]} style={{ left: 90, top: 270 + i * 230, width: 560 }}><h3 style={{ fontSize: 40, color: c }}>{h}</h3><p className="lead" style={{ marginTop: 10 }}>{t}</p></Show>
    ))}
    <Cites keys={["friston1994fc", "aertsen1989"]} />
  </>
);

const PARTS = [["1989", "“Effective connectivity”, first for spike trains", "Aertsen"], ["1994", "Correlation and influence told apart", "Friston"], ["1994", "Structural equation models of brain data", "McIntosh and Gonzalez-Lima"], ["1997", "Connections that change with context", "Friston"], ["1997", "Attention changes connectivity", "Büchel and Friston"], ["1998", "The Balloon model of blood flow", "Buxton, Wong and Frank"], ["2000", "Balloon model joined to the BOLD response", "Friston"], ["2002", "A way to fit it all to data", "Friston"]];
function Assembled({ step }) {
  return (
    <>
      <Head title="DCM was assembled from earlier pieces" width={1400} />
      {PARTS.map(([y, t, who], i) => (
        <motion.div key={t} className="card abs" style={{ left: 0, top: 0, width: 330, height: 218, transformOrigin: "50% 50%" }} initial={{ x: 90 + (i % 4) * 360, y: 230 + Math.floor(i / 4) * 250, scale: 0.85 }}
          animate={step ? { x: 1100, y: 340, scale: 0.12, opacity: 0, rotate: (i - 3.5) * 9 } : { x: 90 + (i % 4) * 360, y: 230 + Math.floor(i / 4) * 250, scale: 1, opacity: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 75, damping: 15, delay: i * 0.035 }}>
          <span className="num" style={{ fontSize: 40, color: M.ink }}>{y}</span><p style={{ fontSize: 24, lineHeight: 1.2, fontWeight: 650, marginTop: 12 }}>{t}</p><p className="small" style={{ marginTop: 8 }}>{who}</p>
        </motion.div>
      ))}
      <Show on={step >= 1} from={[-60, 0]} delay={0.25} style={{ left: 90, top: 270, width: 640 }}>
        <div className="num" style={{ fontSize: 230, color: M.color }}>2003</div>
        <h3 style={{ marginTop: 24, fontSize: 42 }}>“Dynamic causal modelling”</h3>
        <p className="lead" style={{ marginTop: 14 }}>Karl Friston, Lee Harrison and Will Penny, in London. Released with SPM2.</p>
      </Show>
      <Cites keys={step ? ["friston2003dcm", "[L6]", "ashburner2012"] : ["aertsen1989", "friston1994fc", "mcintosh1994", "friston1997ppi", "buchel1997", "buxton1998", "friston2000balloon", "friston2002bayes"]} />
    </>
  );
}

const ABC = [["C", "What drives it", "Light enters at V1, and only at V1."], ["A", "What is wired", "Each area talks to the next one up, and back."], ["B", "What changes it", "Attention strengthens the links running back down, from IFG to SPC and from SPC to V5."]];
const FirstModel = ({ step }) => (
  <>
    <Head title="Three questions, three letters" />
    {ABC.map(([k, h, t], i) => (
      <Show key={k} on={step >= i} from={[-50, 0]} style={{ left: 90, top: 218 + i * 195, width: 590, display: "grid", gridTemplateColumns: "150px 1fr" }}>
        <span className="num" style={{ fontSize: 150, color: k === "B" ? RED.color : M.color }}>{k}</span><div style={{ paddingTop: 8 }}><h3>{h}</h3><p className="p" style={{ marginTop: 6 }}>{t}</p></div>
      </Show>
    ))}
    <p className="small abs" style={{ left: 760, top: 800, width: 640 }}>The four regions at the coordinates published in 2003, on SPM's standard cortex, seen from the right.</p>
    <Cites keys={["friston2003dcm", "buchel1997", "[L6]"]} />
  </>
);

const TESTS = [["Simulated data", "Does it recover what was built in?", "Simulated signals across a range of noise levels, even with the starting assumptions deliberately broken."], ["Hearing words", "Does it give the same answer twice?", "One person hearing nouns at five speeds, in 1,200 scans. Regions were spheres of 4 mm radius."], ["Watching motion", "Does it agree with older methods?", "Four sessions of 100 scans from a 1997 study of attention. Regions were spheres of 8 mm radius."]];
const ThreeTests = ({ step }) => (
  <>
    <Head title="The first paper tested it three ways" />
    {TESTS.map(([h, q, t], i) => (
      <motion.div key={h} className="abs" style={{ left: 90, top: 215 + i * 200, width: 690 }} animate={{ opacity: step === i ? 1 : 0.6, x: step === i ? 0 : -8 }} transition={spring}>
        <h3 style={{ fontSize: 38, color: M.ink }}>{h}</h3><p style={{ fontSize: 26, fontWeight: 650, marginTop: 4 }}>{q}</p><p className="p" style={{ marginTop: 6 }}>{t}</p>
      </motion.div>
    ))}
    <Cites keys={["friston2003dcm", "buchel1997", "[L6]"]} />
  </>
);

const GROWTH = [
  { y: 2003.6, d: "2003", t: "Dynamic causal modelling", k: ["friston2003dcm"], big: true },
  { y: 2004.5, d: "2004", t: "Comparing rival models", k: ["penny2004"] },
  { y: 2006.3, d: "2006", t: "DCM for EEG and MEG", k: ["david2006"] },
  { y: 2007.5, d: "2007", t: "A better blood-flow model", k: ["stephan2007"] },
  { y: 2008.4, d: "2008", t: "One region gating another", k: ["stephan2008"] },
  { y: 2009.4, d: "2009", t: "Choosing models for groups", k: ["stephan2009bms"] },
  { y: 2009.9, d: "2009", t: "DCM of spectra, for electrical recordings", k: ["moran2009"], big: true },
  { y: 2011.2, d: "2011", t: "Stochastic DCM: random fluctuations allowed", k: ["li2011"], big: true },
  { y: 2011.8, d: "2011", t: "Searching many networks at once", k: ["friston2011disc"] },
  { y: 2013.96, d: "December 2013", t: "Spectral DCM, for the resting brain", k: ["friston2014spdcm"], big: true },
  { y: 2015.1, d: "2015", t: "Checked against stochastic DCM", k: ["razi2015"] },
  { y: 2016.0, d: "2016", t: "PEB: whole groups in seconds", k: ["friston2016peb"], big: true },
  { y: 2017.3, d: "2017", t: "Regression DCM", k: ["frassle2017"], big: true },
  { y: 2018.4, d: "2018", t: "Repeat-scan reliability tested", k: ["almgren2018"] },
  { y: 2019.6, d: "2019", t: "A two-part tutorial", k: ["zeidman2019a", "zeidman2019b"] },
  { y: 2020.4, d: "2020", t: "Sparse DCM for whole brains", k: ["prando2020"] },
  { y: 2024.3, d: "2024", t: "Spectral DCM explained for newcomers", k: ["novelli2024"] },
  { y: 2025.2, d: "2025", t: "SPM25", k: ["tierney2025"] },
];
const G_VIEWS = [[2002.8, 2011], [2009.6, 2017], [2015.6, 2026]];
const Growth = ({ step }) => (
  <>
    <Head title={["First, tools for choosing between models", "Then, models of the brain at rest", "Then, bigger networks and better teaching"][step]} width={1400} />
    <Timeline events={GROWTH} view={G_VIEWS[step]} strand={M} tick={1} axisY={570} />
    <Cites keys={citesIn(GROWTH, G_VIEWS[step])} />
  </>
);

const STAGES = [["Before 2017", "about 10", "regions was the usual limit"], ["2017", "dozens", "of regions, with regression DCM and large-scale spectral DCM"], ["2021", "over 200", "regions and 40,000 connections, with regression DCM at 7 tesla"]];
const COUNTS = [10, 48, 210];
const cloud = COUNTS.map((n) => Array.from({ length: n }, (_, i) => CORTEX_POINTS[Math.floor((i * CORTEX_POINTS.length) / n)]));
const Scale = ({ step }) => (
  <>
    <Head title="From a handful of regions to a whole brain" width={1300} />
    <motion.div key={step} className="abs" style={{ left: 90, top: 290, width: 600 }} initial={{ x: -50 }} animate={{ x: 0 }} transition={spring}>
      <h3>{STAGES[step][0]}</h3><div className="num" style={{ fontSize: 128, whiteSpace: "nowrap", color: M.color, margin: "24px 0 30px" }}>{STAGES[step][1]}</div><p className="lead">{STAGES[step][2]}</p>
    </motion.div>
    <p className="small abs" style={{ left: 90, top: 790, width: 560 }}>The points only show the number of regions. Their positions are not those of the studies.</p>
    <Cites keys={["frassle2017", "razi2017", "frassle2021rdcm"]} />
  </>
);

const CRITICS = [["You only test the models you thought of", "The number of possible models explodes. Picking the best from a short list cannot show that the true one was on it.", "Lohmann and colleagues, 2012"], ["The foundations have gaps", "DCM's own developers published a critical review of its biology and its statistics.", "Daunizeau, David and Stephan, 2011"], ["Direction is hard to read from fMRI", "In simulations, correlation did well and time-lag methods did badly. DCM was left out of that test on purpose.", "Smith and colleagues, 2011"], ["There are other roads", "Granger causality needs no list of models. Causal discovery and whole-brain flow models ask the question differently.", "Roebroeck 2005; Ramsey 2010; Gilson 2016"]];
const Critics = () => (
  <>
    <Head title="The strongest objections" />
    {CRITICS.map(([h, t, who], i) => (
      <Show key={h} delay={i * 0.08} style={{ left: 90 + (i % 2) * 735, top: 220 + Math.floor(i / 2) * 300, width: 670 }}><h3 style={{ fontSize: 36, color: M.ink }}>{h}</h3><p className="lead" style={{ marginTop: 12, fontSize: 26 }}>{t}</p><p className="small" style={{ marginTop: 10 }}>{who}</p></Show>
    ))}
    <Cites keys={["lohmann2012", "daunizeau2011", "smith2011", "roebroeck2005", "ramsey2010", "gilson2016"]} />
  </>
);

const testBrain = [
  { az: 0.3, el: 0.2 },
  { az: 0, el: 0.1, o: 0.55, nodes: nodesOf(AUD, { color: RED.color, r: 4 }).map((n) => ({ ...n, dx: { A1: 40, A2: -50, WA: 50 }[n.id], dy: { A1: -20, A2: 46, WA: 60 }[n.id] })) },
  { az: RIGHT, el: 0.1, o: 0.55, nodes: attNodes },
];
export const MODEL = [
  chapterSlide("model", { years: "1989 to 2025", text: "Not where the brain responds, but how its parts drive one another.", view: { az: RIGHT, el: 0.12, tint: "#cfd8ff" }, say: "Chapter four, the model. Everything so far tells us where and when signals change. This chapter asks what is driving what." }),
  { id: "influence", C: Influence, strands: () => rail("model"),
    brain: (s) => ({ x: 1130, y: 480, s: 740, az: RIGHT, el: 0.08, o: 0.5, nodes: attNodes.filter((n) => ["V1", "SPC"].includes(n.id)).map((n) => ({ ...n, color: s ? M.color : RED.color })), edges: s ? [link("V1", "SPC", { r: 2 })] : [] }),
    say: ["Functional connectivity means two signals are statistically related, for example correlated. It cannot say which one drives the other, or whether a third region drives both.", "Effective connectivity means influence, so it has a direction. Aertsen used the term for spike trains in 1989, and Friston set out the distinction for brain imaging in 1994. The arrow here is an example, not a result."],
    terms: [["Correlation", "A number from minus 1 to 1 saying how closely two signals move together."], ["V1, SPC", "Primary visual cortex and superior parietal cortex."]] },
  { id: "assembled", C: Assembled, strands: () => rail("model"), brain: (s) => (s ? { x: 1170, y: 470, s: 680, az: RIGHT - 0.3, el: 0.15 } : { x: 1170, y: 470, s: 60, az: 0, el: 0, o: 0 }),
    say: ["DCM did not appear from nowhere. The idea of effective connectivity, structural equation models, context-dependent coupling, a blood-flow model and a fitting method all existed. The Balloon model came from Buxton, Wong and Frank in California; most of the rest came from the London group.", "In 2003 Friston, Harrison and Penny put them together. The paper was received in October 2002, accepted in April 2003 and published in NeuroImage that August."],
    terms: [["Balloon model", "Describes how blood vessels swell and how oxygen changes when flow rises."]] },
  { id: "first-model", C: FirstModel, strands: () => rail("model"),
    brain: (s) => ({ x: 1140, y: 465, s: 780, az: [RIGHT + 0.2, RIGHT + 0.6, RIGHT + 0.7][s], el: 0.16, o: 0.55, nodes: s ? attNodes : attNodes.filter((n) => n.id === "V1"), edges: s === 0 ? [] : s === 1 ? LADDER : [...LADDER.slice(0, 3), LADDER[4], link("IFG", "SPC", { r: 1.9, color: RED.color }), link("SPC", "V5", { r: 1.9, color: RED.color })] }),
    say: ["C is the driving input. In the 2003 example, visual stimulation enters the network at V1 and nowhere else.", "A is the fixed wiring. V1 connects with V5, V5 with superior parietal cortex, and parietal with inferior frontal cortex, in both directions.", "B is what the experiment changes. Attention strengthened the backward connections, from frontal to parietal and from parietal to V5: higher areas influencing lower ones. In the same model, visual motion changed the forward link from V1 to V5."],
    terms: [["V5", "A visual area specialised for motion."], ["SPC, IFG", "Superior parietal cortex; inferior frontal gyrus."], ["A, B, C", "The three sets of parameters in a DCM: fixed coupling, modulation, driving input."]] },
  { id: "fitting", C: Fitting, strands: () => rail("model"),
    say: ["Fitting starts with a prior: what we believe about each connection before seeing data, with a wide uncertainty.", "The method then climbs a landscape called free energy, a score that approximates the evidence for the model. Each step uses the local slope and curvature.", "At the top it describes the answer as a Gaussian: a best value for each connection and how uncertain it is. The height of the top is used to compare models. This landscape is a drawing, not data."],
    terms: [["Prior and posterior", "Belief before and after seeing the data."], ["Free energy", "A score that balances how well a model fits against how complicated it is."], ["Variational Laplace", "The name of this fitting method."]] },
  { id: "three-tests", C: ThreeTests, strands: () => rail("model"), brain: (s) => ({ x: 1180, y: 480, s: 660, ...testBrain[s] }),
    say: ["First, simulated data. If you build a network with known connections, does DCM find them?", "Second, one person listening to single words on a 2 tesla scanner. Repeated sessions should give consistent answers. The three auditory regions are shown on the left side of the brain.", "Third, a 1997 dataset on attention to moving dots, already analysed with older methods. DCM reached the same conclusion. The 8 millimetre spheres used here became a common habit, not a proven optimum."],
    terms: [["A1, A2, WA", "Primary and secondary auditory cortex, and Wernicke's area."]] },
  { id: "growth", C: Growth, strands: () => axis("model", 570),
    say: ["In the first years the effort went into choosing between models, for one person and then for groups, and into EEG and MEG. In 2009 Moran and colleagues fitted spectra instead of time series, for electrical recordings.", "Stochastic DCM in 2011 allowed random fluctuations, so a task was no longer needed. Spectral DCM came online in December 2013 and was compared with stochastic DCM in 2015. In 2016, parametric empirical Bayes made group analysis fast.", "Regression DCM in 2017 opened the way to whole-brain networks. Reliability across repeated scans was tested in 2018. A large part of the later work is teaching: a two-part tutorial in 2019 and an introduction to spectral DCM in 2024."],
    terms: [["PEB", "Parametric empirical Bayes: a group-level model over each person's connections."], ["EEG and MEG", "Recordings of the brain's electrical and magnetic fields."]] },
  { id: "spectral", C: Spectrum, strands: () => rail("model"),
    brain: () => ({ x: 320, y: 545, s: 470, az: 0, el: 1.45, o: 0.42, nodes: nodesOf(DMN, { color: M.color, r: 6 }).map((n) => ({ ...n, dy: n.id === "mPFC" ? 50 : -24 })), edges: [["mPFC", "PCC"], ["LIPC", "PCC"], ["RIPC", "PCC"]].map(([a, b]) => ({ a: DMN[a], b: DMN[b], color: M.color, r: 1.4, bend: 0.5 })) }),
    say: ["At rest there is no task to act as an input, only slow, spontaneous changes. On the left are the four default mode regions used in the SPM manual's example. The arrows are examples of connections, not results.", "Spectral DCM, by Friston, Kahan, Biswal and Razi, does not fit the wave itself. It fits how strongly regions share each rhythm, from one cycle in 128 seconds up to one in ten seconds, in 32 steps. That makes the problem simpler, because the random fluctuations are described by a smooth curve instead of moment by moment."],
    terms: [["Cross-spectrum", "How strongly two signals vary together at each frequency."], ["Hertz (Hz)", "Cycles per second. 0.1 Hz is one cycle in ten seconds."]] },
  { id: "scale", C: Scale, strands: () => rail("model"), brain: (s) => ({ x: 1140, y: 470, s: 760, az: [2.6, 1.2, -0.3][s], el: 0.25, o: 0.45, points: cloud[s], pointColor: M.color }),
    say: ["For years a DCM usually held up to about ten regions, because every added region multiplies the number of connections.", "In 2017 regression DCM and a large-scale form of spectral DCM reached dozens of regions.", "By 2021 regression DCM on 7 tesla data covered more than 200 regions and 40,000 connections. The price is a simpler description of the biology."],
    terms: [["Regression DCM (rDCM)", "A simplified, linear DCM that is fast enough for whole-brain networks."]] },
  { id: "critics", C: Critics, strands: () => rail("model"),
    say: ["A fair history includes the case against. The first objection still stands: conclusions depend on the set of models you chose to compare. The second came from inside. On the third, Smith and colleagues did not test DCM, and their paper says so; they used its blood-flow model only to make the simulated data. The fourth is a reminder that other research traditions ask the same question in other ways."],
    terms: [["Granger causality", "GRAIN-jer. One signal helps predict the future of another."]] },
];
