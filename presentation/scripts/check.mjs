// Runs before every build: stops it on banned characters. Citation keys are checked in the browser, where an
// unverified key throws, and scripts/capture.mjs opens every slide to prove none does.
import { readdirSync, readFileSync, statSync } from "node:fs";
const BANNED = { "\u2014": "em dash", "\u2013": "en dash", "\u00b7": "middle dot" };
const walk = (d) => readdirSync(d).flatMap((f) => (statSync(`${d}/${f}`).isDirectory() ? walk(`${d}/${f}`) : [`${d}/${f}`]));
let bad = 0;
for (const f of walk("src").filter((n) => /\.(jsx?|css|json)$/.test(n))) {
  const text = readFileSync(f, "utf8");
  for (const [ch, name] of Object.entries(BANNED)) if (text.includes(ch)) { console.error(`${f}: contains an ${name}`); bad += 1; }
}
if (bad) process.exit(1);
console.log("check passed");
