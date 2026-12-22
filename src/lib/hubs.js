// Topic hubs: each category page is a pillar page with an ordered learning path.
// `path` lists article keys in reading order, with the "job" each step does for the reader.
export const HUBS = {
  home: {
    emoji: "🏠",
    de: {
      h1: "Wohnen & Renovieren: der komplette Ratgeber",
      lead: "Gesund wohnen und selbst renovieren, ohne teure Fehler. Hier finden Sie alles zu Schimmel, Raumklima und Böden: erst verstehen, was im Raum passiert, dann gezielt handeln. Jede Anleitung hat einen Rechner, Kosten in Euro und Quellen.",
      path: [
        ["wall-mould", "Erkennen", "Ist es Schimmel, und wie schlimm ist es?"],
        ["bathroom-mould", "Beheben", "Feuchte Räume dauerhaft schimmelfrei bekommen"],
        ["laminate-flooring", "Renovieren", "Neuer Boden an einem Wochenende"],
        ["vinyl-flooring", "Alternative", "Vinyl: wasserfest und leise verlegen"],
        ["indoor-humidity", "Vorbeugen", "Luftfeuchtigkeit messen und im grünen Bereich halten"],
        ["wallpaper-removal", "Renovieren", "Alte Tapete schnell und sauber entfernen"],
        ["draught-proofing", "Abdichten", "Zugluft am Fenster finden und stoppen"],
        ["wall-painting", "Streichen", "Wand streifenfrei streichen wie vom Profi"],
        ["sealant-renewal", "Abdichten", "Silikonfuge im Bad erneuern"],
        ["drain-unblock", "Reparieren", "Verstopften Abfluss selbst frei bekommen"],
        ["wallpapering", "Tapezieren", "Tapete anbringen wie vom Profi"],
        ["window-condensation", "Vorbeugen", "Kondenswasser am Fenster stoppen"],
        ["floor-tiling", "Renovieren", "Fliesen verlegen Schritt für Schritt"],
      ],
    },
    en: {
      h1: "Home & Renovation: the complete guide",
      lead: "Live healthier and renovate yourself without costly mistakes. Everything on mould, indoor climate and floors: first understand what is happening in the room, then act. Every guide has a calculator, costs in euros and sources.",
      path: [
        ["wall-mould", "Diagnose", "Is it mould, and how bad is it?"],
        ["bathroom-mould", "Fix", "Keep damp rooms mould-free for good"],
        ["laminate-flooring", "Renovate", "A new floor in one weekend"],
        ["vinyl-flooring", "Alternative", "Vinyl: waterproof and quiet underfoot"],
        ["indoor-humidity", "Prevent", "Measure humidity and keep it in the healthy range"],
        ["wallpaper-removal", "Redecorate", "Strip old wallpaper quickly and cleanly"],
        ["draught-proofing", "Seal", "Find and stop window draughts"],
        ["wall-painting", "Paint", "Paint a wall streak-free"],
        ["sealant-renewal", "Reseal", "Reseal a bath or shower"],
        ["drain-unblock", "Fix", "Unblock a sink, shower or toilet yourself"],
        ["wallpapering", "Wallpaper", "Hang wallpaper like a pro"],
        ["window-condensation", "Prevent", "Stop condensation on windows"],
        ["floor-tiling", "Renovate", "Tile a floor step by step"],
      ],
    },
  },
  garden: {
    emoji: "🌱",
    de: {
      h1: "Garten & Balkon: der komplette Ratgeber",
      lead: "Vom leeren Beet zur ersten Ernte. Wir führen Sie Schritt für Schritt: Hochbeet bauen und richtig schichten, dann sinnvoll bepflanzen, mit Pflanzplan und Mischkultur. Dazu der passende Monat für jede Aufgabe.",
      path: [
        ["raised-bed", "Bauen", "Hochbeet anlegen und richtig befüllen"],
        ["raised-bed-planting", "Bepflanzen", "Pflanzplan, Mischkultur und Fruchtfolge"],
        ["tomatoes", "Ernten", "Tomaten pflanzen, pflegen und gesund halten"],
        ["lawn-scarifying", "Pflegen", "Rasen vertikutieren und Moos loswerden"],
        ["rose-pruning", "Schneiden", "Rosen richtig schneiden – je nach Rosenklasse"],
        ["hedge-trimming", "In Form", "Hecke schneiden: wann erlaubt, wie oft, wie"],
        ["composting", "Kreislauf", "Kompost anlegen und eigene Erde gewinnen"],
        ["lawn-sowing", "Neu anlegen", "Rasen säen – Zeitpunkt, Mischung, Pflege"],
        ["fruit-tree-pruning", "Schneiden", "Obstbäume richtig schneiden – Sommer oder Winter"],
        ["bird-feeding", "Natur", "Vögel im Winter richtig füttern"],
        ["overwinter-pots", "Überwintern", "Kübelpflanzen frostsicher überwintern"],
        ["hydrangea-pruning", "Schneiden", "Hortensien richtig schneiden – nach Sorte"],
      ],
    },
    en: {
      h1: "Garden & Balcony: the complete guide",
      lead: "From an empty bed to your first harvest. We take you step by step: build and layer a raised bed, then plant it well, with a planting plan and companion planting. Plus the right month for every job.",
      path: [
        ["raised-bed", "Build", "Build and fill a raised bed"],
        ["raised-bed-planting", "Plant", "Planting plan, companions and rotation"],
        ["tomatoes", "Harvest", "Grow healthy tomatoes from seed to harvest"],
        ["lawn-scarifying", "Maintain", "Scarify the lawn and beat the moss"],
        ["rose-pruning", "Prune", "Prune roses the right way for each type"],
        ["hedge-trimming", "Shape", "When and how to cut hedges"],
        ["composting", "Recycle", "Make your own compost"],
        ["lawn-sowing", "Sow", "Sow grass seed for a thick lawn"],
        ["fruit-tree-pruning", "Prune", "Prune fruit trees – winter or summer"],
        ["bird-feeding", "Wildlife", "Feed garden birds properly in winter"],
        ["overwinter-pots", "Overwinter", "Protect potted plants over winter"],
        ["hydrangea-pruning", "Prune", "Prune hydrangeas by type"],
      ],
    },
  },
  energy: {
    emoji: "☀️",
    de: {
      h1: "Energie & Solar: der komplette Ratgeber",
      lead: "Weniger zahlen für Strom und Wärme. Starten Sie mit dem Balkonkraftwerk, prüfen Sie dann, ob sich ein Speicher lohnt, und senken Sie zuletzt die Heizkosten. Alle Zahlen mit dem Strompreis 2026 gerechnet, alle Regeln mit Quelle.",
      path: [
        ["plug-in-solar", "Starten", "Balkonkraftwerk: Regeln, Anmeldung, Ertrag"],
        ["balcony-storage", "Optimieren", "Lohnt sich ein Speicher dazu?"],
        ["heating-costs", "Sparen", "Heizkosten senken ohne Sanierung"],
        ["bleed-radiator", "Warten", "Heizung entlüften und Druck prüfen"],
        ["heat-pump-cost", "Umsteigen", "Wärmepumpe: Kosten, Förderung, Betrieb"],
        ["hydraulic-balancing", "Optimieren", "Hydraulischer Abgleich: gleichmäßig warm, weniger Verbrauch"],
        ["dynamic-tariff", "Tarif", "Dynamischer Stromtarif: für wen er sich lohnt"],
        ["solar-cost", "Investieren", "Photovoltaik: Kosten, Ertrag, Amortisation"],
        ["save-electricity", "Sparen", "Strom sparen: 40 Tipps mit Spar-Tabellen"],
        ["thermostat-settings", "Einstellen", "Thermostat-Stufen verstehen und richtig einstellen"],
        ["heat-pump-old-house", "Umsteigen", "Wärmepumpe im Altbau: Test, Kosten, Förderung"],
        ["home-battery", "Speichern", "Stromspeicher: Kosten, Größe, Amortisation"],
        ["infrared-heating", "Vergleichen", "Infrarotheizung: wann sie sich lohnt"],
      ],
    },
    en: {
      h1: "Energy & Solar: the complete guide",
      lead: "Pay less for power and heat. Start with balcony solar, then check whether a battery pays off, and finally cut your heating bill. All figures use 2026 electricity prices, every rule comes with a source.",
      path: [
        ["plug-in-solar", "Start", "Balcony solar: rules, registration, yield"],
        ["balcony-storage", "Optimise", "Is a battery worth adding?"],
        ["heating-costs", "Save", "Cut heating costs without a renovation"],
        ["bleed-radiator", "Maintain", "Bleed radiators and check the pressure"],
        ["heat-pump-cost", "Switch", "Heat pump: costs, grants, running costs"],
        ["hydraulic-balancing", "Optimise", "Balance radiators for even heat and lower bills"],
        ["dynamic-tariff", "Tariff", "Dynamic electricity tariffs: who saves"],
        ["solar-cost", "Invest", "Solar panel costs and payback"],
        ["save-electricity", "Save", "Cut your electricity bill: 40 tips"],
        ["thermostat-settings", "Set", "Understand radiator thermostat numbers"],
        ["heat-pump-old-house", "Switch", "Heat pump in an older house: test, costs, grants"],
        ["home-battery", "Store", "Home battery: cost, size, payback"],
        ["infrared-heating", "Compare", "Infrared heating panels: are they worth it?"],
      ],
    },
  },
  ev: {
    emoji: "🔌",
    de: {
      h1: "E-Auto zu Hause laden: der komplette Ratgeber",
      lead: "Günstig und sicher zu Hause laden. Erst die Wallbox: Anmeldung, Elektriker, Kosten. Dann die Rechnung im Alltag: Was kostet Laden zu Hause, an der Säule und am Schnelllader wirklich?",
      path: [
        ["wallbox-install", "Installieren", "Wallbox: Kosten, Anmeldung, Förderung"],
        ["ev-charging-costs", "Rechnen", "Laden zu Hause vs. Ladesäule"],
        ["wallbox-grant", "Fördern", "Welche Zuschüsse es 2026 noch gibt"],
        ["bidirectional-charging", "Weiterdenken", "Das E-Auto als Stromspeicher"],
        ["solar-surplus-charging", "Solar laden", "E-Auto mit eigenem PV-Überschuss laden"],
        ["socket-charging", "Notlösung", "Sicher an der Steckdose laden"],
        ["ev-winter", "Winter", "Reichweite und Laden bei Kälte"],
        ["ev-battery", "Langlebig", "Akku-Lebensdauer verstehen und verlängern"],
        ["charging-cable", "Ausrüsten", "Das richtige Ladekabel wählen"],
        ["used-ev", "Kaufen", "Gebrauchtes E-Auto sicher kaufen"],
        ["thg-quota", "Prämie", "THG-Quote: jährliche Prämie sichern"],
        ["ev-tax", "Steuer", "Kfz-Steuer und Dienstwagen beim E-Auto"],
      ],
    },
    en: {
      h1: "EV charging at home: the complete guide",
      lead: "Charge cheaply and safely at home. First the wallbox: registration, electrician, costs. Then the everyday maths: what does charging at home, at a public post and at a rapid charger really cost?",
      path: [
        ["wallbox-install", "Install", "Wallbox: costs, registration, grants"],
        ["ev-charging-costs", "Compare", "Home vs public charging costs"],
        ["wallbox-grant", "Funding", "Which grants still exist in 2026"],
        ["bidirectional-charging", "Next level", "Your EV as a home battery"],
        ["solar-surplus-charging", "Solar", "Charge your EV from your own solar panels"],
        ["socket-charging", "Backup", "Charging safely from a 3-pin plug"],
        ["ev-winter", "Winter", "Range and charging in the cold"],
        ["ev-battery", "Longevity", "How long EV batteries really last"],
        ["charging-cable", "Equip", "Choose the right charging cable"],
        ["used-ev", "Buy", "Buy a used EV with confidence"],
        ["thg-quota", "Bonus", "THG quota: claim your yearly payment"],
        ["ev-tax", "Tax", "Electric car tax: VED, company cars, Germany"],
      ],
    },
  },
};

export const HUB_TEXT = {
  de: {
    guide: "Ratgeber", guides: "Ratgeber", calcs: "Rechner", updated: "Aktualisiert",
    path: "Start hier: Ihr Weg in", steps: "Schritten", step: "Schritt",
    calcTitle: "Gleich ausrechnen", season: "Was ist wann dran?", seasonSub: "Die Aufgaben dieses Themas übers Jahr. Der aktuelle Monat ist markiert.",
    faq: "Häufige Fragen zum Thema", all: "Alle Ratgeber", read: "min Lesezeit",
    next: "Nächster Schritt im Themen-Guide", hub: "Zum kompletten Themen-Guide", done: "Sie haben den Themen-Guide durch. Weiter mit:",
    jump: ["Lernpfad", "Rechner", "Kalender", "FAQ", "Alle Ratgeber"],
  },
  en: {
    guide: "guide", guides: "guides", calcs: "calculators", updated: "Updated",
    path: "Start here: your path in", steps: "steps", step: "Step",
    calcTitle: "Work it out now", season: "What to do when", seasonSub: "This topic's jobs through the year. The current month is highlighted.",
    faq: "Frequently asked questions", all: "All guides", read: "min read",
    next: "Next step in this topic guide", hub: "See the full topic guide", done: "You've finished this topic guide. Continue with:",
    jump: ["Path", "Calculators", "Calendar", "FAQ", "All guides"],
  },
};

// Position of an article in its hub path: { hub, index, next, total } or null.
export function hubPosition(category, key, lang) {
  const h = HUBS[category]?.[lang];
  if (!h) return null;
  const i = h.path.findIndex((p) => p[0] === key);
  if (i < 0) return null;
  return { index: i, total: h.path.length, next: h.path[i + 1] || null };
}
