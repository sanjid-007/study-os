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
quickSummary: "1. Multiplexing combines n independent low-bandwidth signals onto ONE shared high-bandwidth communication link using a Multiplexer (MUX) at the sender and splits them back via a Demultiplexer (DEMUX) at the receiver.\n2. FDM (Frequency Division Multiplexing) is an ANALOG technique giving each channel its own dedicated frequency slice simultaneously, separated by Guard Bands (e.g., FM/AM radio, Cable TV).\n3. TDM (Time Division Multiplexing) is a DIGITAL technique giving each channel the FULL link bandwidth in rotating short Time Slots (Synchronous TDM uses fixed slots even when idle; Statistical TDM allocates slots dynamically only to active users -- e.g., T1/E1, GSM, SONET)."
memoryHook: "FDM = Multi-lane highway separated by painted Guard Bands (each analog signal keeps its own frequency lane all the time); TDM = Single-lane bridge with a strict traffic light (digital signals take rapid Time Slots using the full width)."
version: 1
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

## Real-Life Story Analogy (Zero Prerequisites)

Imagine **100 office commuters** traveling from Uttara to Motijheel every morning. Building 100 separate private narrow roads is insanely expensive! Instead, the city builds **one massive shared highway** -- that is **Multiplexing**: combining many streams onto one high-capacity link (**MUX**) and separating them cleanly at the destination (**DEMUX**).

There are two classic ways to share that highway:

1. **FDM (Frequency Division Multiplexing) = A Multi-Lane Highway:**
   - The highway's total width (**Frequency Spectrum**) is painted into separate parallel lanes (Lane 1 = `88.0 MHz`, Lane 2 = `92.4 MHz`, Lane 3 = `96.4 MHz`).
   - Every car drives **continuously at the same time** in its own lane.
   - Narrow empty painted strips (**Guard Bands**) sit between lanes so neighboring cars never side-swipe (**prevent inter-channel interference**).
2. **TDM (Time Division Multiplexing) = A Single-Lane Bridge With a Fast Traffic Light:**
   - Every car gets the **entire width of the bridge (100% of the link bandwidth)**, but only during its brief scheduled turn (**Time Slot**): *Car 1 goes for 1 ms -> Car 2 goes for 1 ms -> Car 3 goes for 1 ms -> repeat!*
   - Tiny gaps (**Guard Times**) and strict clocks (**Synchronization**) keep consecutive cars from colliding.

## Part 1: What Is Multiplexing?

**Multiplexing** is a Physical-layer technique that allows **$n$ independent data/signal streams to share a single high-capacity physical transmission medium** simultaneously, maximizing link utilization and drastically reducing cabling cost.

```text
  Sender 1 ---\                                         /---> Receiver 1
  Sender 2 ----+---> [ MUX ] ===( 1 Shared Link )===> [ DEMUX ] ---> Receiver 2
  Sender n ---/      (n-to-1)     (n channels)         (1-to-n) \---> Receiver n
```

- **MUX (Multiplexer):** Combines $n$ input lines into 1 composite signal ($n$-to-1).
- **DEMUX (Demultiplexer):** Separates the composite signal back into the original $n$ output streams (1-to-$n$).
- **Major Categories:** **FDM** (Analog), **WDM** (Optical/Fiber version of FDM using light wavelengths), **TDM** (Digital -- Synchronous & Statistical/Asynchronous), and **CDM / CDMA** (Code Division).

## Part 2: Visual Contrast -- FDM vs. TDM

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
             each in its own frequency band)             (1 user at a time gets FULL BW)
```

### Two Flavors of TDM (Important Exam Distinction!)
- **Synchronous TDM:** Every input device is pre-assigned a **fixed time slot** inside every frame, whether it has data to send or not $\implies$ simple hardware, but **wastes empty slots** when sources are idle.
- **Statistical (Asynchronous) TDM:** Time slots are assigned **dynamically on demand** only to devices that actually have data ready (requires small address labels inside each slot) $\implies$ **much higher bandwidth utilization**.

## Part 3: Detailed Comparison Table -- TDM vs. FDM

| Parameter | TDM (Time Division Multiplexing) | FDM (Frequency Division Multiplexing) |
|---|---|---|
| **Signal Type** | Primarily **Digital** signals (can also carry sampled analog via PCM) | Primarily **Analog** signals |
| **Resource Divided** | Divides **Time** into rotating **Time Slots** | Divides **Frequency Spectrum** into non-overlapping **Frequency Bands** |
| **Bandwidth per User** | Each user gets the **entire channel bandwidth** during its time slot | Each user gets only a **small fraction of total bandwidth** continuously |
| **Simultaneous Transmission?** | **Interleaved in time** (only one sender transmits at any exact instant) | **Truly simultaneous** in time (all channels transmit continuously in parallel) |
| **Synchronization Requirement** | **Strict clock/frame synchronization is mandatory** between MUX & DEMUX | **No strict time synchronization** required |
| **Interference Prevention** | Uses **Guard Times** (small timing buffers) | Uses **Guard Bands** (unused frequency gaps between channels) |
| **Crosstalk / Noise Immunity** | **Very low crosstalk**; high noise immunity (digital regeneration) | **Higher risk of crosstalk** & intermodulation noise from imperfect analog filters |
| **Hardware Complexity** | **Simpler digital logic** (gates, shift registers, counters) | **More complex analog hardware** (modulators, carrier oscillators, bandpass filters) |
| **Bandwidth Efficiency** | **High** (especially **Statistical TDM**; Synchronous TDM wastes idle slots) | **Moderate** (guard bands consume unusable spectrum) |
| **Real-World Examples** | **T1/E1** digital telephony trunks, **GSM (2G)** cellular, **SONET/SDH**, ISDN | **AM/FM Radio** broadcasting, **Cable TV (CATV)**, analog cellular (**AMPS**), DSL |

## Written Exam Blueprint & High-Frequency MCQ Traps

- **Full-Marks Written Structure:** (1) Define Multiplexing and sketch the compact **`n inputs -> MUX === Link === DEMUX -> n outputs`** block diagram, (2) draw the side-by-side **FDM (frequency lanes) vs. TDM (time slots)** visual diagrams, (3) present an **8-row comparison table** highlighting *Digital vs. Analog*, *Time Slots vs. Frequency Bands*, *Guard Time vs. Guard Band*, *Sync requirement*, and *Examples*, and (4) add 2 lines distinguishing **Synchronous vs. Statistical TDM**.
- **MCQ Trap 1 (Guard Band vs. Guard Time):** **Guard Bands** prevent overlap in **FDM**; **Guard Times** prevent slot overlap in **TDM**!
- **MCQ Trap 2 (WDM Is Analog/Optical FDM):** **WDM (Wavelength Division Multiplexing)** on optical fiber works on the **exact same principle as FDM**, just multiplexing different wavelengths (colors) of laser light instead of radio frequencies.
- **MCQ Trap 3 (Why Does Synchronous TDM Waste Bandwidth?):** Because if Channel 2 is idle during its fixed turn, its time slot travels empty across the link -- solved by **Statistical (Asynchronous) TDM**!
