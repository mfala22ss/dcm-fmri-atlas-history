import { motion } from "motion/react";
import { Cites, Dots, Head, Show } from "../ui.jsx";
import Timeline, { citesIn } from "../Timeline.jsx";
import { STRANDS } from "../theme.js";
import { axis, rail } from "../Strands.jsx";
import GLASS from "../brain/glass.json";
import { chapterSlide } from "./opening.jsx";

const A = STRANDS.atlas;
const EVENTS = [
  { y: 1909, d: "1909", t: "Brodmann maps the cortex by its cells", k: ["garey1999"], big: true },
  { y: 1925, d: "1925", t: "von Economo and Koskinas map it again, in finer detail", k: ["triarhou2009"] },
  { y: 1988, d: "1988", t: "Talairach and Tournoux: an atlas with coordinates", k: ["ashburner2012"], big: true },
  { y: 1993, d: "1993", t: "MNI305: a brain averaged from MRI", k: ["evans1993"], big: true },
  { y: 1998, d: "1998", t: "Colin27: one man scanned 27 times", k: ["holmes1998"] },
  { y: 2001, d: "2001", t: "ICBM152 reference brain", k: ["mazziotta2001"] },
  { y: 2009, d: "2009", t: "MNI 2009: sharper nonlinear averages", k: ["fonov2009"] },
  { y: 2013, d: "2013", t: "BigBrain: 7,404 slices, each 20 micrometres thick", k: ["amunts2013"], big: true },
];
const VIEWS = [[1900, 1996], [1986, 2017]];
const Maps = ({ step }) => (
  <>
    <Head title={step ? "Then it was averaged from living people" : "The map was drawn from cells first"} width={1300} />
    <Timeline events={EVENTS.map((e) => (e.y === 1993 && !step ? { ...e, lane: -1 } : e))} view={VIEWS[step]} strand={A} tick={step ? 5 : 10} axisY={570} />
    <Cites keys={citesIn(EVENTS, VIEWS[step])} />
  </>
);

function Averages() {
  const sets = [["MNI305", 305, 20, "305 people, one scan each", 1993], ["ICBM152", 152, 14, "152 people, one scan each", 2001], ["Colin27", 27, 6, "one person, scanned 27 times", 1998]];
  let left = 90;
  return (
    <>
      <Head title="A standard brain is an average of many" leadWidth={1300} lead="One dot is one scan. The three best-known templates were built in different ways." />
      {sets.map(([n, c, cols, t, y], i) => {
        const x = left;
        left += cols * 29 + 90;
        return (
          <div key={n} className="abs" style={{ left: x, top: 262 }}>
            <Dots count={c} cols={cols} size={21} gap={8} color={i === 2 ? STRANDS.software.color : A.color} delay={i * 0.15} />
            <div style={{ position: "absolute", top: 480, width: 330 }}><h3 style={{ color: i === 2 ? STRANDS.software.ink : A.ink }}>{n}, {y}</h3><p className="p">{t}</p></div>
          </div>
        );
      })}
      <Cites keys={["evans1993", "mazziotta2001", "holmes1998", "[W3]"]} />
    </>
  );
}

function TwoSpaces({ step }) {
  const { extent: [u0, u1, v0, v1], outline } = GLASS.sagittal;
  const draw = (c, anim, delay) => <motion.path d={outline[0]} fill={c} fillOpacity="0.2" stroke={c} strokeWidth="1.8" style={{ transformOrigin: "center" }} initial={{ scaleX: 1, scaleY: -1, rotate: 0 }} animate={anim} transition={{ type: "spring", stiffness: 70, damping: 14, delay }} />;
  return (
    <>
      <Head title="Two coordinate systems, up to a centimetre apart" width={1450} />
      <svg className="abs" style={{ left: 640, top: 180, overflow: "visible" }} width="880" height="610" viewBox={`${u0 - 8} ${v0 - 8} ${u1 - u0 + 16} ${v1 - v0 + 16}`} aria-label="A larger, tilted brain outline over a smaller one">
        {draw(STRANDS.model.color, { scaleX: 0.92, scaleY: -0.9, rotate: 0 }, 0)}
        {draw(A.color, step ? { scaleX: 1.02, scaleY: -1.02, rotate: 6 } : { scaleX: 0.92, scaleY: -0.9, rotate: 0 }, 0)}
      </svg>
      <div className="abs" style={{ left: 90, top: 250, width: 540 }}>
        <h3 style={{ color: STRANDS.model.ink }}>Talairach space</h3><p className="p">The 1988 atlas. DCM's first paper reported its regions here.</p>
        <Show on={step >= 1} style={{ position: "relative", marginTop: 34 }}>
          <h3 style={{ color: A.ink }}>MNI space</h3><p className="p">The averaged templates used today: consistently larger and tilted nose down. In some areas at the front, the same coordinate lands more than 1 cm away.</p>
        </Show>
        <Show on={step >= 1} delay={0.15} style={{ position: "relative", marginTop: 34 }}><p className="p"><b>So always say which space a coordinate is in.</b></p></Show>
      </div>
      <p className="small abs" style={{ left: 760, top: 806 }}>One outline, resized and tilted by hand. The difference is exaggerated.</p>
      <Cites keys={["lancaster2007", "brett2002", "[L6]"]} />
    </>
  );
}

const PIECES = [["Desikan-Killiany", 2006, 68, "folds", "desikan2006"], ["AAL", 2002, 90, "anatomy", "tzourio2002"], ["Brainnetome", 2016, 246, "connections", "fan2016"], ["Power", 2011, 264, "resting networks", "power2011"], ["Gordon", 2016, 333, "resting boundaries", "gordon2016"], ["HCP-MMP1.0", 2016, 360, "several kinds of MRI", "glasser2016"]];
function Pieces() {
  return (
    <>
      <Head title="Nobody agrees how many pieces a brain has" width={1400} leadWidth={1300} lead="Number of regions in six widely used atlases, and what each was drawn from." />
      {PIECES.map(([n, y, c, basis], i) => (
        <div key={n}>
          <div className="abs" style={{ left: 90, top: 292 + i * 84, width: 330, textAlign: "right" }}><h3 style={{ fontSize: 28 }}>{n}</h3><span className="small">{y}, from {basis}</span></div>
          <motion.div className="abs" style={{ left: 450, top: 294 + i * 84, height: 58, borderRadius: 10, background: A.color }} initial={{ width: 0 }} animate={{ width: c * 2.55 }} transition={{ type: "spring", stiffness: 70, damping: 15, delay: i * 0.07 }} />
          <div className="abs num" style={{ left: 450 + c * 2.55 + 18, top: 300 + i * 84, fontSize: 50, color: A.ink }}>{c}</div>
        </div>
      ))}
      <Cites keys={PIECES.map((p) => p[4])} />
    </>
  );
}

const DEEP = [["2006", "Cerebellum and brainstem", "SUIT, from 20 young adults"], ["2015", "Brainstem nuclei", "seen at 7 tesla, by Bianciardi and colleagues"], ["2018", "Thalamus, in 26 nuclei", "from 12 thalami of six donors"], ["2018", "Deep nuclei", "CIT168, from 168 adults"], ["2020", "Subcortex by function", "the Melbourne atlas, at four scales"]];
const Deep = () => (
  <>
    <Head title="The small, deep nuclei were mapped last" width={1400} />
    {DEEP.map(([y, h, t], i) => (
      <Show key={h} from={[-40, 0]} delay={i * 0.07} style={{ left: 90, top: 230 + i * 114, width: 760, display: "grid", gridTemplateColumns: "150px 1fr" }}>
        <span className="num" style={{ fontSize: 48, color: A.ink, paddingTop: 6 }}>{y}</span><div><h3>{h}</h3><p className="p">{t}</p></div>
      </Show>
    ))}
    <Cites keys={["diedrichsen2006", "bianciardi2015", "iglesias2018", "pauli2018", "tian2020"]} />
  </>
);

export const ATLAS = [
  chapterSlide("atlas", { years: "1909 to 2020", text: "To compare two brains, you need one map and an agreed set of names.", view: { az: Math.PI + 0.45, el: 0.55, tint: "#c4f3e4" }, say: "Chapter three, the atlases. A coordinate means nothing until you say whose brain it was measured in." }),
  { id: "maps", C: Maps, strands: () => axis("atlas", 570),
    say: ["In 1909 Brodmann divided the cortex by how its cells are arranged, and his numbers are still used. In 1925 von Economo and Koskinas did it again in finer detail. In 1988 Talairach and Tournoux published an atlas with a coordinate system.", "MRI changed the source from preserved tissue to living people. MNI305 in 1993 averaged 305 scans. Colin27 averaged 27 scans of one man. ICBM152 averaged 152 people. BigBrain in 2013 went back to tissue, with more than seven thousand slices of one brain."],
    terms: [["Cytoarchitecture", "SY-toe-AR-kee-tek-cher. How cells are arranged in tissue."], ["MNI", "Montreal Neurological Institute."]] },
  { id: "averages", C: Averages, strands: () => rail("atlas"),
    say: ["MNI305 combines one scan from each of 305 people. ICBM152 does the same with 152. Colin27 is the opposite: 27 scans of a single person, so it is very sharp but shows one individual. An average is representative but blurred. A single brain is sharp but particular."] },
  { id: "two-spaces", C: TwoSpaces, strands: () => rail("atlas"),
    say: ["Talairach's atlas defined the first common coordinate system, and the first DCM paper reported its regions in it.", "MNI templates are larger and tilted slightly nose down. Lancaster and colleagues found differences above one centimetre in some areas at the front of the brain. For a region a few millimetres wide, that is the difference between hitting and missing it."],
    terms: [["Coordinate", "Three distances in millimetres from an origin: left to right, back to front, bottom to top."]] },
  { id: "pieces", C: Pieces, strands: () => rail("atlas"),
    say: ["These six atlases divide the brain into anywhere from 68 to 360 pieces. They also cover different things. Desikan-Killiany and HCP-MMP cover only the cortex, with 34 and 180 regions in each hemisphere. AAL and Brainnetome include deep structures; Brainnetome has 210 cortical and 36 subcortical regions. None is the correct one. The choice depends on the question, and it should be made before looking at the results."],
    terms: [["Parcellation", "PAR-sell-AY-shun. Dividing the brain into regions."]] },
  { id: "deep", C: Deep, strands: () => rail("atlas"), brain: () => ({ x: 1200, y: 450, s: 620, az: Math.PI + 0.7, el: -0.45, tint: "#e2f5ee" }),
    say: ["The thalamus, the brainstem and the other deep nuclei are small and hard to see on ordinary scans. Detailed MRI atlases of them came mostly after 2006, using high field scanners or donated tissue. The brain here is tilted to show its underside. This mesh covers the cortex only, so the deep nuclei themselves are not drawn."],
    terms: [["Nucleus", "In the brain, a compact cluster of neurons."], ["Thalamus", "A deep relay structure that connects with almost all of the cortex."]] },
];
