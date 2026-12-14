// Static page content. {EMAIL} and {NAME} are filled in automatically.
// Fill in every [bracketed] placeholder before going live.
export const PAGE_CONTENT = {
  about: {
    de: {
      title: "Über uns",
      description: "Wer hinter {NAME} steht und wie unsere Ratgeber entstehen.",
      html: `<p><strong>{NAME}</strong> ist ein unabhängiges Ratgeber-Magazin rund ums Zuhause: Wohnen und Renovieren, Garten und Balkon, Energie und Solar sowie das Laden des E-Autos zu Hause.</p>
<p>Unser Ziel: Fragen, die sich Eigentümer und Mieter wirklich stellen, verständlich und vollständig beantworten – mit konkreten Schritten, realistischen Kosten und den Regeln, die in Deutschland gelten.</p>
<h2>Wer schreibt hier?</h2>
<p>Hinter {NAME} steht Keyvan Barikani aus Berlin. Die Ratgeber entstehen in Zusammenarbeit mit KI-Werkzeugen und werden vor der Veröffentlichung redaktionell geprüft und mit offiziellen Quellen abgeglichen.</p>
<h2>Wie wir arbeiten</h2>
<p>Jeder Artikel wird anhand offizieller Quellen recherchiert (z.&nbsp;B. Bundesnetzagentur, Verbraucherzentralen, Gesetzestexte) und regelmäßig aktualisiert. Mehr dazu in unseren <a href="/de/redaktionelle-richtlinien/">redaktionellen Richtlinien</a>.</p>
<p>Kontakt: <a href="mailto:{EMAIL}">{EMAIL}</a></p>`,
    },
    en: {
      title: "About us",
      description: "Who is behind {NAME} and how our guides are made.",
      html: `<p><strong>{NAME}</strong> is an independent guide magazine about the home: renovation, garden and balcony, energy and solar, and charging an electric car at home.</p>
<p>Our goal is to answer the questions owners and renters actually have, clearly and completely, with concrete steps, realistic costs and the rules that apply.</p>
<h2>Who writes here?</h2>
<p>{NAME} is run by Keyvan Barikani in Berlin. Guides are created with the help of AI tools and are editorially reviewed and checked against official sources before publication.</p>
<h2>How we work</h2>
<p>Every article is researched using official sources and updated regularly. Read more in our <a href="/en/editorial-policy/">editorial policy</a>.</p>
<p>Contact: <a href="mailto:{EMAIL}">{EMAIL}</a></p>`,
    },
  },
  editorial: {
    de: {
      title: "Redaktionelle Richtlinien",
      description: "Wie {NAME} recherchiert, aktualisiert und Werbung kennzeichnet.",
      html: `<h2>Recherche</h2><p>Wir stützen uns auf Primärquellen: Gesetze und Verordnungen, Behörden, Verbraucherzentralen und Herstellerangaben. Quellen nennen wir am Ende jedes Artikels.</p>
<h2>Aktualität</h2><p>Regeln, Förderungen und Preise ändern sich. Wir prüfen unsere Ratgeber regelmäßig und zeigen oben im Artikel das Datum der letzten Aktualisierung.</p>
<h2>Unabhängigkeit & Werbung</h2><p>Redaktionelle Inhalte sind nicht käuflich. Gesponserte Beiträge werden deutlich als <strong>„Anzeige“</strong> bzw. <strong>„Gesponserter Beitrag“</strong> gekennzeichnet; bezahlte Links sind mit <code>rel="sponsored"</code> markiert.</p>
<h2>Korrekturen</h2><p>Fehler entdeckt? Schreiben Sie uns an <a href="mailto:{EMAIL}">{EMAIL}</a> – wir korrigieren zeitnah und transparent.</p>`,
    },
    en: {
      title: "Editorial policy",
      description: "How {NAME} researches, updates and labels advertising.",
      html: `<h2>Research</h2><p>We rely on primary sources: laws and regulations, public authorities, consumer advice centres and manufacturer specifications. Sources are listed at the end of each article.</p>
<h2>Keeping it current</h2><p>Rules, subsidies and prices change. We review our guides regularly and show the date of the last update at the top of each article.</p>
<h2>Independence & advertising</h2><p>Editorial content is not for sale. Sponsored posts are clearly labelled as <strong>“Sponsored”</strong>, and paid links are marked with <code>rel="sponsored"</code>.</p>
<h2>Corrections</h2><p>Spotted a mistake? Email us at <a href="mailto:{EMAIL}">{EMAIL}</a> and we will correct it promptly and transparently.</p>`,
    },
  },
  advertise: {
    de: {
      title: "Werben & Kooperationen",
      description: "Gesponserte Beiträge und Kooperationen auf {NAME}: Themen, Formate und Bedingungen.",
      html: `<p>{NAME} erreicht Haus- und Wohnungsbesitzer, Mieter, Gartenfreunde und E-Auto-Fahrer, die gerade eine Kaufentscheidung vorbereiten. Wir arbeiten mit Marken zusammen, die zu diesen Themen echten Mehrwert bieten.</p>
<h2>Formate</h2>
<div class="price-grid">
<div><b>Gesponserter Beitrag</b>Ein redaktionell aufbereiteter Ratgeber (ca. 800–1.200 Wörter) mit Link zu Ihrer Seite.</div>
<div><b>Erwähnung in bestehendem Artikel</b>Passende Ergänzung in einem thematisch relevanten, bereits indexierten Ratgeber.</div>
<div><b>Themen-Kooperation</b>Serien, Ratgeber-Pakete oder Produkttests nach Absprache.</div>
</div>
<h2>Passende Themen</h2>
<ul><li>Wohnen, Möbel, Renovieren, Werkzeug, Smart Home</li><li>Garten, Balkon, Pflanzen, Outdoor</li><li>Photovoltaik, Balkonkraftwerke, Speicher, Heizung, Dämmung, Energietarife</li><li>Wallboxen, E-Autos, Ladetarife, Versicherung</li></ul>
<h2>Bedingungen</h2>
<ul><li>Alle gesponserten Inhalte werden als <strong>Anzeige</strong> gekennzeichnet, bezahlte Links mit <code>rel="sponsored"</code>.</li><li>Inhalte müssen für unsere Leser nützlich sein; wir behalten uns redaktionelle Anpassungen vor.</li><li>Keine Themen aus den Bereichen Glücksspiel, Erwachsenenunterhaltung, Krypto-Spekulation oder unseriöse Finanzprodukte.</li></ul>
<p>Anfragen mit Thema und Wunschzeitraum an <a href="mailto:{EMAIL}">{EMAIL}</a>. Wir sind auch über ausgewählte Content-Marktplätze buchbar.</p>`,
    },
    en: {
      title: "Advertise & partnerships",
      description: "Sponsored posts and partnerships on {NAME}: topics, formats and terms.",
      html: `<p>{NAME} reaches homeowners, renters, gardeners and EV drivers who are preparing a purchase decision. We work with brands that offer genuine value on these topics.</p>
<h2>Formats</h2>
<div class="price-grid">
<div><b>Sponsored article</b>An editorially prepared guide (approx. 800–1,200 words) with a link to your site.</div>
<div><b>Mention in an existing article</b>A relevant addition to an already indexed guide on the same topic.</div>
<div><b>Content partnership</b>Series, guide packages or product reviews by arrangement.</div>
</div>
<h2>Suitable topics</h2>
<ul><li>Home, furniture, renovation, tools, smart home</li><li>Garden, balcony, plants, outdoor</li><li>Solar PV, plug-in solar, batteries, heating, insulation, energy tariffs</li><li>Wallboxes, electric cars, charging tariffs, insurance</li></ul>
<h2>Terms</h2>
<ul><li>All sponsored content is labelled as <strong>Sponsored</strong>; paid links use <code>rel="sponsored"</code>.</li><li>Content must be useful to our readers; we reserve the right to make editorial changes.</li><li>No gambling, adult, crypto speculation or dubious financial products.</li></ul>
<p>Send enquiries with topic and preferred timing to <a href="mailto:{EMAIL}">{EMAIL}</a>. We are also bookable via selected content marketplaces.</p>`,
    },
  },
  contact: {
    de: { title: "Kontakt", description: "So erreichen Sie die Redaktion von {NAME}.", html: `<p>Fragen, Hinweise auf Fehler oder Kooperationsanfragen: <a href="mailto:{EMAIL}">{EMAIL}</a></p><p>Wir antworten in der Regel innerhalb von zwei Werktagen.</p>` },
    en: { title: "Contact", description: "How to reach the {NAME} editorial team.", html: `<p>Questions, corrections or partnership enquiries: <a href="mailto:{EMAIL}">{EMAIL}</a></p><p>We usually reply within two working days.</p>` },
  },
  imprint: {
    de: { title: "Impressum", description: "Impressum von {NAME}.", html: `<p>Angaben gemäß § 5 DDG</p><p>Keyvan Barikani<br>Stralauer Allee 14A<br>10245 Berlin<br>Deutschland</p><p>E-Mail: {EMAIL}</p><p>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV: Keyvan Barikani, Anschrift wie oben</p>` },
    en: { title: "Legal notice", description: "Legal notice of {NAME}.", html: `<p>Information pursuant to § 5 DDG (German Digital Services Act)</p><p>Keyvan Barikani<br>Stralauer Allee 14A<br>10245 Berlin<br>Germany</p><p>Email: {EMAIL}</p><p>Responsible for content under § 18(2) MStV: Keyvan Barikani, address as above</p>` },
  },
  privacy: {
    de: { title: "Datenschutzerklärung", description: "Datenschutzerklärung von {NAME}.", html: `<h2>Verantwortlicher</h2><p>Keyvan Barikani, Stralauer Allee 14A, 10245 Berlin, E-Mail: {EMAIL}</p><h2>Hosting & Server-Logs</h2><p>Diese Website wird bei Cloudflare, Inc. (101 Townsend St, San Francisco, CA 94107, USA) gehostet. Cloudflare ist unter dem EU-US Data Privacy Framework zertifiziert. Beim Aufruf werden technisch notwendige Daten (IP-Adresse, Zeitpunkt, aufgerufene Seite) kurzzeitig in Server-Logs verarbeitet (Art. 6 Abs. 1 lit. f DSGVO).</p><h2>Cookies & Analyse (Google Analytics)</h2><p>Nur wenn Sie im Banner auf „Akzeptieren“ klicken, laden wir Google Analytics 4 der Google Ireland Limited (Gordon House, Barrow Street, Dublin 4, Irland). Rechtsgrundlage ist Ihre Einwilligung (Art. 6 Abs. 1 lit. a DSGVO, § 25 Abs. 1 TDDDG). Google Analytics setzt Cookies (z. B. <code>_ga</code>, Speicherdauer bis zu 2 Jahre) und verarbeitet Nutzungsdaten wie aufgerufene Seiten, Verweildauer, Gerät, Browser und ungefähren Standort; IP-Adressen werden von Google Analytics 4 nicht gespeichert. Google-Signale und Werbepersonalisierung sind deaktiviert, die Daten werden spätestens nach 14 Monaten gelöscht. Eine Übermittlung in die USA ist möglich; Google ist unter dem EU-US Data Privacy Framework zertifiziert. Ohne Einwilligung wird Google Analytics nicht geladen und es werden keine Daten an Google übertragen. Ihre Einwilligung können Sie jederzeit über den Link „Cookie-Einstellungen“ im Fußbereich widerrufen; Ihre Auswahl speichern wir dafür lokal in Ihrem Browser (localStorage).</p><p>Wenn Sie in einer Anleitung den Projekt-Modus nutzen (Schritte oder die Einkaufsliste abhaken), speichert Ihr Browser diesen Fortschritt lokal auf Ihrem Gerät (localStorage), damit Sie später weitermachen können. Diese Daten werden nicht an uns übertragen; Sie löschen sie über die Browser-Einstellungen oder indem Sie den Projekt-Modus neu starten.</p><h2>Ihre Rechte</h2><p>Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung, Datenübertragbarkeit und Widerspruch sowie auf Beschwerde bei einer Aufsichtsbehörde.</p>` },
    en: { title: "Privacy policy", description: "Privacy policy of {NAME}.", html: `<h2>Controller</h2><p>Keyvan Barikani, Stralauer Allee 14A, 10245 Berlin, Germany, email: {EMAIL}</p><h2>Hosting & server logs</h2><p>This website is hosted by Cloudflare, Inc. (101 Townsend St, San Francisco, CA 94107, USA), which is certified under the EU-US Data Privacy Framework. When you visit, technically necessary data (IP address, time, page requested) is briefly processed in server logs (Art. 6(1)(f) GDPR).</p><h2>Cookies & analytics (Google Analytics)</h2><p>Only if you click “Accept” in the banner do we load Google Analytics 4 from Google Ireland Limited (Gordon House, Barrow Street, Dublin 4, Ireland). The legal basis is your consent (Art. 6(1)(a) GDPR, § 25(1) TDDDG). Google Analytics sets cookies (e.g. <code>_ga</code>, stored for up to 2 years) and processes usage data such as pages viewed, time on page, device, browser and approximate location; Google Analytics 4 does not store IP addresses. Google signals and ad personalisation are switched off, and data is deleted after 14 months at the latest. Data may be transferred to the USA; Google is certified under the EU-US Data Privacy Framework. Without consent, Google Analytics is not loaded and no data is sent to Google. You can withdraw consent at any time via the “Cookie settings” link in the footer; we store your choice locally in your browser (localStorage) for this purpose.</p><p>If you use project mode in a guide (ticking off steps or the shopping list), your browser stores that progress locally on your device (localStorage) so you can pick up where you left off. This data is never sent to us; you can delete it in your browser settings or by restarting the project.</p><h2>Your rights</h2><p>You have the right to access, rectify, erase, restrict and port your data, to object, and to complain to a supervisory authority.</p>` },
  },
};
