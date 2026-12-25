// Opens every review route at phone and desktop width and prints what each one showed.
//   node preview/check-routes.mjs                      serves ../dist at a sub-path on this machine and checks it
//   node preview/check-routes.mjs https://address/     checks a published copy
// Options: --out DIR writes routes.json and first-screen screenshots there.
// Needs Playwright with Chromium. Set IMD_PLAYWRIGHT to its index.mjs when it is not importable from here.
// It connects no wallet, signs nothing and fills in nothing.
import { createServer } from "node:http";
import { readFile, mkdir, writeFile } from "node:fs/promises";
import { dirname, extname, join, normalize, sep } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const DIST = join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
const ROUTES = ["#/", "#/sports/NHL", "#/picks", "#/request", "#/mine", "#/record", "#/how", "#/recovered/2ca87b37-1f36-4fad-a9c5-abc236b42cdf"];
const SIZES = [{ width: 390, height: 844 }, { width: 1440, height: 900 }];
const args = process.argv.slice(2);
const outAt = args.indexOf("--out");
const out = outAt >= 0 ? args.splice(outAt, 2)[1] : undefined;

const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".webp": "image/webp", ".jpg": "image/jpeg", ".woff2": "font/woff2", ".txt": "text/plain; charset=utf-8", ".md": "text/plain; charset=utf-8" };
async function serveDist() {
  const base = "/ipfs/review-preview/";
  const server = createServer(async (req, res) => {
    const path = decodeURIComponent(new URL(req.url, "http://x").pathname);
    const file = normalize(join(DIST, path.slice(base.length) || "index.html"));
    try {
      if (!path.startsWith(base) || !file.startsWith(DIST + sep)) throw 0;
      const body = await readFile(file);
      res.writeHead(200, { "content-type": TYPES[extname(file)] ?? "application/octet-stream" }).end(body);
    } catch { res.writeHead(404).end("not found"); }
  });
  await new Promise((done) => server.listen(0, "127.0.0.1", done));
  return { url: `http://127.0.0.1:${server.address().port}${base}`, close: () => server.close() };
}

const { chromium } = await import(process.env.IMD_PLAYWRIGHT ? pathToFileURL(process.env.IMD_PLAYWRIGHT).href : "playwright");
const local = args[0] ? undefined : await serveDist();
const site = args[0] ? args[0].replace(/(index\.html)?(#.*)?$/, "").replace(/\/?$/, "/") : local.url;
const proxy = process.env.HTTPS_PROXY || process.env.https_proxy;
const at = proxy && new URL(proxy);
const browser = await chromium.launch(at ? { proxy: { server: at.origin, username: decodeURIComponent(at.username), password: decodeURIComponent(at.password), bypass: "127.0.0.1" } } : {});
if (out) await mkdir(out, { recursive: true });

async function check(route, viewport) {
  const page = await browser.newPage({ viewport });
  const scriptErrors = [], missing = [], outside = {};
  page.on("pageerror", (e) => scriptErrors.push(e.message));
  page.on("response", (r) => { if (r.url().startsWith(site) && r.status() >= 400) missing.push(`${r.status()} ${r.url().slice(site.length)}`); });
  const other = (url, what) => { if (/^https?:/.test(url) && !url.startsWith(site)) { const u = new URL(url), k = `${u.host.startsWith("127.") ? u.pathname.split("/").slice(0, 3).join("/") : u.host} ${what}`; outside[k] = (outside[k] ?? 0) + 1; } };
  page.on("requestfailed", (r) => other(r.url(), r.failure()?.errorText ?? "failed"));
  page.on("response", (r) => other(r.url(), r.status()));
  await page.goto(site + route, { waitUntil: "load" });
  await page.waitForSelector("#main", { timeout: 20_000 });
  await page.waitForTimeout(12_000); // the app's schedule requests give up on their own timers
  const seen = await page.evaluate(() => {
    const text = (n) => (n?.innerText ?? "").replace(/\s+/g, " ").trim();
    const shown = (n) => n.getClientRects().length > 0;
    const main = document.querySelector("#main");
    const css = [...document.querySelectorAll('link[rel="stylesheet"]')].filter((l) => l.sheet).map((l) => l.getAttribute("href"));
    return {
      page: main.dataset.page, title: document.title,
      headings: [...main.querySelectorAll("h1,h2")].filter(shown).map(text).filter(Boolean).slice(0, 6),
      firstScreenActions: [...main.querySelectorAll(".btn,.primary")].filter((n) => shown(n) && n.getBoundingClientRect().top < innerHeight).map(text).filter(Boolean).slice(0, 5),
      unavailable: [...new Set([...main.querySelectorAll(".note,[role=alert],[role=status],.empty,.skel,h2,h3")].filter(shown).map(text).filter((s) => /unavailable|could not|cannot be|not be loaded|failed/i.test(s)))].map((s) => s.slice(0, 220)),
      loadedStyles: css, ink: getComputedStyle(document.documentElement).getPropertyValue("--rd-ink").trim(),
      headingFont: getComputedStyle(main.querySelector("h1,h2") ?? main).fontFamily.split(",")[0], archivoLoaded: document.fonts.check('700 28px "Archivo"'),
      overflowPx: document.documentElement.scrollWidth - innerWidth, chars: text(main).length, start: text(main).slice(0, 260),
    };
  });
  if (out) await page.screenshot({ path: join(out, `${route.replace(/[^\w]+/g, "-").replace(/^-|-$/g, "") || "home"}-${viewport.width}.png`) });
  await page.close();
  return { route, width: viewport.width, ...seen, scriptErrors, missing: [...new Set(missing)], outside };
}

const results = (await Promise.all(SIZES.map(async (size) => {
  const rows = [];
  for (let i = 0; i < ROUTES.length; i += 4) rows.push(...await Promise.all(ROUTES.slice(i, i + 4).map((route) => check(route, size))));
  return rows;
}))).flat();
const page = await browser.newPage();
const files = {};
for (const name of ["photo-credits.html", "preview-commit.txt"]) {
  const r = await page.goto(site + name);
  files[name] = { status: r.status(), text: (await page.locator("body").innerText()).trim().slice(0, 120) };
}
await browser.close(); local?.close();
const report = { site: local ? "dist/ served on this machine under /ipfs/review-preview/" : site, checked: new Date().toISOString(), files, results };
if (out) await writeFile(join(out, "routes.json"), JSON.stringify(report, null, 2) + "\n");
console.log(JSON.stringify(report, null, 2));
const ok = files["photo-credits.html"].status === 200 && files["preview-commit.txt"].status === 200
  && results.every((r) => r.headings.length && r.chars > 30 && r.ink && r.loadedStyles.length && r.overflowPx <= 0 && !r.scriptErrors.length);
process.exit(ok ? 0 : 1);
