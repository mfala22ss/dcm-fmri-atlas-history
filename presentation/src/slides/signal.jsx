import { motion } from "motion/react";
import { Cites, Dots, Head, Show } from "../ui.jsx";
import Timeline, { citesIn } from "../Timeline.jsx";
import { STRANDS, spring } from "../theme.js";
import { axis, rail } from "../Strands.jsx";
import { DMN, nodesOf } from "../coords.js";
import { chapterSlide } from "./opening.jsx";

const S = STRANDS.signal;
const PHYSICS = [
  { y: 1890, d: "1890", t: "Roy and Sherrington link brain blood supply to activity", k: ["roy1890"], big: true },
  { y: 1936, d: "1936", t: "Pauling and Coryell: blood's magnetism depends on oxygen", k: ["pauling1936"], big: true },
  { y: 1946, d: "1946", t: "Nuclear magnetic resonance: Bloch; Purcell, Torrey and Pound", k: ["bloch1946", "purcell1946"] },
  { y: 1973, d: "1973", t: "Lauterbur makes the first MR image", k: ["lauterbur1973"], big: true },
  { y: 1977, d: "1977", t: "Mansfield's echo-planar imaging, the fast scan fMRI uses", k: ["mansfield1977"] },
  { y: 1982, d: "1982", t: "Thulborn: the MR signal of blood changes with oxygen", k: ["thulborn1982"] },
  { y: 1986, d: "1986", t: "Fox and Raichle: blood flow outruns oxygen use", k: ["fox1986"] },
];
const P_VIEWS = [[1884, 1950], [1968, 1992]];
const BIRTH = [
  { y: 1990.95, d: "December 1990", t: "Ogawa names BOLD contrast, in rodents", k: ["ogawa1990a"], big: true },
  { y: 1991.37, d: "May 1991", t: "First human BOLD experiment, in Boston", k: ["kwong2012"] },
  { y: 1991.84, d: "November 1991", t: "Belliveau: first maps of human activity, with injected contrast", k: ["belliveau1991"], big: true },
  { y: 1992.44, d: "June 1992", t: "Kwong; Bandettini: human maps with no injection", k: ["kwong1992", "bandettini1992"], big: true, lane: 1 },
  { y: 1992.54, d: "July 1992", t: "Ogawa: 5 to 20% signal rise at 4 tesla", k: ["ogawa1992"], lane: -1 },
];
const B_VIEW = [1990.75, 1992.8];

const Physics = ({ step }) => (
  <>
    <Head title={step ? "Then came images, and speed" : "It starts with blood, a century before the scanner"} width={1400} />
    <Timeline events={PHYSICS} view={P_VIEWS[step]} strand={S} tick={step ? 5 : 10} axisY={570} />
    <Cites keys={citesIn(PHYSICS, P_VIEWS[step])} />
  </>
);

function Mismatch({ step }) {
  const row = (label, n, color, y, ink, on) => (
    <Show on={on} from={[-40, 0]} style={{ left: 90, top: y }}>
      <div style={{ display: "flex", alignItems: "center", gap: 46 }}>
        <div className="num" style={{ fontSize: 168, color: ink, width: 440 }}>+{n}%</div>
        <div>{on && <Dots count={n} cols={15} size={34} gap={9} color={color} delay={0.15} />}<p className="p" style={{ marginTop: 14 }}>{label}</p></div>
      </div>
    </Show>
  );
  return (
    <>
      <Head title="Active brain gets more blood than it needs" lead="That surplus of oxygen-rich blood is what makes the fMRI signal go up." />
      {row("rise in blood flow during stimulation, one dot for each percent", 29, S.color, 310, S.ink, true)}
      {row("rise in oxygen use, on the same scale", 5, STRANDS.model.color, 570, STRANDS.model.ink, step >= 1)}
      <Cites keys={["fox1986", "ogawa1990a"]} />
    </>
  );
}

const Birth = () => (
  <>
    <Head title="Human fMRI arrived in nineteen months" width={1300} />
    <Timeline events={BIRTH} view={B_VIEW} strand={S} tick={1} axisY={530} />
    <Show from={[0, 20]} delay={0.4} style={{ left: 90, top: 772, width: 1120 }}>
      <p className="p"><b>32%</b> was the change Belliveau's contrast agent showed in visual cortex. Bandettini saw <b>4.3%</b> with no injection at all.</p>
    </Show>
    <Cites keys={citesIn(BIRTH, B_VIEW)} />
  </>
);

/* Two slow waves that rise and fall together: a drawing of the idea, not a recording. */
const wave = (phase, amp) => Array.from({ length: 141 }, (_, i) => `${i ? "L" : "M"}${i * 4.4} ${(60 - amp * (Math.sin(i / 9 + phase) * 26 + Math.sin(i / 4.3 + 1) * 13)).toFixed(1)}`).join("");
function Rest({ step }) {
  const text = [
    ["1995", "Biswal and colleagues scan people doing nothing. The two sides of the motor cortex rise and fall together, slowly, below 0.1 Hz."],
    ["2001 to 2003", "Raichle describes a default mode of brain function. Greicius maps it as a network in resting scans."],
  ];
  return (
    <>
      <Head title="A resting brain is not silent" />
      {text.map(([y, t], i) => (
        <Show key={y} on={step >= i} style={{ left: 90, top: 200 + i * 190, width: 610 }}><h3 style={{ color: S.ink }}>{y}</h3><p className="p" style={{ marginTop: 6 }}>{t}</p></Show>
      ))}
      <svg className="abs" style={{ left: 90, top: 610, overflow: "visible" }} width="620" height="170" aria-label="Two waves moving together">
        {[[0, 1, S.color, 0], [0.12, 0.85, STRANDS.model.color, 58]].map(([ph, a, c, y]) => (
          <motion.path key={c} d={wave(ph, a)} transform={`translate(0 ${y})`} fill="none" stroke={c} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.8, ease: [0.4, 0, 0.3, 1] }} />
        ))}
      </svg>
      <p className="small abs" style={{ left: 90, top: 794 }}>The waves are a drawing of the idea, not data.</p>
      <Cites keys={step ? ["biswal1995", "raichle2001", "greicius2003", "[L4]"] : ["biswal1995"]} />
    </>
  );
}

function Shared({ step }) {
  const groups = [["healthy", 130, STRANDS.atlas.color], ["schizophrenia", 50, S.color], ["bipolar", 49, STRANDS.software.color], ["ADHD", 43, STRANDS.model.color]];
  return (
    <>
      <Head title="Then the data became public" lead={step ? "UCLA's study ds000030 was shared openly in 2016. One dot is one person." : "One shared scan can now answer questions its owners never asked."} />
      {step === 0 && [["2010", "1000 Functional Connectomes", "Pooled resting scans. The example subject in SPM's spectral DCM chapter comes from here."], ["2013", "OpenfMRI and the Human Connectome Project", "Task data in one archive, and one very deep protocol."], ["2021", "OpenNeuro", "The successor archive, with more than 600 datasets at the time."]].map(([y, h, t], i) => (
        <Show key={y} delay={0.08 * i} style={{ left: 90 + i * 480, top: 330, width: 430 }}><div className="num" style={{ fontSize: 92, color: S.ink }}>{y}</div><h3 style={{ marginTop: 20 }}>{h}</h3><p className="p" style={{ marginTop: 10 }}>{t}</p></Show>
      ))}
      {step === 1 && groups.map(([n, c, col], i) => (
        <div key={n} className="abs" style={{ left: 90 + i * 365, top: 330 }}>
          <Dots count={c} cols={10} size={22} gap={9} color={col} delay={i * 0.1} />
          <p className="p" style={{ position: "absolute", top: 420, width: 330 }}><b className="num" style={{ fontSize: 46 }}>{c}</b> {n}</p>
        </div>
      ))}
      <Cites keys={step ? ["poldrack2016"] : ["biswal2010", "poldrack2013", "vanessen2013", "markiewicz2021", "[L4]"]} />
    </>
  );
}

export const SIGNAL = [
  chapterSlide("signal", { years: "1890 to 2021", text: "Neurons are invisible to the scanner. Blood is not.", view: { az: -0.5, el: 0.1, tint: "#ffc9c6" }, say: "Chapter one, the signal. An MRI scanner cannot see neurons firing. What it can see is a change in the blood around them." }),
  {
    id: "physics", C: Physics, strands: () => axis("signal", 570),
    say: ["In 1890 Roy and Sherrington argued that the brain adjusts its own blood supply to its activity. In 1936 Pauling and Coryell showed that the magnetic behaviour of haemoglobin depends on whether it carries oxygen. That is the physical basis of fMRI. Ten years later two groups demonstrated nuclear magnetic resonance independently.", "In 1973 Lauterbur published the first magnetic resonance image, and in 1977 Mansfield described echo-planar imaging, the fast method nearly all fMRI uses. Both shared the 2003 Nobel Prize. In 1982 Thulborn showed that the MR signal of blood changes with its oxygen, and in 1986 Fox and Raichle found the mismatch on the next slide."],
    terms: [["Haemoglobin", "The protein in red blood cells that carries oxygen."], ["Echo-planar imaging (EPI)", "A way to collect a whole MR image very quickly."]],
  },
  {
    id: "mismatch", C: Mismatch, strands: () => rail("signal"), brain: () => ({ x: 1405, y: 510, s: 340, az: -0.9, el: 0.2 }),
    say: ["Fox and Raichle measured blood flow with PET while people were stimulated. Flow rose by about 29 percent.", "But oxygen use rose by only about 5 percent. The extra oxygen stays in the blood, less of the haemoglobin is without oxygen, and the MR signal goes up. Without this mismatch the BOLD signal would not be positive."],
    terms: [["PET", "Positron emission tomography: imaging with a small amount of a radioactive tracer."], ["BOLD", "Blood oxygenation level-dependent contrast: what fMRI measures."]],
  },
  {
    id: "birth", C: Birth, strands: () => axis("signal", 530),
    say: ["From Ogawa naming BOLD contrast in rodents in December 1990 to his own human paper in July 1992 is nineteen months. In between, Kwong ran the first human BOLD experiment at Massachusetts General Hospital, and Belliveau published the first functional MR maps in people, using an injected contrast agent, in seven volunteers. The percentages here come from different methods and field strengths, so they should not be compared with one another."],
    terms: [["Contrast agent", "A substance injected into the blood to make it stand out in the image."], ["Tesla (T)", "The unit of magnetic field strength. Hospital scanners are usually 1.5 or 3."]],
  },
  {
    id: "rest", C: Rest, strands: () => rail("signal"),
    brain: (s) => (s ? { x: 1140, y: 480, s: 620, az: 0, el: 1.45, o: 0.38, nodes: nodesOf(DMN, { color: S.color, r: 6 }) } : { x: 1140, y: 480, s: 620, az: 0, el: 1.45, o: 1 }),
    say: ["In 1995 Bharat Biswal took 512 fast images while people rested. The motor cortex on the left and right rose and fell together, although nobody moved. That founded resting-state connectivity.", "In 2001 Raichle and colleagues described a default mode, a baseline of brain function, and in 2003 Greicius mapped it as a resting network. The four points are the default mode regions from the SPM manual's example, at their published coordinates, on a view from above."],
    terms: [["Resting state", "A scan with no task."], ["Default mode network", "Regions that are more active at rest than during many tasks."], ["PCC, mPFC, LIPC, RIPC", "Posterior cingulate, medial prefrontal, and left and right inferior parietal cortex."]],
  },
  {
    id: "shared", C: Shared, strands: () => rail("signal"),
    say: ["In 2010 the 1000 Functional Connectomes project pooled resting scans from many sites. In 2013 came OpenfMRI and the Human Connectome Project, and by 2021 OpenNeuro held more than six hundred datasets.", "This is the UCLA study known as ds000030: 130 healthy people, 50 with schizophrenia, 49 with bipolar disorder and 43 with ADHD, shared openly in 2016."],
    terms: [["ds000030", "The archive number of the UCLA Consortium for Neuropsychiatric Phenomics dataset."]],
  },
];
