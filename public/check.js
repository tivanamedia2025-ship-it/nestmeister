/* Nestmeister Spar-Check: 6 taps -> personal savings plan.
   Usage: <div class="check" data-lang="de"></div> */
(function () {
  const L = (l, de, en) => (l === "de" ? de : en);
  const eur = (l, n) => Math.round(n).toLocaleString(l === "de" ? "de-DE" : "en-GB") + " €";
  const URLS = {
    solar: { de: "/de/energie/balkonkraftwerk-regeln/", en: "/en/energy/plug-in-solar-germany/" },
    heating: { de: "/de/energie/heizkosten-sparen/", en: "/en/energy/reduce-heating-costs/" },
    wallbox: { de: "/de/e-auto/wallbox-installieren/", en: "/en/ev-charging/install-wallbox-germany/" },
    mould: { de: "/de/wohnen/schimmel-im-bad-entfernen/", en: "/en/home/remove-bathroom-mould/" },
    bed: { de: "/de/garten/hochbeet-anlegen/", en: "/en/garden/build-raised-garden-bed/" },
  };

  const Q = (l) => [
    { id: "home", q: L(l, "Wie wohnen Sie?", "How do you live?"), a: [
      ["rent", "building-2", L(l, "Zur Miete", "Renting")],
      ["flat", "key-round", L(l, "Eigentumswohnung", "Own a flat")],
      ["house", "house", L(l, "Eigenes Haus", "Own a house")],
    ]},
    { id: "sun", q: L(l, "Wohin zeigt Ihr Balkon oder Garten?", "Which way does your balcony or garden face?"), a: [
      ["1", "sun", L(l, "Süden", "South")],
      ["0.82", "cloud-sun", L(l, "Osten / Westen", "East / west")],
      ["0.55", "cloud", L(l, "Norden", "North")],
      ["0", "ban", L(l, "Kein Balkon / Garten", "No balcony / garden")],
    ]},
    { id: "bill", q: L(l, "Was zahlen Sie ungefähr fürs Heizen pro Jahr?", "Roughly what do you pay for heating per year?"), a: [
      ["600", "euro", L(l, "unter 800 €", "under €800")],
      ["1150", "euro", "800–1.500 €"],
      ["2000", "euro", "1.500–2.500 €"],
      ["3000", "flame", L(l, "über 2.500 €", "over €2,500")],
    ]},
    { id: "temp", q: L(l, "Wie warm ist Ihr Wohnzimmer meistens?", "How warm is your living room usually?"), a: [
      ["20", "snowflake", L(l, "20 °C oder kühler", "20 °C or cooler")],
      ["21", "thermometer", "21 °C"],
      ["22", "thermometer", "22 °C"],
      ["23.5", "thermometer", L(l, "23 °C oder wärmer", "23 °C or warmer")],
    ]},
    { id: "ev", q: L(l, "Fahren Sie ein E-Auto?", "Do you drive an electric car?"), a: [
      ["no", "car-front", L(l, "Nein", "No")],
      ["plan", "circle-help", L(l, "Ist geplant", "Planning to")],
      ["public", "zap", L(l, "Ja, ich lade öffentlich", "Yes, I charge in public")],
      ["home", "plug-zap", L(l, "Ja, mit Wallbox", "Yes, with a wallbox")],
    ]},
    { id: "day", q: L(l, "Ist tagsüber oft jemand zu Hause?", "Is someone often home during the day?"), a: [
      ["0.4", "clock", L(l, "Selten", "Rarely")],
      ["0.55", "rotate-ccw", L(l, "Manchmal", "Sometimes")],
      ["0.7", "house", L(l, "Meistens (z. B. Homeoffice)", "Mostly (e.g. home office)")],
    ]},
  ];

  function plan(v, l) {
    const items = [];
    // Heating
    const bill = +v.bill, T = +v.temp;
    const f = Math.pow(0.94, Math.max(0, T - 20)) * 0.95 * 0.97;
    const heat = bill * (1 - f);
    items.push({
      key: "heating", icon: "flame", eur: heat,
      title: T > 20 ? L(l, `Raumtemperatur auf 20 °C senken & nachts absenken`, `Lower to 20 °C & turn down at night`) : L(l, "Nachts absenken & richtig lüften", "Turn down at night & air out properly"),
      text: L(l, "Kostet nichts. Jedes Grad weniger spart rund 6 % Heizenergie.", "Costs nothing. Every degree lower saves about 6% of heating energy."),
      effort: L(l, "Sofort, kostenlos", "Today, free"),
    });
    if (v.home === "house") items.push({
      key: "heating", icon: "hammer", eur: bill * 0.05,
      title: L(l, "Hydraulischen Abgleich machen lassen", "Have hydraulic balancing done"),
      text: L(l, "Gleichmäßige Wärme, niedrigere Vorlauftemperatur. Nach Förderung fragen.", "Even heat and a lower flow temperature. Ask about subsidies."),
      effort: L(l, "Fachbetrieb, einmalig", "Heating engineer, one-off"),
    });
    // Solar
    if (+v.sun > 0) {
      const mount = v.home === "house" ? 0.95 : 0.72;
      const kwh = 0.86 * 950 * +v.sun * mount;
      const save = kwh * +v.day * 0.37;
      items.push({
        key: "solar", icon: "sun", eur: save,
        title: L(l, "Balkonkraftwerk installieren", "Install balcony solar"),
        text: L(l, `ca. ${Math.round(kwh)} kWh Solarstrom pro Jahr, Set ab ca. 300–500 €. Nur im Marktstammdatenregister anmelden.` + (v.home === "rent" ? " Vermieter muss zustimmen – darf aber nur aus triftigem Grund ablehnen." : ""),
          `approx. ${Math.round(kwh)} kWh of solar power a year, kits from approx. €300–500. Register in the Marktstammdatenregister only.` + (v.home === "rent" ? " Your landlord must consent but can only refuse for good reason." : "")),
        effort: L(l, `amortisiert in ca. ${Math.max(1, Math.round(450 / Math.max(save, 1)))} Jahren`, `pays back in approx. ${Math.max(1, Math.round(450 / Math.max(save, 1)))} years`),
      });
    }
    // EV
    if (v.ev === "public") items.push({
      key: "wallbox", icon: "plug-zap", eur: 3000 * (0.52 - 0.37),
      title: L(l, "Zu Hause laden statt öffentlich", "Charge at home instead of in public"),
      text: L(l, "Bei ca. 15.000 km/Jahr und ca. 52 ct an der Ladesäule vs. 37 ct zu Hause (Durchschnitt 2026)." + (v.home !== "house" ? " Mieter und Wohnungseigentümer haben einen Rechtsanspruch auf eine Lademöglichkeit." : ""),
        "At approx. 15,000 km/year and approx. 52 ct public vs. 37 ct at home (2026 averages)." + (v.home !== "house" ? " Renters and flat owners have a legal right to a charging point." : "")),
      effort: L(l, "Wallbox ab ca. 1.000 € inkl. Einbau", "Wallbox from approx. €1,000 installed"),
    });
    if (v.ev === "home" && +v.sun > 0) items.push({
      key: "wallbox", icon: "sun-medium", eur: 120,
      title: L(l, "Mit Solarüberschuss laden", "Charge with surplus solar"),
      text: L(l, "Mit PV-Überschussladen lädt das Auto, wenn die Sonne scheint. Plus: reduzierte Netzentgelte nach § 14a EnWG.", "Solar surplus charging tops up when the sun shines. Plus reduced network fees under § 14a EnWG."),
      effort: L(l, "Einstellung an der Wallbox", "Wallbox setting"),
    });
    if (v.ev === "plan") items.push({
      key: "wallbox", icon: "search", eur: 0,
      title: L(l, "Wallbox richtig planen: 11 kW reichen", "Plan your wallbox right: 11 kW is enough"),
      text: L(l, "11 kW braucht nur eine Anmeldung, 22 kW eine Genehmigung – und lädt die meisten Autos nicht schneller.", "11 kW only needs registration, 22 kW needs approval – and won't charge most cars faster."),
      effort: L(l, "Vor dem Kauf lesen", "Read before buying"),
    });
    // Mould – always useful, no € claim
    items.push({
      key: "mould", icon: "droplets", eur: 0,
      title: L(l, "Schimmel-Risiko prüfen", "Check your mould risk"),
      text: L(l, "Wer weniger heizt, sollte richtig lüften. Der Feuchte-Check zeigt, ob Ihre Wände gefährdet sind.", "If you heat less, ventilate right. The humidity check shows whether your walls are at risk."),
      effort: L(l, "2 Minuten", "2 minutes"),
    });
    return items.sort((a, b) => b.eur - a.eur);
  }

  function mount(el) {
    const l = el.dataset.lang || "de";
    const qs = Q(l);
    let i = 0;
    const v = {};

    const start = () => {
      el.innerHTML = `
        <div class="ck-top"><span class="ck-badge">${L(l, "Spar-Check · 60 Sekunden", "Savings check · 60 seconds")}</span></div>
        <h2 class="ck-h">${L(l, "Wie viel können Sie zu Hause sparen?", "How much could you save at home?")}</h2>
        <p class="ck-p">${L(l, "6 Fragen antippen – Sie bekommen einen persönlichen Sparplan in Euro, sortiert nach Wirkung.", "Tap 6 questions – get a personal savings plan in euros, ranked by impact.")}</p>
        <div class="ck-preview"><span>${NMI("sun")}${L(l, "Balkonkraftwerk", "Balcony solar")}</span><span>${NMI("flame")}${L(l, "Heizkosten", "Heating")}</span><span>${NMI("plug-zap")}${L(l, "E-Auto laden", "EV charging")}</span><span>${NMI("hammer")}${L(l, "Sanierung", "Upgrades")}</span><span>${NMI("droplets")}${L(l, "Schimmel", "Mould")}</span></div>
        <button class="ck-go" type="button">${L(l, "Spar-Check starten", "Start the check")} →</button>
        <p class="ck-small">${L(l, "Kostenlos · ohne Anmeldung · keine Daten gespeichert", "Free · no sign-up · nothing stored")}</p>`;
      el.querySelector(".ck-go").onclick = () => { i = 0; ask(); };
    };

    const ask = () => {
      const q = qs[i];
      el.innerHTML = `
        <div class="ck-top"><span class="ck-step">${L(l, "Frage", "Question")} ${i + 1}/${qs.length}</span>${i > 0 ? `<button class="ck-back" type="button">← ${L(l, "Zurück", "Back")}</button>` : ""}</div>
        <div class="ck-bar"><i style="width:${(i / qs.length) * 100}%"></i></div>
        <h2 class="ck-h ck-q">${q.q}</h2>
        <div class="ck-opts">${q.a.map(([val, ico, txt]) => `<button type="button" class="ck-opt${v[q.id] === val ? " on" : ""}" data-v="${val}"><span>${NMI(ico)}</span>${txt}</button>`).join("")}</div>`;
      el.querySelectorAll(".ck-opt").forEach((b) => (b.onclick = () => {
        v[q.id] = b.dataset.v;
        i++;
        i < qs.length ? ask() : result();
      }));
      const back = el.querySelector(".ck-back");
      if (back) back.onclick = () => { i--; ask(); };
      el.querySelector(".ck-opt")?.focus({ preventScroll: true });
    };

    const result = () => {
      const items = plan(v, l);
      const total = items.reduce((s, x) => s + x.eur, 0);
      el.innerHTML = `
        <div class="ck-top"><span class="ck-badge">${L(l, "Ihr Sparplan", "Your savings plan")}</span><button class="ck-back ck-restart" type="button">↺ ${L(l, "Neu starten", "Start over")}</button></div>
        <p class="ck-p" style="margin:6px 0 0">${L(l, "Geschätztes Sparpotenzial", "Estimated savings potential")}</p>
        <div class="ck-total">${eur(l, total)} <small>${L(l, "pro Jahr", "per year")}</small></div>
        <ol class="ck-list">${items.map((x, n) => `
          <li>
            <div class="ck-ico">${NMI(x.icon)}</div>
            <div class="ck-body">
              <div class="ck-row"><b>${n + 1}. ${x.title}</b>${x.eur > 0 ? `<span class="ck-eur">≈ ${eur(l, x.eur)}/${L(l, "Jahr", "yr")}</span>` : ""}</div>
              <p>${x.text}</p>
              <div class="ck-links"><span class="ck-eff">${x.effort}</span><a href="${URLS[x.key][l]}">${L(l, "Anleitung", "Guide")} →</a><a href="${URLS[x.key][l]}#rechner">${L(l, "Genau berechnen", "Calculate exactly")} →</a></div>
            </div>
          </li>`).join("")}</ol>
        <div class="ck-actions"><button type="button" class="ck-share">${L(l, "Ergebnis teilen", "Share result")}</button><button type="button" class="ck-print">${L(l, "Plan drucken / als PDF", "Print / save as PDF")}</button></div>
        <p class="ck-small">${L(l, "Grobe Schätzung auf Basis typischer Werte (z. B. 37 ct/kWh Strom, BDEW 2026). Die Rechner in den Ratgebern berechnen es genau mit Ihren Zahlen.", "Rough estimate based on typical values (e.g. 37 ct/kWh, BDEW 2026). The calculators in each guide work it out exactly with your numbers.")}</p>`;
      el.querySelector(".ck-restart").onclick = () => { for (const k in v) delete v[k]; i = 0; ask(); };
      el.querySelector(".ck-print").onclick = () => { document.body.classList.add("ck-printing"); window.print(); setTimeout(() => document.body.classList.remove("ck-printing"), 500); };
      el.querySelector(".ck-share").onclick = async (e) => {
        const text = L(l, `Mein Nestmeister Spar-Check: ca. ${eur(l, total)} Sparpotenzial pro Jahr. Und deins?`, `My Nestmeister savings check: approx. ${eur(l, total)} a year. What's yours?`);
        const url = location.origin + location.pathname;
        try {
          if (navigator.share) await navigator.share({ title: "Spar-Check", text, url });
          else { await navigator.clipboard.writeText(text + " " + url); e.target.textContent = L(l, "Kopiert ✓", "Copied ✓"); }
        } catch {}
      };
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    start();
  }

  const run = () => document.querySelectorAll(".check").forEach(mount);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run);
  else run();
})();
