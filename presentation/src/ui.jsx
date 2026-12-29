import { motion } from "motion/react";
import { animated, useSpring } from "@react-spring/web";
import CITES from "./cites.json";
import { spring } from "./theme.js";

const LOCAL_SOURCES = { "[L1]": "SPM25 version file", "[L3]": "SPM source headers", "[L4]": "SPM manual", "[L6]": "Friston et al., 2003, full text", "[W1]": "SPM software page", "[W3]": "MNI atlas page", "[W5]": "SPM12 release notes", "[W6]": "SPM release history" };

export const REPO = "https://github.com/mfala22ss/dcm-fmri-atlas-history";

/** A link that opens without moving to the next slide. Shows the address unless given other text. */
export function Link({ href, children }) {
  return <a href={href} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()}>{children ?? href.replace("https://", "")}</a>;
}

export function Cites({ keys, color }) {
  const names = keys.map((k) => {
    const name = LOCAL_SOURCES[k] ?? CITES[k];
    if (!name) throw new Error(`Unverified citation key: ${k}`);
    return name;
  });
  return <p className="cite" style={{ color }}>{[...new Set(names)].join("; ")}</p>;
}

export function Head({ title, lead, width = 1180, leadWidth = 1000, color }) {
  return (
    <div className="head">
      <motion.h2 style={{ width, color }} initial={{ x: -46 }} animate={{ x: 0 }} transition={spring}>{title}</motion.h2>
      {lead && <motion.p className="lead" style={{ width: leadWidth, marginTop: 16 }} initial={{ x: -28 }} animate={{ x: 0 }} transition={{ ...spring, delay: 0.05 }}>{lead}</motion.p>}
    </div>
  );
}

/** Appears when `on` turns true, travelling a short way along `from`. */
export function Show({ on = true, from = [0, 26], delay = 0, style, className = "abs", children }) {
  return (
    <motion.div className={className} style={style} aria-hidden={!on} initial={{ opacity: 0, x: from[0], y: from[1] }}
      animate={{ opacity: on ? 1 : 0, x: on ? 0 : from[0], y: on ? 0 : from[1] }} transition={{ ...spring, delay: on ? delay : 0 }}>{children}</motion.div>
  );
}

/** A figure that rolls to its new value when the step changes. It first renders at the true value. */
export function Roll({ value, className = "num", style }) {
  const { n } = useSpring({ n: value, config: { tension: 70, friction: 22 } });
  return <animated.span className={className} style={style}>{n.to((v) => Math.round(v).toLocaleString("en-GB"))}</animated.span>;
}

/** Exactly `count` dots, dropped in as a wave. */
export function Dots({ count, cols, size, gap, color, delay = 0, highlight = 0, highlightColor }) {
  const rows = Math.ceil(count / cols);
  const pitch = size + gap;
  return (
    <svg width={cols * pitch} height={rows * pitch} style={{ overflow: "visible", display: "block" }}>
      {Array.from({ length: count }, (_, i) => (
        <motion.circle key={i} cx={(i % cols) * pitch + size / 2} cy={Math.floor(i / cols) * pitch + size / 2} fill={i < highlight ? highlightColor : color}
          initial={{ r: 0 }} animate={{ r: size / 2 }} transition={{ type: "spring", stiffness: 260, damping: 17, delay: delay + Math.min(0.9, (i % cols) * 0.012 + Math.floor(i / cols) * 0.02) }} />
      ))}
    </svg>
  );
}
