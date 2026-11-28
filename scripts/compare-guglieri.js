/* eslint-disable @typescript-eslint/no-unused-expressions -- evaluated by Playwright as a bare function */
// Playwright snippet (run via the Playwright MCP `browser_run_code` with `filename`).
// Measures text anchors on the source and the local clone at the same viewport and
// prints "source → local" boxes (x,y,w,h in page coordinates). Dev server: localhost:3100.
async (page) => {
  const anchors = {
    work: ["lead", "idea", "product.", "Case studies", "Opal Composer", "Personal projects", "Confetti App", "Recent work", "Lonely Planet App", "Reach out to connect", "Twitter", "Talks."],
    "work/tadpole": ["Opal Tadpole", "2023", "Lifestyle Photoshoot", "Homepage release", "Checkout experience", "Teaser", "Behind the Scenes", "Reach out to connect", "Composer"],
    about: ["designer,", "San Francisco,", "Work Experience", "Work&Co", "Opal Camera Inc.", "Selected projects", "Huge Inc.", "B-Reel", "The early beginnings.", "Reach out to connect"],
  };
  const measure = (list) =>
    page.evaluate((list) => {
      const out = {};
      for (const t of list) {
        const els = [...document.querySelectorAll("body *")].filter(
          (e) => [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim() === t) && e.getBoundingClientRect().width > 0,
        );
        const e = els[0];
        if (!e) { out[t] = "-"; continue; }
        const b = e.getBoundingClientRect();
        out[t] = [Math.round(b.x), Math.round(b.y + scrollY)].join(",");
      }
      out.__h = document.documentElement.scrollHeight;
      out.__sw = document.documentElement.scrollWidth;
      return out;
    }, list);
  const res = [];
  for (const w of [1440, 1000, 390]) {
    for (const [p, list] of Object.entries(anchors)) {
      await page.setViewportSize({ width: w, height: 900 });
      const r = {};
      for (const [k, base] of [["src", "https://guglieri.com/"], ["loc", "http://localhost:3100/"]]) {
        await page.goto(base + p, { waitUntil: "networkidle" });
        for (let i = 0; i < 30; i++) { await page.mouse.wheel(0, 800); await page.waitForTimeout(40); }
        await page.waitForTimeout(400);
        await page.evaluate(() => scrollTo(0, 0));
        await page.waitForTimeout(300);
        r[k] = await measure(list);
      }
      res.push(`== ${w} ${p}  height ${r.src.__h} → ${r.loc.__h}  scrollW ${r.loc.__sw}`);
      for (const t of list) {
        const [sx, sy] = String(r.src[t]).split(",").map(Number);
        const [lx, ly] = String(r.loc[t]).split(",").map(Number);
        const d = Number.isFinite(sy) && Number.isFinite(ly) ? ` Δx ${lx - sx} Δy ${ly - sy}` : "";
        res.push(`  ${t}: ${r.src[t]} → ${r.loc[t]}${d}`);
      }
    }
  }
  return res.join("\n");
}
