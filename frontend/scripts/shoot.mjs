import puppeteer from "puppeteer";
import { mkdirSync } from "node:fs";

const BASE = "http://localhost:3000";
const OUT = new URL("../.ui-shots/", import.meta.url).pathname;
mkdirSync(OUT, { recursive: true });

const DEVICES = [
  { id: "se", w: 375, h: 667, dpr: 2, mobile: true },
  { id: "ip13", w: 390, h: 844, dpr: 3, mobile: true },
  { id: "plus", w: 428, h: 926, dpr: 3, mobile: true },
  { id: "promax", w: 430, h: 932, dpr: 3, mobile: true },
  { id: "desktop", w: 1280, h: 900, dpr: 2, mobile: false },
];

// page key -> { path, devices }
const PAGES = [
  { key: "home", path: "/sh", devices: ["se", "ip13", "plus", "promax", "desktop"] },
  { key: "landing", path: "/", devices: ["se", "promax", "desktop"] },
  { key: "detail", path: "/sh/exams/ai-trainer", devices: ["se", "promax", "desktop"] },
  { key: "policy", path: "/sh/policy", devices: ["promax", "desktop"] },
  { key: "calc", path: "/sh/tools/subsidy-calculator", devices: ["promax", "desktop"] },
  { key: "login", path: "/login", devices: ["promax"] },
];

const browser = await puppeteer.launch({ headless: "new", args: ["--no-sandbox"] });

for (const p of PAGES) {
  for (const dId of p.devices) {
    const d = DEVICES.find((x) => x.id === dId);
    const page = await browser.newPage();
    await page.setViewport({
      width: d.w,
      height: d.h,
      deviceScaleFactor: d.dpr,
      isMobile: d.mobile,
      hasTouch: d.mobile,
    });
    await page.goto(BASE + p.path, { waitUntil: "networkidle0", timeout: 60000 });
    await new Promise((r) => setTimeout(r, 400));
    const file = `${OUT}${p.key}-${d.id}.png`;
    await page.screenshot({ path: file, fullPage: true });
    console.log("shot", file);
    await page.close();
  }
}

await browser.close();
console.log("done");
