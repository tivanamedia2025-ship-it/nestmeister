/* Nestmeister guide library: category tabs, "fits my home", reading-time filter, sort, search and
   "show more" for the homepage guide grid. Runs only in the browser; nothing is sent anywhere. */
(function () {
  function init() {
    var root = document.querySelector(".lib");
    if (!root || root.dataset.ready) return;
    root.dataset.ready = "1";
    var T = window.NM_LIB || {};
    var grid = root.querySelector(".lib-grid");
    var cards = Array.prototype.slice.call(grid.querySelectorAll(".card"));
    var tabs = Array.prototype.slice.call(root.querySelectorAll(".lib-tab"));
    var fitBtn = root.querySelector(".lib-fit");
    var segBtns = Array.prototype.slice.call(root.querySelectorAll(".lib-seg button"));
    var sortSel = root.querySelector(".lib-sort select");
    var find = root.querySelector(".lib-find input");
    var more = root.querySelector(".lib-more");
    var count = root.querySelector(".lib-count");
    var hub = root.querySelector(".lib-hub");
    var empty = root.querySelector(".lib-empty");
    var anchor = root.id;
    var mobile = window.matchMedia("(max-width: 700px)");
    var S = { cat: "all", fit: false, t: "any", sort: "new", q: "", n: 0 };
    var page = function () { return mobile.matches ? 6 : 9; };
    var order = cards.slice();
    var norm = function (s) { return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""); };
    cards.forEach(function (c) { c._txt = norm(c.textContent); });

    ["lib-tabs", "lib-bar", "lib-foot"].forEach(function (c) { var e = root.querySelector("." + c); if (e) e.hidden = false; });
    root.classList.add("js");

    function profile() { return window.NMHome ? window.NMHome.get() : null; }
    function fitsOk() { var P = profile(); return !!(window.NMHome && window.NMHome.complete(P)); }

    function matches(c) {
      if (S.cat !== "all" && c.dataset.cat !== S.cat) return false;
      var m = +c.dataset.min || 0;
      if (S.t === "short" && m > 12) return false;
      if (S.t === "long" && m <= 12) return false;
      if (S.fit && !(window.NMHome && window.NMHome.fits(c.dataset.k, profile()))) return false;
      if (S.q) { var w = S.q.split(/\s+/); for (var i = 0; i < w.length; i++) if (w[i] && c._txt.indexOf(w[i]) < 0) return false; }
      return true;
    }
    function sorted() {
      var a = order.slice();
      if (S.sort === "short") a.sort(function (x, y) { return (+x.dataset.min) - (+y.dataset.min); });
      else if (S.sort === "az") a.sort(function (x, y) { return x.querySelector("h3").textContent.localeCompare(y.querySelector("h3").textContent, document.documentElement.lang); });
      return a;
    }
    function render(keepN) {
      if (!keepN) S.n = page();
      var list = sorted(), vis = 0, total = 0;
      list.forEach(function (c) { grid.appendChild(c); });
      list.forEach(function (c) {
        var ok = matches(c);
        if (ok) total++;
        var show = ok && vis < S.n;
        if (show) vis++;
        c.hidden = !show;
        c.classList.toggle("lib-feat", show && vis === 1 && !S.q);
      });
      tabs.forEach(function (b) { var on = b.dataset.cat === S.cat; b.classList.toggle("on", on); b.setAttribute("aria-selected", on ? "true" : "false"); });
      segBtns.forEach(function (b) { b.classList.toggle("on", b.dataset.t === S.t); });
      fitBtn.setAttribute("aria-pressed", S.fit ? "true" : "false");
      fitBtn.classList.toggle("on", S.fit);
      var ok = fitsOk();
      fitBtn.classList.toggle("off", !ok);
      fitBtn.querySelector("span").textContent = ok ? fitBtn.dataset.on : fitBtn.dataset.off;
      count.textContent = vis + " " + (T.of || "of") + " " + total + " " + (T.guides || "") + " " + (T.shown || "");
      more.hidden = vis >= total;
      var left = total - vis;
      more.querySelector("span").textContent = (T.more || "More") + " (" + Math.min(left, page()) + " / " + left + ")";
      empty.hidden = total > 0;
      var t = tabs.filter(function (b) { return b.dataset.cat === S.cat; })[0];
      if (t && t.dataset.hub) { hub.hidden = false; hub.href = t.dataset.hub; hub.textContent = hub.dataset.l + ": " + t.dataset.name + " →"; }
      else hub.hidden = true;
      root.style.setProperty("--lc", t && t.style.getPropertyValue("--cc") || "var(--green)");
    }
    function setHash() {
      var h = S.cat === "all" ? "" : "=" + S.cat;
      try { history.replaceState(null, "", location.pathname + location.search + "#" + anchor + h); } catch (e) {}
    }
    tabs.forEach(function (b) {
      b.addEventListener("click", function () { S.cat = b.dataset.cat; render(); setHash(); });
      b.addEventListener("keydown", function (e) {
        var i = tabs.indexOf(b), j = e.key === "ArrowRight" ? i + 1 : e.key === "ArrowLeft" ? i - 1 : -9;
        if (j === -9) return; e.preventDefault(); j = (j + tabs.length) % tabs.length; tabs[j].focus(); tabs[j].click();
      });
    });
    segBtns.forEach(function (b) { b.addEventListener("click", function () { S.t = b.dataset.t; render(); }); });
    sortSel.addEventListener("change", function () { S.sort = sortSel.value; render(); });
    var qt;
    find.addEventListener("input", function () { clearTimeout(qt); qt = setTimeout(function () { S.q = norm(find.value.trim()); render(); }, 120); });
    fitBtn.addEventListener("click", function () {
      if (!fitsOk()) { var mz = document.getElementById("mein-zuhause") || document.querySelector(".mz"); if (mz) mz.scrollIntoView({ behavior: "smooth", block: "start" }); return; }
      S.fit = !S.fit; render();
    });
    more.addEventListener("click", function () {
      var first = S.n; S.n += page(); render(true);
      var nxt = grid.querySelectorAll(".card:not([hidden])")[first]; if (nxt) { var a = nxt; setTimeout(function () { a.focus({ preventScroll: true }); }, 0); }
    });
    root.querySelector(".lib-reset").addEventListener("click", function () {
      S = { cat: "all", fit: false, t: "any", sort: "new", q: "", n: 0 }; find.value = ""; sortSel.value = "new"; render(); setHash();
    });
    var m = location.hash.match(new RegExp("^#" + anchor + "=(\\w+)"));
    if (m && tabs.some(function (b) { return b.dataset.cat === m[1]; })) { S.cat = m[1]; setTimeout(function () { root.scrollIntoView(); }, 50); }
    // the home profile can change on this page: refresh the "fits my home" state
    window.addEventListener("storage", function () { render(true); });
    document.addEventListener("click", function (e) { if (e.target.closest && e.target.closest(".mz")) setTimeout(function () { if (S.fit && !fitsOk()) S.fit = false; render(true); }, 60); });
    render();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
