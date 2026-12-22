/* Nestmeister "Merkliste" / "Saved guides": a personal project board.
   Readers save guides from any card or article, then move them through
   Planned → In progress → Done. Stored only in this browser (localStorage, key "nm-saved");
   nothing is sent to any server. Lists can be shared as a link (the keys travel in the URL hash). */
(function () {
  var KEY = "nm-saved";
  var de = (document.documentElement.lang || "de").slice(0, 2) === "de";
  var lang = de ? "de" : "en";
  var BOARD = de ? "/de/merkliste/" : "/en/saved/";
  var L = de ? {
    save: "Merken", saved: "Gemerkt", saveAria: "Auf die Merkliste setzen", unsaveAria: "Von der Merkliste entfernen",
    toastAdd: "Auf Ihrer Merkliste", toastDel: "Von der Merkliste entfernt", open: "Merkliste ansehen", undo: "Rückgängig",
    cols: ["Geplant", "In Arbeit", "Erledigt"], colHint: ["Was demnächst ansteht", "Woran Sie gerade arbeiten", "Geschafft"],
    empty: "Noch nichts hier", left: "Zurück", right: "Weiter", remove: "Entfernen", steps: "Schritte erledigt",
    share: "Link teilen", copied: "Link kopiert", print: "Drucken", clear: "Liste leeren", clearQ: "Merkliste wirklich leeren?",
    sharedT: "Jemand hat Ihnen eine Merkliste geschickt", sharedB: "Ratgeber übernehmen", sharedN: "Nein danke",
    sug: "Vorschläge für Ihr Zuhause", sugAll: "Gute Startpunkte", add: "Merken",
    count: function (n) { return n === 1 ? "1 Ratgeber" : n + " Ratgeber"; },
    status: function (n, d) { return n ? (d + " von " + n + " erledigt") : ""; }
  } : {
    save: "Save", saved: "Saved", saveAria: "Save this guide", unsaveAria: "Remove from saved guides",
    toastAdd: "Saved to your list", toastDel: "Removed from your list", open: "View saved guides", undo: "Undo",
    cols: ["Planned", "In progress", "Done"], colHint: ["Coming up next", "What you're working on", "Finished"],
    empty: "Nothing here yet", left: "Back", right: "Forward", remove: "Remove", steps: "steps done",
    share: "Share link", copied: "Link copied", print: "Print", clear: "Clear list", clearQ: "Clear your saved guides?",
    sharedT: "Someone sent you a list of guides", sharedB: "Add them to my list", sharedN: "No thanks",
    sug: "Suggestions for your home", sugAll: "Good places to start", add: "Save",
    count: function (n) { return n === 1 ? "1 guide" : n + " guides"; },
    status: function (n, d) { return n ? (d + " of " + n + " done") : ""; }
  };
  function I(n) { return window.NMI ? NMI(n) : ""; }
  function get() { try { var v = JSON.parse(localStorage.getItem(KEY) || "{}"); return v && typeof v === "object" ? v : {}; } catch (e) { return {}; } }
  function put(v) { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) {} sync(); }
  function has(k) { return !!get()[k]; }
  function add(k, s) { var v = get(); if (!v[k]) v[k] = { s: s || 0, t: Date.now() }; put(v); }
  function del(k) { var v = get(); delete v[k]; put(v); }
  function setS(k, s) { var v = get(); if (v[k]) { v[k].s = Math.max(0, Math.min(2, s)); v[k].t = Date.now(); put(v); } }
  window.NMSaved = { get: get, has: has, add: add, del: del };

  // ---------- toast
  var toastEl, toastT;
  function toast(msg, k, wasAdd) {
    if (!toastEl) { toastEl = document.createElement("div"); toastEl.className = "sv-toast"; toastEl.setAttribute("role", "status"); document.body.appendChild(toastEl); }
    toastEl.innerHTML = I(wasAdd ? "bookmark-check" : "bookmark") + "<span>" + msg + "</span>" +
      (wasAdd ? '<a href="' + BOARD + '">' + L.open + I("arrow-right") + "</a>" : '<button type="button">' + L.undo + "</button>");
    var u = toastEl.querySelector("button"); if (u) u.onclick = function () { add(k); hideToast(); };
    toastEl.classList.add("on"); clearTimeout(toastT); toastT = setTimeout(hideToast, 4200);
  }
  function hideToast() { if (toastEl) toastEl.classList.remove("on"); }

  function toggle(k, btn) {
    if (has(k)) { del(k); toast(L.toastDel, k, false); }
    else { add(k); toast(L.toastAdd, k, true); if (btn) { btn.classList.remove("pop"); void btn.offsetWidth; btn.classList.add("pop"); } }
  }

  // ---------- buttons on cards and articles
  function decorate() {
    document.querySelectorAll(".card[data-k]").forEach(function (c) {
      if (c.querySelector(".sv-btn")) return;
      var b = document.createElement("button"); b.type = "button"; b.className = "sv-btn sv-card"; b.setAttribute("data-sv", c.getAttribute("data-k"));
      var cov = c.querySelector(".cover") || c; cov.appendChild(b);
    });
    sync();
  }
  function sync() {
    var v = get(), n = Object.keys(v).length;
    document.querySelectorAll("[data-sv]").forEach(function (b) {
      var on = !!v[b.getAttribute("data-sv")], card = b.classList.contains("sv-card");
      b.classList.toggle("on", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
      b.setAttribute("aria-label", on ? L.unsaveAria : L.saveAria);
      b.title = on ? L.unsaveAria : L.saveAria;
      var html = I(on ? "bookmark-check" : "bookmark-plus") + (card ? "" : "<span>" + (on ? L.saved : L.save) + "</span>");
      if (b.innerHTML !== html) b.innerHTML = html;
    });
    document.querySelectorAll(".sv-count").forEach(function (c) { c.textContent = n ? String(n) : ""; c.parentNode.classList.toggle("has", n > 0); });
    if (board) render();
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-sv]");
    if (!b) return;
    e.preventDefault(); e.stopPropagation();
    toggle(b.getAttribute("data-sv"), b);
  }, true);
  window.addEventListener("storage", function (e) { if (e.key === KEY) sync(); });

  // ---------- the board page
  var board = null, meta = null, dragK = null;
  function progress(url) {
    try { var p = JSON.parse(localStorage.getItem("nm-project:" + url) || "null"); return p && p.s ? p.s.length : 0; } catch (e) { return 0; }
  }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); }
  function cardHtml(k, it, m) {
    var done = progress(m.url);
    var img = m.p ? '<img src="/img/' + k + '-800.webp" alt="" width="800" height="500" loading="lazy">' : '<span class="sv-noimg">' + I("house") + "</span>";
    return '<li class="sv-item" draggable="true" data-key="' + k + '" data-c="' + m.c + '">' +
      '<a class="sv-link" href="' + m.url + '">' + img + '<span class="sv-txt"><b>' + esc(m.cat) + "</b><span>" + esc(m.title.split(/[:–]/)[0]) + "</span>" +
      (done ? '<em>' + I("list-checks") + done + " " + L.steps + "</em>" : "") + "</span></a>" +
      '<div class="sv-acts">' +
      (it.s > 0 ? '<button type="button" data-mv="-1" aria-label="' + L.left + '" title="' + L.left + '">' + I("arrow-left") + "</button>" : "<span></span>") +
      '<button type="button" data-rm aria-label="' + L.remove + '" title="' + L.remove + '">' + I("trash-2") + "</button>" +
      (it.s < 2 ? '<button type="button" class="sv-fwd" data-mv="1">' + L.cols[it.s + 1] + I("arrow-right") + "</button>" : '<span class="sv-tick">' + I("circle-check") + "</span>") +
      "</div></li>";
  }
  function render() {
    if (!meta) return;
    var v = get(), keys = Object.keys(v).filter(function (k) { return meta[k]; });
    keys.sort(function (a, b) { return v[b].t - v[a].t; });
    var cols = board.querySelectorAll(".sv-col ol");
    [0, 1, 2].forEach(function (s) {
      var ks = keys.filter(function (k) { return (v[k].s || 0) === s; });
      cols[s].innerHTML = ks.length ? ks.map(function (k) { return cardHtml(k, v[k], meta[k]); }).join("") : '<li class="sv-empty">' + L.empty + "</li>";
      board.querySelectorAll(".sv-col")[s].querySelector(".sv-n").textContent = ks.length;
    });
    var n = keys.length, d = keys.filter(function (k) { return v[k].s === 2; }).length;
    board.classList.toggle("is-empty", n === 0);
    var bar = board.querySelector(".sv-bar i"); if (bar) bar.style.width = (n ? Math.round(100 * d / n) : 0) + "%";
    var st = board.querySelector(".sv-status"); if (st) st.textContent = n ? L.count(n) + " · " + L.status(n, d) : "";
    suggest(keys);
  }
  function suggest(keys) {
    var box = board.querySelector(".sv-sug"); if (!box) return;
    var P = window.NMHome && NMHome.get(), fitted = [];
    Object.keys(meta).forEach(function (k) { if (keys.indexOf(k) === -1 && P && NMHome.fits(k, P)) fitted.push(k); });
    var pick = fitted.length ? fitted : (box.getAttribute("data-start") || "").split(",").filter(function (k) { return meta[k] && keys.indexOf(k) === -1; });
    pick = pick.slice(0, 6);
    box.hidden = !pick.length;
    box.querySelector("h2").textContent = fitted.length ? L.sug : L.sugAll;
    box.querySelector("ul").innerHTML = pick.map(function (k) {
      var m = meta[k];
      return '<li><a href="' + m.url + '">' + (m.p ? '<img src="/img/' + k + '-800.webp" alt="" loading="lazy" width="800" height="500">' : "") + "<span>" + esc(m.title.split(/[:–]/)[0]) + '</span></a><button type="button" class="sv-add" data-add="' + k + '">' + I("bookmark-plus") + L.add + "</button></li>";
    }).join("");
  }
  function shareUrl() {
    var v = get();
    var s = Object.keys(v).map(function (k) { return k + "." + (v[k].s || 0); }).join(",");
    return location.origin + BOARD + "#l=" + encodeURIComponent(s);
  }
  function initBoard() {
    board = document.querySelector("[data-saved-board]");
    if (!board) return;
    fetch("/" + lang + "/search.json").then(function (r) { return r.json(); }).then(function (items) {
      meta = {};
      items.forEach(function (x) { if (x.t === "a" && x.k) meta[x.k] = x; });
      // shared list in the URL
      var m = location.hash.match(/^#l=(.+)$/);
      if (m) {
        var incoming = decodeURIComponent(m[1]).split(",").map(function (p) { var a = p.split("."); return [a[0], +a[1] || 0]; }).filter(function (p) { return meta[p[0]]; });
        var news = incoming.filter(function (p) { return !has(p[0]); });
        var box = board.querySelector(".sv-shared");
        if (news.length && box) {
          box.hidden = false;
          box.querySelector("p").textContent = L.count(news.length) + ": " + news.slice(0, 4).map(function (p) { return meta[p[0]].title.split(/[:–]/)[0]; }).join(" · ") + (news.length > 4 ? " …" : "");
          box.querySelector("[data-take]").onclick = function () { var v = get(); news.forEach(function (p) { v[p[0]] = { s: p[1], t: Date.now() }; }); put(v); box.hidden = true; history.replaceState(null, "", BOARD); };
          box.querySelector("[data-skip]").onclick = function () { box.hidden = true; history.replaceState(null, "", BOARD); };
        }
      }
      render();
    });
    board.addEventListener("click", function (e) {
      var t = e.target.closest("button"); if (!t) return;
      var li = t.closest(".sv-item"), k = li && li.getAttribute("data-key");
      if (t.hasAttribute("data-mv")) { setS(k, (get()[k].s || 0) + (+t.getAttribute("data-mv"))); }
      else if (t.hasAttribute("data-rm")) { del(k); toast(L.toastDel, k, false); }
      else if (t.hasAttribute("data-add")) { add(t.getAttribute("data-add")); }
      else if (t.hasAttribute("data-share")) {
        var u = shareUrl();
        if (navigator.share) { navigator.share({ title: document.title, url: u }).catch(function () {}); }
        else if (navigator.clipboard) { navigator.clipboard.writeText(u).then(function () { t.querySelector("span").textContent = L.copied; setTimeout(function () { t.querySelector("span").textContent = L.share; }, 2000); }); }
        else prompt(L.share, u);
      }
      else if (t.hasAttribute("data-print")) { window.print(); }
      else if (t.hasAttribute("data-clear")) { if (confirm(L.clearQ)) put({}); }
    });
    // drag & drop between columns (mouse); buttons do the same on touch and keyboard
    board.addEventListener("dragstart", function (e) { var li = e.target.closest && e.target.closest(".sv-item"); if (!li) return; dragK = li.getAttribute("data-key"); li.classList.add("drag"); try { e.dataTransfer.setData("text/plain", dragK); } catch (x) {} });
    board.addEventListener("dragend", function () { dragK = null; board.querySelectorAll(".drag,.over").forEach(function (x) { x.classList.remove("drag", "over"); }); });
    board.querySelectorAll(".sv-col").forEach(function (col, s) {
      col.addEventListener("dragover", function (e) { if (dragK) { e.preventDefault(); col.classList.add("over"); } });
      col.addEventListener("dragleave", function (e) { if (!col.contains(e.relatedTarget)) col.classList.remove("over"); });
      col.addEventListener("drop", function (e) { e.preventDefault(); col.classList.remove("over"); if (dragK) setS(dragK, s); });
    });
  }

  function start() {
    decorate(); initBoard();
    var q; new MutationObserver(function () { clearTimeout(q); q = setTimeout(function () { var cs = document.querySelectorAll(".card[data-k]"); for (var i = 0; i < cs.length; i++) if (!cs[i].querySelector(".sv-btn")) { decorate(); break; } }, 150); }).observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
