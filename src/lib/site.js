// ── Site settings: change the brand here ──────────────────────────────
export const SITE = {
  name: "Nestmeister",
  tagline: { de: "Ratgeber für Haus, Garten & Energie", en: "Guides for home, garden & energy" },
  email: "redaktion@nestmeister.de", // set up forwarding with Cloudflare Email Routing
  defaultLang: "de",
};

export const LANGS = ["de", "en"];

export const CATEGORIES = {
  home: {
    de: { slug: "wohnen", name: "Wohnen & Renovieren", desc: "Renovieren, reparieren und gesund wohnen: Schritt-für-Schritt-Anleitungen für Eigentümer und Mieter." },
    en: { slug: "home", name: "Home & Renovation", desc: "Renovate, repair and live healthier: step-by-step guides for owners and renters." },
    color: "#b5562f",
  },
  garden: {
    de: { slug: "garten", name: "Garten & Balkon", desc: "Anbauen, pflegen, gestalten: praktische Gartenratgeber für jede Fläche." },
    en: { slug: "garden", name: "Garden & Balcony", desc: "Grow, care, design: practical garden guides for any space." },
    color: "#4f7a3a",
  },
  energy: {
    de: { slug: "energie", name: "Energie & Solar", desc: "Strom erzeugen, Heizkosten senken, Förderungen verstehen." },
    en: { slug: "energy", name: "Energy & Solar", desc: "Generate power, cut heating costs, understand the rules." },
    color: "#c99a1c",
  },
  ev: {
    de: { slug: "e-auto", name: "E-Auto zu Hause", desc: "Laden an der eigenen Wallbox, mit Solarstrom und zu fairen Kosten." },
    en: { slug: "ev-charging", name: "EV Charging at Home", desc: "Charging at your own wallbox, with solar power and at fair cost." },
    color: "#2f6f88",
  },
};

// Static pages: key -> slug per language
export const PAGES = {
  tools: { de: "rechner", en: "calculators" },
  calendar: { de: "kalender", en: "calendar" },
  about: { de: "ueber-uns", en: "about" },
  advertise: { de: "werben", en: "advertise" },
  editorial: { de: "redaktionelle-richtlinien", en: "editorial-policy" },
  contact: { de: "kontakt", en: "contact" },
  imprint: { de: "impressum", en: "legal-notice" },
  privacy: { de: "datenschutz", en: "privacy" },
  saved: { de: "merkliste", en: "saved" },
};

export const T = {
  de: {
    latest: "Neueste Ratgeber",
    allIn: "Alle Artikel",
    readMore: "Weiterlesen",
    minRead: "Min. Lesezeit",
    updated: "Aktualisiert",
    published: "Veröffentlicht",
    toc: "Inhalt",
    faq: "Häufige Fragen",
    related: "Das könnte Sie auch interessieren",
    by: "Von",
    team: "Nestmeister-Redaktion",
    teamBio: "Unsere Redaktion recherchiert jeden Ratgeber anhand offizieller Quellen und aktualisiert ihn, wenn sich Regeln oder Preise ändern.",
    home: "Startseite",
    topics: "Themen",
    switchLang: "English",
    summary: "Das Wichtigste in Kürze",
    sources: "Quellen",
    heroTitle: "Besser wohnen, klüger sparen.",
    heroText: "Verständliche Ratgeber für Haus, Garten, Energie und das E-Auto zu Hause. Recherchiert, praxisnah und ohne Fachchinesisch.",
    company: "Über Nestmeister",
    legal: "Rechtliches",
    notFound: "Seite nicht gefunden",
  },
  en: {
    latest: "Latest guides",
    allIn: "All articles",
    readMore: "Read more",
    minRead: "min read",
    updated: "Updated",
    published: "Published",
    toc: "Contents",
    faq: "Frequently asked questions",
    related: "You might also like",
    by: "By",
    team: "Nestmeister editorial team",
    teamBio: "Our editors research every guide using official sources and update it when rules or prices change.",
    home: "Home",
    topics: "Topics",
    switchLang: "Deutsch",
    summary: "Key points",
    sources: "Sources",
    heroTitle: "Live better, save smarter.",
    heroText: "Clear guides for your home, garden, energy and charging an EV at home. Researched, practical and jargon-free.",
    company: "About Nestmeister",
    legal: "Legal",
    notFound: "Page not found",
  },
};

export const catByKey = (key, lang) => ({ key, ...CATEGORIES[key][lang], color: CATEGORIES[key].color });
export const catBySlug = (slug, lang) => {
  const key = Object.keys(CATEGORIES).find((k) => CATEGORIES[k][lang].slug === slug);
  return key ? catByKey(key, lang) : null;
};
export const pageUrl = (key, lang) => `/${lang}/${PAGES[key][lang]}/`;
export const articleUrl = (a) => `/${a.data.lang}/${CATEGORIES[a.data.category][a.data.lang].slug}/${a.data.slug}/`;

export function fmtDate(d, lang) {
  return new Date(d).toLocaleDateString(lang === "de" ? "de-DE" : "en-GB", { day: "numeric", month: "long", year: "numeric" });
}

// Interactive calculators (logic lives in /public/calc.js)
export const TOOLS = [
  { key: "solar", article: ["plug-in-solar"], icon: "☀️", de: ["Balkonkraftwerk-Rechner", "Ersparnis und Amortisation für Ihren Balkon"], en: ["Balcony solar calculator", "Savings and payback for your balcony"] },
  { key: "heating", article: ["heating-costs"], icon: "🔥", de: ["Heizkosten-Sparrechner", "Was 1–2 °C weniger wirklich bringen"], en: ["Heating savings calculator", "What 1–2 °C lower really saves"] },
  { key: "storage", article: ["balcony-storage"], icon: "🔋", de: ["Speicher-Rechner", "Lohnt sich ein Speicher fürs Balkonkraftwerk?"], en: ["Battery storage calculator", "Is a battery worth it for balcony solar?"] },
  { key: "evcost", article: ["ev-charging-costs"], icon: "💶", de: ["Ladekosten-Vergleich", "Zu Hause vs. Ladesäule vs. Schnelllader"], en: ["Charging cost comparison", "Home vs public vs rapid chargers"] },
  { key: "wallbox", article: ["wallbox-install"], icon: "🔌", de: ["E-Auto-Laderechner", "Ladezeit und Kosten pro Ladung"], en: ["EV charging calculator", "Charging time and cost per charge"] },
  { key: "dew", article: ["bathroom-mould", "wall-mould"], icon: "💧", de: ["Schimmel-Risiko-Check", "Taupunkt und Feuchte an der Wand"], en: ["Mould risk check", "Dew point and wall humidity"] },
  { key: "bed", article: ["raised-bed"], icon: "🌱", de: ["Hochbeet-Füllrechner", "Wie viel Erde und Material Sie brauchen"], en: ["Raised bed fill calculator", "How much soil and material you need"] },
  { key: "laminate", article: ["laminate-flooring"], icon: "🪵", de: ["Laminat-Mengenrechner", "Pakete, Kosten und Sockelleisten"], en: ["Laminate quantity calculator", "Packs, cost and skirting"] },
];
export const toolForArticle = (articleKey) => TOOLS.find((t) => t.article.includes(articleKey));
