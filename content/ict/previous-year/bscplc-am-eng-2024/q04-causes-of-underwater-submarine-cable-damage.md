---
id: bscplc-2024-q4
title: Causes of Underwater Damage to Submarine Cables
track: ict
trackLabel: ICT & Computer
subject: data-comm
subjectLabel: Data Communication
topic: Submarine Cable Faults, Protection & Reliability
itemType: written
category: previous-year
examSlug: bscplc-am-eng-2024
examInstitute: Bangladesh Submarine Cables PLC (BSCPLC)
examPost: Assistant Manager (Engineering)
examYear: 2024
examDate: "2024-12-13"
examAuthority: BUET
questionOrder: 4
hasErrata: false
inMistakeVault: false
quickSummary: "1. Roughly 70% of all submarine cable faults are caused by HUMAN maritime activities in shallow coastal waters -- primarily commercial bottom-trawling fishing nets and dragging ship anchors.\n2. Natural seabed hazards account for most remaining faults: undersea earthquakes, submarine landslides (turbidity currents), tsunamis, volcanic activity, strong ocean currents causing seabed abrasion, and rare marine life bites.\n3. Long-term wear and deliberate risks include saltwater corrosion, high-pressure insulation/power-feed faults, offshore dredging/drilling, and rare sabotage or illegal salvage piracy."
memoryHook: "Picture a garden hose resting on a shallow seabed: heavy boat anchors and fishing drag-nets snag it 7 times out of 10, undersea earthquakes snap it in deep water, and saltwater slowly wears down its armor!"
version: 1
tags:
  - data-comm
  - submarine-cable
  - telecom-infrastructure
  - fault-analysis
  - bscplc
  - buet
  - written
---

## Problem Statement

Why is a **submarine cable damaged under water**?

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: The Garden Hose Across a Busy Harbor.** Imagine stretching a slim, reinforced garden hose across the floor of a busy coastal river harbor. Out in the deep, quiet middle of the ocean, almost nothing bothers it -- the water is calm and miles deep. Right near the busy shallow coast, though, danger is everywhere!

**Scene 2: The Biggest Culprit -- Ships and Fishing Boats!** Every day, big cargo ships drop multi-ton iron anchors into shallow waiting zones and sometimes drag those anchors across the mud in strong tides. Right beside them, heavy commercial fishing boats drag giant metal-weighted nets right along the seafloor to scoop up fish. Those iron hooks and drag-nets easily snag, bend, and snap the hose clean in two -- causing **about 7 out of every 10 breaks**!

**Scene 3: When Nature Strikes.** Even far out in the deep ocean where no anchor can reach, the seafloor is alive and shifting. An undersea earthquake can trigger a massive **underwater mudslide** that races down a slope like an avalanche, snapping even steel-armored cables across hundreds of kilometers. Strong ocean currents can also wash away the protective sand cover, rubbing the cable nonstop against sharp rocks, and occasionally a curious shark bites a lightly armored line.

**Scene 4: Slow Wear and Rare Human Sabotage.** Over 20–25 years under crushing ocean pressure and salty water, protective outer jackets gradually age, electrical power insulation can develop a leak ("shunt fault"), offshore oil/wind construction can dig into a route, and in rare cases people deliberately cut or illegally pull up cables for scrap!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact Submarine Telecom Term & Category |
|---|---|
| Heavy fishing drag-nets & dragging ship anchors | **Human Maritime Activity (~70% of faults)**: Bottom trawling & anchor drag (mostly $< 200\text{ m}$ depth) |
| Digging for oil rigs or wind farms | **Offshore Construction, Dredging & Seabed Mining** |
| Underwater mudslides triggered by quakes | **Natural Seismic Hazards**: Earthquakes, **Turbidity Currents**, Tsunamis & Volcanism |
| Sand washing away & rubbing against rocks | **Hydrodynamic Abrasion** (strong currents, tides & seabed scouring) |
| Curious sharks biting the line | **Marine Bio-Damage** (rare; mitigated with modern steel-tape armoring) |
| Saltwater + crushing pressure aging power insulation | **Aging / Environmental Degradation** & **Shunt Faults** (PFE high-voltage DC leak to seawater) |
| Deliberate cutting or scrap theft | **Intentional Sabotage & Illegal Salvage / Piracy** |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Categorized Breakdown of Underwater Submarine Cable Damage

#### 1. Human Activities (~70%–75% of All Submarine Cable Faults)
Most faults occur in **shallow continental-shelf waters** ($< 200\text{ m}$ deep):
- **Commercial Fishing (Bottom Trawling & Dredging):** Heavy otter boards, beam trawls, and fishing gear dragged across the seabed snag and sever cables -- the single largest global cause (~40%+).
- **Ship Anchoring & Anchor Drag:** Vessels dropping or dragging multi-ton anchors in restricted cable corridors or storm anchorages hook and rupture armored cables (~25%–30%).
- **Offshore Construction & Dredging:** Port dredging, seabed mining, oil/gas drilling, and offshore wind-farm piling can accidentally cut or displace nearby cable routes.

#### 2. Natural & Geological Causes (~15%–20%)
- **Seismic Activity & Submarine Landslides:** Earthquakes trigger violent seafloor shifts and **turbidity currents** (dense underwater sediment avalanches) capable of snapping multiple deep-sea cables simultaneously (e.g., the 2006 Hengchun Taiwan earthquake).
- **Tsunamis & Volcanic Activity:** Sudden seabed displacement, lava flows, or extreme wave forces in coastal landing zones tear cables apart.
- **Ocean Currents, Tides & Seabed Abrasion:** Strong bottom currents erode seabed sediment, leaving cables suspended ("free-spanning") and rubbing against rocks until armor and fibers fail.
- **Marine Life (Rare, <1%):** Occasional bites from sharks or large fish -- largely eliminated on modern armored cables.

#### 3. Wear, Tear & Environmental Degradation
- **Saltwater Corrosion & High Pressure:** Over a 25-year service life, harsh salinity, crushing hydrostatic pressure, and thermal shifts degrade outer polyethylene jackets and steel armor wires.
- **Component & Power-Feed (Shunt) Faults:** Failure of submerged **Optical Repeaters (EDFAs)** or insulation breakdown in the high-voltage DC copper conductor powering repeaters causes **shunt faults** (electrical leakage to seawater).

#### 4. Deliberate Damage (Rare but High-Impact)
- **Sabotage / Conflict:** Intentional cutting during geopolitical conflicts or vandalism near shallow landing sites.
- **Illegal Salvage / Piracy:** Cutting and hauling up cables to steal copper and steel materials.

### Quick Risk Profile by Water Depth

```text
Shore Landing      Shallow Shelf (< 200 m)              Deep Ocean (> 2,000 m)
[Buried 1-3 m]     [Double-Armored Cable]               [Lightweight ~17-21 mm Cable]
   |                      |                                     |
   v                      v                                     v
Beach erosion      #1 Risk: Fishing nets &               #1 Risk: Earthquakes,
& vandalism        dragging ship anchors!                landslides & repeater age
```

### Why This Works & Why Not

- **Why shallow cables are thick (~50 mm) while deep-sea cables are as thin as a garden hose (~17–21 mm):** Heavy double steel-wire armor is concentrated in shallow coastal zones where anchors and trawlers strike, and cables are **plowed 1–3 meters under the seabed** there. In 4,000-meter deep water, no anchor reaches, so lighter cable saves massive weight and deployment cost!
- **Why "sharks eat submarine cables" is a myth as a primary cause:** Popular media exaggerates shark bites, yet ICPC (International Cable Protection Committee) statistics show marine life accounts for **under 1%** of faults -- **fishing and anchors** are the overwhelming #1 real-world cause!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Checklist
1. Organize causes cleanly into **4 clear headings**:
   1. **Human Activities** (Fishing trawlers, Ship anchors, Offshore construction -- explicitly note this accounts for **~70%** of faults!)
   2. **Natural Causes** (Earthquakes/landslides, Tsunamis, Strong currents/abrasion, Rare marine life)
   3. **Wear & Environmental Degradation** (Aging infrastructure, saltwater corrosion, high pressure, repeater/shunt faults)
   4. **Deliberate Damage** (Sabotage, illegal salvage/piracy)
2. Add a 2-line engineering bonus on **how BSCPLC/operators mitigate damage** (double steel armoring, seabed burial 1–3 m near shore, AIS ship-monitoring, multi-cable route diversity like SEA-ME-WE 4/5/6).

### High-Yield Traps to Avoid
1. **Putting "Shark Bites" First:** Always lead with **Fishing Trawlers & Ship Anchors** (~70% of all breaks) -- putting sharks first looks uninformed to telecom examiners!
2. **Writing an Unstructured Paragraph:** Use crisp categorized headings (`Human`, `Natural`, `Environmental/Wear`, `Deliberate`) so BUET graders can award every point immediately.
3. **Ignoring Coastal vs. Deep-Sea Difference:** Briefly noting that human anchor/trawler faults happen in shallow water while earthquakes/landslides affect deep water demonstrates authentic submarine-cable engineering knowledge.
