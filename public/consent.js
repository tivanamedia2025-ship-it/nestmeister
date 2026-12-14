/* Nestmeister consent + Google Analytics 4 (opt-in only).
   GA is loaded ONLY after the visitor clicks "Accept". Nothing is sent to Google before that. */
(function () {
  var GA_ID = "G-X8RF6FWWB2";
  var KEY = "nm-consent-v1";
  var de = (document.documentElement.lang || "de").slice(0, 2) === "de";
  var T = de
    ? { h: "Darf Nestmeister mitzählen?", p: "Mit Ihrer Einwilligung nutzen wir Google Analytics, um zu verstehen, welche Ratgeber helfen. Dabei setzt Google Cookies und verarbeitet Daten auch in den USA. Ohne Einwilligung bleibt alles aus – die Seite funktioniert genauso.", a: "Akzeptieren", d: "Ablehnen", m: "Mehr erfahren", url: "/de/datenschutz/" }
    : { h: "May Nestmeister count your visit?", p: "With your consent we use Google Analytics to see which guides help. Google sets cookies and may process data in the USA. Without consent nothing is loaded – the site works exactly the same.", a: "Accept", d: "Decline", m: "Learn more", url: "/en/privacy/" };

  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  var loaded = false;
  function loadGA() {
    if (loaded) return; loaded = true;
    window.gtag = gtag;
    gtag("js", new Date());
    gtag("config", GA_ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
    var s = document.createElement("script");
    s.async = true; s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
    document.head.appendChild(s);
  }
  // Safe tracking helper for site scripts: does nothing without consent.
  window.nmTrack = function (name, params) { if (loaded) gtag("event", name, params || {}); };

  function banner() {
    if (document.getElementById("nm-consent")) return;
    var b = document.createElement("div");
    b.id = "nm-consent"; b.setAttribute("role", "dialog"); b.setAttribute("aria-live", "polite"); b.setAttribute("aria-label", T.h);
    b.innerHTML = '<div class="nmc-text"><strong>' + T.h + '</strong><p>' + T.p + ' <a href="' + T.url + '">' + T.m + '</a></p></div>' +
      '<div class="nmc-btns"><button type="button" class="nmc-d">' + T.d + '</button><button type="button" class="nmc-a">' + T.a + '</button></div>';
    document.body.appendChild(b);
    b.querySelector(".nmc-a").onclick = function () { set("granted"); b.remove(); loadGA(); };
    b.querySelector(".nmc-d").onclick = function () { set("denied"); b.remove(); };
  }
  // Footer link "Cookie-Einstellungen" reopens the banner; withdrawing consent removes GA cookies.
  window.nmConsentReset = function () {
    var was = get(); set("");
    if (was === "granted") {
      document.cookie.split(";").forEach(function (c) { var n = c.split("=")[0].trim(); if (/^_ga/.test(n)) { document.cookie = n + "=; Max-Age=0; path=/; domain=." + location.hostname.replace(/^www\./, ""); document.cookie = n + "=; Max-Age=0; path=/"; } });
      location.reload(); return;
    }
    banner();
  };

  function init() {
    var c = get();
    if (c === "granted") loadGA();
    else if (c !== "denied") banner();
    document.querySelectorAll("[data-consent-reset]").forEach(function (a) { a.addEventListener("click", function (e) { e.preventDefault(); window.nmConsentReset(); }); });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
