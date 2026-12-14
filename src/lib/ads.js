// ── Advertising offer: EDIT PRICES & TEXTS HERE ─────────────────────────
// Set to true when you are ready to sell sponsored content. While false, the
// advertise page and all links to it are left out of the site entirely.
export const ADS_ENABLED = false;

export const ADS = {
  formats: [
    {
      id: "article", icon: "📝", price: 120,
      de: { name: "Gesponserter Ratgeber", unit: " / Beitrag", desc: "Ein redaktioneller Ratgeber (800–1.200 Wörter) zu Ihrem Thema, passend zu unseren Lesern.", incl: ["Text von uns oder von Ihnen (wir prüfen)", "1 Link zu Ihrer Seite", "Eigene Illustration & Social-Bild", "Dauerhaft online"] },
      en: { name: "Sponsored guide", unit: " / article", desc: "An editorial guide (800–1,200 words) on your topic, written for our readers.", incl: ["Written by us or by you (we review)", "1 link to your site", "Custom illustration & social image", "Stays online permanently"] },
    },
    {
      id: "mention", icon: "🔗", price: 60,
      de: { name: "Erwähnung im Ratgeber", unit: " / Erwähnung", desc: "Eine passende Ergänzung mit Link in einem bestehenden, bereits indexierten Ratgeber.", incl: ["Thematisch passender Artikel", "Bestehende Seite mit Historie", "Kurzer Absatz + Link", "Schnell umgesetzt"] },
      en: { name: "Mention in a guide", unit: " / mention", desc: "A relevant addition with a link in an existing, already indexed guide.", incl: ["Topically matching article", "Existing page with history", "Short paragraph + link", "Fast turnaround"] },
    },
    {
      id: "calculator", icon: "🧮", price: 150, featured: true,
      de: { name: "Rechner-Sponsoring", unit: " / Monat", desc: "Ihre Marke unter dem Ergebnis eines unserer Rechner – auch in allen Einbindungen auf anderen Websites.", incl: ["Exklusiv: 1 Partner pro Rechner", "Logo, Claim & Link", "Auch in eingebetteten Rechnern", "Monatlich kündbar"] },
      en: { name: "Calculator sponsorship", unit: " / month", desc: "Your brand below the result of one of our calculators – including every embed on other websites.", incl: ["Exclusive: 1 partner per calculator", "Logo, claim & link", "Also in embedded calculators", "Cancel monthly"] },
    },
  ],
  partners: {
    home: { de: "Baumärkte, Werkzeug, Bodenbeläge, Sanitär, Smart Home, Handwerkerportale", en: "DIY stores, tools, flooring, bathrooms, smart home, tradesperson platforms" },
    garden: { de: "Gartencenter, Hochbeete, Saatgut, Bewässerung, Outdoor-Möbel", en: "Garden centres, raised beds, seeds, irrigation, outdoor furniture" },
    energy: { de: "Balkonkraftwerke, PV & Speicher, Wärmepumpen, Dämmung, Stromtarife", en: "Plug-in solar, PV & batteries, heat pumps, insulation, energy tariffs" },
    ev: { de: "Wallboxen, Ladetarife, E-Auto-Händler, THG-Quote, Versicherungen", en: "Wallboxes, charging tariffs, EV dealers, GHG quota, insurance" },
  },
  faq: [
    { de: ["Werden gesponserte Links gekennzeichnet?", "Ja. Beiträge werden als „Anzeige“ markiert und bezahlte Links tragen rel=\"sponsored\" – so verlangen es Google-Richtlinien und deutsches Recht. Das schützt auch Ihre Domain."], en: ["Are sponsored links labelled?", "Yes. Posts are marked as sponsored and paid links carry rel=\"sponsored\", as Google's guidelines and German law require. That protects your domain too."] },
    { de: ["Wie lange bleibt ein Beitrag online?", "Gesponserte Ratgeber und Erwähnungen bleiben dauerhaft online. Rechner-Sponsoring läuft monatlich."], en: ["How long does a post stay online?", "Sponsored guides and mentions stay online permanently. Calculator sponsorship runs monthly."] },
    { de: ["Schreiben Sie den Text oder wir?", "Beides ist möglich. Eigene Texte prüfen wir redaktionell und passen sie an unseren Stil an."], en: ["Do you write the text or do we?", "Either. We review your own drafts editorially and adapt them to our style."] },
    { de: ["Welche Themen lehnen Sie ab?", "Glücksspiel, Erwachsenenthemen, Krypto-Spekulation, unseriöse Finanz- oder Gesundheitsversprechen."], en: ["Which topics do you decline?", "Gambling, adult content, crypto speculation, dubious financial or health claims."] },
    { de: ["Wie viel Reichweite hat die Seite?", "Nestmeister ist ein junges Magazin. Aktuelle Zahlen aus Google Search Console senden wir Ihnen gerne mit dem Angebot."], en: ["How much traffic does the site get?", "Nestmeister is a young magazine. We're happy to send current Google Search Console figures with our proposal."] },
  ],
};
