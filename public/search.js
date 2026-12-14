/* "Frag Nestmeister" – instant client-side search with inline answers. */
(function () {
  const lang = document.documentElement.lang === "en" ? "en" : "de";
  const L = (de, en) => (lang === "de" ? de : en);
  const TYPE = {
    f: ["message-circle-question", L("Antwort", "Answer")], a: ["book-open", L("Ratgeber", "Guide")], s: ["§", L("Abschnitt", "Section")],
    k: ["circle-check", L("Kurz erklärt", "Key point")], c: ["calculator", L("Rechner", "Calculator")], m: ["calendar-days", L("Saison-Tipp", "Seasonal tip")],
  };
  const BOOST = { f: 1.25, a: 1.3, c: 1.2, s: 1, k: 0.9, m: 0.85 };
  const SUGGEST = L(
    ["Balkonkraftwerk anmelden", "Schimmel Silikon", "Wallbox 11 oder 22 kW", "Heizkosten sparen", "Hochbeet befüllen", "Laminat Dehnungsfuge"],
    ["register balcony solar", "mould sealant", "wallbox 11 or 22 kW", "save heating costs", "fill raised bed", "laminate expansion gap"]
  );
  const STOP = new Set(L(
    "der die das ein eine einen und oder ich mein meine mit im in am an auf für fuer zu von wie was ist sind kann darf muss wird werden bei den dem des es sich nicht",
    "the a an and or i my with in on at for to of how what is are can do does must be it not"
  ).split(" "));
  const norm = (s) => s.toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/ß/g, "ss").replace(/[^a-z0-9 ]+/g, " ").replace(/\\b\\d+\\.? /g, "");
  const toks = (s) => norm(s).split(/\s+/).filter((w) => w.length > 1 && !STOP.has(w));
  let index = null;

  async function load() {
    if (index) return index;
    const data = await fetch(`/${lang}/search.json`).then((r) => r.json());
    index = data.map((d) => ({ ...d, _t: norm(d.title), _x: norm(d.text) }));
    return index;
  }
  function search(q) {
    const qs = toks(q);
    if (!qs.length) return [];
    const out = [];
    for (const d of index) {
      let s = 0, hit = 0;
      for (const w of qs) {
        const stem = w.length > 5 ? w.slice(0, w.length - 2) : w; // crude stemming (Anmeldung/anmelden)
        let ws = 0;
        if (d._t.includes(w)) ws = 3; else if (d._t.includes(stem)) ws = 2.2;
        if (d._x.includes(w)) ws += 1; else if (d._x.includes(stem)) ws += 0.6;
        if (ws) hit++;
        s += ws;
      }
      if (!hit) continue;
      s = s * (hit / qs.length) * (hit / qs.length) * BOOST[d.t];
      out.push([s, d]);
    }
    out.sort((a, b) => b[0] - a[0]);
    const seen = new Set(), res = [];
    for (const [, d] of out) { const k = d.t + d.title; if (seen.has(k)) continue; seen.add(k); res.push(d); if (res.length >= 8) break; }
    return res;
  }
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const mark = (s, q) => {
    let h = esc(s);
    for (const w of toks(q)) {
      const stem = w.length > 5 ? w.slice(0, -2) : w;
      h = h.replace(new RegExp(`(${stem.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}[a-zäöüß]*)`, "gi"), "<mark>$1</mark>");
    }
    return h;
  };

  // UI
  const dlg = document.createElement("div");
  dlg.className = "sx"; dlg.hidden = true;
  dlg.innerHTML = `
    <div class="sx-back"></div>
    <div class="sx-box" role="dialog" aria-modal="true" aria-label="${L("Suche", "Search")}">
      <div class="sx-bar"><span>${NMI("search")}</span><input type="search" placeholder="${L("Frag Nestmeister… z. B. „Darf ich ein Balkonkraftwerk anmelden?“", "Ask Nestmeister… e.g. “Do I need to register balcony solar?”")}" autocomplete="off" aria-label="${L("Suchbegriff", "Search")}"><kbd>Esc</kbd></div>
      <div class="sx-res" aria-live="polite"></div>
    </div>`;
  document.body.appendChild(dlg);
  const input = dlg.querySelector("input"), res = dlg.querySelector(".sx-res");
  let sel = 0, cur = [];

  const empty = () => {
    res.innerHTML = `<p class="sx-hint">${L("Beliebte Fragen", "Popular searches")}</p><div class="sx-chips">${SUGGEST.map((s) => `<button type="button">${s}</button>`).join("")}</div>`;
    res.querySelectorAll(".sx-chips button").forEach((b) => (b.onclick = () => { input.value = b.textContent; run(); input.focus(); }));
  };
  const draw = (q) => {
    if (!cur.length) {
      res.innerHTML = `<p class="sx-hint">${L("Keine Treffer – versuchen Sie ein anderes Wort, z. B. „Strom“, „Garten“ oder „Wallbox“.", "No results – try another word, e.g. “power”, “garden” or “wallbox”.")}</p>`;
      return;
    }
    res.innerHTML = cur.map((d, i) => {
      const [ico, lab] = TYPE[d.t];
      const answer = d.t === "f" || d.t === "m" || d.t === "c";
      return `<a class="sx-item${i === sel ? " on" : ""}${d.t === "f" && i === 0 ? " top" : ""}" href="${d.url}">
        <span class="sx-ico">${ico.length > 2 ? NMI(ico) : ico}</span>
        <span class="sx-body"><span class="sx-meta">${lab}${d.cat ? " · " + esc(d.cat) : ""}</span><b>${mark(d.title, q)}</b>${answer || i === 0 ? `<span class="sx-text">${mark(d.text, q)}</span>` : ""}</span>
      </a>`;
    }).join("");
  };
  const run = async () => {
    await load();
    const q = input.value.trim();
    sel = 0;
    if (!q) return empty();
    cur = search(q);
    draw(q);
  };
  const open = async () => {
    dlg.hidden = false; document.documentElement.style.overflow = "hidden";
    input.focus(); input.select(); await load(); input.value ? run() : empty();
  };
  const close = () => { dlg.hidden = true; document.documentElement.style.overflow = ""; };

  input.addEventListener("input", run);
  input.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault(); if (!cur.length) return;
      sel = (sel + (e.key === "ArrowDown" ? 1 : cur.length - 1)) % cur.length; draw(input.value);
      res.querySelector(".sx-item.on")?.scrollIntoView({ block: "nearest" });
    } else if (e.key === "Enter" && cur[sel]) { location.href = cur[sel].url; close(); }
  });
  dlg.querySelector(".sx-back").onclick = close;
  res.addEventListener("click", (e) => { if (e.target.closest("a")) close(); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !dlg.hidden) close();
    const typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName || "");
    if ((e.key === "/" && !typing) || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k")) { e.preventDefault(); open(); }
  });
  document.querySelectorAll("[data-search]").forEach((b) => b.addEventListener("click", open));
  if (new URLSearchParams(location.search).has("q")) { input.value = new URLSearchParams(location.search).get("q"); open(); }
})();
