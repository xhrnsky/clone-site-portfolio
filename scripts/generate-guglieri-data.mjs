// Generates src/components/sites/guglieri/data/case-studies.generated.json from
// the DOM evidence captured in docs/research/guglieri/raw. Re-run after re-capturing.
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const rawDir = path.join(root, "docs/research/guglieri/raw");
const assets = JSON.parse(fs.readFileSync(path.join(root, "docs/research/guglieri/asset-map.json"), "utf8"));

// Only links between the rebuilt pages are kept; external and unbuilt targets become "".
const LOCAL_PAGES = { about: "/about", work: "/", tadpole: "/work/tadpole", composer: "/work/composer", opalcamera: "/work/opalcamera" };
function localHref(href) {
  const slug = (href || "").replace(/^(\.{0,2}\/)+/, "").replace(/^work\//, "").replace(/\/$/, "");
  return Object.hasOwn(LOCAL_PAGES, slug) ? LOCAL_PAGES[slug] : "";
}

/** Local page if cloned; footers pointing outside the clone (e.g. "../talks") go to the homepage (Work index). */
function nextHref(href) {
  return localHref(href) || (href ? "/" : "");
}

function readRaw(name) {
  let raw = fs.readFileSync(path.join(rawDir, name), "utf8");
  raw = raw.slice(raw.indexOf("{"), raw.lastIndexOf("}") + 1);
  return vm.runInNewContext("(" + raw + ")", {}, { timeout: 2000 });
}
const idOf = (src) => new URL(src).pathname.split("/").pop().split(".")[0];
const img = (it) => {
  const a = assets.images[idOf(it.src)];
  return { src: a.src, ratio: +(it.w / it.h).toFixed(4) };
};

function caseStudy(file) {
  const d = readRaw(file);
  const items = d.items
    .filter((x) => x.op > 0.05 && x.ff !== "sans-serif")
    .sort((a, b) => a.y - b.y || a.x - b.x);
  const seen = new Set();
  const uniq = items.filter((x) => {
    const k = `${x.t}|${x.x}|${x.y}|${x.txt ?? x.src}`;
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
  const title = uniq.find((x) => x.t === "T" && x.fs === "64px" && x.y < 300).txt;
  const year = uniq.find((x) => x.t === "T" && x.name === "year").txt;
  const imgs = uniq.filter((x) => x.t === "IMG" && x.name !== "bg");
  const heroIt = imgs[0];
  const introItems = uniq.filter((x) => x.t === "T" && x.x === 720 && x.fs === "28px");
  const intro = introItems.map((x) => x.txt);
  const gaps = introItems.slice(1).map((x, i) => x.y - (introItems[i].y + introItems[i].h));
  const introGap = gaps.length && Math.min(...gaps) >= 10 ? 20 : 0;
  const credits = uniq
    .filter((x) => x.t === "T" && x.x === 720 && (x.fs === "14px" || x.fs === "16px") && x.y > 900)
    .map((x) => x.txt);
  const creditSize = uniq.find((x) => x.t === "T" && x.x === 720 && x.fs === "16px" && x.y > 900) ? "md" : "sm";

  // Sections: label texts (12px, name Interview) and image rows below the hero.
  const body = uniq.filter(
    (x) => x.y > heroIt.y + heroIt.h && ((x.t === "IMG" && x.name !== "bg") || (x.t === "T" && x.name === "Interview")),
  );
  const sections = [];
  let cur = null;
  let lastLabelY = -1;
  for (const x of body) {
    if (x.t === "T") {
      const isTitle = x.fv.includes("700");
      if (!cur || cur.rows.length || (isTitle && Math.abs(x.y - lastLabelY) > 30)) {
        cur = { title: null, subtitle: null, subtitleRight: null, rows: [] };
        sections.push(cur);
      }
      lastLabelY = x.y;
      if (isTitle) cur.title = x.txt;
      else if (x.x > 700) cur.subtitleRight = x.txt;
      else cur.subtitle = x.txt;
      continue;
    }
    if (!cur) {
      cur = { title: null, subtitle: null, subtitleRight: null, rows: [] };
      sections.push(cur);
    }
    const row = cur.rows.find((r) => Math.abs(r.y - x.y) < 4);
    if (row) row.items.push(img(x));
    else cur.rows.push({ y: x.y, cols: 0, radius: x.rad === "8px" ? 8 : 16, items: [img(x)] });
  }
  for (const s of sections) for (const r of s.rows) { r.cols = r.items.length; delete r.y; }
  // Tablet (1000px) and phone (390px) crops measured on the source; Framer sets them per breakpoint.
  const resp = {};
  for (const line of fs.readFileSync(path.join(rawDir, "case_media_responsive.txt"), "utf8").trim().split("\n")) {
    const [key, ...pairs] = line.split(" ");
    const [, bp] = key.split("@");
    for (const pair of pairs) {
      const [id, size] = pair.split(":");
      const [w, h] = size.split("x").map(Number);
      (resp[id] ??= {})[bp === "390" ? "phoneRatio" : "tabletRatio"] = +(w / h).toFixed(4);
    }
  }
  const withResp = (it) => ({ ...it, ...resp[it.src.split("/").pop().split(".")[0]] });
  for (const s of sections) for (const r of s.rows) r.items = r.items.map(withResp);

  const bg = uniq.find((x) => x.t === "IMG" && x.name === "bg");
  // Space between the last tile and the contact block (contact has 116px top padding at desktop).
  const reach = uniq.find((x) => x.t === "T" && x.txt === "Reach out to connect");
  const lastImg = imgs[imgs.length - 1];
  const bottomGap = Math.max(0, reach.y - 116 - (lastImg.y + lastImg.h));
  const nextLabel = uniq.filter((x) => x.t === "T" && x.y > bg.y && x.fs === "64px" && !x.txt.startsWith("Next"))[0];
  return {
    title,
    year,
    hero: { ...withResp(img(heroIt)), radius: heroIt.rad === "0px" ? 0 : 16 },
    intro,
    introGap,
    credits,
    creditSize,
    sections,
    bottomGap,
    next: {
      label: nextLabel.txt,
      href: nextHref(nextLabel.href),
      image: assets.images[idOf(bg.src)].src,
      theme: nextLabel.c === "rgb(255, 255, 255)" ? "dark" : "light",
    },
  };
}

const out = {
  tadpole: caseStudy("work_tadpole.json"),
  composer: caseStudy("work_composer.json"),
  opalcamera: caseStudy("work_opalcamera.json"),
};
const dest = path.join(root, "src/components/sites/guglieri/data/case-studies.generated.json");
fs.mkdirSync(path.dirname(dest), { recursive: true });
fs.writeFileSync(dest, JSON.stringify(out, null, 2));
// ---------- /work cards ----------
function workCards() {
  const d = readRaw("work.json");
  const imgs = d.items.filter((x) => x.t === "IMG" && x.w > 200 && x.w < 600).sort((a, b) => a.y - b.y || a.x - b.x);
  const texts = d.items.filter((x) => x.t === "T" && x.fs === "12px");
  const cards = imgs.map((im) => {
    const caps = texts
      .filter((t) => Math.abs(t.x - (im.x + 8)) < 6 && t.y > im.y + im.h && t.y < im.y + im.h + 50)
      .sort((a, b) => a.y - b.y);
    const href = caps[0]?.href || im.href || "";
    return {
      group: im.w > 400 ? "case" : im.y < 1700 ? "personal" : "recent",
      title: caps[0]?.txt ?? "",
      subtitle: caps[1]?.txt ?? "",
      image: assets.images[idOf(im.src)].src,
      href: localHref(href),
    };
  });
  return cards;
}

// ---------- /about experience ----------
function aboutData() {
  const d = readRaw("about.json");
  const svgs = Object.entries(assets.svg).filter(([k]) => k.startsWith("company-")).map(([, v]) => v);
  const items = d.items.filter((x) => x.op > 0.05 && x.ff !== "sans-serif").sort((a, b) => a.y - b.y || a.x - b.x);
  const seen = new Set();
  const uniq = items.filter((x) => { const k = `${x.t}|${x.x}|${x.y}|${x.txt ?? x.src}`; if (seen.has(k)) return false; seen.add(k); return true; });
  const starts = svgs.map((s) => s.y);
  const tabletCards = Object.fromEntries(
    fs.readFileSync(path.join(rawDir, "about_tablet_cards.txt"), "utf8").split("\n")
      .filter((l) => l && !l.startsWith("#"))
      .map((l) => { const m = l.match(/^(.*) (\d+)x(\d+)$/); return [m[1], +(Number(m[2]) / Number(m[3])).toFixed(4)]; }),
  );
  const early = uniq.find((x) => x.t === "T" && x.txt === "The early beginnings.");
  const entries = starts.map((y, i) => {
    const end = starts[i + 1] ?? early.y;
    const inside = uniq.filter((x) => x.y >= y && x.y < end && x.x >= 700);
    const pick = (fn) => inside.filter((x) => x.t === "T" && fn(x));
    const cardsImgs = inside.filter((x) => x.t === "IMG");
    const cardTexts = inside.filter((x) => x.t === "T" && x.name === "Interview");
    const cards = cardsImgs.map((im) => {
      const caps = cardTexts.filter((t) => Math.abs(t.x - (im.x + 8)) < 6 && t.y > im.y + im.h && t.y < im.y + im.h + 40).sort((a, b) => a.y - b.y);
      return { title: caps[0]?.txt ?? "", subtitle: caps[1]?.txt ?? "", image: assets.images[idOf(im.src)].src, href: localHref(caps[0]?.href) };
    });
    // Row pitch of the card grid on the source (desktop); some entries use a tighter caption.
    const rowYs = [...new Set(cardsImgs.map((im) => im.y))].sort((a, b) => a - b);
    const pitch = rowYs.length > 1 ? rowYs[1] - rowYs[0] : null;
    return {
      icon: svgs[i].src,
      compact: pitch !== null && pitch < 293,
      tabletCardRatio: tabletCards[pick((x) => x.fs === "18px" && x.fv.includes("600"))[0]?.txt] ?? 1,
      years: pick((x) => x.fs === "12px" && x.fv.includes("700") && x.x > 1200)[0]?.txt,
      company: pick((x) => x.fs === "18px" && x.fv.includes("600"))[0]?.txt,
      role: pick((x) => x.fs === "12px" && x.fv.includes("500") && x.c === "rgb(17, 17, 17)" && x.name !== "Interview")[0]?.txt,
      body: pick((x) => x.fs === "18px" && x.fv.includes("400")).map((x) => x.txt),
      selected: pick((x) => x.txt === "Selected projects").length > 0,
      cards,
    };
  });
  const bio = uniq.filter((x) => x.t === "T" && x.fs === "28px" && x.y > 1300 && x.y < 2300).map((x) => x.txt);
  const earlyBody = uniq.filter((x) => x.t === "T" && x.fs === "18px" && x.fv.includes("400") && x.y > early.y && x.y < early.y + 200).map((x) => x.txt);
  const heroImgs = uniq.filter((x) => x.t === "IMG" && x.name === "hero").map((x) => assets.images[idOf(x.src)].src);
  const logos = Object.entries(assets.svg).filter(([k]) => k.startsWith("logo-")).map(([, v]) => v.src);
  const bg = uniq.find((x) => x.t === "IMG" && x.name === "bg");
  return { heroImgs, bio, entries, early: { title: "The early beginnings.", subtitle: "2004 - 2010.  Valencia, Spain and London Uk.", body: earlyBody }, logos, nextImage: assets.images[idOf(bg.src)].src };
}

fs.writeFileSync(path.join(path.dirname(dest), "work.generated.json"), JSON.stringify(workCards(), null, 2));
const about = aboutData();
fs.writeFileSync(path.join(path.dirname(dest), "about.generated.json"), JSON.stringify(about, null, 2));
console.log("work cards", workCards().map((c) => c.group[0] + ":" + c.title + (c.href ? "→" + c.href : "")).join(", "));
for (const e of about.entries) console.log("about", e.company, "|", e.role, "|", e.years, "| body", e.body.length, "| cards", e.cards.map((c) => c.title).join("/"));
console.log("about bio", about.bio.length, "early", about.early.body.length, "hero", about.heroImgs.length, "logos", about.logos.length);

for (const [k, v] of Object.entries(out)) {
  console.log(k, v.title, v.year, "intro", v.intro.length, "credits", v.credits.length, v.creditSize, "next", v.next.label, v.next.theme);
  for (const s of v.sections) console.log("  ", s.title, "|", s.subtitle, "|", s.subtitleRight, s.rows.map((r) => r.cols + (r.radius === 8 ? "r8" : "")).join(","));
}
