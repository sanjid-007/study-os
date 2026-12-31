---
id: bcs43-ict-2023-q6
title: Types of Artificial Satellites and Their Specific Uses
track: ict
trackLabel: ICT & Computer
subject: data-comm
subjectLabel: Data Communication
topic: Satellite Communication & Types of Satellites
itemType: written
category: previous-year
difficulty: easy
examSlug: bcs-43-written-ict-2023
examInstitute: "43rd BCS (BPSC)"
examPost: "Written Exam (ICT)"
examYear: 2023
examAuthority: "BPSC"
questionOrder: 6
hasErrata: false
inMistakeVault: false
quickSummary: "1. An artificial satellite is a human-made spacecraft launched into orbit around Earth (or another body) to relay signals, observe the surface, guide navigation, or conduct science.\n2. By orbit altitude, satellites fall into LEO (low, fast, low-latency like Starlink/imaging), MEO (medium, ideal for GPS/GNSS), and GEO (35,786 km, appears fixed over one spot for TV & weather).\n3. By application, major types include Communication, Weather/Meteorological, Navigation (GPS), Earth Observation/Remote Sensing, Military/Reconnaissance, Scientific/Astronomical, and CubeSats."
memoryHook: "Think of Earth's sky as three balconies: the Low Balcony (LEO) zooms past close enough to take crisp photos, the Middle Balcony (MEO) holds steady GPS lighthouses, and the High Balcony (GEO) rotates in lockstep with your house so TV dishes never need to move!"
version: 1
tags:
  - satellites
  - leo-meo-geo
  - geostationary
  - gps
  - data-communication
  - bcs-43
  - bpsc
  - written
---

## Problem Statement

Describe the **different types of satellites** and mention their **specific uses**. *(Original prompt: বিভিন্ন প্রকারের স্যাটেলাইটের বর্ণনা দিন এবং সেগুলোর সুনির্দিষ্ট ব্যবহার উল্লেখ করুন।)*

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 — Watchtowers Floating in the Sky:** Imagine trying to watch over an entire country's weather, broadcast television to remote islands, and help ships find their exact location in the middle of an ocean. Ground towers get blocked by mountains and Earth's curve after just a few dozen kilometers. So engineers launch automated "sky watchtowers" high above the atmosphere, moving sideways fast enough that as gravity pulls them down, Earth curves away beneath them — keeping them circling endlessly in space!

**Scene 2 — Three Heights for Three Jobs:** Depending on the job, engineers place these sky watchtowers at three very different heights:
- **Close-Up Sprinters (Low Balcony):** Zipping just a few hundred kilometers overhead, they snap razor-sharp photographs of crops, rivers, and storms, and deliver super-fast internet with minimal delay — though because they race across the sky quickly, you need a whole team of them working together.
- **Medium-Height Lighthouses (Middle Balcony):** Hovering mid-way up, a neat ring of timing beacons sends ultra-precise clock ticks across the globe so any phone or ship can pinpoint its exact spot on Earth.
- **High-Altitude Stationary Mirrors (High Balcony):** Placed far out at one magic height where one full circle takes exactly one Earth day, a satellite hovers effortlessly above the exact same patch of ground 24 hours a day. Because it never drifts out of sight, rooftop dish antennas can point at one fixed spot in the sky forever!

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
|---|---|
| Automated sky watchtower circling Earth | **Artificial Satellite** (launched via rocket into orbit). |
| Close-Up Sprinters taking crisp photos & low-latency internet | **LEO (Low Earth Orbit)** — $160-2{,}000\text{ km}$ altitude. |
| Medium-Height Lighthouses broadcasting precision timing | **MEO (Medium Earth Orbit)** — $2{,}000-35{,}786\text{ km}$ (used by GPS/GNSS). |
| High-Altitude Stationary Mirror hovering over one spot | **GEO (Geostationary Earth Orbit)** — $35{,}786\text{ km}$ ($\approx 22{,}236\text{ miles}$) above the Equator. |
| Sky mirror relaying TV, phone, and broadband signals | **Communication Satellite** (e.g., Bangabandhu-1). |
| Sky camera tracking cyclones, deforestation, and maps | **Earth Observation / Remote Sensing & Weather Satellites**. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### What Is an Artificial Satellite?

An **artificial satellite** is a human-made spacecraft placed into orbit around Earth (or another celestial body) by a launch vehicle to collect data, relay communication signals, provide positioning, or perform scientific research. Satellites are best classified along two complementary dimensions: **by Orbit** and **by Application/Function**.

### Classification 1: Types of Satellites by Orbit

| Orbit Type | Altitude | Orbital Period | Key Properties & Specific Uses |
|---|---|---|---|
| **LEO** (Low Earth Orbit) | $160 - 2{,}000\text{ km}$ | $\sim 90 - 120\text{ min}$ | Very low signal delay ($\sim 20-40\text{ ms}$) and high-resolution imaging; requires constellations for continuous coverage. **Uses:** Earth imaging, ISS, low-latency broadband (Starlink, OneWeb). |
| **MEO** (Medium Earth Orbit) | $2{,}000 - 35{,}786\text{ km}$ | $\sim 2 - 12\text{ hours}$ | Balanced coverage area and signal strength. **Uses:** Global Navigation Satellite Systems (**GPS** at $\sim 20{,}200\text{ km}$, GLONASS, Galileo, BeiDou). |
| **GEO** (Geostationary Earth Orbit) | **$35{,}786\text{ km}$** ($\approx 22{,}236\text{ mi}$) above Equator | **$23\text{ h } 56\text{ m } 4\text{ s}$** (matches Earth's rotation) | Appears completely **stationary** relative to a point on Earth; 3 GEO satellites can cover nearly the entire populated globe. **Uses:** DTH television broadcasting, VSAT/telecom (e.g., **Bangabandhu-1**), continuous weather monitoring. |
| **HEO** (Highly Elliptical Orbit) | Perigee $\sim 500\text{ km}$, Apogee $> 35{,}786\text{ km}$ | $\sim 12\text{ hours}$ | Lingers long over high-latitude polar regions where GEO signals are weak. **Uses:** Polar communications and surveillance (e.g., Molniya orbit). |

### Classification 2: Types of Satellites by Function and Specific Uses

1. **Communication Satellites:**
   - Act as microwave relay stations in space (receiving uplink signals, amplifying them via transponders, and re-transmitting on a downlink frequency).
   - **Specific Uses:** Satellite TV (DTH), international telephone/data links, disaster-area emergency communication, rural broadband, and telemedicine (e.g., Bangladesh's *Bangabandhu-1* GEO satellite).

2. **Weather (Meteorological) Satellites:**
   - Monitor atmospheric temperature, cloud formation, humidity, sea-surface temperature, and cyclone paths continuously.
   - **Specific Uses:** Daily weather forecasting, early cyclone/hurricane warnings, flood prediction, and climate change tracking (e.g., NOAA, GOES, Himawari).

3. **Navigation Satellites (GNSS / GPS):**
   - Broadcast synchronized atomic-clock timing signals so receivers compute exact 3D position (latitude, longitude, altitude) via **trilateration**.
   - **Specific Uses:** Smartphone maps, aviation & maritime navigation, ride-sharing logistics, precision farming, and financial network time-sync (e.g., US GPS, European Galileo, Russian GLONASS, Chinese BeiDou).

4. **Earth Observation / Remote Sensing Satellites:**
   - Capture multispectral optical and radar images of Earth's land, forests, rivers, and oceans (often in sun-synchronous LEO).
   - **Specific Uses:** Agriculture/crop health monitoring, urban planning, deforestation tracking, mineral/oil exploration, flood-damage mapping, and cartography (e.g., Landsat, Sentinel).

5. **Military & Reconnaissance Satellites:**
   - Built with high-resolution optical/radar sensors, infrared detectors, and encrypted transponders for national defense.
   - **Specific Uses:** Border surveillance, missile early warning, secure encrypted military communications, and intelligence photography.

6. **Scientific & Astronomical Satellites:**
   - Operate outside Earth's blurry atmosphere to study space physics, planets, stars, and distant galaxies.
   - **Specific Uses:** Deep-space observation (Hubble Space Telescope, James Webb Space Telescope), solar storm monitoring, and microgravity experiments (ISS).

7. **Nano-Satellites / CubeSats / SmallSats:**
   - Ultra-compact, low-cost standardized miniature satellites (a basic $1\text{U}$ CubeSat is just $10 \times 10 \times 10\text{ cm}$).
   - **Specific Uses:** University research, rapid technology demonstrations, IoT telemetry, and low-cost Earth imaging (e.g., *BRAC Onnesha*).

### Why This Works & Why Not

- **Why GEO works for TV but fails for ultra-low-latency gaming/high-res spying:** At $35{,}786\text{ km}$, a radio wave traveling up and down ($\approx 71{,}572\text{ km}$ round trip at $c \approx 3 \times 10^8\text{ m/s}$) incurs at least **$\sim 240-270\text{ ms}$** one-way propagation delay (over $500\text{ ms}$ round-trip!), and the camera is too far for sharp street-level photos. Conversely, LEO sits 50x closer for sharp photos and $25\text{ ms}$ latency, but needs hundreds/thousands of moving satellites to keep continuous coverage.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Open with a 2-sentence definition of an **artificial satellite**.
2. Present **both** major classifications cleanly:
   - **By Orbit:** LEO, MEO, GEO (explicitly state $35{,}786\text{ km}$ / $\approx 22{,}236\text{ miles}$ and 24-hour synchronized period for GEO), and HEO.
   - **By Application/Function:** Communication, Weather, Navigation (GPS), Earth Observation/Remote Sensing, Military, Scientific, and CubeSats/NanoSats — giving **specific concrete uses** for each!
3. Mention one real-world example like **Bangabandhu-1** (GEO communication satellite) or **GPS** (MEO navigation) to strengthen the answer.

### High-Yield Exam Traps
- **Trap 1 — Saying a GEO satellite "doesn't move":** A geostationary satellite actually speeds along at roughly **$11{,}000\text{ km/h}$** ($\approx 3.07\text{ km/s}$)! It only *appears* fixed in the sky because its orbital period matches Earth's rotation in the exact same direction above the Equator.
- **Trap 2 — Listing types without specific uses:** The prompt asks for both description **and** specific uses — pair every satellite type with at least 2 concrete applications.
