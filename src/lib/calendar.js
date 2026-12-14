// Home & garden year calendar. Each task: icon, de/en [title, text], optional guide key.
export const MONTHS = {
  de: ["januar", "februar", "maerz", "april", "mai", "juni", "juli", "august", "september", "oktober", "november", "dezember"],
  en: ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"],
};
export const MONTH_NAMES = {
  de: ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"],
  en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
};

const T = (icon, de, en, guide) => ({ icon, de, en, guide });

export const TASKS = [
  // January
  [
    T("🌡️", ["Heizkörper entlüften", "Gluckert es oder bleibt der Heizkörper oben kalt? Dann ist Luft im System – entlüften dauert nur Minuten."], ["Bleed your radiators", "Gurgling or cold at the top? There's air in the system – bleeding takes minutes."], "heating-costs"),
    T("💧", ["Luftfeuchte im Blick behalten", "Kalte Wände + Feuchte = Schimmelgefahr. Nach dem Duschen stoßlüften, Ziel: unter 60 % nach einer Stunde."], ["Watch indoor humidity", "Cold walls + moisture = mould risk. Air out after showering; aim for under 60% within an hour."], "bathroom-mould"),
    T("📟", ["Zählerstände notieren", "Strom-, Gas- und Wasserzähler zum Jahresbeginn ablesen – so prüfen Sie die nächste Abrechnung."], ["Note meter readings", "Read electricity, gas and water meters at the start of the year to check your next bill."]),
    T("📝", ["Gartenjahr planen", "Beete skizzieren, Fruchtfolge planen, Saatgut sortieren und Lücken auf die Einkaufsliste setzen."], ["Plan the garden year", "Sketch beds, plan crop rotation, sort seeds and list what's missing."], "raised-bed"),
    T("❄️", ["Balkonkraftwerk nach Schnee prüfen", "Schnee rutscht meist von selbst ab. Nicht mit harten Gegenständen kratzen – die Glasoberfläche kann zerkratzen."], ["Check balcony solar after snow", "Snow usually slides off. Don't scrape with hard tools – you can scratch the glass."], "plug-in-solar"),
    T("🔋", ["E-Auto im Winter vorheizen", "Am Ladekabel vorheizen spart Akku-Reichweite. Laden direkt nach der Fahrt geht schneller, weil der Akku warm ist."], ["Precondition your EV in winter", "Preheat while plugged in to save range. Charge right after driving – a warm battery charges faster."], "wallbox-install"),
  ],
  // February
  [
    T("🌱", ["Erste Aussaat auf der Fensterbank", "Paprika, Chili und Auberginen brauchen lange – jetzt im Haus vorziehen."], ["First sowing on the windowsill", "Peppers, chillies and aubergines need a long season – start them indoors now."]),
    T("🪵", ["Material fürs Hochbeet sammeln", "Gehölzschnitt aus dem Winterschnitt aufheben – er ist die ideale unterste Schicht."], ["Collect raised-bed material", "Keep prunings from winter cutting – they're the ideal bottom layer."], "raised-bed"),
    T("🧾", ["Heizkosten-Abrechnung prüfen", "Verbrauch mit dem Vorjahr vergleichen. Hohe Werte? Dann lohnt sich ein Blick auf die Spartipps."], ["Check your heating bill", "Compare usage with last year. High? Then the savings tips are worth a look."], "heating-costs"),
    T("🪟", ["Fensterdichtungen testen", "Kerzentest am geschlossenen Fenster: Flackert die Flamme, zieht es – neue Dichtungsbänder kosten wenig."], ["Test window seals", "Candle test at a closed window: if the flame flickers there's a draught – new seals are cheap."], "heating-costs"),
    T("✂️", ["Obstbäume schneiden", "An frostfreien Tagen ist Zeit für den Winterschnitt bei Apfel und Birne."], ["Prune fruit trees", "On frost-free days, it's time to winter-prune apple and pear trees."]),
    T("☀️", ["Balkonkraftwerk für den Frühling planen", "Jetzt Set auswählen und Zustimmung von Vermieter oder WEG einholen – dann läuft es ab der ersten Sonne."], ["Plan balcony solar for spring", "Pick a kit and get landlord or owners' consent now – so it runs from the first sunny days."], "plug-in-solar"),
  ],
  // March
  [
    T("🧱", ["Hochbeet anlegen oder auffüllen", "Abgesackte Erde mit Kompost auffüllen. Neues Beet? Jetzt schichten, damit es sich bis Mai setzt."], ["Build or top up your raised bed", "Top up sunken soil with compost. New bed? Layer it now so it settles by May."], "raised-bed"),
    T("🥬", ["Robuste Sorten säen", "Spinat, Radieschen, Erbsen und Salat vertragen Kälte und dürfen ins Hochbeet."], ["Sow hardy crops", "Spinach, radishes, peas and lettuce tolerate cold and can go into the raised bed."]),
    T("🔧", ["Außenwasserhahn wieder aufdrehen", "Erst nach den letzten starken Frösten – und auf Undichtigkeiten prüfen."], ["Turn the outdoor tap back on", "Only after the last hard frosts – and check for leaks."]),
    T("☀️", ["Balkonkraftwerk installieren", "Die Tage werden länger: jetzt montieren und innerhalb eines Monats im Marktstammdatenregister anmelden."], ["Install balcony solar", "Days are getting longer: mount it now and register within one month."], "plug-in-solar"),
    T("🧽", ["Silikonfugen im Bad prüfen", "Schwarze Fugen nach dem Winter? Dann sitzt Schimmel im Material – austauschen statt schrubben."], ["Check bathroom sealant", "Black joints after winter? Mould is inside the material – replace, don't scrub."], "bathroom-mould"),
    T("🌡️", ["Heizung im Übergang absenken", "Sonnige Tage nutzen: Thermostate früher runterdrehen und nachts weiter absenken."], ["Turn heating down in spring", "Use sunny days: lower thermostats earlier and keep turning down at night."], "heating-costs"),
  ],
  // April
  [
    T("🍅", ["Tomaten vorziehen & abhärten", "Vorgezogene Pflanzen tagsüber nach draußen stellen, damit sie sich an Sonne und Wind gewöhnen."], ["Harden off tomato seedlings", "Put seedlings outside during the day so they get used to sun and wind."]),
    T("🪚", ["Bodenprojekte erledigen", "Laminat verlegen geht jetzt gut: Fenster können zum Akklimatisieren und Lüften offen bleiben."], ["Tackle flooring projects", "A good time to lay laminate: you can keep windows open for acclimatising and airing."], "laminate-flooring"),
    T("🌿", ["Rasen vertikutieren", "Wenn der Boden abgetrocknet ist: Moos und Filz entfernen, dann nachsäen."], ["Scarify the lawn", "Once the soil is dry: remove moss and thatch, then overseed."]),
    T("🔌", ["Wallbox planen", "Vor der Saison mit vielen Fahrten: Angebote einholen und Förderprogramme der Stadt prüfen."], ["Plan your wallbox", "Before the driving season: get quotes and check local subsidy schemes."], "wallbox-install"),
    T("🪟", ["Fenster putzen & Module reinigen", "Pollen und Staub reduzieren den Solarertrag – klares Wasser und ein weicher Schwamm reichen."], ["Clean windows & panels", "Pollen and dust reduce solar yield – clear water and a soft sponge are enough."], "plug-in-solar"),
    T("💦", ["Bewässerung vorbereiten", "Regentonne anschließen, Schläuche prüfen, Tropfbewässerung fürs Hochbeet planen."], ["Prepare watering", "Connect the rain barrel, check hoses, plan drip irrigation for the raised bed."]),
  ],
  // May
  [
    T("🥒", ["Nach den Eisheiligen pflanzen", "Ab Mitte Mai dürfen Tomaten, Zucchini und Gurken ins Freie bzw. Hochbeet."], ["Plant out after the last frost", "From mid-May, tomatoes, courgettes and cucumbers can go outside or into the raised bed."], "raised-bed"),
    T("☀️", ["Solarertrag beobachten", "Mai und Juni bringen die besten Erträge. Prüfen Sie in der App, wie viel Ihr Balkonkraftwerk liefert."], ["Watch your solar yield", "May and June bring top yields. Check in your app how much your system delivers."], "plug-in-solar"),
    T("🌡️", ["Heizung auf Sommerbetrieb", "Die Heizung auf Warmwasser-Betrieb umstellen – spart Energie bis zum Herbst."], ["Switch heating to summer mode", "Set the boiler to hot-water-only – saves energy until autumn."], "heating-costs"),
    T("🪴", ["Mulchen", "Eine dünne Schicht Rasenschnitt hält Feuchtigkeit im Beet und unterdrückt Unkraut."], ["Mulch", "A thin layer of grass clippings keeps moisture in and weeds down."], "raised-bed"),
    T("🚗", ["Mit Sonne laden", "Haben Sie PV? Laden Sie das E-Auto mittags mit Überschussstrom statt abends aus dem Netz."], ["Charge with sunshine", "Got solar? Charge your EV at midday with surplus power instead of from the grid at night."], "wallbox-install"),
    T("🧹", ["Lüftungsgitter reinigen", "Verstaubte Badlüfter arbeiten schlecht – reinigen beugt Feuchtigkeit und Schimmel vor."], ["Clean extractor vents", "Dusty fans work poorly – cleaning them prevents damp and mould."], "bathroom-mould"),
  ],
  // June
  [
    T("💧", ["Morgens gründlich gießen", "Hochbeete trocknen schneller aus: lieber selten und durchdringend als täglich ein bisschen."], ["Water deeply in the morning", "Raised beds dry out faster: water deeply and less often rather than a little every day."], "raised-bed"),
    T("🌞", ["Hitze draußen lassen", "Tagsüber Rollläden schließen, nachts lüften – so bleibt die Wohnung kühler ohne Klimagerät."], ["Keep the heat out", "Close shutters by day, air out at night – keeps your home cooler without AC."]),
    T("☀️", ["Eigenverbrauch steigern", "Waschmaschine und Spülmaschine mittags laufen lassen, wenn das Balkonkraftwerk am meisten liefert."], ["Use more of your own power", "Run the washing machine and dishwasher at midday when your panels produce the most."], "plug-in-solar"),
    T("🍓", ["Ernten & nachsäen", "Salat, Radieschen und Erbsen ernten – freie Flächen sofort mit Buschbohnen nachsäen."], ["Harvest & resow", "Harvest lettuce, radishes and peas – resow gaps with bush beans right away."]),
    T("🔍", ["Fassade und Dach checken", "Bei gutem Wetter Dachrinnen, Fugen und Anschlüsse auf Schäden prüfen – Reparaturen vor dem Herbst planen."], ["Check facade and roof", "In good weather, inspect gutters, joints and flashings – plan repairs before autumn."]),
    T("🚙", ["Urlaubsfahrt mit dem E-Auto planen", "Zu Hause auf 100 % laden, unterwegs nur bis 80 % – das spart Zeit an Schnellladern."], ["Plan an EV road trip", "Charge to 100% at home, only to 80% on the road – saves time at fast chargers."], "wallbox-install"),
  ],
  // July
  [
    T("🍅", ["Tomaten ausgeizen & stützen", "Seitentriebe entfernen, Pflanzen anbinden – so gibt's größere Früchte."], ["Prune & stake tomatoes", "Remove side shoots and tie plants – for bigger fruit."], "raised-bed"),
    T("🌧️", ["Regenwasser nutzen", "Regentonnen voll? Gießwasser ist kostenlos – Leitungswasser sparen."], ["Use rainwater", "Barrels full? Watering water is free – save tap water."]),
    T("🛠️", ["Renovieren im Sommer", "Streichen und Fugen erneuern geht jetzt schnell – warme Luft trocknet gut ab."], ["Summer renovations", "Painting and re-sealing go fast now – warm air dries quickly."], "bathroom-mould"),
    T("☀️", ["Balkonkraftwerk-Bilanz ziehen", "Halbjahr vorbei: Ertrag ablesen und mit dem Rechner prüfen, wann es sich bezahlt macht."], ["Review your solar results", "Half the year done: check your yield and see when it pays for itself."], "plug-in-solar"),
    T("🧺", ["Wäsche draußen trocknen", "Spart Trockner-Strom und Feuchte in der Wohnung."], ["Dry laundry outside", "Saves dryer electricity and keeps moisture out of your home."]),
    T("📋", ["Heizungswartung buchen", "Jetzt ist der Fachbetrieb noch frei – im Herbst wird es knapp."], ["Book a heating service", "Engineers have time now – in autumn it gets busy."], "heating-costs"),
  ],
  // August
  [
    T("🥕", ["Für den Herbst säen", "Feldsalat, Spinat und Radieschen säen – sie wachsen bis in den Herbst."], ["Sow for autumn", "Sow lamb's lettuce, spinach and radishes – they grow well into autumn."], "raised-bed"),
    T("💧", ["Gießen im Urlaub organisieren", "Tropfbewässerung oder Nachbarn – Hochbeete vertragen keine Woche ohne Wasser."], ["Arrange holiday watering", "Drip irrigation or neighbours – raised beds can't go a week without water."], "raised-bed"),
    T("🔌", ["Wallbox vor dem Herbst installieren", "Elektriker haben im Spätsommer oft kürzere Wartezeiten als im Winter."], ["Install a wallbox before autumn", "Electricians often have shorter waiting times in late summer than in winter."], "wallbox-install"),
    T("🪵", ["Böden erneuern", "Trockene Luft und offene Fenster: ideal zum Laminat verlegen."], ["Renew your floors", "Dry air and open windows: ideal for laying laminate."], "laminate-flooring"),
    T("🧊", ["Kühl schlafen ohne Klimaanlage", "Schlafzimmer tagsüber abdunkeln, abends Durchzug – Ventilator statt Klimagerät spart viel Strom."], ["Sleep cool without AC", "Darken the bedroom by day, cross-ventilate at night – a fan uses far less power than AC."]),
    T("🌻", ["Saatgut ernten", "Samen von Bohnen, Ringelblumen und Tomaten trocknen und fürs nächste Jahr aufheben."], ["Save seeds", "Dry seeds from beans, marigolds and tomatoes and keep them for next year."]),
  ],
  // September
  [
    T("🍂", ["Laub für das Hochbeet sammeln", "Herbstlaub ist perfektes Füllmaterial – jetzt ist die beste Zeit, ein neues Hochbeet zu schichten."], ["Collect leaves for raised beds", "Autumn leaves are perfect filling – now is the best time to layer a new bed."], "raised-bed"),
    T("🌡️", ["Heizung startklar machen", "Heizkörper entlüften, Thermostate prüfen, Wasserdruck kontrollieren – vor dem ersten kalten Tag."], ["Get your heating ready", "Bleed radiators, check thermostats and water pressure – before the first cold day."], "heating-costs"),
    T("🧱", ["Hochbeet für den Winter vorbereiten", "Abgeerntete Flächen mit Kompost und Mulch bedecken oder Gründüngung säen."], ["Prepare the raised bed for winter", "Cover harvested areas with compost and mulch, or sow green manure."], "raised-bed"),
    T("🪟", ["Dichtungen erneuern", "Fenster und Türen abdichten, bevor die Heizsaison beginnt."], ["Replace seals", "Seal windows and doors before the heating season starts."], "heating-costs"),
    T("☀️", ["Module schräger stellen?", "Ist die Halterung verstellbar? Steilere Neigung bringt im Winterhalbjahr mehr Ertrag."], ["Steepen panel tilt?", "Adjustable mount? A steeper tilt gives more yield in the winter half-year."], "plug-in-solar"),
    T("🍎", ["Ernte einlagern", "Äpfel, Kürbisse und Kartoffeln kühl, dunkel und luftig lagern."], ["Store your harvest", "Keep apples, pumpkins and potatoes cool, dark and airy."]),
  ],
  // October
  [
    T("🌡️", ["Richtig heizen lernen", "Wohnzimmer ca. 20 °C, Schlafzimmer 16–18 °C – jedes Grad weniger spart rund 6 %."], ["Heat smart", "Living room around 20 °C, bedroom 16–18 °C – every degree less saves about 6%."], "heating-costs"),
    T("💧", ["Schimmel vorbeugen", "Mit der Heizsaison steigt das Risiko: Stoßlüften statt Kippfenster, Möbel von Außenwänden abrücken."], ["Prevent mould", "Risk rises with the heating season: air out in bursts, move furniture away from outside walls."], "bathroom-mould"),
    T("🔧", ["Außenwasserhahn abstellen", "Vor dem ersten Frost: Wasser absperren und Leitung entleeren, sonst platzt sie."], ["Shut off the outdoor tap", "Before the first frost: turn off and drain the pipe, or it can burst."]),
    T("🧤", ["Garten winterfest machen", "Empfindliche Pflanzen einpacken, Kübel ins Haus, Gartenmöbel einlagern."], ["Winter-proof the garden", "Wrap tender plants, bring pots inside, store garden furniture."]),
    T("🍂", ["Dachrinnen reinigen", "Laub entfernen, bevor Herbststürme und Frost kommen."], ["Clean the gutters", "Clear leaves before autumn storms and frost arrive."]),
    T("🔋", ["Winterreichweite einplanen", "Kälte kostet Reichweite – häufiger zu Hause laden und vorheizen, solange das Auto am Kabel hängt."], ["Plan for winter range", "Cold costs range – charge at home more often and precondition while plugged in."], "wallbox-install"),
  ],
  // November
  [
    T("🌡️", ["Heizkörper frei stellen & entlüften", "Sofas und lange Vorhänge vor dem Heizkörper stauen die Wärme. 10–15 cm Abstand lassen."], ["Clear & bleed your radiators", "Sofas and long curtains trap heat. Leave 10–15 cm of space."], "heating-costs"),
    T("🧱", ["Hochbeet anlegen", "Jetzt gibt es Laub und Gehölzschnitt im Überfluss – ideal zum Schichten, bis zum Frühjahr setzt sich alles."], ["Build a raised bed", "Leaves and prunings are plentiful – ideal for layering; it all settles by spring."], "raised-bed"),
    T("💧", ["Feuchte-Check im Bad", "Hygrometer aufhängen: Nach einer Stunde sollte die Luftfeuchte wieder unter 60 % liegen."], ["Humidity check in the bathroom", "Hang a hygrometer: within an hour, humidity should be back under 60%."], "bathroom-mould"),
    T("🪵", ["Indoor-Projekte starten", "Die dunkle Jahreszeit eignet sich für Bodenprojekte – Laminat 48 Stunden vorher im Raum lagern."], ["Start indoor projects", "The dark season suits flooring projects – store laminate in the room 48 hours beforehand."], "laminate-flooring"),
    T("☀️", ["Balkonkraftwerk sturmsicher prüfen", "Vor den Herbststürmen: Halterung und Schrauben am Geländer kontrollieren."], ["Storm-check balcony solar", "Before autumn storms: check the railing mount and screws."], "plug-in-solar"),
    T("🍃", ["Laub liegen lassen", "Unter Hecken und auf Beeten schützt Laub den Boden und bietet Igeln Unterschlupf."], ["Leave some leaves", "Under hedges and on beds, leaves protect the soil and shelter hedgehogs."]),
  ],
  // December
  [
    T("🎄", ["Weihnachtsbeleuchtung mit LED", "LED-Lichterketten mit Zeitschaltuhr verbrauchen nur einen Bruchteil alter Lichterketten."], ["LED holiday lights", "LED string lights on a timer use a fraction of the power of old ones."]),
    T("🌡️", ["Nachts absenken", "3–5 °C weniger in der Nacht, aber nicht ganz ausschalten – sonst kühlen die Wände aus."], ["Turn down at night", "3–5 °C lower at night, but don't switch off completely – walls get cold."], "heating-costs"),
    T("💧", ["Weihnachtsbesuch = mehr Feuchte", "Viele Gäste, Kochen und Duschen erhöhen die Luftfeuchte – öfter kurz stoßlüften."], ["Holiday guests = more humidity", "More people, cooking and showers raise humidity – air out briefly more often."], "bathroom-mould"),
    T("📟", ["Jahresverbrauch notieren", "Zählerstände und Solarertrag zum Jahresende notieren – die Basis für Ihre Sparbilanz."], ["Note annual consumption", "Record meter readings and solar yield at year-end – the basis for your savings review."]),
    T("📚", ["Projekte fürs neue Jahr planen", "Wallbox, Balkonkraftwerk oder Hochbeet? Jetzt rechnen und im Frühjahr loslegen."], ["Plan next year's projects", "Wallbox, balcony solar or raised bed? Run the numbers now and start in spring."], "wallbox-install"),
    T("🐦", ["Vögel füttern", "Futterstellen sauber halten und regelmäßig nachfüllen – ein kleines Projekt für Balkon und Garten."], ["Feed the birds", "Keep feeders clean and topped up – a small project for balcony and garden."]),
  ],
];

export const TEXT = {
  de: { hub: "kalender", title: "Haus & Garten Jahreskalender", nowIn: "Jetzt dran im", all: "Ganzes Jahr ansehen", subscribe: "Kalender abonnieren", google: "In Google Kalender", apple: "Apple / Outlook", download: ".ics herunterladen", subNote: "Jeden Monatsersten erscheint eine Erinnerung mit den Aufgaben des Monats in Ihrem Kalender – kostenlos, ohne Anmeldung, jederzeit abbestellbar.", guide: "Anleitung" },
  en: { hub: "calendar", title: "Home & Garden Year Calendar", nowIn: "To do in", all: "See the whole year", subscribe: "Subscribe to the calendar", google: "Add to Google Calendar", apple: "Apple / Outlook", download: "Download .ics", subNote: "On the 1st of every month, a reminder with that month's tasks appears in your calendar – free, no sign-up, unsubscribe any time.", guide: "Guide" },
};
