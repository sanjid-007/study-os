---
id: rupali-ane-2023-q3
title: "Broadband vs. Baseband, Signal Attenuation & Twisted Pair vs. Coaxial vs. Fiber Optics"
track: ict
trackLabel: ICT & Computer
subject: networking
subjectLabel: Computer Networking
topic: Transmission Media & Signaling
category: previous-year
itemType: written
difficulty: medium
examSlug: rupali-bank-ane-2023
examInstitute: "Rupali Bank PLC"
examPost: "Assistant Network Engineer"
examYear: 2023
examDate: "2023-11-04"
examAuthority: "MIST"
questionOrder: 3
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: "1. Broadband carries multiple signals at the same time over separate frequency bands (high capacity, long distance), whereas baseband sends one digital signal at a time using the full channel.\n2. Attenuation is the gradual weakening (loss of strength) of a signal as it travels through a medium over distance, measured in decibels (dB).\n3. Twisted pair is cheapest but has high attenuation and EMI; coaxial adds shielding for medium distances; fiber optics uses light pulses for ultra-high speed, huge distance, and zero EMI."
memoryHook: "Baseband is a one-lane village road; Broadband is a multi-lane highway; Attenuation is your voice fading down a long corridor -- copper fades fast, glass light travels miles!"
tags:
  - broadband
  - baseband
  - attenuation
  - twisted-pair
  - coaxial-cable
  - fiber-optics
  - transmission-media
  - rupali-bank
  - mist
  - written
---

## Problem Statement

What is the **main benefit of a broadband transmission system** compared to **baseband**? What is the **attenuation of transmission media**? Distinguish between **twisted pair**, **coaxial cable**, and **fiber optics** in tabular form.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- One-Lane Alley vs. Multi-Lane Highway:** Imagine two roads connecting Dhaka and Chattogram. On the first road (a narrow single-lane track), only one truck can use the entire road width at a time; everyone else must take turns. On the second road (a wide six-lane expressway), buses, cargo trucks, ambulances, and cars all glide side by side at the exact same moment in their own painted lanes. That multi-lane expressway carries far more traffic simultaneously and keeps moving cleanly over long distances.

**Scene 2 -- A Voice Fading Across a Long Field:** Now suppose Rahim shouts a message across a huge open football field. Close to Rahim, his voice is loud and crisp. Fifty meters away, it sounds softer. Two hundred meters away, wind and distance swallow it until his friend can barely hear a whisper. That gradual fading of signal strength as it travels farther is a universal physical effect -- and to keep the message alive, you either use a cleaner path or place helpers along the way to repeat the shout louder.

**Scene 3 -- Three Ways to Carry a Message Between Buildings:**
- **Twisted Thin Copper String:** Cheap and easy to bend around desk corners, like basic telephone wire. Twisting two wires together cuts down some outside buzz, yet the signal fades quickly over distance and heavy machinery nearby can still scramble it.
- **Armored Metal Pipe Around a Thick Copper Core:** Wrapping the center wire inside insulation and a metal braided shield blocks outside buzz much better and carries the signal farther, though it is stiffer and pricier.
- **Hollow Glass Light Tunnel:** Instead of pushing electricity through metal, you flash tiny bursts of pure light down a hair-thin glass strand. Outside electrical sparks cannot touch light at all, water or short circuits cannot spark it, and the flashes race for tens of kilometers at blinding speed with barely any fading.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Single-lane road (one vehicle uses whole width) | **Baseband Transmission** (single digital signal uses entire channel bandwidth via TDM). |
| Multi-lane highway (many lanes simultaneously) | **Broadband Transmission** (multiple analog/modulated channels share one medium via FDM). |
| Voice fading across a long field | **Attenuation** (loss of signal strength/energy over distance, measured in dB). |
| Helpers repeating the shout louder | **Repeaters / Amplifiers** (restore weakened signals over long cable runs). |
| Twisted thin copper wires | **Twisted Pair Cable** (UTP/STP copper cables like Cat5e/Cat6 for LANs). |
| Armored metal-shielded copper core | **Coaxial Cable** (central conductor + dielectric + metallic braid + outer jacket). |
| Hair-thin glass light tunnel | **Optical Fiber Cable** (glass/plastic core carrying light pulses via total internal reflection). |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Part 1: Main Benefit of Broadband over Baseband
- **Baseband** transmits a single digital signal directly over the medium, consuming the **entire bandwidth** at any instant (devices share the channel in time via TDM). It works best over short LAN distances.
- **Broadband** divides the medium's bandwidth into **multiple non-overlapping frequency channels** (using Frequency Division Multiplexing, FDM) and sends modulated analog signals simultaneously.
- **Main Benefits of Broadband over Baseband:**
  1. **Simultaneous Multi-Channel Transmission:** Voice, video, and high-speed data travel concurrently on the same physical cable without waiting for one channel to finish.
  2. **Higher Aggregate Throughput / Bandwidth:** Supports large data volumes across combined frequency bands.
  3. **Longer Transmission Distance:** Modulated carrier signals survive much longer cable runs (with amplifiers) than raw baseband digital pulses.

### Part 2: Attenuation of Transmission Media
**Attenuation** is the progressive loss of signal strength (power or amplitude) as an electrical or optical signal travels through a transmission medium over distance.
- It is caused by conductor resistance, heat dissipation, dielectric loss, and (in fiber) absorption, scattering, and bending.
- Mathematically, attenuation in **decibels (dB)** is:
  $$\text{Attenuation (dB)} = 10 \log_{10}\left(\frac{P_{\text{in}}}{P_{\text{out}}}\right)$$
- **Impact:** If attenuation becomes too high, the receiver cannot distinguish the signal from background noise, causing bit errors. Networks overcome attenuation using **repeaters** (for digital signals) or **amplifiers** (for analog signals).

### Part 3: Twisted Pair vs. Coaxial Cable vs. Optical Fiber

| Parameter | Twisted Pair Cable (UTP / STP) | Coaxial Cable | Optical Fiber Cable |
|---|---|---|---|
| **Signal Form** | Electrical voltage pulses over twisted copper pairs | Electrical signal over central copper core with concentric shield | Light pulses (LED or Laser) through glass/plastic core via total internal reflection |
| **Bandwidth & Data Rate** | Moderate to high (10 Mbps – 10 Gbps up to 100 m on Cat6a) | Moderate to high (higher than basic UTP; used in cable TV/broadband) | Ultra-high (10 Gbps – 100+ Gbps and Tbps with WDM) |
| **Attenuation** | High (signal weakens rapidly; max ~100 m without repeater) | Moderate (lower than twisted pair; ~500 m+) | Very low (tens of kilometers without repeaters) |
| **EMI / Noise Immunity** | Low (UTP) to Moderate (STP); susceptible to crosstalk and EMI | Good (braided metallic shield blocks most EMI) | Complete immunity to electromagnetic interference (EMI) and RF noise |
| **Security & Eavesdropping** | Low (easy to tap physically or via radiation) | Moderate (harder to tap than UTP) | Very high (tapping leaks light and is easily detected) |
| **Short-Circuit Risk** | Possible between conductors | Possible between inner core and outer shield | Impossible (carries light, not electric current) |
| **Typical Link / Segment Capacity** | Point-to-point link (2 endpoints per switch port cable) | Legacy shared bus supported 30–100 taps; modern point-to-point/HFC | Point-to-point link (2 endpoints per fiber strand; PON splits optically) |
| **Cost & Installation** | Cheapest; very flexible and easiest to install | Moderate cost; stiffer and heavier to install | Highest cost; fragile glass requires skilled splicing/connectors |

### Why This Works & Why Not
- **Why fiber does not replace twisted pair inside every office cubicle:** Although fiber wins on speed, distance, and immunity to EMI, fiber transceivers and splicing cost much more and cables bend less tightly. Inside a `100 m` office floor, Cat6 twisted pair delivers `1–10 Gbps` cheaply and even carries **Power over Ethernet (PoE)** to Wi-Fi access points and IP phones -- something glass fiber cannot do.
- **Why twisting copper wires helps:** Twisting the two wires ensures both wires experience almost identical electromagnetic noise, so differential signaling cancels the noise out at the receiver.

## 4. Written Exam Blueprint & Common Traps

### Full-Mark Answer Structure
1. **Broadband vs. Baseband (3-4 crisp bullets):** Highlight simultaneous multi-channel transmission (FDM), higher bandwidth, and longer distance.
2. **Attenuation (2 lines + formula):** Define energy/signal strength loss over distance, mention decibels (dB) and repeaters/amplifiers.
3. **3-Column Comparison Table (7-8 rows):** Signal type, speed, attenuation, EMI immunity, distance, cost, security, and short-circuit risk.

### Common Exam Traps
- **Confusing attenuation with distortion or noise:** Attenuation = loss of signal *strength*; Distortion = change in signal *shape*; Noise = unwanted external energy *added* to the signal.
- **Claiming twisted pair is strictly "low speed":** Modern Cat6a supports `10 Gbps`, though only over short distances (`<= 100 m`) due to high attenuation -- keep your comparison accurate!
