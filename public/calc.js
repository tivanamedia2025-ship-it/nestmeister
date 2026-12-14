/* Nestmeister calculators – one small vanilla script for all tools.
   Usage: <div class="calc" data-tool="solar" data-lang="de"></div> */
(function () {
  const L = (lang, de, en) => (lang === "de" ? de : en);
  const fmt = (lang, n, d = 0) =>
    Number.isFinite(n) ? n.toLocaleString(lang === "de" ? "de-DE" : "en-GB", { minimumFractionDigits: d, maximumFractionDigits: d }) : "–";

  // Each tool: fields + compute(values, lang) -> [{label, value, big?}], note
  const TOOLS = {
    solar: {
      title: (l) => L(l, "Balkonkraftwerk-Rechner: Lohnt es sich für mich?", "Balcony solar calculator: is it worth it for me?"),
      fields: (l) => [
        { id: "wp", type: "number", label: L(l, "Modulleistung (Wp)", "Panel capacity (Wp)"), value: 860, step: 10, min: 100, max: 2000 },
        { id: "dir", type: "select", label: L(l, "Ausrichtung", "Orientation"), value: "1", options: [["1", L(l, "Süd", "South")], ["0.93", L(l, "Südost / Südwest", "South-east / south-west")], ["0.8", L(l, "Ost / West", "East / west")], ["0.55", L(l, "Nord", "North")]] },
        { id: "mount", type: "select", label: L(l, "Montage", "Mounting"), value: "0.72", options: [["0.72", L(l, "Senkrecht am Balkongeländer", "Vertical on balcony railing")], ["1", L(l, "Schräg aufgeständert (ca. 30°)", "Tilted (approx. 30°)")], ["0.9", L(l, "Flach / Garten", "Flat / garden")]] },
        { id: "shade", type: "select", label: L(l, "Verschattung", "Shading"), value: "1", options: [["1", L(l, "Keine", "None")], ["0.85", L(l, "Leicht", "Some")], ["0.65", L(l, "Stark", "Heavy")]] },
        { id: "self", type: "select", label: L(l, "Stromverbrauch tagsüber", "Daytime electricity use"), value: "0.55", options: [["0.4", L(l, "Niedrig (tagsüber niemand zu Hause)", "Low (nobody home)")], ["0.55", L(l, "Mittel", "Medium")], ["0.7", L(l, "Hoch (Homeoffice, viele Geräte)", "High (home office, many devices)")]] },
        { id: "price", type: "number", label: L(l, "Strompreis (ct/kWh)", "Electricity price (ct/kWh)"), value: 37, step: 1, min: 5, max: 80 },
        { id: "cost", type: "number", label: L(l, "Anschaffungskosten (€)", "Purchase cost (€)"), value: 450, step: 10, min: 0, max: 3000 },
      ],
      compute(v, l) {
        const wp = Math.max(0, v.wp);
        const effKwp = (Math.min(wp, 800) + Math.max(0, wp - 800) * 0.55) / 1000; // inverter clipping
        const kwh = effKwp * 950 * v.dir * v.mount * v.shade;
        const own = kwh * v.self;
        const save = (own * v.price) / 100;
        const payback = save > 0 ? v.cost / save : Infinity;
        return {
          rows: [
            { label: L(l, "Ersparnis pro Jahr", "Savings per year"), value: fmt(l, save) + " €", big: true },
            { label: L(l, "Amortisiert nach", "Pays for itself after"), value: Number.isFinite(payback) ? fmt(l, payback, 1) + L(l, " Jahren", " years") : "–", big: true },
            { label: L(l, "Jahresertrag", "Annual yield"), value: fmt(l, kwh) + " kWh" },
            { label: L(l, "Davon selbst genutzt", "Used yourself"), value: fmt(l, own) + " kWh" },
            { label: L(l, "Ersparnis in 20 Jahren", "Savings over 20 years"), value: fmt(l, save * 20 - v.cost) + " €" },
          ],
          note: L(l, "Schätzung für Deutschland (ca. 950 kWh pro kWp bei optimaler Ausrichtung). Der Wechselrichter begrenzt auf 800 W.", "Estimate for Germany (approx. 950 kWh per kWp at optimal orientation). The inverter caps output at 800 W."),
        };
      },
    },

    heating: {
      title: (l) => L(l, "Heizkosten-Sparrechner", "Heating savings calculator"),
      fields: (l) => [
        { id: "bill", type: "number", label: L(l, "Heizkosten pro Jahr (€)", "Heating cost per year (€)"), value: 1400, step: 50, min: 0, max: 10000 },
        { id: "now", type: "number", label: L(l, "Raumtemperatur heute (°C)", "Room temperature now (°C)"), value: 22, step: 0.5, min: 15, max: 26 },
        { id: "target", type: "number", label: L(l, "Neue Raumtemperatur (°C)", "New room temperature (°C)"), value: 20, step: 0.5, min: 15, max: 26 },
        { id: "night", type: "check", label: L(l, "Nachts und bei Abwesenheit absenken", "Turn down at night and when out"), value: true },
        { id: "smart", type: "check", label: L(l, "Programmierbare Thermostate", "Programmable thermostats"), value: false },
        { id: "air", type: "check", label: L(l, "Stoßlüften statt Kippfenster", "Short bursts instead of tilted windows"), value: true },
        { id: "bleed", type: "check", label: L(l, "Heizkörper entlüften & frei stellen", "Bleed & clear radiators"), value: false },
      ],
      compute(v, l) {
        let f = Math.pow(1 - 0.06, Math.max(0, v.now - v.target));
        if (v.night) f *= 0.95;
        if (v.smart) f *= 0.96;
        if (v.air) f *= 0.97;
        if (v.bleed) f *= 0.98;
        const save = v.bill * (1 - f);
        return {
          rows: [
            { label: L(l, "Ersparnis pro Jahr", "Savings per year"), value: fmt(l, save) + " €", big: true },
            { label: L(l, "Weniger Heizenergie", "Less heating energy"), value: fmt(l, (1 - f) * 100) + " %", big: true },
            { label: L(l, "Neue Heizkosten", "New heating cost"), value: fmt(l, v.bill - save) + " € / " + L(l, "Jahr", "year") },
            { label: L(l, "Ersparnis in 5 Jahren", "Savings over 5 years"), value: fmt(l, save * 5) + " €" },
          ],
          note: L(l, "Faustregel: 1 °C weniger ≈ 6 % weniger Heizenergie. Die übrigen Werte sind vorsichtige Richtwerte; die tatsächliche Ersparnis hängt von Gebäude und Heizung ab.", "Rule of thumb: 1 °C lower ≈ 6% less heating energy. Other values are conservative estimates; actual savings depend on building and heating system."),
        };
      },
    },

    wallbox: {
      title: (l) => L(l, "Ladezeit- & Kostenrechner fürs E-Auto", "EV charging time & cost calculator"),
      fields: (l) => [
        { id: "bat", type: "number", label: L(l, "Akkukapazität (kWh)", "Battery capacity (kWh)"), value: 60, step: 1, min: 10, max: 200 },
        { id: "from", type: "number", label: L(l, "Ladestand von (%)", "Charge from (%)"), value: 20, step: 5, min: 0, max: 100 },
        { id: "to", type: "number", label: L(l, "Ladestand bis (%)", "Charge to (%)"), value: 80, step: 5, min: 0, max: 100 },
        { id: "box", type: "select", label: L(l, "Ladeleistung Wallbox/Steckdose", "Charging power"), value: "11", options: [["2.3", L(l, "Haushaltssteckdose (2,3 kW)", "Household socket (2.3 kW)")], ["3.7", "3,7 kW"], ["11", "11 kW"], ["22", "22 kW"]] },
        { id: "car", type: "number", label: L(l, "Max. AC-Ladeleistung des Autos (kW)", "Car's max AC charging power (kW)"), value: 11, step: 0.1, min: 2, max: 22 },
        { id: "price", type: "number", label: L(l, "Strompreis (ct/kWh)", "Electricity price (ct/kWh)"), value: 37, step: 1, min: 0, max: 90 },
        { id: "use", type: "number", label: L(l, "Verbrauch (kWh/100 km)", "Consumption (kWh/100 km)"), value: 18, step: 0.5, min: 10, max: 40 },
      ],
      compute(v, l) {
        const kw = Math.min(v.box, v.car);
        const need = Math.max(0, ((v.to - v.from) / 100) * v.bat);
        const grid = need / 0.9; // ~10% charging losses
        const hours = kw > 0 ? grid / kw : Infinity;
        const h = Math.floor(hours), m = Math.round((hours - h) * 60);
        const cost = (grid * v.price) / 100;
        const per100 = ((v.use / 0.9) * v.price) / 100;
        return {
          rows: [
            { label: L(l, "Ladezeit", "Charging time"), value: Number.isFinite(hours) ? `${h} h ${m} min` : "–", big: true },
            { label: L(l, "Kosten pro Ladung", "Cost per charge"), value: fmt(l, cost, 2) + " €", big: true },
            { label: L(l, "Kosten pro 100 km", "Cost per 100 km"), value: fmt(l, per100, 2) + " €" },
            { label: L(l, "Reichweite nachgeladen", "Range added"), value: fmt(l, (need / v.use) * 100) + " km" },
            { label: L(l, "Tatsächliche Ladeleistung", "Actual charging power"), value: fmt(l, kw, 1) + " kW" },
          ],
          note: L(l, "Inklusive ca. 10 % Ladeverluste. Es lädt immer mit dem kleineren Wert von Wallbox und Auto.", "Includes approx. 10% charging losses. Charging always runs at the lower of wallbox and car power."),
        };
      },
    },

    storage: {
      title: (l) => L(l, "Speicher-Rechner: Lohnt sich ein Akku für mein Balkonkraftwerk?", "Battery calculator: is storage worth it for my balcony solar?"),
      fields: (l) => [
        { id: "wp", type: "number", label: L(l, "Modulleistung (Wp)", "Panel capacity (Wp)"), value: 1800, step: 50, min: 200, max: 2000 },
        { id: "day", type: "select", label: L(l, "Stromverbrauch tagsüber", "Daytime electricity use"), value: "0.55", options: [["0.4", L(l, "Niedrig (tagsüber niemand zu Hause)", "Low (nobody home)")], ["0.55", L(l, "Mittel", "Medium")], ["0.7", L(l, "Hoch (Homeoffice)", "High (home office)")]] },
        { id: "cap", type: "number", label: L(l, "Speicherkapazität (kWh)", "Battery capacity (kWh)"), value: 2, step: 0.1, min: 0.5, max: 16 },
        { id: "cost", type: "number", label: L(l, "Mehrkosten des Speichers (€)", "Extra cost of the battery (€)"), value: 700, step: 10, min: 0, max: 5000 },
        { id: "price", type: "number", label: L(l, "Strompreis (ct/kWh)", "Electricity price (ct/kWh)"), value: 37, step: 1, min: 5, max: 80 },
      ],
      compute(v, l) {
        const kwp = v.wp / 1000;
        const gen = kwp * 950 * 0.9;                // usable yield incl. typical orientation/mounting losses
        const surplus = gen * (1 - v.day);          // what you can't use directly
        const daily = Math.min(v.cap * 0.9, (surplus / 365) * 1.6); // summer-weighted daily surplus
        const extra = Math.min(surplus, daily * 170); // battery only fills on ~170 good days
        const save = (extra * v.price) / 100;
        const payback = save > 0 ? v.cost / save : Infinity;
        const verdict = payback <= 7 ? L(l, "Lohnt sich eher", "Likely worth it") : payback <= 11 ? L(l, "Grenzwertig", "Borderline") : L(l, "Lohnt sich eher nicht", "Likely not worth it");
        const color = payback <= 7 ? "#3c7a3a" : payback <= 11 ? "#c99a1c" : "#b5261f";
        return {
          rows: [
            { label: L(l, "Einschätzung", "Verdict"), value: `<span style="color:${color}">${verdict}</span>`, big: true, html: true },
            { label: L(l, "Amortisiert nach", "Pays back after"), value: Number.isFinite(payback) ? fmt(l, payback, 1) + L(l, " Jahren", " years") : "–", big: true },
            { label: L(l, "Zusätzlich genutzter Solarstrom", "Extra solar power used"), value: fmt(l, extra) + " kWh/" + L(l, "Jahr", "yr") },
            { label: L(l, "Zusätzliche Ersparnis", "Extra savings"), value: fmt(l, save) + " €/" + L(l, "Jahr", "yr") },
            { label: L(l, "Überschuss ohne Speicher", "Surplus without battery"), value: fmt(l, surplus) + " kWh/" + L(l, "Jahr", "yr") },
          ],
          note: L(l, "Schätzung: Der Speicher wird nur an ca. 170 Tagen im Jahr voll, Wirkungsgrad ca. 90 %. Bei über 10 Jahren Amortisation liegt sie oft jenseits der Garantie.", "Estimate: the battery only fills on about 170 days a year, ~90% efficiency. Payback beyond 10 years often exceeds the warranty."),
        };
      },
    },

    evcost: {
      title: (l) => L(l, "Ladekosten-Vergleich: Was kostet Ihr E-Auto im Jahr?", "Charging cost comparison: what does your EV cost per year?"),
      fields: (l) => [
        { id: "km", type: "number", label: L(l, "Kilometer pro Jahr", "Kilometres per year"), value: 15000, step: 500, min: 1000, max: 80000 },
        { id: "use", type: "number", label: L(l, "Verbrauch (kWh/100 km)", "Consumption (kWh/100 km)"), value: 18, step: 0.5, min: 10, max: 40 },
        { id: "home", type: "number", label: L(l, "Anteil zu Hause laden (%)", "Share charged at home (%)"), value: 80, step: 5, min: 0, max: 100 },
        { id: "dc", type: "number", label: L(l, "Anteil Schnelllader (%) – Rest: AC-Säule", "Share at rapid chargers (%) – rest: AC public"), value: 10, step: 5, min: 0, max: 100 },
        { id: "ph", type: "number", label: L(l, "Strompreis zu Hause (ct/kWh)", "Home electricity price (ct/kWh)"), value: 37, step: 1, min: 0, max: 80 },
        { id: "pac", type: "number", label: L(l, "Preis AC-Ladesäule (ct/kWh)", "AC public price (ct/kWh)"), value: 52, step: 1, min: 0, max: 100 },
        { id: "pdc", type: "number", label: L(l, "Preis Schnelllader (ct/kWh)", "Rapid charger price (ct/kWh)"), value: 60, step: 1, min: 0, max: 120 },
      ],
      compute(v, l) {
        const h = Math.min(100, Math.max(0, v.home)) / 100;
        const d = Math.min(1 - h, Math.max(0, v.dc) / 100);
        const a = Math.max(0, 1 - h - d);
        const per100 = (p, loss) => (v.use * loss * p) / 100;
        const c = { h: per100(v.ph, 1.1), a: per100(v.pac, 1.1), d: per100(v.pdc, 1.0) };
        const mix = h * c.h + a * c.a + d * c.d;
        const year = (mix * v.km) / 100;
        const allHome = (c.h * v.km) / 100, allPublic = (c.a * v.km) / 100;
        return {
          rows: [
            { label: L(l, "Ladekosten pro Jahr", "Charging cost per year"), value: fmt(l, year) + " €", big: true },
            { label: L(l, "Kosten pro 100 km", "Cost per 100 km"), value: fmt(l, mix, 2) + " €", big: true },
            { label: L(l, "100 km zu Hause", "100 km at home"), value: fmt(l, c.h, 2) + " €" },
            { label: L(l, "100 km an der AC-Säule", "100 km at AC public"), value: fmt(l, c.a, 2) + " €" },
            { label: L(l, "100 km am Schnelllader", "100 km at rapid charger"), value: fmt(l, c.d, 2) + " €" },
            { label: L(l, "Ersparnis nur zu Hause vs. nur AC-Säule", "Saving all-home vs all-AC public"), value: fmt(l, allPublic - allHome) + " €/" + L(l, "Jahr", "yr") },
          ],
          note: L(l, "Inklusive ca. 10 % Ladeverluste beim AC-Laden. Standardwerte: Haushaltsstrom 37 ct (BDEW 2026), AC 52 ct und DC 60 ct (Verbraucherzentrale, März 2026).", "Includes ~10% losses for AC charging. Defaults: home 37 ct (BDEW 2026), AC 52 ct and DC 60 ct (Verbraucherzentrale, March 2026)."),
        };
      },
    },

    bed: {
      title: (l) => L(l, "Hochbeet-Füllrechner", "Raised bed fill calculator"),
      fields: (l) => [
        { id: "len", type: "number", label: L(l, "Länge (cm)", "Length (cm)"), value: 200, step: 10, min: 30, max: 1000 },
        { id: "wid", type: "number", label: L(l, "Breite (cm)", "Width (cm)"), value: 100, step: 10, min: 30, max: 300 },
        { id: "hei", type: "number", label: L(l, "Höhe (cm)", "Height (cm)"), value: 80, step: 5, min: 20, max: 150 },
        { id: "layer", type: "check", label: L(l, "Schichtmethode (Äste, Laub, Kompost, Erde)", "Layer method (branches, leaves, compost, soil)"), value: true },
        { id: "bag", type: "number", label: L(l, "Sackgröße Erde (Liter)", "Soil bag size (litres)"), value: 40, step: 5, min: 10, max: 100 },
      ],
      compute(v, l) {
        const area = (v.len / 100) * (v.wid / 100); // m²
        const total = area * v.hei * 10; // litres (1 m² × 1 cm = 10 l)
        const H = v.hei;
        let soilCm = H, rows = [];
        if (v.layer) {
          const layers = [
            [L(l, "Äste & grober Schnitt", "Branches & prunings"), Math.min(30, H * 0.35)],
            [L(l, "Rasensoden, Laub", "Turf, leaves"), Math.min(20, H * 0.2)],
            [L(l, "Halbreifer Kompost", "Half-rotted compost"), Math.min(20, H * 0.2)],
          ];
          const used = layers.reduce((s, x) => s + x[1], 0);
          soilCm = Math.max(15, H - used);
          rows = layers.map(([n, cm]) => ({ label: `${n} (${fmt(l, cm)} cm)`, value: fmt(l, area * cm * 10) + " l" }));
        }
        const soil = area * soilCm * 10;
        return {
          rows: [
            { label: L(l, "Gekaufte Erde", "Soil to buy"), value: fmt(l, soil) + " l", big: true },
            { label: L(l, "Säcke Erde", "Bags of soil"), value: fmt(l, Math.ceil(soil / v.bag)) + " × " + v.bag + " l", big: true },
            { label: L(l, "Volumen gesamt", "Total volume"), value: fmt(l, total) + " l" },
            ...rows,
          ],
          note: L(l, "Die Füllung sackt jedes Jahr etwas ab – planen Sie im Frühjahr 10–20 % zum Nachfüllen ein.", "The filling settles every year – plan 10–20% extra for topping up each spring."),
        };
      },
    },

    laminate: {
      title: (l) => L(l, "Laminat-Mengenrechner", "Laminate quantity calculator"),
      fields: (l) => [
        { id: "len", type: "number", label: L(l, "Raumlänge (m)", "Room length (m)"), value: 4, step: 0.1, min: 0.5, max: 30 },
        { id: "wid", type: "number", label: L(l, "Raumbreite (m)", "Room width (m)"), value: 3.5, step: 0.1, min: 0.5, max: 30 },
        { id: "waste", type: "select", label: L(l, "Raumform", "Room shape"), value: "0.08", options: [["0.06", L(l, "Rechteckig, gerade verlegt", "Rectangular, straight")], ["0.12", L(l, "Viele Ecken & Nischen", "Many corners & recesses")], ["0.15", L(l, "Diagonal verlegt", "Laid diagonally")], ["0.08", L(l, "Normal", "Normal")]] },
        { id: "pack", type: "number", label: L(l, "m² pro Paket", "m² per pack"), value: 2.2, step: 0.01, min: 0.5, max: 5 },
        { id: "price", type: "number", label: L(l, "Preis pro Paket (€)", "Price per pack (€)"), value: 25, step: 1, min: 0, max: 300 },
      ],
      compute(v, l) {
        const area = v.len * v.wid;
        const need = area * (1 + Number(v.waste));
        const packs = Math.ceil(need / v.pack);
        const skirting = 2 * (v.len + v.wid) * 1.05;
        return {
          rows: [
            { label: L(l, "Pakete kaufen", "Packs to buy"), value: fmt(l, packs), big: true },
            { label: L(l, "Kosten Laminat", "Laminate cost"), value: fmt(l, packs * v.price) + " €", big: true },
            { label: L(l, "Raumfläche", "Floor area"), value: fmt(l, area, 1) + " m²" },
            { label: L(l, "Inkl. Verschnitt", "Incl. offcuts"), value: fmt(l, need, 1) + " m²" },
            { label: L(l, "Trittschalldämmung", "Underlay"), value: fmt(l, area * 1.05, 1) + " m²" },
            { label: L(l, "Sockelleisten (ca.)", "Skirting (approx.)"), value: fmt(l, skirting, 1) + " m" },
          ],
          note: L(l, "Türöffnungen sind bei den Sockelleisten nicht abgezogen. Kaufen Sie lieber ein Paket mehr.", "Door openings are not subtracted from the skirting length. Better buy one extra pack."),
        };
      },
    },

    dew: {
      title: (l) => L(l, "Schimmel-Risiko-Check (Taupunkt)", "Mould risk check (dew point)"),
      fields: (l) => [
        { id: "t", type: "number", label: L(l, "Raumtemperatur (°C)", "Room temperature (°C)"), value: 20, step: 0.5, min: 5, max: 35 },
        { id: "rh", type: "number", label: L(l, "Luftfeuchtigkeit (%)", "Relative humidity (%)"), value: 65, step: 1, min: 10, max: 100 },
        { id: "wall", type: "number", label: L(l, "Temperatur der Wand/Ecke (°C)", "Wall/corner surface temperature (°C)"), value: 14, step: 0.5, min: -5, max: 35 },
      ],
      compute(v, l) {
        const a = 17.62, b = 243.12;
        const g = Math.log(v.rh / 100) + (a * v.t) / (b + v.t);
        const dew = (b * g) / (a - g);
        // relative humidity directly at the wall surface
        const es = (T) => 6.112 * Math.exp((a * T) / (b + T));
        const rhWall = Math.min(100, (v.rh * es(v.t)) / es(v.wall));
        let risk, color;
        if (v.wall <= dew) { risk = L(l, "Sehr hoch – Wasser kondensiert an der Wand", "Very high – water condenses on the wall"); color = "#b5261f"; }
        else if (rhWall >= 80) { risk = L(l, "Hoch – Schimmel kann wachsen", "High – mould can grow"); color = "#c96a1c"; }
        else if (rhWall >= 70) { risk = L(l, "Erhöht – im Blick behalten", "Elevated – keep an eye on it"); color = "#c99a1c"; }
        else { risk = L(l, "Gering", "Low"); color = "#3c7a3a"; }
        return {
          rows: [
            { label: L(l, "Schimmelrisiko", "Mould risk"), value: `<span style="color:${color}">${risk}</span>`, big: true, html: true },
            { label: L(l, "Feuchte direkt an der Wand", "Humidity at the wall surface"), value: fmt(l, rhWall) + " %", big: true },
            { label: L(l, "Taupunkt", "Dew point"), value: fmt(l, dew, 1) + " °C" },
          ],
          note: L(l, "Schimmel wächst meist ab ca. 80 % Feuchte an der Oberfläche. Die Wandtemperatur messen Sie mit einem Infrarot-Thermometer in der kältesten Ecke.", "Mould usually grows above approx. 80% humidity at the surface. Measure wall temperature in the coldest corner with an infrared thermometer."),
        };
      },
    },
  };

  const SITE = "https://nestmeister.de";
  const PAGE = {
    solar: { de: "/de/energie/balkonkraftwerk-regeln/", en: "/en/energy/plug-in-solar-germany/" },
    heating: { de: "/de/energie/heizkosten-sparen/", en: "/en/energy/reduce-heating-costs/" },
    wallbox: { de: "/de/e-auto/wallbox-installieren/", en: "/en/ev-charging/install-wallbox-germany/" },
    bed: { de: "/de/garten/hochbeet-anlegen/", en: "/en/garden/build-raised-garden-bed/" },
    laminate: { de: "/de/wohnen/laminat-verlegen/", en: "/en/home/how-to-lay-laminate-flooring/" },
    dew: { de: "/de/wohnen/schimmel-im-bad-entfernen/", en: "/en/home/remove-bathroom-mould/" },
    storage: { de: "/de/energie/balkonkraftwerk-mit-speicher/", en: "/en/energy/balcony-solar-battery-storage/" },
    evcost: { de: "/de/e-auto/e-auto-laden-kosten/", en: "/en/ev-charging/ev-charging-costs-germany/" },
  };

  function render(el) {
    const key = el.dataset.tool, l = el.dataset.lang || "de", tool = TOOLS[key];
    if (!tool) return;
    const embedded = el.dataset.embed === "1";
    const fields = tool.fields(l);
    const uid = "c" + Math.random().toString(36).slice(2, 7);
    const inputs = fields.map((f) => {
      const id = `${uid}-${f.id}`;
      if (f.type === "select")
        return `<label class="calc-f"><span>${f.label}</span><select id="${id}" data-k="${f.id}">${f.options.map(([val, t]) => `<option value="${val}"${val === f.value ? " selected" : ""}>${t}</option>`).join("")}</select></label>`;
      if (f.type === "check")
        return `<label class="calc-c"><input type="checkbox" id="${id}" data-k="${f.id}"${f.value ? " checked" : ""}><span>${f.label}</span></label>`;
      return `<label class="calc-f"><span>${f.label}</span><input type="number" inputmode="decimal" id="${id}" data-k="${f.id}" value="${f.value}" step="${f.step}" min="${f.min}" max="${f.max}"></label>`;
    }).join("");
    const embedUrl = `${SITE}/embed/${key}/${l}/`;
    const code = `<iframe src="${embedUrl}" width="100%" height="640" style="border:0;max-width:720px" loading="lazy" title="${tool.title(l).replace(/"/g, "&quot;")}"></iframe>\n<p style="font-size:13px">${L(l, "Rechner von", "Calculator by")} <a href="${SITE}${PAGE[key][l]}">Nestmeister</a></p>`;
    el.innerHTML = `
      <div class="calc-head"><span class="calc-badge">${L(l, "Rechner", "Calculator")}</span><h2 class="calc-title">${tool.title(l)}</h2></div>
      <div class="calc-body">
        <form class="calc-in" onsubmit="return false">${inputs}</form>
        <div class="calc-out" aria-live="polite"></div>
      </div>
      <p class="calc-note"></p>
      <div class="calc-foot">
        ${embedded
          ? `<a href="${SITE}${PAGE[key][l]}" target="_blank" rel="noopener">${L(l, "Rechner von Nestmeister – zum Ratgeber", "Calculator by Nestmeister – read the guide")} →</a>`
          : `<button type="button" class="calc-share">${L(l, "Ergebnis teilen", "Share result")}</button><button type="button" class="calc-embed">&lt;/&gt; ${L(l, "Rechner auf Ihrer Website einbinden", "Embed this calculator on your site")}</button>`}
      </div>
      ${embedded ? "" : `<div class="calc-code" hidden><p>${L(l, "Kostenlos für Ihre Website, Ihren Blog oder Ihr Forum. Einfach diesen Code kopieren:", "Free for your website, blog or forum. Just copy this code:")}</p><textarea readonly rows="4"></textarea><button type="button" class="calc-copy">${L(l, "Code kopieren", "Copy code")}</button></div>`}`;

    const out = el.querySelector(".calc-out"), note = el.querySelector(".calc-note");
    const read = () => {
      const v = {};
      el.querySelectorAll("[data-k]").forEach((i) => {
        v[i.dataset.k] = i.type === "checkbox" ? i.checked : i.tagName === "SELECT" ? parseFloat(i.value) : parseFloat(String(i.value).replace(",", "."));
      });
      return v;
    };
    const update = () => {
      const r = tool.compute(read(), l);
      out.innerHTML = r.rows.map((x) => `<div class="calc-r${x.big ? " big" : ""}"><span>${x.label}</span><b>${x.value}</b></div>`).join("");
      note.textContent = r.note || "";
      el._lastText = r.rows.filter((x) => x.big).map((x) => `${x.label}: ${x.value.replace(/<[^>]+>/g, "")}`).join(" · ");
    };
    el.addEventListener("input", update);
    el.addEventListener("change", update);
    update();

    if (!embedded) {
      const box = el.querySelector(".calc-code"), ta = box.querySelector("textarea");
      ta.value = code;
      el.querySelector(".calc-embed").onclick = () => { box.hidden = !box.hidden; if (!box.hidden) ta.select(); };
      el.querySelector(".calc-copy").onclick = async (e) => {
        try { await navigator.clipboard.writeText(code); } catch { ta.select(); document.execCommand && document.execCommand("copy"); }
        e.target.textContent = L(l, "Kopiert ✓", "Copied ✓");
      };
      el.querySelector(".calc-share").onclick = async (e) => {
        const text = `${tool.title(l)} – ${el._lastText}`;
        const url = SITE + PAGE[key][l] + "#rechner";
        try {
          if (navigator.share) await navigator.share({ title: tool.title(l), text, url });
          else { await navigator.clipboard.writeText(`${text}\n${url}`); e.target.textContent = L(l, "Link kopiert ✓", "Link copied ✓"); }
        } catch {}
      };
    }
  }

  const run = () => document.querySelectorAll(".calc[data-tool]").forEach(render);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run);
  else run();
})();
