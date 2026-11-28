// Downloads the images, fonts, and SVGs used by the guglieri.com clone.
// Usage: node scripts/download-guglieri-assets.mjs
// Reads DOM evidence from docs/research/guglieri/raw/*.json and writes
// public/sites/guglieri/** plus docs/research/guglieri/asset-map.json.
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const rawDir = path.join(root, "docs/research/guglieri/raw");
const outDir = path.join(root, "public/sites/guglieri");
fs.mkdirSync(path.join(outDir, "images"), { recursive: true });
fs.mkdirSync(path.join(outDir, "fonts"), { recursive: true });
fs.mkdirSync(path.join(outDir, "svg"), { recursive: true });

function readRaw(name) {
  let raw = fs.readFileSync(path.join(rawDir, name), "utf8");
  raw = raw.slice(raw.indexOf("{"), raw.lastIndexOf("}") + 1);
  return vm.runInNewContext("(" + raw + ")", {}, { timeout: 2000 });
}

const EXT = {
  "image/webp": "webp",
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/avif": "avif",
  "image/svg+xml": "svg",
  "font/woff2": "woff2",
};

async function download(url, destNoExt, expectFont = false) {
  const res = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0 asset-fetch" } });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  const type = (res.headers.get("content-type") || "").split(";")[0].trim();
  const ext = EXT[type] || (expectFont ? "woff2" : null);
  if (!ext) throw new Error(`Unexpected content-type ${type} for ${url}`);
  const buf = Buffer.from(await res.arrayBuffer());
  const file = `${destNoExt}.${ext}`;
  fs.writeFileSync(file, buf);
  return { file, type, bytes: buf.length };
}

// ---------- images ----------
const pages = ["work", "work_tadpole", "work_composer", "work_opalcamera", "about"];
const images = new Map(); // id -> {url, maxDisplayW}
for (const p of pages) {
  const d = readRaw(`${p}.json`);
  for (const it of d.items) {
    if (it.t !== "IMG" || !it.src?.includes("framerusercontent.com/images/")) continue;
    const u = new URL(it.src);
    const id = u.pathname.split("/").pop().split(".")[0];
    const prev = images.get(id);
    if (!prev || prev.maxDisplayW < it.w) images.set(id, { url: it.src, maxDisplayW: it.w, ext: u.pathname.split(".").pop() });
  }
}
// The "idea" overlay on /work is rendered by Framer inside the heading and always captured above.

const manifest = { images: {}, fonts: {}, svg: {} };
const queue = [...images.entries()];
let done = 0;
async function worker() {
  while (queue.length) {
    const [id, info] = queue.shift();
    const u = new URL(info.url);
    const ow = Number(u.searchParams.get("width")) || 0;
    const oh = Number(u.searchParams.get("height")) || 0;
    const target = info.maxDisplayW >= 900 ? 2560 : info.maxDisplayW >= 300 ? 1600 : 1024;
    const clean = new URL(u.origin + u.pathname);
    if (info.ext !== "svg" && ow > target) clean.searchParams.set("scale-down-to", String(target));
    try {
      const r = await download(clean.toString(), path.join(outDir, "images", id));
      manifest.images[id] = {
        src: "/" + path.relative(path.join(root, "public"), r.file),
        source: clean.toString(),
        width: ow,
        height: oh,
        type: r.type,
        bytes: r.bytes,
      };
    } catch (e) {
      console.error("FAIL", id, e.message);
    }
    done++;
  }
}
await Promise.all(Array.from({ length: 8 }, worker));
console.log(`images: ${done}/${images.size}`);

// ---------- fonts ----------
const fonts = {
  "raveo-variable": "https://framerusercontent.com/assets/JEdA86oNqHX1i1CLD92Q7jTxV8.woff2",
  "inter-display-latin": "https://framerusercontent.com/assets/bHYNJqzTyl2lqvmMiRRS6Y16Es.woff2",
};
for (const [name, url] of Object.entries(fonts)) {
  const r = await download(url, path.join(outDir, "fonts", name), true);
  manifest.fonts[name] = { src: "/" + path.relative(path.join(root, "public"), r.file), source: url, bytes: r.bytes };
}

// ---------- svgs (about page) ----------
const svgs = readRaw("about_svgs.json");
svgs.icons.forEach((ic, i) => {
  const data = decodeURIComponent(ic.url.replace(/^data:image\/svg\+xml,?/, "").replace(/^;utf8,/, ""));
  const file = path.join(outDir, "svg", `company-${i}.svg`);
  fs.writeFileSync(file, data);
  manifest.svg[`company-${i}`] = { src: "/" + path.relative(path.join(root, "public"), file), y: ic.y };
});
svgs.logos.forEach((l, i) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${l.vb}">${l.inner}</svg>`;
  const file = path.join(outDir, "svg", `logo-${String(i).padStart(2, "0")}.svg`);
  fs.writeFileSync(file, svg);
  manifest.svg[`logo-${i}`] = { src: "/" + path.relative(path.join(root, "public"), file), name: l.name, w: l.w, h: l.h };
});

fs.writeFileSync(path.join(root, "docs/research/guglieri/asset-map.json"), JSON.stringify(manifest, null, 2));
console.log("fonts", Object.keys(manifest.fonts).length, "svg", Object.keys(manifest.svg).length);
