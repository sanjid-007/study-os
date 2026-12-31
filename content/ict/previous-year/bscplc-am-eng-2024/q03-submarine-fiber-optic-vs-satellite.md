---
id: bscplc-2024-q3
title: Why Submarine Fiber Optic Cables Are Preferred Over Satellites
track: ict
trackLabel: ICT & Computer
subject: data-comm
subjectLabel: Data Communication
topic: Submarine Fiber Optic vs. Satellite Communication
itemType: written
category: previous-year
examSlug: bscplc-am-eng-2024
examInstitute: Bangladesh Submarine Cables PLC (BSCPLC)
examPost: Assistant Manager (Engineering)
examYear: 2024
examDate: "2024-12-13"
examAuthority: BUET
questionOrder: 3
hasErrata: false
inMistakeVault: false
quickSummary: "1. Submarine fiber optic cables carry over 98% of international internet traffic because they offer massive bandwidth (hundreds of Tbps via DWDM) and dramatically lower latency than satellites.\n2. Geostationary (GEO) satellites orbit ~35,786 km above Earth (~71,572 km one-way up+down), creating ~240-270 ms one-way (~500-600 ms RTT) delay, whereas undersea fiber travels a direct seabed path at ~200,000 km/s.\n3. Fiber also wins on weather immunity (no rain fade or solar-storm disruption), lower cost per gigabit, 25+ year lifespan, easy land-side terminal upgrades, and stronger physical security."
memoryHook: "Sending water across an ocean: submarine fiber is a giant underground pipeline running straight across the seabed, while a satellite is lifting buckets 36,000 km into the sky and dropping them back down in a storm!"
version: 1
tags:
  - data-comm
  - fiber-optic
  - submarine-cable
  - satellite
  - latency
  - bscplc
  - buet
  - written
---

## Problem Statement

Why is **fiber optic cable** used in **submarine (undersea) communication** instead of **satellite**?

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: Two Ways to Send Parcels From Cox's Bazar to Singapore.** Imagine you need to move millions of urgent letters every single second between Bangladesh and Singapore across the sea. Two delivery companies pitch their plans:
- **Company A (The Deep-Sea Express Tunnel):** Lays a sleek, sealed glass tunnel directly across the ocean floor. Letters shoot straight through as flashes of light in a fraction of a second!
- **Company B (The Space Helicopter Relay):** Shoots every single letter `36,000` kilometers straight up into outer space to a floating relay station, bounces it across, and drops it `36,000` kilometers back down to Singapore!

**Scene 2: Comparing Speed, Capacity, and Storms.** Almost immediately, Company A's undersea glass tunnel crushes the space relay on every front:
- **Way More Cargo:** The glass tunnel fits **thousands of times more letters per second** (enough for an entire country's video calls, banking, and streaming).
- **Zero Space Detour:** Because light doesn't have to fly `72,000` km up and down into space, a phone call or stock trade arrives in milliseconds instead of an awkward half-second delay!
- **Immune to Cyclones:** Heavy monsoon rainstorms, thick clouds, and solar flares scatter radio beams in the sky, while the glass tunnel sits calmly on the deep seabed untouched by weather.
- **Long Life & Easy Upgrades:** The tunnel lasts **25+ years**, and whenever engineers invent faster light-flashing boxes on shore, they simply plug them into the ends without laying a new cable -- whereas upgrading a satellite means launching another expensive rocket!
- **Harder to Eavesdrop:** Radio waves broadcast across the sky can be caught by any dish on the ground, while tapping a shielded deep-sea cable requires physical access underwater.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT / Telecom Engineering Term |
|---|---|
| Sealed glass tunnel carrying flashes of light | **Submarine Optical Fiber Cable** (Single-Mode Fiber with total internal reflection) |
| Floating relay `36,000` km up in space | **Geostationary (GEO) Satellite** (orbit altitude $\approx 35{,}786\text{ km}$) |
| Huge cargo capacity upgraded from shore boxes | **Ultra-High Bandwidth & DWDM** (Dense Wavelength Division Multiplexing, 100s of Tbps) |
| Awkward half-second delay from space detour | **Propagation Latency** ($\sim 500\text{--}600\text{ ms}$ GEO RTT vs. $\sim 30\text{--}100\text{ ms}$ fiber) |
| Rainstorms weakening sky radio signals | **Atmospheric Attenuation / Rain Fade & Solar Interference** |
| Hard to secretly catch deep-sea light flashes | **Physical-Layer Security & Electromagnetic Immunity (No EMI)** |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Physics Proof: Why Fiber Has Much Lower Latency Than GEO Satellite

- **Geostationary (GEO) Satellite:** Orbits at altitude $h \approx 35{,}786\text{ km}$. A one-way path (up + down) travels at least $2 \times 35{,}786 \approx 71{,}572\text{ km}$ at $c = 3 \times 10^8\text{ m/s}$:
  $$t_{\text{one-way, GEO}} \approx \frac{71{,}572\text{ km}}{300{,}000\text{ km/s}} \approx 239\text{ ms} \implies \text{RTT} \approx \mathbf{500\text{--}600\text{ ms}}$$
- **Submarine Optical Fiber:** Light travels inside silica glass ($n \approx 1.47$) at $v \approx \frac{c}{1.47} \approx 204{,}000\text{ km/s}$. Over a $3{,}000\text{ km}$ sea route (e.g., Bangladesh $\leftrightarrow$ Singapore):
  $$t_{\text{one-way, Fiber}} \approx \frac{3{,}000\text{ km}}{204{,}000\text{ km/s}} \approx 14.7\text{ ms} \implies \text{RTT} \approx \mathbf{30\text{--}40\text{ ms}}$$

Fiber delivers **~15x lower latency** on regional intercontinental routes!

### Seven Core Engineering Reasons Submarine Fiber Beats Satellites

| Criterion | Submarine Fiber Optic Cable | Satellite Communication |
|---|---|---|
| **1. Bandwidth & Capacity** | **Hundreds of Tbps** per cable via **DWDM** (carries $>98\%$ of global internet traffic) | Limited RF spectrum (typically Gbps-scale per satellite) |
| **2. Latency (Delay)** | **Ultra-low** (direct seabed path; ideal for real-time banking, VoIP, gaming) | **High** ($\sim 500\text{--}600\text{ ms}$ RTT for GEO; even LEO requires multi-hop routing) |
| **3. Weather Reliability** | **100% immune** to storms, clouds, rain fade, and EMI | Degraded by heavy monsoon rain (**rain fade**), clouds, and solar flares |
| **4. Cost per Gigabit** | **Far lower** at national/international scale over its lifetime | Very high launch, fuel, and per-Mbps operating costs |
| **5. Scalability & Upgrades** | Upgrade **land-based SLTE terminals** (new modulation/DWDM wavelengths) without replacing wet cable | Upgrading capacity requires building and launching new satellites |
| **6. Lifespan & Durability** | **25+ years** design life (powered by optical EDFAs every ~50–100 km) | Typically **5–15 years** (fuel depletion, radiation wear, orbital decay) |
| **7. Security** | Difficult to intercept (requires physical undersea tapping; easily detected via OTDR/optical power drop) | Wireless RF footprint spans huge areas, easier to intercept or jam |

### Why This Works & Why Not

- **Why satellites STILL exist alongside submarine cables:** Satellites are **not useless** -- they shine where laying fiber is physically or economically impossible: **ships at sea, airplanes in flight, remote islands/mountains, military mobility, and emergency backup** when an earthquake or ship anchor temporarily snaps a submarine cable!
- **Why even modern LEO constellations (like Starlink) don't replace submarine trunks:** A single modern transoceanic fiber cable carries **200–500 Tbps**, which would take thousands of LEO satellites sharing congested radio spectrum to match.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Checklist
1. Lead with the core fact: **Submarine fiber carries >98% of international internet traffic** (such as Bangladesh's SEA-ME-WE 4 & SEA-ME-WE 5 operated by BSCPLC!).
2. Present **6–7 clearly bolded technical reasons** in a structured list or comparison table: **Bandwidth (DWDM/Tbps)**, **Low Latency (include ~36,000 km GEO math!)**, **Weather/EMI Reliability**, **Cost-Effectiveness per Gbps**, **Scalability (shore-side upgrades)**, **Long Lifespan (25+ years)**, and **Security**.
3. Close with a balanced 1-line note explaining where satellites remain valuable (**backup redundancy, maritime/aviation, remote areas**).

### High-Yield Traps to Avoid
1. **Claiming Light Travels Faster in Glass Than in Space:** Careful! Light actually travels **slower** in glass ($\sim 200{,}000\text{ km/s}$) than radio waves in vacuum ($300{,}000\text{ km/s}$) -- submarine fiber wins on latency because the **seabed distance is vastly shorter** than going $35{,}786\text{ km}$ up to a GEO satellite and back down!
2. **Writing Generic "Fiber Is Faster" Without Technical Keywords:** Always cite **DWDM**, **Tbps capacity**, **~36,000 km GEO latency (~500 ms RTT)**, **rain fade**, and **25-year lifespan** for BUET engineering exams!
3. **Forgetting Satellites as Backup:** Mentioning that satellites complement fiber for remote coverage and disaster redundancy shows strong telecom engineering judgment.
