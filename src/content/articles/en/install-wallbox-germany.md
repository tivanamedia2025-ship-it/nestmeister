---
title: "Wallbox Installation in Germany 2026: Requirements, Process, Costs and Registration"
seoTitle: "Install a Wallbox in Germany (2026): Costs, Rules & Steps"
description: "Installing a wallbox in Germany: requirements, why DIY isn't allowed, 11 or 22 kW, where to mount it, circuit and RCD protection, registration, § 14a and smart meters, one-off and running costs, timeline, grants and tenants' rights."
answer: "In Germany a wallbox must be installed by a registered electrician: they check the house connection and meter cabinet, run a dedicated circuit with a circuit breaker and residual-current protection (type A plus 6 mA DC detection, or type B), mount the charger and register it with the grid operator – registration is enough up to 11 kW, 22 kW needs approval. Installation usually takes a day and costs about €1,000–2,500 including the charger."
lang: en
slug: install-wallbox-germany
key: wallbox-install
category: ev
date: 2026-10-18
updated: 2026-11-16
summary:
- "A wallbox must be registered with the grid operator before use; your electrician usually does this."
- "Up to 11 kW, registration is enough. Above 11 kW (i.e. 22 kW) the grid operator must approve, which can take up to two months."
- "For most households, 11 kW is plenty."
- "Wallboxes above 4.2 kW fall under § 14a EnWG: the grid operator may reduce power in rare cases, and in return you pay lower network fees."
- "There is currently no nationwide KfW subsidy for private wallboxes, but some cities and states offer grants."
faq:
- q: "Can I install a wallbox myself?"
  a: "No. The connection to the electricity grid must be made by a registered electrician. They also check whether your house connection and meter cabinet are sufficient and register the wallbox with the grid operator."
- q: "Isn't a normal socket enough?"
  a: "For occasional charging, yes, but household sockets aren't designed for many hours of high continuous load, and charging at 2.3 kW is very slow. For regular charging, a wallbox is safer and much faster."
- q: "How long does charging take at 11 kW?"
  a: "Roughly battery capacity divided by charging power. A 60 kWh battery charges from empty to full in about 6 hours at 11 kW, easily overnight. It also depends on how much power the car itself accepts."
- q: "Can I charge with my solar panels?"
  a: "Yes. A wallbox with solar surplus charging prioritises charging when your PV system produces more than the house uses, which cuts charging costs significantly."
- q: "How long does wallbox installation take?"
  a: "The installation itself usually takes a day or less. For 22 kW you also need the grid operator's approval, which can take up to two months. From first quote to first charge, allow two to eight weeks."
- q: "Which RCD does a wallbox need?"
  a: "Every charging point needs its own residual-current device. If the wallbox has built-in 6 mA DC fault detection, a standard type A RCD is enough. If not, you need a type B RCD, which costs roughly €200–400."
- q: "Can I get a wallbox as a tenant in Germany?"
  a: "Yes. Since 2020, tenants have a legal right to have a charging point installed (§ 554 of the German Civil Code). The landlord can have a say in how it's done but can only refuse in exceptional cases. You normally pay for it."
- q: "How do I find an electrician for a wallbox?"
  a: "Look for an electrical contractor registered with your local grid operator (they're listed in the operator's installer directory), ask your energy supplier or the wallbox manufacturer for partner installers, and compare at least two or three quotes after an on-site visit."
sources:
- name: "Low Voltage Connection Ordinance (NAV), § 19"
  url: "https://www.gesetze-im-internet.de/nav/__19.html"
- name: "Bundesnetzagentur – metering costs and price caps (German)"
  url: "https://www.bundesnetzagentur.de/DE/Vportal/Energie/Metering/_faq/Kosten_table.html"
- name: "Electrician Experts: EV wallbox installation in Germany"
  url: "https://www.electrician-experts.de/guides/ev-wallbox-installation-germany"
- name: "go-e: Wallbox installation for tenants"
  url: "https://go-e.com/en/magazine/wallbox-installation-for-tenants"
- name: "§ 554 BGB (German Civil Code)"
  url: "https://www.gesetze-im-internet.de/bgb/__554.html"
---

If you drive an electric car and have your own parking space, charging at home is the cheapest and most convenient option. For that you need a **wallbox**, a permanently installed charging station. This guide explains what power makes sense, which rules apply in Germany, what installation costs and how the process works from quote to first charge.

## Requirements: what your home needs

Before you buy a wallbox, check these points – ideally during an on-site visit by an electrician:

- **A fixed parking space** (garage, carport, driveway) and the owner’s consent
- **A house connection with spare capacity** – older homes with small connections may need an upgrade
- **An up-to-date meter cabinet** with room for a circuit breaker, RCD and possibly a smart meter gateway
- **A short cable route** from the meter cabinet to the parking space
- **Wi-Fi or LAN** at the parking space if you want a smart charger or solar-surplus charging

## Why you can’t install it yourself

In Germany, only an **electrical contractor registered in your grid operator’s installer directory** may connect a wallbox to the house wiring – and only they can register it with the grid operator. Doing it yourself isn’t allowed and can void your insurance cover.

What you *can* do yourself, after agreeing it with the electrician: prepare the parking space, dig a trench for an underground cable, or have a conduit laid. That saves paid working hours.

![Wall-mounted charger with the charging cable hung up](/img/a/wallbox-install-1.webp "A wallbox must be registered with the grid operator and connected by a qualified electrician.")

## 11 kW or 22 kW: which wallbox do you need?

Most home wallboxes come in **11 kW** or **22 kW** versions. For the vast majority of households, 11 kW is the better choice:

- **Many electric cars only charge at up to 11 kW on AC anyway.** A 22 kW box won’t charge them faster.
- **11 kW easily fills even large batteries overnight.**
- **Up to 11 kW, registration is enough.** From 22 kW, the grid operator has to approve.

A 22 kW box only makes sense if your car can actually charge at 22 kW AC *and* you regularly need a full charge in a short time.

> **Tip:** Some wallboxes are 22 kW-capable but run limited to 11 kW. The simple registration procedure then applies, and you can upgrade later if needed.

## Where to mount it: location, height and protection rating

| Point | Recommendation |
|---|---|
| Position | close to the car’s charging port; a short route to the meter cabinet saves money |
| Cable length | usually 5 m or 7.5 m – enough for parking either way round? |
| Mounting height | many manufacturers recommend about 1.2–1.4 m to the bottom edge |
| Wall or pedestal | wall if possible; a pedestal for open parking (needs a foundation and buried cable) |
| Outdoor protection | at least IP54, impact rating e.g. IK08–IK10 |
| Weather | a canopy or sheltered spot extends its life |
| Access | in shared buildings, a charger with RFID or PIN stops others using it |

## Circuit and RCD protection explained

Every wallbox gets its **own circuit**. Typical values (the electrician sizes them for cable length and routing):

| Component | 11 kW (3 × 16 A) | 22 kW (3 × 32 A) |
|---|---|---|
| Circuit breaker | 3-pole, C16 | 3-pole, C32 |
| Cable (short run) | NYM-J 5 × 2.5 mm² | NYM-J 5 × 6 mm² |
| Residual-current device | type A (30 mA) + 6 mA DC detection | type A (30 mA) + 6 mA DC detection |

**Type A or type B?** Each charging point needs residual-current protection that also detects smooth DC fault currents from 6 mA. Most current wallboxes have this **DC detection built in**, so a cheap type A RCD is enough. Without it, you need a **type B RCD** at roughly €200–400. Check the data sheet before comparing quotes.

## Registration and approval: what applies?

| Charging power | Obligation towards grid operator | Waiting time |
|---|---|---|
| up to 11 kW | Registration before commissioning | Can be used afterwards |
| above 11 kW (22 kW) | Registration + approval | Operator has up to 2 months |

The legal basis is § 19 of the Low Voltage Connection Ordinance (NAV). The electrician installing your wallbox usually handles the registration.

### What does § 14a EnWG mean for your wallbox?

Since 2024, wallboxes above 4.2 kW count as **controllable consumption devices**. This means:

- The grid operator may **temporarily reduce charging power if the grid is at risk of overload**, but not below 4.2 kW. It is never switched off completely.
- In return you pay **reduced network fees**, which saves money every year.

In everyday use, most people never notice.

**A smart meter is mandatory:** for controllable devices under § 14a, the meter operator installs an **intelligent metering system**, usually plus a control box. The costs are capped by law (see running costs below).

## What does a wallbox cost including installation?

Costs depend heavily on your home. Rough guide values:

| Item | Typical range |
|---|---|
| Wallbox (11 kW, basic) | approx. €400–700 |
| Wallbox (smart, with app/solar charging) | approx. €700–1,500 |
| Installation (short cable run, meter cabinet OK) | approx. €500–1,200 |
| Extra work (long cable, groundwork, new meter cabinet) | several hundred to over €2,000 |

Depending on your home, add a **type B RCD** (about €200–400) if the charger lacks DC detection, a **meter cabinet upgrade** (about €300–1,000) or a **house connection upgrade** by the grid operator.

The biggest cost drivers are the **cable length** from the meter cabinet to the parking space and an **outdated meter cabinet**. Get at least two, ideally three, quotes.

> **What does charging cost?** How much you save at home compared with public and rapid chargers is in our guide [How much does it cost to charge an EV?](/en/ev-charging/ev-charging-costs-germany/)

### Running costs per year

| Item | Cost per year |
|---|---|
| Smart metering system under § 14a | max. €50 (legal price cap) |
| Control box | max. €50 extra |
| Charger standby use | usually a few euros |
| Maintenance / inspection (recommended) | about €0–100 depending on contract |
| Reduced network fees under § 14a | a saving, often over €100 depending on the area |

In many grid areas the reduced network fees cover or exceed the metering costs. The exact figures are in your grid operator’s price sheet.

![Charging station on a post in front of a brick wall](/img/a/wallbox-install-2.webp "If the wallbox can't go on the house wall, a post or pillar is the alternative – with a correspondingly longer supply cable.")

## Are there subsidies?

The former nationwide KfW grant for private wallboxes has ended. However, there are:

- **Municipal and state programmes**: some cities and states subsidise wallboxes, often combined with a solar system.
- **Reduced network fees** under § 14a EnWG.
- **GHG quota (THG-Quote)**: as an EV owner you can receive an annual payment for saved emissions.

Check your city’s and your energy supplier’s website before placing an order; some grants must be applied for **before** installation.

## The process in 7 steps – and how long it takes

| Step | What happens | Time |
|---|---|---|
| 1. Clarify needs | car’s AC charging power, solar panels, parking space | one evening |
| 2. On-site check | electrician checks connection, meter cabinet, cable route | one visit |
| 3. Compare quotes | at least 2–3 quotes, check grants | 1–3 weeks |
| 4. Register with grid operator | done by the electrician; for 22 kW wait for approval | immediately to 2 months |
| 5. Order the charger | often supplied by the electrician | a few days |
| 6. Installation | cable, protection, mounting, testing | usually 4–8 hours |
| 7. Commissioning | test report, handover, app set-up | same day |

Realistically, allow **two to eight weeks** from first quote to first charge.

## Finding an electrician

- Ask your **grid operator** for its installer directory – only registered contractors can register the wallbox.
- Ask the **wallbox manufacturer** or your **energy supplier** for partner installers.
- Get **at least two or three quotes** after an on-site visit, not just by phone or photo.
- Check that the quote lists cable length, circuit breaker, RCD type, registration and testing.

## Renters and flat owners

Since 2020, renters and flat owners in Germany have had a **legal right** to install a charging point (for tenants § 554 of the Civil Code, for flat owners § 20 of the Condominium Act). The landlord or owners’ association can have a say in how it is done but can only refuse in exceptional cases. Costs are usually borne by whoever wants the wallbox.

How to go about it:

1. **Ask in writing**, with the parking space, desired power, cable route and an electrician’s quote.
2. **Offer load management** if several residents want to charge – it avoids an expensive upgrade of the building’s connection.
3. **Agree on removal** when you move out – landlords may ask for a security deposit.

## Common mistakes

- **Buying 22 kW when the car only charges at 11 kW**: more expensive and more paperwork for no benefit.
- **Only looking at the device price**: installation is often the larger cost.
- **Applying for grants too late**: many programmes require the application before you order.
- **Buying without solar support** although you plan to add panels; retrofitting is often more expensive.
- **Not checking the RCD type**: without built-in DC detection, the type B RCD costs extra.
- **Cable too short**: measure whether it reaches when you park either way round.
- **Forgetting running costs**: smart meter and control box belong in the sums, as do the network-fee savings.
