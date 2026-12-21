---
id: bcs45-cse-q26e
title: Multiplexing in Data Communication & TDM vs. FDM Differences
track: ict
trackLabel: ICT & Computer
subject: data-comm
subjectLabel: Data Communications
topic: Multiplexing (FDM, TDM & WDM)
itemType: written
category: previous-year
examSlug: bcs-45-written-cse-971-2024
examInstitute: 45th BCS (BPSC)
examPost: Written Technical (CSE-971)
examYear: 2024
examDate: "2024-01-31"
examAuthority: BPSC
questionOrder: 34
hasErrata: false
inMistakeVault: false
quickSummary: "1. Multiplexing combines n independent low-rate signals onto ONE shared high-capacity physical link via a Multiplexer (MUX, n-to-1) and splits them back via a Demultiplexer (DEMUX, 1-to-n).\n2. FDM (Frequency Division Multiplexing) is an ANALOG technique assigning each signal its own continuous frequency slice separated by Guard Bands (e.g., AM/FM radio, Cable TV).\n3. TDM (Time Division Multiplexing) is a DIGITAL technique giving each signal the FULL link bandwidth in rapid rotating Time Slots separated by Guard Times (Synchronous TDM uses fixed slots even when idle; Statistical TDM allocates slots dynamically -- e.g., T1/E1, GSM, SONET)."
memoryHook: "Instead of building 50 private bridges across a river, Multiplexing shares one wide bridge: FDM paints 50 narrow parallel lanes separated by empty buffer strips (Guard Bands), while TDM lets one courier at a time sprint across the entire width in synchronized timed turns (Time Slots)."
version: 2
tags:
  - data-comm
  - multiplexing
  - tdm
  - fdm
  - wdm
  - bcs-45
  - bpsc
  - written
---

## Problem Statement

What is **multiplexing** in data communication? Write the **differences between TDM and FDM**.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Why Fifty Private Bridges Fail:** Imagine fifty neighborhood couriers crossing a wide river every morning from North Town to South Town. Building fifty separate narrow bridges -- one private bridge per courier -- would bankrupt the city and leave most spans half-empty. Instead, engineers construct one wide shared bridge. A merging gate at the North entrance combines all fifty streams smoothly onto the bridge, and a matching sorting gate at the South exit sends each courier back onto their own home street.

**Scene 2 -- Sharing by Narrow Parallel Lanes:** Under the first crossing rule, painters mark fifty parallel lanes side by side across the bridge deck. Every courier drives continuously in their own lane at the exact same moment. Narrow unused buffer strips sit between adjacent lanes so carts never scrape mirrors. Nobody needs synchronized wristwatches, though those empty strips waste usable width and heavy barriers are needed to stop lively traffic from spilling into neighboring lanes.

**Scene 3 -- Sharing by Rapid Timed Turns:** Under the second rule, the bridge stays open as one wide expressway ruled by a lightning-fast traffic timer. Courier 1 sprints across using the entire width for a split second, then Courier 2, then Courier 3, cycling so rapidly that everyone crosses smoothly. Tiny pause gaps and tightly synchronized clocks at both entrances prevent consecutive turns from colliding. One catch: under a rigid schedule, an absent courier leaves an empty turn wasted -- unless a clever dispatcher skips absent couriers and hands turns only to whoever actually has parcels waiting!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Merging 50 courier streams onto one shared bridge | **Multiplexing** via a **Multiplexer (`MUX`, $n$-to-1)** at the sender |
| Matching sorting gate at the South exit | **Demultiplexer (`DEMUX`, 1-to-$n$)** separating streams at the receiver |
| One massive shared river bridge | **Shared High-Bandwidth Physical Transmission Medium** |
| 50 narrow parallel lanes used continuously at once | **FDM (Frequency Division Multiplexing)** -- divides frequency spectrum into parallel bands |
| Narrow unused painted buffer strips between lanes | **Guard Bands** -- unused frequency gaps preventing inter-channel interference |
| Heavy barriers keeping neighboring lanes from spilling over | **Analog Modulators, Carrier Oscillators & Bandpass Filters** |
| Single wide expressway used in rapid timed turns | **TDM (Time Division Multiplexing)** -- gives each user full channel bandwidth per **Time Slot** |
| Tiny pause gaps & tightly synchronized clocks at both ends | **Guard Times** & mandatory **Clock/Frame Synchronization** between MUX and DEMUX |
| Empty wasted turn when a courier is absent | **Synchronous TDM** -- fixed pre-assigned slots waste capacity when a source is idle |
| Clever dispatcher handing turns only to ready couriers | **Statistical (Asynchronous) TDM** -- dynamic on-demand slot allocation with address tags |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Part A: What Is Multiplexing?

**Multiplexing** is a Physical-layer technique that combines **$n$ independent low-bandwidth signals onto a single high-bandwidth shared communication link** simultaneously, maximizing channel utilization and sharply lowering cabling and infrastructure costs.

```text
  Sender 1 ---\                                           /---> Receiver 1
  Sender 2 ----+---> [ MUX ] ====( 1 Shared Link )====> [ DEMUX ] ---> Receiver 2
  Sender n ---/      (n-to-1)       (n channels)         (1-to-n) \---> Receiver n
```

- **Multiplexer (`MUX`):** Combines $n$ input streams into 1 composite signal ($n$-to-1).
- **Demultiplexer (`DEMUX`):** Extracts and routes the original $n$ streams to their respective receivers (1-to-$n$).
- **Primary Multiplexing Families:** **FDM** (Analog radio/cable frequencies), **WDM** (Optical/Fiber counterpart of FDM using laser light wavelengths), **TDM** (Digital -- Synchronous and Statistical/Asynchronous), and **CDM / CDMA** (Code Division).

### Part B: Visual Contrast -- FDM vs. TDM

```text
FDM (Frequency Division -- Analog)           TDM (Time Division -- Digital)
Frequency ^                                  Bandwidth ^
          | [====== Channel 3 ======]                  | +----+ +----+ +----+ +----+
          | ---- Guard Band --------                   | | C1 | | C2 | | C3 | | C1 | ...
          | [====== Channel 2 ======]                  | |Full| |Full| |Full| |Full|
          | ---- Guard Band --------                   | | BW | | BW | | BW | | BW |
          | [====== Channel 1 ======]                  | +----+ +----+ +----+ +----+
          +-------------------------> Time             +-----------------------------> Time
            (All channels transmit at once,              |<---- Frame 1 ---->|
             each in its own frequency band)             (1 channel at a time gets FULL BW)
```

**Two Important Flavors of TDM:**
- **Synchronous TDM:** Every input source receives a **fixed, pre-allocated time slot** in every frame even when it has nothing to transmit $\implies$ simple digital switching hardware, but **wastes empty slots** during silence.
- **Statistical (Asynchronous) TDM:** Allocates time slots **dynamically on demand** only to active sources (attaching a compact source/channel address header to each slot) $\implies$ **far higher link efficiency** for bursty data traffic.

### Part C: Comprehensive Comparison Table -- TDM vs. FDM

| Parameter | TDM (Time Division Multiplexing) | FDM (Frequency Division Multiplexing) |
|---|---|---|
| **Signal Type** | Primarily **Digital** (also carries sampled analog via PCM) | Primarily **Analog** |
| **Resource Divided** | Divides **Time** into rotating **Time Slots** | Divides **Frequency Spectrum** into non-overlapping **Frequency Bands** |
| **Bandwidth per Channel** | Each user receives **100% of link bandwidth** during its slot | Each user receives a **fixed fraction of total bandwidth** continuously |
| **Simultaneous Transmission?** | **Interleaved in time** (only one sender uses the link at any instant) | **Truly simultaneous** in time (all channels transmit continuously in parallel) |
| **Synchronization Requirement** | **Strict clock & frame synchronization is mandatory** | **No strict time synchronization** required between channels |
| **Interference Prevention** | Uses **Guard Times** (short timing gaps) | Uses **Guard Bands** (unused frequency buffers) |
| **Crosstalk & Noise Immunity** | **Very low crosstalk**; high noise immunity via digital regeneration | **Higher crosstalk risk** & intermodulation noise from imperfect analog filters |
| **Hardware Complexity** | **Simpler digital circuits** (counters, gates, shift registers) | **More complex analog circuitry** (oscillators, modulators, bandpass filters) |
| **Bandwidth Efficiency** | **High** (especially Statistical TDM; Synchronous wastes idle slots) | **Moderate** (guard bands consume unusable spectrum) |
| **Real-World Examples** | **T1/E1** trunks, **GSM (2G)** cellular, **SONET/SDH**, ISDN | **AM/FM Radio**, **Cable TV (CATV)**, analog cellular (**AMPS**), DSL |

### Why This Works & Why Not

- **Why Multiplexing is indispensable:** High-capacity fiber and coaxial links carry gigabits per second, whereas individual voice or data streams need only kilobits or megabits. Sharing one trunk via `MUX`/`DEMUX` avoids laying $n$ parallel physical cables across cities or oceans.
- **Why FDM fits analog broadcast media yet struggles with pure digital efficiency:** AM/FM radio receivers simply tune a bandpass filter to one station frequency without needing a shared network clock. However, imperfect analog filters require wide **Guard Bands**, wasting valuable spectrum and allowing adjacent-channel crosstalk.
- **Why TDM dominates digital telephony and telecom trunks:** Digital gates switch cleanly at nanosecond speeds with near-zero crosstalk and simple signal regeneration, while **Statistical TDM** eliminates Synchronous TDM's idle-slot waste at the modest overhead of small slot address headers.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Writing Checklist
1. **Define Multiplexing + Block Diagram (2 marks):** Give the 2-line definition and draw the clean **`n inputs -> [MUX] === Shared Link === [DEMUX] -> n outputs`** diagram, briefly listing FDM, WDM, and TDM.
2. **Side-by-Side FDM vs. TDM Diagrams (2 marks):** Sketch **Frequency vs. Time (FDM with Guard Bands)** beside **Bandwidth vs. Time (TDM with full-width Time Slots and Frames)**.
3. **TDM vs. FDM Comparison Table + TDM Subtypes (4 marks):** Present an 8-to-10-row table covering *Signal Type, Resource Divided, Bandwidth per Channel, Synchronization, Guard Time vs. Guard Band, Crosstalk, Hardware Complexity, Examples*, plus 2 lines contrasting **Synchronous vs. Statistical TDM**.

### High-Yield Exam Traps
- **Trap 1 -- Guard Band vs. Guard Time:** **Guard Bands** prevent frequency overlap in **FDM**; **Guard Times** prevent slot collision in **TDM**. Never swap them!
- **Trap 2 -- WDM Is Optical FDM:** **Wavelength Division Multiplexing (WDM)** over optical fiber follows the **exact same principle as FDM**, multiplexing distinct light wavelengths (colors) instead of radio frequencies.
- **Trap 3 -- Why Synchronous TDM Wastes Bandwidth:** If Channel 2 has nothing to send during its fixed turn, its time slot travels empty across the shared link -- **Statistical (Asynchronous) TDM** solves this by dynamically assigning slots only to active senders.
