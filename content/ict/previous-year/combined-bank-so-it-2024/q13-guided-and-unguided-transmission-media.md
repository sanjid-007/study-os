---
id: cb-so-it-2024-q13
title: Guided & Unguided Transmission Media (Types, Advantages & Disadvantages)
track: ict
trackLabel: ICT & Computer
subject: data-comm
subjectLabel: Data Communications
topic: Physical Layer Transmission Media
itemType: written
category: previous-year
examSlug: combined-bank-so-it-2024
examInstitute: Combined Bank
examPost: Senior Officer (IT)
examYear: 2024
examDate: "2024-05-17"
examAuthority: BIBM
questionOrder: 13
hasErrata: false
inMistakeVault: false
quickSummary: "1. Transmission media are the physical pathways carrying signals from sender to receiver, split into Guided (wired: Twisted Pair, Coaxial, Fiber Optic) and Unguided (wireless EM waves: Radio Waves, Microwaves, Infrared).\n2. Guided summary: Twisted Pair = cheapest/easiest LAN (100m limit, EMI-prone); Coaxial = better shielding/bandwidth than UTP (cable TV/broadband); Fiber Optic = fastest, longest reach, EMI-immune light pulses (expensive & fragile).\n3. Unguided summary: Radio = omnidirectional & penetrates walls (Wi-Fi/FM, prone to interference/eavesdropping); Microwave = high-speed line-of-sight dishes/satellites (rain fade); Infrared = ultra-short-range, cannot cross walls (TV remotes, naturally room-secure)."
memoryHook: "Guided = wires (Twisted copper -> Shielded Coax -> Glass Fiber light); Unguided = airwaves (Radio goes through walls, Microwave needs clear line-of-sight dishes, Infrared stops at the living-room wall)."
version: 1
tags:
  - data-comm
  - transmission-media
  - fiber-optic
  - wireless
  - physical-layer
  - combined-bank
  - written
---

## Problem Statement

**What are the different types of transmission media used for data communication? Explain their advantages and disadvantages.**

## Story Analogy: Pipes vs. Open Air for Delivering Water & Sound

Think of sending information from one room to another like delivering messages physically:
- **Guided Media (Wired)** is like sending water through **sealed pipes**: the signal stays trapped inside a physical track (copper wire or glass thread) straight from source to destination.
  - **Twisted Pair** = cheap garden hoses braided together to cancel out nearby vibration.
  - **Coaxial Cable** = an armored double-walled pipe protecting the inner flow from outside noise.
  - **Fiber Optic** = a mirror-lined laser tunnel shooting pulses of pure light at near-light speed with almost zero leakage!
- **Unguided Media (Wireless)** is like speaking through **open air** (electromagnetic waves): no pipes needed, total mobility, but anyone nearby might overhear!
  - **Radio Waves** = low-pitched drumbeats that spread in **every direction** and pass straight through brick walls.
  - **Microwaves** = a focused flashlight beam between two rooftops (**Line of Sight**) -- super fast, but blocked by tall buildings or heavy monsoon rain.
  - **Infrared** = a tiny TV-remote laser pointer that works only across one room and stops completely at a solid wall!

## Classification Tree of Transmission Media

```
                        [ Transmission Media ]
                          /                \
             [ Guided (Wired) ]        [ Unguided (Wireless) ]
             /       |        \          /        |        \
      Twisted Pair Coaxial  Fiber     Radio   Microwave  Infrared
      (UTP / STP)   Cable   Optic     Waves   (Terrest./  (Short
                           (SMF/MMF)          Satellite)   Range)
```

---

## 1. Guided Media (Wired / Bounded)

Guided media provide a physical conduit directing electrical or optical signals strictly along a fixed path.

### A. Twisted Pair Cable (UTP & STP)
Two insulated copper wires twisted helically together; twisting causes external electromagnetic interference (EMI) and **crosstalk** from adjacent pairs to affect both wires equally and cancel out. Comes as **UTP** (Unshielded -- Ethernet Cat5e/Cat6/Cat6a) and **STP** (Shielded with foil/braid for noisy factories).
- **Advantages:**
  - Lowest cost and widely available.
  - Flexible, lightweight, and very easy to install/terminate (RJ-45).
  - Supports high-speed LANs (`1 Gbps` to `10 Gbps` over Cat6/Cat6a).
- **Disadvantages:**
  - High signal **attenuation** -> limited segment distance (**100 meters** max for standard Ethernet).
  - Susceptible to EMI and crosstalk (especially UTP) and easier to tap than fiber.

### B. Coaxial Cable
Features a central copper core surrounded by an insulating dielectric, a woven metallic braid/foil shield, and an outer jacket (used in Cable TV, DOCSIS broadband, CCTV).
- **Advantages:**
  - Better **EMI shielding** and higher bandwidth/longer distance than basic twisted pair.
  - Durable and supports broadband multi-channel transmission.
- **Disadvantages:**
  - More expensive, thicker, and stiffer to bend/install than UTP.
  - In legacy bus topologies, a single break in the main cable can take down the entire segment.

### C. Fiber Optic Cable (Single-Mode & Multi-Mode)
Transmits binary data as **pulses of light** (LED or Laser) through hair-thin strands of ultra-pure glass (or plastic) core wrapped in lower-refractive-index cladding using **Total Internal Reflection**.
- **Advantages:**
  - **Massive bandwidth & ultra-high speed** (tens of Gbps to multi-Tbps via WDM).
  - **Very low attenuation** -> travels tens of kilometers without repeaters (Single-Mode Fiber).
  - **100% immune to electromagnetic interference (EMI)** and lightning/crosstalk.
  - **Superior security** (extremely difficult to tap without causing measurable light loss).
  - **Thin, lightweight, and spark-free** (safe in flammable/industrial zones).
- **Disadvantages:**
  - **Higher upfront cost** for cables, optical transceivers, and fusion splicing tools.
  - **Fragile glass core** -- easily damaged by tight bends or rough handling.
  - **Unidirectional** propagation (full-duplex typically requires two fibers or bidirectional WDM optics) and requires skilled technicians for termination/repair.

---

## 2. Unguided Media (Wireless / Unbounded)

Unguided media radiate electromagnetic waves through free space (air/vacuum) via antennas without physical cables.

### A. Radio Waves (`3 kHz` – `1 GHz`, plus Wi-Fi/Bluetooth bands in low GHz)
Propagate **omnidirectionally** (in all directions) and can penetrate walls and buildings (used in AM/FM radio, cellular mobile networks, Wi-Fi, Bluetooth).
- **Advantages:**
  - **Wide-area coverage & full mobility** -- sender and receiver antennas do not need precise alignment.
  - **Penetrates walls and obstacles**, making indoor networking effortless.
  - Eliminates expensive trenching/cabling costs.
- **Disadvantages:**
  - **Prone to interference** from other wireless devices sharing the same frequency band (requires government spectrum regulation).
  - **Lower physical security** -- signals broadcast into open air can be eavesdropped unless encrypted (WPA3/TLS).
  - Affected by multipath fading and severe atmospheric conditions.

### B. Microwaves (`1 GHz` – `300 GHz`)
Propagate **unidirectionally** in a focused **Line-of-Sight (LoS)** beam between directional parabolic dish antennas (Terrestrial point-to-point towers and Satellite links).
- **Advantages:**
  - **High bandwidth** suitable for long-distance backbone links, cellular tower backhaul, and satellite TV/internet.
  - Crosses difficult terrain (rivers, mountains, oceans) without buying land or laying physical cables.
  - Focused beams reduce interference compared to omnidirectional radio.
- **Disadvantages:**
  - **Strict Line-of-Sight required** -- tall buildings, hills, or Earth's curvature block terrestrial signals (requiring tall repeater towers every ~30–50 km).
  - **Weather attenuation ("Rain Fade")** -- heavy rain, fog, and storms degrade high-frequency microwave links.
  - High tower/dish installation costs and spectrum licensing requirements.

### C. Infrared (`300 GHz` – `400 THz`)
Uses high-frequency light waves just below visible red light for ultra-short-range, line-of-sight communication (TV/AC remote controls, short-range sensors, IrDA).
- **Advantages:**
  - **Very inexpensive** transceivers and requires **no government spectrum license**.
  - **Naturally secure against outside eavesdropping** because infrared **cannot penetrate solid walls** -- neighboring rooms never interfere with each other.
- **Disadvantages:**
  - **Extremely short range** (a few meters) and strict **line-of-sight** (blocked by walls, furniture, or a person walking past).
  - **Useless outdoors in bright sunlight** because solar infrared radiation overwhelms the signal.
  - Lower practical data rates compared to modern Wi-Fi or fiber.

## Master Comparison Table

| Medium | Category | Signal Type | Typical Distance / Speed | EMI Immunity | Security | Best Use Case |
|---|---|---|---|---|---|---|
| **Twisted Pair (UTP/STP)** | Guided | Electrical | `100 m` / up to `10 Gbps` | Low (UTP) / Med (STP) | Moderate | Office Ethernet LANs |
| **Coaxial Cable** | Guided | Electrical | `500 m+` / `1–10 Gbps` | Good (shielded) | Moderate | Cable TV, DOCSIS broadband |
| **Fiber Optic** | Guided | **Light** | **10–100+ km** / **Tbps** | **Complete (100%)** | **Very High** | ISP backbones, data centers, submarine cables |
| **Radio Waves** | Unguided | EM (Omnidirectional) | Meters to km / Mbps–Gbps | Low (interference) | Low (needs encryption) | Wi-Fi, 4G/5G cellular, broadcast radio |
| **Microwaves** | Unguided | EM (Directional LoS) | `30–50 km` (or Satellite) / High | Moderate | Moderate | Tower backhaul, satellite links |
| **Infrared** | Unguided | EM (Short LoS) | `< 10 m` / Low–Mod | High | **High** (room-bound) | TV/AC remotes, short-range IoT |

## Written Exam Angle (Full-Marks Structure)

1. **Draw the 2-branch taxonomy tree** right at the top (`Guided -> Twisted Pair, Coaxial, Fiber Optic` and `Unguided -> Radio, Microwave, Infrared`).
2. Under each of the **6 subtypes**, give a 1-line mechanism + **2–3 crisp Advantages** and **2–3 crisp Disadvantages**.
3. Finish with a **compact summary table** so the examiner can grade at a glance.

## Exam Tips & Common MCQ Traps

- **Why are wires twisted in Twisted Pair?** To **cancel out Electromagnetic Interference (EMI) and Crosstalk** -- NOT just to make the cable stronger!
- **Principle behind Fiber Optics:** **Total Internal Reflection (TIR)** -- light stays inside the higher-refractive-index **core** bouncing off the lower-refractive-index **cladding**.
- **Single-Mode (SMF) vs. Multi-Mode (MMF) Fiber:** **SMF** uses a narrow core (~9 $\mu\text{m}$) + Laser -> long distances (tens of km, WAN/ISP); **MMF** uses a wider core (50/62.5 $\mu\text{m}$) + LED -> cheaper, shorter distances (inside data centers/buildings).
- **Which wireless wave CANNOT pass through walls?** **Infrared** (also high-frequency microwaves are severely attenuated by walls, whereas lower-frequency Radio Waves easily penetrate walls).
