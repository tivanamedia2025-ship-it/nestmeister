/* Nestmeister Projekt-Modus: turns step-by-step guides into a working checklist.
   Progress is kept only in this browser (localStorage), and only after the reader starts a project. */
(function () {
  var prose = document.querySelector(".prose");
  if (!prose) return;
  var de = (document.documentElement.lang || "de").slice(0, 2) === "de";
  var L = de ? {
    badge: "Projekt-Modus", title: "Machen Sie das gerade selbst?",
    text: "Nutzen Sie diese Anleitung als Arbeits-Checkliste: Schritte abhaken, Einkaufsliste mitnehmen, später weitermachen. Ihr Fortschritt bleibt nur auf diesem Gerät gespeichert.",
    steps: "Schritte", items: "Dinge zum Besorgen", pause: "Pause jederzeit",
    start: "Projekt starten", resume: "Weitermachen: Schritt", of: "von", list: "Einkaufsliste",
    now: "Jetzt dran", next: "Nächster Schritt", wake: "Display an", wakeOn: "Display bleibt an",
    close: "Projekt-Modus ausblenden", reset: "Fortschritt löschen", done: "Geschafft! Alle Schritte erledigt.",
    goOn: "Weiterlesen", copy: "Liste kopieren", copied: "Kopiert ✓", share: "Teilen", print: "Drucken",
    sheet: "Einkaufsliste", sheetNote: "Abhaken, was Sie schon haben. Die Liste bleibt auf diesem Gerät gespeichert.",
    mark: "Als erledigt markieren", unmark: "Als offen markieren", step: "Schritt", restart: "Neu starten", closeSheet: "Schließen"
  } : {
    badge: "Project mode", title: "Doing this yourself right now?",
    text: "Use this guide as a working checklist: tick off steps, take the shopping list with you and pick up where you left off. Your progress is stored only on this device.",
    steps: "steps", items: "things to get", pause: "Pause any time",
    start: "Start project", resume: "Continue: step", of: "of", list: "Shopping list",
    now: "Up next", next: "Next step", wake: "Keep screen on", wakeOn: "Screen stays on",
    close: "Hide project mode", reset: "Clear progress", done: "Done! Every step is ticked off.",
    goOn: "Read next", copy: "Copy list", copied: "Copied ✓", share: "Share", print: "Print",
    sheet: "Shopping list", sheetNote: "Tick off what you already have. The list is stored on this device.",
    mark: "Mark as done", unmark: "Mark as not done", step: "Step", restart: "Start again", closeSheet: "Close"
  };

  // ---- find sections
  var STEP_RE = de ? /schritt|anleitung|ablauf/i : /\bsteps?\b|step by step|how to remove|^removing|process/i;
  var MAT_RE = de ? /werkzeug|material|daten brauchen sie|bereitlegen/i : /tools|materials|what you need/i;
  function sectionOf(h2) {
    var out = [], n = h2.nextElementSibling;
    while (n && n.tagName !== "H2") { out.push(n); n = n.nextElementSibling; }
    return out;
  }
  var h2s = [].slice.call(prose.querySelectorAll(":scope > h2"));
  var steps = [], mats = [], stepH2 = null;
  h2s.forEach(function (h) {
    var txt = h.textContent;
    var sec = sectionOf(h);
    if (!steps.length && STEP_RE.test(txt)) {
      var h3 = sec.filter(function (e) { return e.tagName === "H3" && /^(schritt|step)\s*\d/i.test(e.textContent.trim()); });
      if (h3.length >= 3) {
        h3.forEach(function (e) { steps.push({ el: e, kind: "h3", label: e.textContent.replace(/^(schritt|step)\s*\d+\s*[:.–-]?\s*/i, "") }); });
      } else {
        var ol = sec.filter(function (e) { return e.tagName === "OL"; })[0];
        var tbl = sec.map(function (e) { return e.tagName === "TABLE" ? e : e.querySelector && e.querySelector("table"); }).filter(Boolean)[0];
        if (ol && ol.children.length >= 3) {
          [].forEach.call(ol.children, function (li) { steps.push({ el: li, kind: "li", label: (li.querySelector("strong") || li).textContent.replace(/[.:]\s*$/, "") }); });
        } else if (tbl && tbl.tBodies[0] && tbl.tBodies[0].rows.length >= 3) {
          [].forEach.call(tbl.tBodies[0].rows, function (tr) { steps.push({ el: tr, kind: "tr", label: tr.cells[0].textContent.replace(/^\d+\.\s*/, "") }); });
        }
      }
      if (steps.length) {
        stepH2 = h;
        // "**Sie brauchen:** a, b, c" / "**You'll need:** a, b and c" inside the guide -> shopping list
        sec.forEach(function (e) {
          var t = e.tagName === "P" ? e.textContent.trim() : "";
          if (/^(sie brauchen|you['’]?ll need|you need)\s*:/i.test(t)) {
            t.replace(/^[^:]+:\s*/, "").replace(/\.$/, "").split(/,\s*|\s+(?:und|and)\s+(?=[^,]*$)/).forEach(function (x) { if (x.trim()) mats.push({ el: null, label: x.trim() }); });
          }
        });
      }
    } else if (MAT_RE.test(txt)) {
      sec.forEach(function (e) {
        var lists = e.tagName === "UL" ? [e] : [].slice.call(e.querySelectorAll ? e.querySelectorAll("ul") : []);
        lists.forEach(function (ul) { [].forEach.call(ul.children, function (li) { mats.push({ el: li, label: li.textContent.trim() }); }); });
        var tables = e.tagName === "TABLE" ? [e] : [].slice.call(e.querySelectorAll ? e.querySelectorAll("table") : []);
        tables.forEach(function (t) { if (t.tBodies[0]) [].forEach.call(t.tBodies[0].rows, function (tr) {
          var c = [].map.call(tr.cells, function (td) { return td.textContent.trim(); });
          mats.push({ el: tr, label: c[0] + (c.length > 2 ? " – " + c[c.length - 1] + "×" : c[1] ? " – " + c[1] : "") });
        }); });
        // inline "**Tools:** a, b, c" paragraphs
        if (e.tagName === "P" && /^(werkzeug|tools)\s*:/i.test(e.textContent.trim()) && e.textContent.indexOf(",") > 0) {
          e.textContent.replace(/^[^:]+:\s*/, "").replace(/\.$/, "").split(/,\s*/).forEach(function (s) { mats.push({ el: null, label: s }); });
        }
      });
    }
  });
  if (steps.length < 3) return;
  mats = mats.filter(function (m) { return m.label && m.label.length < 160; });

  // ---- state
  var KEY = "nm-project:" + location.pathname;
  var st = { a: 0, s: [], m: [] };
  try { var raw = localStorage.getItem(KEY); if (raw) st = Object.assign(st, JSON.parse(raw)); } catch (e) {}
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {}
    // a started project lands on the reader's board ("Merkliste") as "in progress", or "done" when every step is ticked
    var hk = document.querySelector(".ahero[data-k]"), M = window.NMSaved;
    if (st.a && hk && M) { var k = hk.getAttribute("data-k"), v = M.get(), want = st.s.length >= steps.length ? 2 : 1;
      if (!v[k] || (v[k].s || 0) < want) { v[k] = { s: want, t: Date.now() }; try { localStorage.setItem("nm-saved", JSON.stringify(v)); } catch (e) {} M.add(k); } }
  }
  function has(arr, i) { return arr.indexOf(i) !== -1; }
  function toggle(arr, i) { var k = arr.indexOf(i); if (k === -1) arr.push(i); else arr.splice(k, 1); }
  function nextIdx() { for (var i = 0; i < steps.length; i++) if (!has(st.s, i)) return i; return -1; }

  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }

  // ---- step checkboxes
  steps.forEach(function (s, i) {
    var b = el("button", "pm-check");
    b.type = "button";
    b.setAttribute("role", "checkbox");
    b.innerHTML = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 10.5l3.2 3.2L15 7"/></svg>';
    b.addEventListener("click", function (ev) { ev.preventDefault(); toggle(st.s, i); st.a = 1; save(); render(true, i); });
    s.btn = b;
    s.el.classList.add("pm-step", "pm-" + s.kind);
    if (!s.el.id) s.el.id = "pm-step-" + (i + 1);
    var host = s.kind === "tr" ? s.el.cells[0] : s.el;
    host.insertBefore(b, host.firstChild);
    var tag = el("span", "pm-now", L.now); s.tag = tag;
    (s.kind === "tr" ? s.el.cells[0] : s.el).appendChild(tag);
  });

  // ---- project card
  var main = prose.parentNode;
  var card = el("section", "pm-card");
  card.setAttribute("aria-label", L.badge);
  card.innerHTML =
    '<div class="pm-card-t"><span class="pm-badge">' + NMI("hammer") + ' ' + L.badge + '</span><h2>' + L.title + '</h2><p>' + L.text + '</p>' +
    '<div class="pm-chips"><span>✓ ' + steps.length + " " + L.steps + "</span>" + (mats.length ? "<span>" + NMI("shopping-cart") + " " + mats.length + " " + L.items + "</span>" : "") + "<span>" + NMI("coffee") + " " + L.pause + "</span></div></div>" +
    '<div class="pm-card-a"><div class="pm-ring"><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="15.5"/><circle class="pm-ring-v" cx="18" cy="18" r="15.5"/></svg><b></b></div>' +
    '<button type="button" class="pm-go"></button>' + (mats.length ? '<button type="button" class="pm-list-b">' + NMI("shopping-cart") + ' ' + L.list + "</button>" : "") + "</div>";
  var anchor = main.querySelector(".summary") || main.querySelector(".answer");
  if (anchor) anchor.after(card); else main.insertBefore(card, prose);
  var go = card.querySelector(".pm-go");
  go.addEventListener("click", function () {
    var n = nextIdx();
    if (n === -1) { st.s = []; n = 0; }
    st.a = 1; save(); render(false);
    jump(st.s.length ? steps[n].el : stepH2);
  });
  var lb = card.querySelector(".pm-list-b"); if (lb) lb.addEventListener("click", openSheet);

  // ---- dock
  var dock = el("div", "pm-dock");
  dock.setAttribute("role", "region");
  dock.setAttribute("aria-label", L.badge);
  dock.innerHTML =
    '<div class="pm-bar">' + steps.map(function () { return "<i></i>"; }).join("") + "</div>" +
    '<div class="pm-dock-in"><span class="pm-lbl"></span>' +
    '<button type="button" class="pm-d-next">' + L.next + " ↓</button>" +
    (mats.length ? '<button type="button" class="pm-d-list">' + NMI("shopping-cart") + ' <span></span></button>' : "") +
    ("wakeLock" in navigator ? '<button type="button" class="pm-d-wake" aria-pressed="false">☀ ' + L.wake + "</button>" : "") +
    '<button type="button" class="pm-d-x" aria-label="' + L.close + '" title="' + L.close + '">✕</button></div>';
  document.body.appendChild(dock);
  dock.querySelector(".pm-d-next").addEventListener("click", function () {
    var n = nextIdx();
    if (n === -1) { var ns = document.querySelector(".next-step"); if (ns) jump(ns); else { st.s = []; save(); render(false); jump(stepH2); } return; }
    jump(steps[n].el);
  });
  var dl = dock.querySelector(".pm-d-list"); if (dl) dl.addEventListener("click", openSheet);
  dock.querySelector(".pm-d-x").addEventListener("click", function () { st.a = 0; save(); release(); render(false); });

  // wake lock (keeps the screen on while working)
  var lock = null, wb = dock.querySelector(".pm-d-wake");
  function release() { if (lock) { lock.release().catch(function () {}); lock = null; } if (wb) { wb.setAttribute("aria-pressed", "false"); wb.textContent = "☀ " + L.wake; } }
  if (wb) wb.addEventListener("click", function () {
    if (lock) return release();
    navigator.wakeLock.request("screen").then(function (l) {
      lock = l; wb.setAttribute("aria-pressed", "true"); wb.textContent = "☀ " + L.wakeOn;
      l.addEventListener("release", function () { if (lock === l) { lock = null; wb.setAttribute("aria-pressed", "false"); wb.textContent = "☀ " + L.wake; } });
    }).catch(function () { wb.remove(); });
  });

  // ---- shopping list sheet
  var sheet = null;
  function listText() {
    return document.title.replace(/\s*\|.*$/, "") + "\n" + L.sheet + ":\n" + mats.map(function (m, i) { return (has(st.m, i) ? "☑ " : "☐ ") + m.label; }).join("\n") + "\n" + location.href;
  }
  function openSheet() {
    if (!sheet) {
      sheet = el("dialog", "pm-sheet");
      sheet.innerHTML = '<div class="pm-sh-h"><b>' + NMI("shopping-cart") + ' ' + L.sheet + '</b><button type="button" class="pm-sh-x" aria-label="' + L.closeSheet + '">✕</button></div><p class="pm-sh-n">' + L.sheetNote + '</p><ul class="pm-sh-l"></ul>' +
        '<div class="pm-sh-f"><button type="button" data-a="copy">' + L.copy + "</button>" + (navigator.share ? '<button type="button" data-a="share">' + L.share + "</button>" : "") + '<button type="button" data-a="print">' + L.print + "</button></div>";
      var ul = sheet.querySelector(".pm-sh-l");
      mats.forEach(function (m, i) {
        var li = el("li"), lab = el("label"), cb = el("input");
        cb.type = "checkbox"; cb.checked = has(st.m, i);
        cb.addEventListener("change", function () { toggle(st.m, i); st.a = 1; save(); render(false); });
        lab.appendChild(cb); lab.appendChild(document.createTextNode(" " + m.label)); li.appendChild(lab); ul.appendChild(li);
      });
      sheet.querySelector(".pm-sh-x").addEventListener("click", function () { sheet.close(); });
      sheet.addEventListener("click", function (e) { if (e.target === sheet) sheet.close(); });
      sheet.querySelector(".pm-sh-f").addEventListener("click", function (e) {
        var a = e.target.getAttribute("data-a"); if (!a) return;
        if (a === "copy") { var b = e.target; (navigator.clipboard ? navigator.clipboard.writeText(listText()) : Promise.reject()).then(function () { b.textContent = L.copied; setTimeout(function () { b.textContent = L.copy; }, 1800); }).catch(function () {}); }
        if (a === "share") navigator.share({ title: L.sheet, text: listText() }).catch(function () {});
        if (a === "print") { document.body.classList.add("pm-printing"); window.print(); document.body.classList.remove("pm-printing"); }
      });
      document.body.appendChild(sheet);
    }
    [].forEach.call(sheet.querySelectorAll("input"), function (cb, i) { cb.checked = has(st.m, i); });
    if (sheet.showModal) sheet.showModal(); else sheet.setAttribute("open", "");
  }

  function jump(t) { if (!t) return; var y = t.getBoundingClientRect().top + window.scrollY - 100; window.scrollTo({ top: y, behavior: "smooth" }); }

  // ---- render
  function render(fromClick, clicked) {
    var done = st.s.length, n = nextIdx(), all = n === -1;
    steps.forEach(function (s, i) {
      var d = has(st.s, i);
      s.el.classList.toggle("pm-done", d);
      s.el.classList.toggle("pm-is-now", !!st.a && i === n);
      s.btn.setAttribute("aria-checked", d ? "true" : "false");
      s.btn.setAttribute("aria-label", (d ? L.unmark : L.mark) + ": " + L.step + " " + (i + 1));
    });
    document.body.classList.toggle("pm-on", !!st.a);
    // card
    var pct = Math.round((done / steps.length) * 100);
    card.querySelector(".pm-ring b").textContent = done + "/" + steps.length;
    card.querySelector(".pm-ring-v").style.strokeDasharray = (pct * 0.974) + " 100";
    card.classList.toggle("pm-has", done > 0);
    go.textContent = all ? "↺ " + L.restart : done ? L.resume + " " + (n + 1) + " " + L.of + " " + steps.length + " →" : L.start + " →";
    // dock
    [].forEach.call(dock.querySelectorAll(".pm-bar i"), function (b, i) { b.className = has(st.s, i) ? "on" : i === n ? "now" : ""; });
    dock.querySelector(".pm-lbl").innerHTML = all ? NMI("party-popper") + " " + L.done : "<b>" + L.step + " " + (n + 1) + "</b> " + L.of + " " + steps.length + (done ? " · " + done + " ✓" : "");
    dock.querySelector(".pm-d-next").textContent = all ? (document.querySelector(".next-step") ? L.goOn + " →" : "↺ " + L.restart) : L.next + " ↓";
    if (dl) dl.querySelector("span").textContent = st.m.length + "/" + mats.length;
    dock.classList.toggle("pm-all", all);
    if (all && fromClick) { dock.classList.remove("pm-cheer"); void dock.offsetWidth; dock.classList.add("pm-cheer"); }
  }
  render(false);
})();
