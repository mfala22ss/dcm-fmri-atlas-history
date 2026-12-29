import { motion } from "motion/react";
import PAPERS from "../references.json";
import { rail } from "../Strands.jsx";
import { spring } from "../theme.js";
import { Head, Link } from "../ui.jsx";

const PER_PAGE = 16;
const WEB = [
  { who: "Wellcome Centre for Human Neuroimaging.", title: "SPM software page", href: "https://www.fil.ion.ucl.ac.uk/spm/software/" },
  { who: "Wellcome Centre for Human Neuroimaging.", title: "SPM12 release notes", href: "https://www.fil.ion.ucl.ac.uk/spm/software/spm12/SPM12_Release_Notes.pdf" },
  { who: "SPM developers.", title: "SPM8 release history", href: "https://github.com/spm/spm8" },
  { who: "SPM developers.", title: "SPM12 release history", href: "https://github.com/spm/spm12" },
  { who: "SPM developers.", title: "SPM manual, spectral DCM chapter", href: "https://www.fil.ion.ucl.ac.uk/spm/docs/manual/dcm_rs/dcm_rs/" },
  { who: "Montreal Neurological Institute.", title: "MNI brain atlases", href: "https://nist.mni.mcgill.ca/atlases/" },
];
const ALL = [...PAPERS.map((r) => ({ ...r, href: `https://doi.org/${r.doi}` })), ...WEB];
const PAGES = Array.from({ length: Math.ceil(ALL.length / PER_PAGE) }, (_, i) => ALL.slice(i * PER_PAGE, (i + 1) * PER_PAGE));

const Reference = ({ r }) => (
  <li>
    {r.who} {r.year && `(${r.year}). `}<b>{r.title}.</b> {r.where && `${r.where}. `}<Link href={r.href} />
  </li>
);

function References({ step }) {
  return (
    <>
      <Head title={`References, ${step + 1} of ${PAGES.length}`} width={1300} />
      <motion.ol key={step} className="refs abs" initial={{ x: 40 }} animate={{ x: 0 }} transition={spring}>
        {PAGES[step].map((r) => <Reference key={r.href} r={r} />)}
      </motion.ol>
    </>
  );
}

const SAY = "Every source cited on the slides, in alphabetical order. The web pages come last. Each link opens the paper or page.";
export const REFERENCES = [{ id: "references", C: References, strands: () => rail(), say: PAGES.map(() => SAY) }];
