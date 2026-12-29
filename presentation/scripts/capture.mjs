// Opens the built file offline, visits every step of every slide, and saves pictures.
// Usage: node scripts/capture.mjs <output folder> [first slide] [last slide] [--live]
import { mkdirSync } from "node:fs";
import { pathToFileURL } from "node:url";
import puppeteer from "puppeteer-core";

const [out, first = "1", last = "99"] = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const live = process.argv.includes("--live");
mkdirSync(out, { recursive: true });
const browser = await puppeteer.launch({ executablePath: process.env.CHROME_PATH || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", headless: "new", args: ["--use-gl=angle", "--enable-webgl", "--ignore-gpu-blocklist", "--no-first-run"], defaultViewport: { width: 1600, height: 900 } });
const page = await browser.newPage();
await page.setOfflineMode(true);
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
if (!live) await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
const url = pathToFileURL("dist/index.html").href;
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
await page.goto(`${url}#${first}.1`);
await wait(1500);
for (let guard = 0; guard < 200; guard += 1) {
  const [i, s] = (await page.evaluate(() => location.hash.slice(1))).split(".").map(Number);
  if (i > Number(last)) break;
  await wait(live ? 2600 : 550);
  await page.screenshot({ path: `${out}/${String(i).padStart(2, "0")}-${s}.png` });
  await page.keyboard.press("ArrowRight");
  await wait(60);
  if ((await page.evaluate(() => location.hash.slice(1))) === `${i}.${s}`) break;
}
await browser.close();
if (errors.length) { console.error([...new Set(errors)].join("\n")); process.exit(1); }
console.log("no page errors");
