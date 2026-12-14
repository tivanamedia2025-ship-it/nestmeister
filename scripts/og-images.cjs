// Generates one social preview image per article: public/og/<lang>-<slug>.jpg
// Left: brand + category + title. Right: the article photo from assets/og-photos/<key>-og.jpg.
// Run: node scripts/og-images.cjs        (only missing images; needs playwright)
//      node scripts/og-images.cjs --all  (regenerate every image)
const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright");

const root = path.join(__dirname, "..");
const artDir = path.join(root, "src/content/articles");
const outDir = path.join(root, "public/og");
const CAT = {
  home: { de: "Wohnen & Renovieren", en: "Home & Renovation", c: "#b5562f" },
  garden: { de: "Garten & Balkon", en: "Garden & Balcony", c: "#4f7a3a" },
  energy: { de: "Energie & Solar", en: "Energy & Solar", c: "#a37a10" },
  ev: { de: "E-Auto zu Hause", en: "EV Charging at Home", c: "#2f6f88" },
};
const fm = (txt, k) => { const m = (txt.match(new RegExp(`^${k}:\\s*"?(.+?)"?\\s*$`, "m")) || [])[1]; return m && m.replace(/\\"/g, '"'); };
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

(async () => {
  const ALL = process.argv.includes("--all");
  fs.mkdirSync(outDir, { recursive: true });
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
  for (const lang of ["de", "en"]) {
    for (const f of fs.readdirSync(path.join(artDir, lang))) {
      const t = fs.readFileSync(path.join(artDir, lang, f), "utf8");
      const title = fm(t, "title"), slug = fm(t, "slug"), key = fm(t, "key"), cat = CAT[fm(t, "category")];
      const out = path.join(outDir, `${lang}-${slug}.jpg`);
      if (!ALL && fs.existsSync(out)) continue;
      const ph = path.join(root, "assets/og-photos", `${key}-og.jpg`);
      if (!fs.existsSync(ph)) { console.warn("og: no photo for", key, "- skipped"); continue; }
      const img = "data:image/jpeg;base64," + fs.readFileSync(ph).toString("base64");
      await p.setContent(`<html><body style="margin:0;width:1200px;height:630px;display:grid;grid-template-columns:600px 600px;background:#f6f2ea;font-family:Georgia,'Palatino Linotype',serif">
        <div style="padding:56px 48px 48px 64px;display:flex;flex-direction:column;justify-content:space-between">
          <div style="display:flex;align-items:center;gap:12px;font-size:30px;font-weight:700;color:#1f2420">
            <svg width="40" height="40" viewBox="0 0 32 32"><path d="M4 15 16 5l12 10v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1Z" fill="#2d3a2e"/><path d="M11 28v-7a5 5 0 0 1 10 0v7" fill="#e7b34a"/></svg>Nestmeister</div>
          <div>
            <div style="font-family:system-ui,sans-serif;font-size:20px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:${cat.c};margin-bottom:16px">${cat[lang]}</div>
            <div style="font-size:${title.length > 60 ? 46 : 54}px;font-weight:700;line-height:1.08;color:#1f2420;letter-spacing:-1px">${esc(title)}</div>
          </div>
          <div style="font-family:system-ui,sans-serif;font-size:20px;color:#5f655e">nestmeister.de</div>
        </div>
        <div style="height:630px;overflow:hidden"><img src="${img}" style="width:600px;height:630px;object-fit:cover;display:block"></div>
      </body></html>`);
      await p.screenshot({ path: out, type: "jpeg", quality: 86 });
      console.log("og:", lang, slug);
    }
  }
  await b.close();
})();
