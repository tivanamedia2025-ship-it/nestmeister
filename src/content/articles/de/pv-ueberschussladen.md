---
title: "PV-Überschussladen: E-Auto mit eigenem Solarstrom laden – Technik, Mindestleistung, Phasenumschaltung, Wallbox-Wahl und Ersparnis"
seoTitle: "PV-Überschussladen: So laden Sie Ihr E-Auto mit Solarstrom (2026)"
description: "PV-Überschussladen erklärt: wie Wallbox und PV-Anlage zusammenarbeiten, warum 1,4 kW einphasig und 4,1 kW dreiphasig die Startschwelle sind, Phasenumschaltung, Lademodi (nur PV, Min+PV, Schnell), Energiemanager und evcc, Speicher-Priorität, Rechenbeispiele zur Ersparnis, § 14a, dynamischer Tarif, Einrichtung in 7 Schritten und typische Fehler."
answer: "Beim PV-Überschussladen regelt eine intelligente Wallbox die Ladeleistung so, dass das E-Auto nur den Solarstrom nutzt, den das Haus gerade nicht selbst verbraucht. Dafür braucht die Wallbox Messdaten vom Wechselrichter, Energiemanager oder Smart Meter. Weil Autos mindestens 6 A pro Phase benötigen, startet das Laden einphasig ab etwa 1,4 kW Überschuss und dreiphasig ab etwa 4,1 kW. Eine Wallbox mit automatischer Phasenumschaltung nutzt deshalb deutlich mehr Solarstrom. Jede selbst genutzte Kilowattstunde spart die Differenz zwischen Strompreis und Einspeisevergütung – oft rund 20–30 Cent."
lang: de
slug: pv-ueberschussladen
key: solar-surplus-charging
category: ev
date: 2026-11-22
summary:
- "Die Wallbox misst laufend, wie viel Solarstrom übrig ist, und passt den Ladestrom daran an – meist in 1-A-Schritten."
- "Startschwelle: einphasig ab ca. 1,4 kW (6 A × 230 V), dreiphasig ab ca. 4,1 kW (3 × 6 A × 230 V)."
- "Automatische Phasenumschaltung (1P/3P) ist der wichtigste Ausstattungspunkt – sie verhindert Ladeabbrüche bei Wolken und schwachem Überschuss."
- "Jede selbst geladene Kilowattstunde spart die Differenz zwischen Netzstrompreis und Einspeisevergütung – bei 2.000 kWh pro Jahr oft 400–600 €."
- "Lademodi wie „nur PV“ und „Min+PV“ sowie eine Abfahrtszeit verbinden maximale Solarquote mit sicherer Reichweite."
faq:
- q: "Was ist PV-Überschussladen?"
  a: "Beim PV-Überschussladen lädt das E-Auto ausschließlich oder überwiegend mit dem Solarstrom, den Ihr Haus gerade nicht selbst verbraucht und der sonst ins Netz eingespeist würde. Eine intelligente Wallbox oder ein Energiemanager misst den Überschuss und passt die Ladeleistung laufend an."
- q: "Ab wie viel kW Überschuss kann ich laden?"
  a: "Nach der Ladenorm IEC 61851-1 beträgt der Mindestladestrom 6 A. Einphasig ergibt das bei 230 V etwa 1,4 kW, dreiphasig etwa 4,1 kW. Liegt der Überschuss darunter, lädt eine Wallbox im reinen PV-Modus nicht oder bezieht den Rest aus dem Netz."
- q: "Was bringt die Phasenumschaltung?"
  a: "Eine Wallbox mit automatischer Phasenumschaltung lädt bei wenig Sonne einphasig ab ca. 1,4 kW und wechselt bei mehr Überschuss auf dreiphasig bis 11 kW. Ohne Umschaltung braucht eine dreiphasige Wallbox mindestens rund 4,1 kW Überschuss – an vielen Tagen und bei kleineren Anlagen geht dann viel Solarstrom verloren."
- q: "Wie viel spare ich mit PV-Überschussladen?"
  a: "Sie sparen pro geladener Kilowattstunde die Differenz zwischen Ihrem Netzstrompreis und der Einspeisevergütung, die Sie sonst erhalten hätten. Bei etwa 33 ct Strompreis und 8 ct Vergütung sind das rund 25 ct pro kWh. Bei 2.000 kWh Solarladung pro Jahr ergibt das etwa 500 €."
- q: "Wie groß muss meine PV-Anlage sein?"
  a: "Eine feste Mindestgröße gibt es nicht. Ab etwa 5–6 kWp entstehen an sonnigen Tagen regelmäßig Überschüsse von mehreren Kilowatt. Kleinere Anlagen profitieren besonders von einer Wallbox mit Phasenumschaltung, weil sie schon ab 1,4 kW laden kann."
- q: "Brauche ich einen Energiemanager?"
  a: "Nicht unbedingt. Viele Wallboxen können direkt mit kompatiblen Wechselrichtern oder einem Zähler kommunizieren. Ein Energiemanager oder eine Software wie evcc lohnt sich, wenn Sie Wallbox, Speicher, Wärmepumpe und dynamischen Tarif gemeinsam steuern möchten oder Geräte verschiedener Hersteller kombinieren."
- q: "Lädt zuerst der Batteriespeicher oder das Auto?"
  a: "Das können Sie in den meisten Systemen festlegen. Oft ist es sinnvoll, dem Auto mittags Vorrang zu geben und den Speicher erst danach oder parallel zu laden, damit er abends noch voll wird. Im Winter mit wenig Überschuss hat meist der Hausspeicher Vorrang."
- q: "Funktioniert Überschussladen mit jedem E-Auto?"
  a: "Grundsätzlich ja, sofern das Auto eine sich ändernde Ladeleistung akzeptiert. Manche Modelle reagieren träge oder brechen bei häufigem Pausieren ab. Ein Mindestladestrom von 6 A ist üblich; einige Fahrzeuge brauchen etwas mehr. Prüfen Sie in Foren und bei Ihrer Wallbox-Software, ob Ihr Modell gut mitspielt."
- q: "Kann ich Überschussladen mit einem dynamischen Stromtarif kombinieren?"
  a: "Ja, und das ist sehr effektiv: Tagsüber lädt das Auto mit Solarstrom, und wenn der Akku bis zur Abfahrtszeit nicht voll genug wird, lädt die Steuerung in den günstigsten Netzstunden nach. Viele Energiemanager unterstützen beides."
sources:
- name: "ADAC: Elektroauto mit Solarstrom laden"
  url: "https://www.adac.de/rund-ums-fahrzeug/elektromobilitaet/laden/faq-elektroauto-laden/"
- name: "evcc Dokumentation: PV-Überschussladen"
  url: "https://docs.evcc.io/de/features/solar-charging"
- name: "Vattenfall: So funktioniert das Überschussladen mit Photovoltaik"
  url: "https://www.vattenfall.de/infowelt-energie/solar/wallbox-ueberschussladen-pv"
- name: "HTW Berlin – Forschungsgruppe Solarspeichersysteme"
  url: "https://solar.htw-berlin.de/"
- name: "Nestmeister – Wallbox installieren"
  url: "https://nestmeister.de/de/e-auto/wallbox-installieren/"
---

Mittags produziert Ihre Solaranlage mehr Strom, als das Haus braucht – und speist ihn für wenige Cent ins Netz ein. Abends laden Sie das E-Auto dann mit teurem Netzstrom. PV-Überschussladen dreht das um: Das Auto tankt genau den Strom, der sonst ins Netz fließen würde. Das spart pro Jahr schnell mehrere Hundert Euro und macht jede Fahrt nahezu emissionsfrei. Dieser Ratgeber erklärt die Technik, die entscheidenden Grenzwerte und wie Sie Ihr System so einrichten, dass möglichst viel Sonne im Akku landet.

## So funktioniert PV-Überschussladen

1. **Messen:** Ein Zähler am Netzanschlusspunkt, der Wechselrichter oder ein Energiemanager ermittelt laufend, wie viel Strom eingespeist bzw. bezogen wird.
2. **Berechnen:** Die Steuerung errechnet den aktuellen Überschuss – also PV-Erzeugung minus Hausverbrauch (und gegebenenfalls minus Speicherladung).
3. **Regeln:** Die Wallbox teilt dem Auto mit, mit wie viel Ampere es laden darf. Typisch sind Anpassungen in 1-A-Schritten alle paar Sekunden bis Minuten.
4. **Anpassen:** Zieht eine Wolke auf oder schaltet sich der Backofen ein, wird die Ladeleistung reduziert, pausiert oder auf eine Phase umgeschaltet.

## Die entscheidenden Grenzwerte: 6 Ampere

Die Ladenorm IEC 61851-1 legt für kabelgebundenes Laden einen Mindeststrom von **6 A** fest. Daraus ergeben sich diese Schwellen:

| Phasen | Mindestleistung (6 A) | Maximalleistung (16 A) | Maximalleistung (32 A) |
|---|---|---|---|
| 1-phasig | ca. 1,4 kW | ca. 3,7 kW | ca. 7,4 kW |
| 2-phasig | ca. 2,8 kW | ca. 7,4 kW | – |
| 3-phasig | ca. 4,1 kW | ca. 11 kW | ca. 22 kW |

Die meisten Wallboxen in Deutschland sind dreiphasig mit 11 kW angeschlossen. Ohne Phasenumschaltung startet das reine Solarladen damit erst bei rund 4,1 kW Überschuss. Zwischen 3,7 kW (einphasig maximal bei 16 A) und 4,1 kW (dreiphasig minimal) entsteht eine kleine Lücke, die Wallboxen mit Umschaltung über Hysterese-Werte überbrücken.

![Elektroauto lädt unter einem Carport an einer Wallbox neben dem Hauseingang](/img/a/solar-surplus-charging-1.webp "Mit PV-Überschussladen fließt nur der Strom ins Auto, den das Haus gerade nicht selbst braucht.")

## Phasenumschaltung: das wichtigste Ausstattungsmerkmal

| Wallbox | Laden ab | Bis | Vorteil | Nachteil |
|---|---|---|---|---|
| Nur dreiphasig | ca. 4,1 kW | 11 kW | schnell bei viel Sonne | bei wenig Sonne kein reines PV-Laden |
| Nur einphasig | ca. 1,4 kW | ca. 3,7 kW | lädt auch bei wenig Sonne | bei viel Sonne bleibt Überschuss ungenutzt |
| Mit automatischer 1P/3P-Umschaltung | ca. 1,4 kW | 11 kW | nutzt fast den gesamten Überschuss | etwas teurer, Auto muss Umschaltung vertragen |

Bei kleinen PV-Anlagen, im Frühling und Herbst sowie an wechselhaften Tagen macht die Phasenumschaltung den größten Unterschied. Achten Sie beim Kauf darauf, dass die Umschaltung **automatisch** erfolgt und von Ihrer Steuerung unterstützt wird.

## Lademodi im Überblick

| Modus | Was passiert | Wann sinnvoll |
|---|---|---|
| Nur PV (Solar) | lädt nur mit Überschuss, pausiert sonst | Auto steht lange, Reichweite reicht |
| Min+PV | lädt immer mit Mindestleistung und nimmt PV-Überschuss dazu | Auto soll sicher etwas laden, Solar bevorzugt |
| Schnellladen | volle Leistung unabhängig vom Überschuss | kurzfristig viel Reichweite nötig |
| Zielladen / Abfahrtszeit | Solar zuerst, Rest rechtzeitig aus dem Netz (ggf. günstigste Stunden) | tägliches Pendeln |
| Speicher-Priorität | erst Hausspeicher, dann Auto (oder umgekehrt) | je nach Jahreszeit |

## Was Sie brauchen

- **PV-Anlage** – je größer, desto häufiger und länger entstehen Überschüsse.
- **Intelligente Wallbox** mit PV-Überschussfunktion, idealerweise mit automatischer 1P/3P-Umschaltung.
- **Messung** am Netzanschlusspunkt: kompatibler Wechselrichter mit Zähler, separater Energiezähler oder Smart Meter mit Schnittstelle.
- **Kommunikation** zwischen Wallbox und Messung: Herstellerschnittstelle, Modbus, EEBus, OCPP oder eine Software wie evcc.
- **App** zur Wahl des Lademodus und zur Kontrolle.
- **Optional:** Batteriespeicher, Energiemanager, dynamischer Stromtarif.

## Ersparnis: Was bringt Überschussladen?

Sie sparen pro geladener Kilowattstunde den Netzstrompreis, verzichten aber auf die Einspeisevergütung.

| Annahme | Wert |
|---|---|
| Netzstrompreis | ca. 33 ct/kWh |
| Einspeisevergütung (Teileinspeisung, neue Anlage) | ca. 8 ct/kWh |
| Ersparnis pro solar geladener kWh | ca. 25 ct |

| Jahresfahrleistung | Ladebedarf (ca. 18 kWh/100 km inkl. Verluste) | Solaranteil | Solar-kWh | Ersparnis pro Jahr |
|---|---|---|---|---|
| 8.000 km | 1.440 kWh | 50 % | 720 kWh | ca. 180 € |
| 12.000 km | 2.160 kWh | 60 % | 1.300 kWh | ca. 325 € |
| 15.000 km | 2.700 kWh | 70 % | 1.890 kWh | ca. 470 € |
| 20.000 km | 3.600 kWh | 60 % | 2.160 kWh | ca. 540 € |

Wie hoch der Solaranteil ist, hängt davon ab, wie oft das Auto tagsüber zu Hause steht. Homeoffice, Zweitwagen oder Rentnerhaushalte erreichen oft 60–80 %, Pendler, die tagsüber unterwegs sind, eher 20–40 % – dann hilft ein Speicher oder ein dynamischer Tarif für die Nachtladung.

## Saisonale Unterschiede

| Jahreszeit | Typischer Überschuss (8–10 kWp) | Solarladen realistisch |
|---|---|---|
| Mai–August | häufig 4–7 kW über viele Stunden | täglich, auch dreiphasig |
| März–April, September–Oktober | 1,5–4 kW, wechselhaft | mit Phasenumschaltung gut |
| November–Februar | selten über 1,4 kW | kaum, Netz- oder Tarifladen nötig |

![Solarmodule auf einem Flachdach bei Sonnenuntergang](/img/a/solar-surplus-charging-2.webp "Abends und im Winter reicht der Überschuss selten – dann lädt die Wallbox mit Netzstrom oder wartet auf den nächsten Sonnentag.")

## PV-Überschussladen einrichten in 7 Schritten

### Schritt 1: Komponenten prüfen

Notieren Sie Wechselrichter, Zähler, Speicher und Wallbox mit Hersteller und Modell. Prüfen Sie, welche Kombinationen offiziell unterstützt werden.

### Schritt 2: Wallbox fachgerecht installieren lassen

Die Wallbox muss von einer Elektrofachkraft installiert und beim Netzbetreiber angemeldet werden; Wallboxen über 11 kW sind genehmigungspflichtig. Ab 4,2 kW gilt sie als steuerbare Verbrauchseinrichtung nach § 14a. Details im Ratgeber [Wallbox installieren](/de/e-auto/wallbox-installieren/).

### Schritt 3: Messung am Netzanschlusspunkt einrichten

Ohne zuverlässige Messung am Hausanschluss kann die Wallbox den Überschuss nicht kennen. Nutzen Sie den Zähler Ihres Wechselrichtersystems oder installieren Sie einen kompatiblen Energiezähler.

### Schritt 4: Kommunikation verbinden

Verbinden Sie Wallbox und Messung über die Hersteller-App, Modbus oder eine Software wie evcc. Prüfen Sie im Live-Bild, ob Erzeugung, Hausverbrauch und Netzbezug korrekt angezeigt werden.

### Schritt 5: Phasenumschaltung und Grenzwerte einstellen

Aktivieren Sie die automatische Phasenumschaltung. Legen Sie Schwellen und Verzögerungen fest, damit nicht bei jeder Wolke umgeschaltet wird – etwa Umschalten erst nach einigen Minuten stabilen Überschusses.

### Schritt 6: Lademodi und Prioritäten festlegen

Wählen Sie den Standardmodus (z. B. „nur PV“ oder „Min+PV“), legen Sie Abfahrtszeiten und Mindestladestand fest und bestimmen Sie, ob Speicher oder Auto Vorrang hat.

### Schritt 7: Ergebnisse auswerten

Kontrollieren Sie nach einigen Wochen den Solaranteil der Ladungen in der App. Passen Sie Schwellen, Prioritäten und Ladezeiten an, um mehr Sonne in den Akku zu bringen.

## Speicher, § 14a und dynamischer Tarif

**Batteriespeicher:** Im Sommer reicht der Überschuss meist für Auto und Speicher. Geben Sie dem Auto mittags Vorrang, wenn der Speicher bis zum Abend trotzdem voll wird. Im Winter hat meist der Speicher Vorrang.

**§ 14a EnWG:** Wallboxen über 4,2 kW gelten als steuerbare Verbrauchseinrichtung. Sie erhalten reduzierte Netzentgelte; der Netzbetreiber darf in Ausnahmefällen den Netzbezug auf 4,2 kW drosseln. Solarladen aus eigenem Überschuss ist davon praktisch nicht betroffen.

**Dynamischer Stromtarif:** Reicht der Solarstrom nicht, lädt die Steuerung in den günstigsten Netzstunden nach. Mehr dazu im Ratgeber [Dynamischer Stromtarif](/de/energie/dynamischer-stromtarif/).

**Bidirektionales Laden:** In Zukunft kann das Auto den Solarstrom abends auch wieder ans Haus abgeben. Mehr in [Bidirektionales Laden](/de/e-auto/bidirektionales-laden/).

## Die häufigsten Fehler

1. **Wallbox ohne Phasenumschaltung gekauft** – bei wenig Sonne bleibt viel Überschuss ungenutzt.
2. **Messung am falschen Punkt** – die Wallbox misst sich selbst mit und regelt falsch.
3. **Zu kurze Verzögerungen** – ständiges Ein- und Ausschalten belastet Auto und Ladegerät.
4. **Speicher hat immer Vorrang** – im Sommer wird das Auto nicht voll.
5. **Auto nicht eingesteckt** – PV-Laden funktioniert nur, wenn das Auto tagsüber verbunden ist.
6. **Keine Abfahrtszeit gesetzt** – am Morgen fehlt Reichweite.
7. **Ladeverluste unterschätzt** – sehr kleine Ladeleistungen haben prozentual höhere Verluste; dreiphasig bei viel Sonne ist effizienter.

## Fazit

PV-Überschussladen ist die günstigste Art, ein E-Auto zu laden: Jede Kilowattstunde vom Dach spart rund 25 Cent gegenüber Netzstrom. Entscheidend sind eine Wallbox mit automatischer Phasenumschaltung, eine zuverlässige Messung am Hausanschluss und sinnvolle Lademodi. Kombiniert mit Speicher oder dynamischem Tarif laden Sie das ganze Jahr über so günstig wie möglich.
