---
title: "Solar EV Charging: How to Charge Your Electric Car from Your Own Solar Panels – Kit, Settings, Savings and Pitfalls"
seoTitle: "Solar EV Charging: Charge Your Car from Solar Panels (2026)"
description: "Solar EV charging explained: how solar-aware chargers divert surplus power to your car, why charging starts at about 1.4 kW on single-phase and 4.1 kW on three-phase, phase switching, charger modes (eco, eco+, fast), CT clamps, inverters and energy managers, home batteries, how many panels you need, savings calculations for the UK and Germany, combining solar with smart tariffs, set-up in 8 steps and common mistakes."
answer: "Solar EV charging uses a solar-aware charger that measures how much solar power your home isn't using and sends that surplus to the car instead of exporting it. Because cars need at least 6 A per phase, charging starts from about 1.4 kW of surplus on a single-phase supply (most UK homes) and about 4.1 kW on three-phase (most German homes) unless the charger can switch phases. Each solar kWh you put in the car saves the difference between your import price and your export payment – often around 10–20p in the UK or 20–30 cents in Germany."
lang: en
slug: solar-ev-charging
key: solar-surplus-charging
category: ev
date: 2026-11-22
summary:
- "A solar-aware charger reads a CT clamp, smart meter or inverter and adjusts the charging current in real time to match your surplus."
- "The 6 A minimum sets the start threshold: about 1.4 kW single-phase, about 4.1 kW three-phase – automatic phase switching closes the gap."
- "Most UK homes are single-phase (up to 7.4 kW); most German homes are three-phase (11 kW), where phase switching matters most."
- "Savings are the gap between import price and export payment on every solar kWh – often £150–400 or €300–550 a year for a typical driver."
- "Pair solar charging with a smart off-peak or dynamic tariff to top up cheaply on dull days and in winter."
faq:
- q: "Can I charge my EV directly from solar panels?"
  a: "Yes. A solar-aware charger, or an ordinary smart charger controlled by an energy manager, can divert your surplus solar power to the car. The panels feed your home's AC supply through the inverter, and the charger takes whatever isn't being used by the house – it's not a separate DC connection."
- q: "How many solar panels do I need to charge an EV?"
  a: "There's no fixed number. As a rough guide, a 4 kWp system in the UK produces around 3,400 kWh a year, of which a car driven 7,000 miles would need about 2,000 kWh. In practice you'll charge from solar mostly between spring and autumn, so even a modest system can cover a large share of summer driving."
- q: "What is the minimum solar power to start charging?"
  a: "The charging standard IEC 61851-1 sets a minimum of 6 A. That's about 1.4 kW on single-phase and about 4.1 kW on three-phase. Below that, a solar-only mode pauses, or a hybrid mode tops up from the grid."
- q: "Do I need a special charger for solar EV charging?"
  a: "You need a charger that can respond to your surplus. Some, like zappi or many continental wallboxes, have this built in with a CT clamp or meter. Others work with your inverter's energy management or with open-source software such as evcc. Make sure the charger supports your inverter or comes with its own clamp."
- q: "What's phase switching and do I need it?"
  a: "Three-phase chargers need about 4.1 kW of surplus to start. A charger with automatic 1-phase/3-phase switching drops to single-phase when the surplus is low and switches up when there's more, so it can charge from about 1.4 kW to 11 kW. It's very useful on three-phase supplies, common in Germany. Most UK homes are single-phase, so it doesn't apply there."
- q: "How much money does solar EV charging save?"
  a: "You save the difference between what you'd pay for grid electricity and what you'd earn exporting the solar instead. With a UK import price around 25p and an export rate of 5–15p, that's roughly 10–20p per kWh. Put 1,500 kWh of solar in the car and you save around £150–300 a year. In Germany, at about 33 cents import and 8 cents export, the saving is about 25 cents per kWh."
- q: "Should I charge my home battery or my car first?"
  a: "In summer, give the car priority around midday if your battery will still fill later in the afternoon. In spring, autumn and winter the battery usually comes first so the house has power in the evening. Most systems let you set this."
- q: "Is solar charging worth it if I'm out at work all day?"
  a: "Less so, because the car isn't plugged in when the sun shines. Weekends, home-working days and a second car still help. Otherwise, store solar in a home battery or use a cheap overnight EV tariff and charge mostly at night."
- q: "Does solar charging damage the car's battery?"
  a: "No. Slower charging with varying power is gentle on the battery. Some cars dislike very frequent stops and starts, so chargers use delays before pausing or switching phases."
sources:
- name: "Octopus Energy: Charging your EV with solar"
  url: "https://octopus.energy/"
- name: "E.ON Next: Solar EV charging guide"
  url: "https://www.eonnext.com/"
- name: "Smart Home Charge: Solar EV chargers explained"
  url: "https://www.smarthomecharge.co.uk/"
- name: "evcc documentation: solar charging thresholds"
  url: "https://docs.evcc.io/de/features/solar-charging"
- name: "Nestmeister – Installing a wallbox in Germany"
  url: "https://nestmeister.de/en/ev-charging/install-wallbox-germany/"
---

At midday your solar panels make more electricity than your home can use, and the spare goes to the grid for a few pence. In the evening you plug in the car and pay full price. Solar EV charging flips that: the car soaks up the surplus that would otherwise be exported. It can save hundreds a year and makes most of your summer driving solar-powered. This guide explains how it works, the numbers that matter and how to set it up so as much sunshine as possible ends up in your battery.

## How solar EV charging works

1. **Measure:** a CT clamp on the incoming mains cable, your smart meter or your inverter measures whether your home is exporting or importing.
2. **Calculate:** the charger or energy manager works out the surplus – solar generation minus household use (and minus home-battery charging, if you have one).
3. **Regulate:** the charger tells the car how many amps it may draw, typically in 1 A steps.
4. **Adapt:** when a cloud passes or the kettle goes on, the current drops, pauses or – on three-phase chargers with switching – drops to one phase.

The panels don’t charge the car directly. They feed your home’s AC supply through the inverter; the charger just takes the surplus from that supply.

## The numbers that matter: the 6 A minimum

The charging standard IEC 61851-1 sets a minimum charging current of **6 amps**. That gives these thresholds:

| Supply | Minimum (6 A) | Maximum (16 A) | Maximum (32 A) |
|---|---|---|---|
| Single-phase 230 V | ~1.4 kW | ~3.7 kW | ~7.4 kW |
| Three-phase 400 V | ~4.1 kW | ~11 kW | ~22 kW |

**UK homes** are mostly single-phase, so home chargers run up to about 7.4 kW and solar charging can start from about 1.4 kW of surplus.

**German and many continental homes** are three-phase, and wallboxes usually run at 11 kW. Without phase switching, solar-only charging only starts once you have about 4.1 kW spare – which many systems rarely reach outside summer.

![Electric car charging at a wallbox under a carport next to the front door](/img/a/solar-surplus-charging-1.webp "With solar surplus charging, only the electricity the house isn't using right now goes into the car.")

## Phase switching (three-phase homes)

| Charger | Starts from | Up to | Good for |
|---|---|---|---|
| Three-phase only | ~4.1 kW | 11 kW | large arrays, sunny summers |
| Single-phase only | ~1.4 kW | ~7.4 kW (32 A) | UK homes; low surplus |
| Automatic 1P/3P switching | ~1.4 kW | 11 kW | three-phase homes wanting maximum solar use |

If you’re on a three-phase supply, automatic phase switching is the most important feature to look for. It also needs to be supported by your car and control software.

## Charging modes

| Mode | What it does | Use when |
|---|---|---|
| Solar only (Eco+) | charges only from surplus, pauses otherwise | the car isn’t needed soon |
| Solar + minimum (Eco) | always charges at minimum, adds solar on top | you want steady progress with solar preference |
| Fast | full power regardless of solar | you need range now |
| Target / departure time | solar first, then tops up from the grid in cheap hours | daily commuting |
| Battery priority | home battery first, then car (or vice versa) | depends on season |

Names vary by brand – for example, myenergi calls its solar-only mode Eco+ and its blended mode Eco.

## What you need

- **Solar PV** – the bigger the array, the more often you’ll have a surplus.
- **A solar-aware charger** or a smart charger controlled by an energy manager.
- **Measurement** at the incoming supply: CT clamp, compatible inverter meter or smart meter interface.
- **Communication** between charger and measurement: built-in clamp, inverter integration, Modbus, OCPP or software such as evcc.
- **An app** to choose modes and check results.
- **Optional:** home battery, smart or dynamic tariff, energy management system.

**Installation:** chargers must be installed by a qualified electrician and notified to the network operator. In Great Britain, chargers sold for home use must meet the Smart Charge Points Regulations, including default off-peak charging and security requirements. In Germany, wallboxes are registered with the network operator and those over 11 kW need approval – see [installing a wallbox in Germany](/en/ev-charging/install-wallbox-germany/).

## How much does it save?

Each solar kWh in the car saves your import price minus the export payment you’d otherwise have received.

|  | UK (example) | Germany (example) |
|---|---|---|
| Import price | ~25p/kWh | ~33 ct/kWh |
| Export payment | 5–15p (SEG) | ~8 ct (feed-in tariff, new systems) |
| Saving per solar kWh | ~10–20p | ~25 ct |

| Annual mileage | Charging need (~0.3 kWh/mile inc. losses) | Solar share | Solar kWh | UK saving (15p) | Germany saving (25 ct) |
|---|---|---|---|---|---|
| 5,000 miles | 1,500 kWh | 50% | 750 | ~£110 | ~€190 |
| 7,500 miles | 2,250 kWh | 60% | 1,350 | ~£200 | ~€340 |
| 10,000 miles | 3,000 kWh | 60% | 1,800 | ~£270 | ~€450 |
| 12,000 miles | 3,600 kWh | 50% | 1,800 | ~£270 | ~€450 |

The solar share depends on when the car is at home. Home workers, retirees and households with a second car often reach 60–80%; commuters who are out all day may manage 20–40%.

**Compared with an off-peak EV tariff:** if your night rate is very cheap, the saving per solar kWh shrinks – the true benefit is the export rate you give up versus the off-peak rate. Many UK drivers combine both: solar in summer, off-peak at night the rest of the year.

## How much solar do you need?

| System size | Typical UK annual output | Typical German annual output | Typical midday surplus in summer |
|---|---|---|---|
| 3 kWp | ~2,500 kWh | ~2,800 kWh | 1–2.5 kW |
| 4 kWp | ~3,400 kWh | ~3,800 kWh | 1.5–3 kW |
| 6 kWp | ~5,000 kWh | ~5,700 kWh | 2.5–4.5 kW |
| 10 kWp | ~8,500 kWh | ~9,500 kWh | 5–8 kW |

Output varies with location, roof angle and shading. In the UK, a 3–4 kWp system can comfortably run single-phase solar charging on sunny days; in a three-phase German home, phase switching or a larger array (8 kWp+) makes solar-only charging much more frequent.

## Seasons

| Season | Typical surplus (6–8 kWp) | Realistic solar charging |
|---|---|---|
| May–August | often 3–6 kW for hours | most sunny days |
| March–April, Sept–Oct | 1.5–4 kW, variable | good on single-phase or with switching |
| November–February | rarely above 1.4 kW | little; use off-peak or dynamic tariff |

## Setting up solar EV charging in 8 steps

### Step 1: List your kit

Note the make and model of your inverter, any meter or clamp, home battery and charger. Check which combinations are officially supported.

### Step 2: Choose the right charger

On single-phase supplies, any solar-aware charger works. On three-phase, choose one with automatic phase switching. Make sure it can read your surplus – via its own CT clamp, your inverter or your energy manager.

### Step 3: Install correctly

Use a qualified electrician. The CT clamp or meter must measure the whole home at the incoming supply, not just the charger circuit, or the charger will “see itself” and regulate wrongly.

### Step 4: Connect measurement and charger

Pair the charger with the clamp, inverter or energy manager. In the app, check that solar generation, house use and grid import/export look plausible.

### Step 5: Set thresholds and delays

Set how much import (if any) you’ll accept and how long the charger should wait before pausing or switching phases – a few minutes avoids constant stop-start on cloudy days.

### Step 6: Choose modes and priorities

Pick your default mode, set a departure time and minimum charge level, and decide whether car or home battery has priority.

### Step 7: Add a tariff strategy

If you have an off-peak or dynamic tariff, let the charger top up in the cheapest hours when solar falls short.

### Step 8: Review after a few weeks

Check the solar percentage in the app and tweak thresholds, priorities and timings to push more sunshine into the car.

![Solar panels on a flat roof at sunset](/img/a/solar-surplus-charging-2.webp "In the evening and in winter there is rarely enough surplus – then the wallbox uses grid power or waits for the next sunny day.")

## Home batteries and smart tariffs

**Home battery:** in summer there’s usually enough for both. Give the car priority at midday if the battery will still fill by evening. In winter, battery first.

**Off-peak and dynamic tariffs:** solar for the sunny hours, cheap grid power at night for the rest. In Germany, dynamic tariffs following hourly or quarter-hourly wholesale prices pair especially well with solar charging – see [dynamic electricity tariffs in Germany](/en/energy/dynamic-electricity-tariff-germany/).

**Vehicle-to-home:** soon, cars may give solar energy back to the house in the evening. More in [bidirectional charging](/en/ev-charging/bidirectional-charging/).

## Choosing a solar-aware charger: what to look for

| Feature | Why it matters |
|---|---|
| Built-in solar mode or proven integration | some chargers read their own CT clamp; others depend on your inverter or energy manager |
| Phase switching (three-phase homes) | starts charging from ~1.4 kW instead of ~4.1 kW |
| Adjustable thresholds and delays | avoids constant stop-start on cloudy days |
| Tariff integration | automatically tops up in cheap off-peak or dynamic-price hours |
| Battery coordination | lets you set whether car or home battery comes first |
| Open interfaces (OCPP, Modbus, local API) | keeps you independent of one app or cloud service |
| Tethered or untethered | a fixed cable is convenient; a socket is more flexible |
| Smart Charge Points Regulations compliance (GB) | required for chargers sold for home use in Great Britain |

Popular solar-capable chargers in the UK include models from myenergi, Hypervolt, Ohme and Easee; in Germany, many wallbox makers offer surplus charging with their own meters or integrate with inverters and open-source energy managers. Check compatibility with your exact inverter and battery before you buy.

## Solar diverters, hot water and the car

Many UK solar homes already have a **solar diverter** that sends surplus power to the immersion heater in a hot-water cylinder. If you add solar EV charging, you need to decide which comes first:

- **Car first, hot water second:** usually the better deal if you drive a lot, because each kWh in the car replaces electricity at full price, while hot water would otherwise be heated by gas, which costs less per kWh.
- **Hot water first:** sensible if you have no gas and heat water electrically anyway, or if the car is rarely at home in the day.

Some systems handle both devices with priority settings, sending surplus to the car first and then to the cylinder once the car is full or unplugged.

## What about vehicle efficiency and charging losses?

Charging at very low power is slightly less efficient, because the car’s electronics stay awake for longer. On three-phase systems, a short burst at 4–11 kW in strong sunshine can therefore be more efficient than many hours at 1.4 kW. Good controllers balance this: they use single-phase when that’s all the sun allows and switch to three-phase as soon as there’s enough surplus.

## Common mistakes

1. **Buying a three-phase charger without phase switching** – on a three-phase supply, much of your spring and autumn surplus is wasted.
2. **Clamp in the wrong place** – the charger measures itself and regulates badly.
3. **No delays** – constant stopping and starting annoys the car.
4. **Battery always first** – the car never fills up in summer.
5. **Car not plugged in** – solar charging only works when the car is connected during the day.
6. **No departure time** – not enough range in the morning.
7. **Ignoring the tariff** – with a very cheap night rate, export or battery strategies may beat solar charging on some days.

## Bottom line

Solar EV charging turns surplus electricity worth a few pence into miles worth many times more. Get a charger that can read your surplus – with phase switching if you’re on three-phase – place the clamp at the incoming supply, choose sensible modes and pair it with a smart tariff for dull days. Most of your summer driving can then run on sunshine.
