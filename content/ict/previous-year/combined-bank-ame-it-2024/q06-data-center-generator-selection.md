---
id: cb-ame-2024-q6
title: Data Center Cooling Backup Generator Selection Criteria
track: ict
trackLabel: ICT & Computer
subject: infrastructure
subjectLabel: Data Center Infrastructure
topic: Backup Power, Cooling Continuity & TCO Evaluation
itemType: written
category: previous-year
examSlug: combined-bank-ame-it-2024
examInstitute: Combined Bank
examPost: Assistant Maintenance Engineer / Assistant Engineer (IT)
examYear: 2024
examDate: "2024-02-24"
examAuthority: BIBM
questionOrder: 6
hasErrata: false
inMistakeVault: true
quickSummary: "1. Pick a 3-Phase Standby/Prime Diesel Generator + ATS + UPS/Rectifier (for DC loads).\n2. Diesel wins on on-site fuel autonomy (12-72h), 100% inductive cooling-motor step-load torque, and 35-45% thermal efficiency at 70-80% sweet-spot load (avoiding <30% wet stacking).\n3. ATS + UPS bridge the 10-15s startup gap for zero-blink DC loads; add N+1 redundancy within budget."
memoryHook: "Pick a 3-Phase Diesel Generator (+ ATS & UPS/Rectifier for DC loads) because on-site diesel gives unmatched surge muscle for heavy cooling motors, top thermal efficiency (35-45% at 70-80% load), and the highest reliability per Taka within a practical budget."
version: 2
tags:
  - infrastructure
  - data-center
  - power-backup
  - diesel-generator
  - ups
  - combined-bank
  - bibm
  - written
---

## Problem Statement

To maintain a data center cooling system where backup power (including DC load support) is required, which type of generator do you prefer based on **fuel type, generator type, cost, energy efficiency, and budget**?

## Short Verdict

A **3-Phase Standby/Prime Diesel Generator** paired with an **Automatic Transfer Switch (ATS)** and a **UPS/Rectifier (for DC loads)** is the universal industry choice for mission-critical data center cooling and backup power.

```text
Grid / 3-Phase Diesel Generator (AC) ---> ATS ---> Cooling Load (AC) & Rectifier/UPS ---> DC Load
```

## Story Analogy: The Heavy-Duty Rescue Truck + Instant Bridge

Imagine a massive **ice-cream factory (your Data Center)** during a sudden city blackout. You face **two very different problems** at the exact same second:

1. **The Cooling Problem (Heavy Muscle Needed):** Giant industrial ACs, chillers, and water pumps demand a massive jolt of startup current -- like pushing a stalled heavy truck uphill.
2. **The DC Load Problem (Zero Blinking Allowed):** Sensitive server and telecom electronics running on DC power crash instantly if power drops for even **1 millisecond** -- yet a generator needs **10 to 15 seconds** to crank up.

**Why Diesel + UPS/Rectifier wins:**
- **Diesel Generator = A Heavy-Duty Diesel Rescue Truck with its own full fuel tank.** It wakes up fast (10-15 seconds), has huge torque to kick-start heavy cooling motors without choking, and carries its own on-site fuel tank so it never depends on vulnerable city pipelines.
- **UPS / Rectifier + Batteries = The Instant Bridge.** Batteries keep the DC load alive seamlessly during that 10-15 second startup gap; once the diesel generator comes online, the **Rectifier** converts the generator's AC power into clean, steady DC power and recharges the batteries.

## Breaking Down the 5 Selection Criteria

| Criterion | Preferred Choice | Plain-English Reason (Why It Wins) |
|---|---|---|
| **1. Fuel Type** | **Diesel** *(over Petrol or Natural Gas)* | **Safe & Self-Reliant:** Stored safely in on-site tanks (unlike explosive petrol or natural gas whose city pipe can break in storms/earthquakes). Packs high energy density to absorb sudden cooling-compressor surges. |
| **2. Generator Type** | **3-Phase Synchronous AC Standby/Prime Diesel Generator** (+ **ATS** & **UPS/Rectifier**) | **Standby** suits stable grids; **Prime-rated** suits frequent/long outages. **ATS** detects blackouts and starts the unit automatically; **UPS/Rectifier** bridges the 10-15s gap and feeds clean DC power. |
| **3. Cost** | **Low-to-Moderate CAPEX; Moderate OPEX** | Much cheaper upfront than natural gas turbines, solar microgrids, or fuel cells. Diesel costs more per running hour, **but** because backup gensets run only during outages, total lifetime cost (TCO) remains very reasonable. |
| **4. Energy Efficiency** | **High (~35%-45% thermal efficiency)** | Extracts significantly more electricity per liter than petrol (~25-30%) or standard natural gas engines (~30-35%), especially when sized in its sweet spot (**70%-80% rated load**). |
| **5. Budget** | **Best Reliability-per-Taka** | Fits a practical enterprise budget while meeting strict SLA uptime targets. When budget permits, add **N+1 Redundancy** (one extra spare generator) so maintenance or a single failure never stops cooling. |

*(Why NOT the other fuels? **Petrol/Gasoline** is too flammable, lower-torque, and degrades rapidly in storage. **Natural Gas** is cleaner for 24/7 continuous running, but responds poorly to sudden 100% cooling-motor step loads and fails if the municipal gas line loses pressure -- so it is rarely used alone for mission-critical data center cooling.)*

## Written Exam Angle (How to Score Full Marks)

1. **Opening Verdict (1 sentence):** Explicitly state: *"A **3-Phase Synchronous Diesel Generator (Standby/Prime-rated)** paired with an **ATS** and **UPS/Rectifier** (to support DC loads during transfer)."*
2. **5 Numbered Headings (matching the prompt word-for-word):** Write 2 crisp bullets each under **Fuel Type, Generator Type, Cost, Energy Efficiency, and Budget** -- dropping the exact keywords *on-site fuel autonomy, inrush/step-load handling, CAPEX vs. OPEX, 35-45% thermal efficiency, 70-80% optimal load,* and *N+1 redundancy*.
3. **Include the 1-Line Block Diagram:** `Grid / Diesel Generator (AC) ---> ATS ---> Cooling Load (AC) & Rectifier/UPS ---> DC Load`.

## Exam-Ready Facts & Common MCQ Traps

- **Inrush / Step-Load Current:** Cooling equipment (CRAC/CRAH units, chillers, pumps) are **inductive motor loads** that pull a massive current surge on startup. Diesel engines handle sudden **100% step loads** far better than natural gas engines.
- **The 10-15 Second Gap:** A diesel generator is **never** instant -- it always needs an **ATS** to sense grid loss and a **UPS + Battery Bank** to carry critical IT/DC loads during the 10-15 second transfer window.
- **Tier III / IV On-Site Fuel Benchmark:** Mission-critical data centers store enough on-site diesel fuel for **12 to 72 hours** of continuous full-load operation (**72 hours** is the standard Tier III/IV benchmark).
- **Sweet-Spot Sizing Trap (Wet Stacking):** Never size a generator at 100% continuous load (overheating) or `< 30%` load (causes **"wet stacking"** -- unburned diesel gumming up the engine). Target **70%-80% load** for peak efficiency.
- **N+1 Redundancy:** If cooling + DC loads require 2 generators, deploy **3 generators (2 + 1 spare)** so cooling continues uninterrupted even if one unit fails or enters maintenance.
