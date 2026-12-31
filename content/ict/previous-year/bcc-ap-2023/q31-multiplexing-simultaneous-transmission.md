---
id: bcc-ap-2023-q31
title: Multiplexing — Sharing a Single Data Link Simultaneously
track: ict
trackLabel: ICT & Computer
subject: data-comm
subjectLabel: Data Communications
topic: Multiplexing (FDM, TDM, WDM)
category: previous-year
itemType: written
difficulty: easy
examSlug: bcc-ap-2023
examInstitute: BCC
examPost: Assistant Programmer
examYear: 2023
examDate: "2023-11-11"
examAuthority: BCC
questionOrder: 31
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: |-
  Multiplexing is the technique that combines multiple independent signals so they travel simultaneously across a single shared physical link.
  A Multiplexer (MUX) combines streams at the sender, and a Demultiplexer (DEMUX) separates them cleanly at the receiver (via FDM, TDM, or WDM).
memoryHook: "Multiplexing = turning one expensive bridge into multiple lanes so many conversations cross at once."
tags:
  - multiplexing
  - mux-demux
  - fdm
  - tdm
  - wdm
  - data-communications
---

## Problem Statement

What technique allows simultaneous transmission of multiple signals across a single data link?

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine two big cities separated by a wide river, and building even one bridge across the river costs millions of taka. If every single car demanded its own private bridge, nobody could ever afford to travel.

Instead, engineers build **one strong highway bridge** and let hundreds of cars cross at the same time. They can organize traffic in two simple ways: either paint **parallel lanes** side-by-side so cars drive together without touching, or put a fast **traffic gate** at the entrance that lets Car A, Car B, and Car C take rapid turns zipping onto the bridge one split-second after another.

At the far end of the bridge, clear exit ramps guide every car straight back onto its own city street so nobody gets mixed up. One expensive bridge now carries the work of dozens of roads!

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
| --- | --- |
| The single expensive bridge across the river | **Shared Physical Transmission Link** (fiber, coax, radio) |
| Merging many city roads onto one bridge | **Multiplexing** performed by a **Multiplexer (MUX)** |
| Splitting cars back onto their own streets at the far side | **Demultiplexing** performed by a **Demultiplexer (DEMUX)** |
| Painting side-by-side lanes on the bridge | **FDM** (Frequency Division) / **WDM** (Wavelength Division) |
| Rapid turn-taking slots through a fast gate | **TDM** (Time Division Multiplexing) |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

**Multiplexing** is the set of techniques that allows $n$ independent data streams to share the bandwidth of **one** high-capacity physical communication link simultaneously.

```text
Signal 1 ---\                                     /---> Signal 1
Signal 2 ----+---> [ MUX ] ===( 1 Shared Link )===> [ DEMUX ] ---> Signal 2
Signal 3 ---/                                     \---> Signal 3
```

### Three Main Multiplexing Families
1. **FDM (Frequency Division Multiplexing):** Splits analog link bandwidth into non-overlapping frequency channels separated by guard bands (e.g., FM/AM radio, cable TV).
2. **WDM (Wavelength Division Multiplexing):** Optical version of FDM — combines multiple colors (wavelengths) of laser light onto a single optical fiber (CWDM/DWDM).
3. **TDM (Time Division Multiplexing):** Splits digital link capacity into repeating micro-time slots so each sender transmits in rapid round-robin turns (Synchronous TDM or Statistical TDM).

### Why This Works & Why Not
- **Why multiplexing is essential:** Modern fiber-optic cables carry terabits per second, far more than one user needs. Without multiplexing, laying separate physical wires for every phone call or web session would be economically impossible.
- **Why not confuse with Modulation:** Modulation adapts a signal to fit a medium (changing amplitude/frequency/phase of a carrier wave); **Multiplexing** shares one link among *multiple* signals.

## 4. Written Exam Blueprint & Common Traps

1. **Exact One-Word Answer:** **Multiplexing**.
2. **Bonus Clarity:** Mention `MUX` (sender) + `DEMUX` (receiver) and list the three standard types (**FDM**, **WDM**, **TDM**).
3. **Common Trap:** Mixing up **Multiplexing** (sharing one medium simultaneously) with **Switching** (routing packets across a multi-node network).
