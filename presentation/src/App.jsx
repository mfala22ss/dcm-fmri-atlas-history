import { useCallback, useEffect, useLayoutEffect, useMemo, useState } from "react";
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from "motion/react";
import { Globals } from "@react-spring/web";
import Brain from "./Brain.jsx";
import Strands from "./Strands.jsx";
import { PAPER, STAGE, STRANDS } from "./theme.js";

const ALL = new URLSearchParams(window.location.search).has("all"); // every slide at its last step, no motion
const OFF = { x: 1900, y: 450, s: 300, az: 0, el: 0, o: 0 };
const NEXT = ["ArrowRight", "ArrowDown", " ", "PageDown"], BACK = ["ArrowLeft", "ArrowUp", "PageUp", "Backspace"];

function useScale() {
  const [scale, set] = useState(1);
  useLayoutEffect(() => {
    const fit = () => set(Math.min(window.innerWidth / STAGE.w, window.innerHeight / STAGE.h));
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);
  return scale;
}

function usePosition(slides) {
  const read = useCallback(() => {
    const [, a = 1, b = 1] = window.location.hash.match(/^#(\d+)(?:\.(\d+))?/) ?? [];
    const i = Math.min(Math.max(Number(a) - 1, 0), slides.length - 1);
    return { i, s: Math.min(Math.max(Number(b) - 1, 0), slides[i].say.length - 1) };
  }, [slides]);
  const [pos, set] = useState(read);
  useEffect(() => { window.history.replaceState(null, "", `${window.location.search}#${pos.i + 1}.${pos.s + 1}`); }, [pos]);
  useEffect(() => {
    const on = () => set(read());
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, [read]);
  const go = useCallback((d) => set(({ i, s }) => {
    if (d > 0) {
      if (!ALL && s < slides[i].say.length - 1) return { i, s: s + 1 };
      return i < slides.length - 1 ? { i: i + 1, s: 0 } : { i, s };
    }
    if (!ALL && s > 0) return { i, s: s - 1 };
    return i > 0 ? { i: i - 1, s: ALL ? 0 : slides[i - 1].say.length - 1 } : { i, s };
  }), [slides]);
  return [pos, go, set];
}

function Notes({ slide, step }) {
  return (
    <motion.aside className="notes" onClick={(e) => e.stopPropagation()} initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }} transition={{ type: "spring", stiffness: 170, damping: 25 }}>
      <div><h4>What to say, step {step + 1} of {slide.say.length}</h4><p>{slide.say[step]}</p></div>
      {slide.terms && <dl>{slide.terms.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>}
    </motion.aside>
  );
}

export default function App({ slides }) {
  const still = Boolean(useReducedMotion()) || ALL;
  const scale = useScale();
  const [{ i, s }, go, set] = usePosition(slides);
  const [notes, setNotes] = useState(false);
  Globals.assign({ skipAnimation: still });
  useEffect(() => {
    const key = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.target.closest?.("button") && [" ", "Enter"].includes(e.key)) return;
      if (NEXT.includes(e.key)) { e.preventDefault(); go(1); }
      if (BACK.includes(e.key)) { e.preventDefault(); go(-1); }
      if (e.key === "Home") set({ i: 0, s: 0 });
      if (e.key === "End") set({ i: slides.length - 1, s: 0 });
      if (e.key.toLowerCase() === "f") document.documentElement.requestFullscreen?.();
      if (e.key.toLowerCase() === "n") setNotes((v) => !v);
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [go, set, slides.length]);

  const slide = slides[i];
  const step = ALL ? slide.say.length - 1 : s;
  const ground = slide.ground ? STRANDS[slide.ground] : null;
  const brain = useMemo(() => ({ ...OFF, ...(slide.brain ? { o: 1, ...slide.brain(step) } : {}), key: slide.id }), [slide, step]);
  const layout = useMemo(() => slide.strands(step), [slide, step]);
  const fg = ground?.on ?? "#14183d";
  const stop = (f) => (e) => { e.stopPropagation(); f(); };
  const { C } = slide;
  return (
    <MotionConfig reducedMotion={still ? "always" : "never"} transition={still ? { duration: 0 } : undefined}>
      <div className="viewport" style={{ background: ground?.ground ?? PAPER, transitionDuration: still ? "0s" : undefined }}>
        <div className="stage" style={{ transform: `scale(${scale}) translate(-50%, -50%)`, color: fg }}
          onClick={(e) => go((e.clientX - e.currentTarget.getBoundingClientRect().left) / scale > STAGE.w * 0.25 ? 1 : -1)}>
          <Strands layout={layout} still={still} />
          <Brain cfg={brain} still={still} />
          <AnimatePresence initial={false}>
            <motion.section key={slide.id} className="slide" aria-label={slide.id} initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { duration: still ? 0 : 0.35, delay: still ? 0 : 0.18 } }} exit={{ opacity: 0, transition: { duration: still ? 0 : 0.16 } }}>
              <C step={step} />
            </motion.section>
          </AnimatePresence>
          <nav className="foot" aria-label="Slides">
            <button type="button" aria-label="Previous" onClick={stop(() => go(-1))}><svg width="18" height="18" viewBox="0 0 18 18"><path d="M12 2 5 9l7 7" fill="none" stroke="currentColor" strokeWidth="3" /></svg></button>
            <span className="count">{i + 1} of {slides.length}</span>
            <button type="button" aria-label="Next" onClick={stop(() => go(1))}><svg width="18" height="18" viewBox="0 0 18 18"><path d="m6 2 7 7-7 7" fill="none" stroke="currentColor" strokeWidth="3" /></svg></button>
          </nav>
          <AnimatePresence>{notes && <Notes slide={slide} step={step} />}</AnimatePresence>
        </div>
      </div>
    </MotionConfig>
  );
}
