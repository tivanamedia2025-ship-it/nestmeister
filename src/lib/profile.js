// "Mein Zuhause" – per-visitor home profile (stored only in the visitor's browser, never sent anywhere).
// Each article key gets a rule: tokens joined by "+" that must ALL match the profile.
// Empty string = useful for everyone (shown as a filler, never badged).
// Tokens: g garden · o balcony or garden · h house · f gas/oil heating · hp heat pump · p has PV · np no PV
//         e EV owned or planned · ep EV planned (not yet bought) · he heat pump or EV (flexible tariff)
export const RULES = {
  "wall-mould": "", "bathroom-mould": "", "indoor-humidity": "", "draught-proofing": "", "sealant-renewal": "",
  "drain-unblock": "", "wall-painting": "", "wallpaper-removal": "", "wallpapering": "", "laminate-flooring": "", "vinyl-flooring": "",
  "lawn-scarifying": "g", "lawn-sowing": "g", "hedge-trimming": "g", "fruit-tree-pruning": "g", "composting": "g",
  "raised-bed": "g", "raised-bed-planting": "g", "rose-pruning": "g", "tomatoes": "o", "bird-feeding": "o",
  "plug-in-solar": "o+np", "balcony-storage": "o", "save-electricity": "", "dynamic-tariff": "he",
  "heating-costs": "", "bleed-radiator": "", "thermostat-settings": "", "hydraulic-balancing": "h",
  "heat-pump-cost": "f+h", "heat-pump-old-house": "f+h", "solar-cost": "h+np", "solar-surplus-charging": "p+e",
  "wallbox-install": "e+h", "wallbox-grant": "e+h", "ev-charging-costs": "e", "ev-winter": "e", "ev-battery": "e",
  "socket-charging": "e", "charging-cable": "e", "bidirectional-charging": "e+p", "used-ev": "ep",
  "window-condensation": "", "floor-tiling": "", "overwinter-pots": "o", "hydrangea-pruning": "g",
  "home-battery": "h+p", "infrared-heating": "", "thg-quota": "e", "ev-tax": "e",
  "grout-cleaning": "", "floor-sanding": "", "seed-starting": "o", "lavender-pruning": "o",
  "smart-meter": "he", "loft-insulation": "h", "public-charging": "e", "ev-grant": "ep",
};

export const PROFILE_TEXT = {
  de: {
    kicker: "Mein Zuhause · 20 Sekunden",
    title: "Zeigen Sie uns Ihr Zuhause – wir zeigen Ihnen, was passt",
    lead: "Fünf Klicks, und Nestmeister sortiert über 40 Ratgeber nach Ihrer Wohnsituation. Passende Anleitungen tragen danach überall auf der Seite ein Zeichen.",
    privacy: "Wird nur in diesem Browser gespeichert. Nichts davon wird an uns oder Dritte übertragen.",
    q: {
      t: ["Ich wohne in", [["flat", "einer Wohnung", "building-2"], ["house", "einem Haus", "house"]]],
      o: ["Draußen habe ich", [["none", "nichts", "ban"], ["balcony", "einen Balkon", "sun"], ["garden", "einen Garten", "sprout"]]],
      h: ["Geheizt wird mit", [["gas", "Gas", "flame"], ["oil", "Öl", "droplets"], ["hp", "Wärmepumpe", "fan"], ["district", "Fernwärme / anders", "thermometer"]]],
      p: ["Solarstrom", [["0", "noch nicht", "cloud"], ["1", "habe ich", "sun-medium"]]],
      e: ["E-Auto", [["no", "kein Thema", "ban"], ["plan", "geplant", "car"], ["yes", "fahre ich", "car-front"]]],
    },
    picks: "Ihre passenden Ratgeber",
    empty: "Wählen Sie oben aus – Ihre Auswahl erscheint sofort hier.",
    reset: "Profil löschen",
    badge: "Passt zu Ihrem Zuhause",
    saved: "Gespeichert",
  },
  en: {
    kicker: "My home · 20 seconds",
    title: "Tell us about your home – we'll show you what fits",
    lead: "Five clicks and Nestmeister sorts 40+ guides by your living situation. Matching guides then carry a marker everywhere on the site.",
    privacy: "Stored only in this browser. None of it is sent to us or anyone else.",
    q: {
      t: ["I live in", [["flat", "a flat", "building-2"], ["house", "a house", "house"]]],
      o: ["Outside I have", [["none", "nothing", "ban"], ["balcony", "a balcony", "sun"], ["garden", "a garden", "sprout"]]],
      h: ["I heat with", [["gas", "gas", "flame"], ["oil", "oil", "droplets"], ["hp", "a heat pump", "fan"], ["district", "district / other", "thermometer"]]],
      p: ["Solar panels", [["0", "not yet", "cloud"], ["1", "I have them", "sun-medium"]]],
      e: ["Electric car", [["no", "not for me", "ban"], ["plan", "planning one", "car"], ["yes", "I drive one", "car-front"]]],
    },
    picks: "Your matching guides",
    empty: "Choose above – your picks appear here straight away.",
    reset: "Clear profile",
    badge: "Fits your home",
    saved: "Saved",
  },
};
