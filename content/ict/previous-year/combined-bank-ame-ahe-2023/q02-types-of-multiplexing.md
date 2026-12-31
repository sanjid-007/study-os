---
id: cb-ame-2023-q2
title: Different Types of Multiplexing (FDM, WDM, TDM & CDM)
track: ict
trackLabel: ICT & Computer
subject: networking
subjectLabel: Computer Networks
topic: Multiplexing & Physical Layer
category: previous-year
itemType: written
difficulty: medium
examSlug: combined-bank-ame-ahe-2023
examInstitute: Combined Bank
examPost: Assistant Maintenance / Hardware Engineer
examYear: 2023
examDate: "2023-11-23"
examAuthority: BIBM
questionOrder: 2
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: "1. Multiplexing combines multiple signals onto one shared physical communication link (using a MUX at the sender and DEMUX at the receiver) to save cable cost and use bandwidth efficiently.\n2. Four main types: FDM (analog, splits link by frequency bands with guard bands), WDM (optical fiber version of FDM using different light colors/wavelengths), TDM (digital, splits link by time slots—Synchronous fixed slots vs Statistical on-demand slots), and CDM (all share frequency & time using unique orthogonal codes).\n3. Remember the exact split: FDM & WDM are analog/optical frequency-based; TDM is digital time-based."
memoryHook: "FDM gives each driver a separate highway lane (frequency), WDM uses different colors of laser light down one glass pipe, TDM takes turns on a one-lane bridge (time slots), and CDM lets everyone talk at once in unique secret languages (codes)!"
tags:
  - multiplexing
  - fdm
  - wdm
  - tdm
  - cdm
  - networking
  - combined-bank
  - bibm
  - written
---

## Problem Statement

Describe the different types of **Multiplexing**.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Why Build Five Bridges When One Wide Bridge Works?** Imagine five busy towns sit on the west bank of a wide river, and five factories sit on the east bank. Building five separate steel bridges across the river would cost a fortune. Instead, the city builds **one** massive bridge and puts a traffic coordinator at the entrance (combining traffic onto the bridge) and another at the exit (sorting vehicles back to their five destination roads).

**Scene 2 -- Four Clever Ways to Share That One Bridge:**
1. **Separate Painted Lanes (Frequency Splitting):** Paint 5 parallel lanes across the bridge with narrow painted buffer strips between lanes so cars never scrape mirrors. All 5 towns drive across at the exact same time, each staying inside its own lane.
2. **Rainbow Light Beams Through One Glass Tunnel (Color Splitting):** Inside a special glass pipe, shine Red, Blue, Green, and Yellow flashlights simultaneously—because different colors of light do not scramble each other, a prism at the far end splits every color right back out!
3. **Strict Turn-Taking (Time Splitting):** On a narrow single-lane bridge, let Town 1 send one truck for 5 seconds, then Town 2 for 5 seconds, then Town 3, and repeat! Under **strict turns**, if Town 2 has no truck waiting, its 5-second slot stays empty and wasted. Under **smart on-demand turns**, whoever actually has a truck waiting gets the next slot immediately (with a town name tag on the truck so the exit guard sorts it properly).
4. **Speaking Different Languages in One Room (Code Splitting):** Put 5 pairs of people in the same room at the exact same time, each speaking a completely different language (Bangla, Japanese, Swahili, French, Spanish). Even though every voice overlaps in the air, each listener effortlessly locks onto their partner's language and ignores the rest as soft background hum!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Entrance coordinator combining 5 roads onto 1 bridge | **Multiplexer (MUX)** — combines $n$ input channels into $1$ shared transmission link. |
| Exit coordinator separating traffic back to 5 roads | **Demultiplexer (DEMUX)** — splits the combined link back into $n$ separate outputs. |
| Parallel painted lanes + safety buffer strips | **FDM (Frequency Division Multiplexing)** + **Guard Bands** (prevents channel interference). |
| Rainbow flashlights through a glass tunnel + prism | **WDM (Wavelength Division Multiplexing)** — optical fiber version of FDM (CWDM / DWDM). |
| Strict turn-taking vs. smart on-demand turns | **Synchronous TDM** (fixed slots, wastes idle slots) vs **Statistical / Asynchronous TDM** (dynamic slots with address tags). |
| Five languages spoken simultaneously in one room | **CDM / CDMA (Code Division Multiplexing)** — unique orthogonal spreading codes share all time & frequency. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Overview Diagram

```text
  Input 1 ---+                                        +---> Output 1
  Input 2 ---+---> [ MUX ] === Shared Link === [ DEMUX ] ---> Output 2
  Input n ---+       (n to 1)                   (1 to n) +---> Output n
```

### The Four Core Types of Multiplexing

#### 1. Frequency Division Multiplexing (FDM) — *Analog*
- Divides the total link bandwidth into non-overlapping **frequency sub-bands**, each dedicated to one signal.
- Narrow unused gaps called **Guard Bands** separate adjacent channels to prevent crosstalk/overlap.
- **Examples:** FM/AM radio broadcasting, cable TV channels, legacy analog telephone trunks.

#### 2. Wavelength Division Multiplexing (WDM) — *Optical (Analog)*
- Conceptually identical to FDM, except it operates on **optical fiber** using light beams of different **wavelengths** ($\lambda_1, \lambda_2, \dots$) combined and separated by optical prisms/gratings.
- **DWDM (Dense WDM)** packs dozens to over 100 wavelengths onto a single strand of fiber, enabling terabit-per-second submarine and national internet backbones.

#### 3. Time Division Multiplexing (TDM) — *Digital*
- Allows multiple digital sources to share the **full bandwidth** of the link by taking rapid, tiny turns in **time slots** grouped into frames.
- **Two Sub-types of TDM:**
  1. **Synchronous TDM:** Every input gets a fixed, pre-assigned time slot in every frame—even if it has nothing to send (simple, no addressing needed inside slots, but wastes capacity during silence). *Example: T1/E1 lines, SONET/SDH.*
  2. **Statistical (Asynchronous) TDM:** Time slots are dynamically allocated *only* to devices that actually have data ready to transmit. Each slot carries a small **address/ID tag** so the DEMUX knows where to deliver it. Much higher link utilization!

#### 4. Code Division Multiplexing (CDM / CDMA) — *Digital/Spread-Spectrum*
- Every sender transmits simultaneously across the **entire frequency band** and **all the time**, multiplying its data by a unique **orthogonal chip code** (e.g., Walsh codes).
- The receiver multiplies the combined signal by the sender's unique code to recover that sender's bits while cancelling out everyone else's signals.
- **Examples:** 3G cellular networks (CDMA2000, WCDMA) and GPS satellite signals.

### Quick Comparison Table

| Type | Domain Split | Signal Type | Key Overhead | Classic Real-World Use |
|---|---|---|---|---|
| **FDM** | Frequency bands | Analog | Guard bands | Radio, Cable TV |
| **WDM** | Light wavelengths | Optical (Analog) | Optical prisms/filters | Fiber-optic internet backbone |
| **Synchronous TDM** | Fixed time slots | Digital | Empty slots when idle | T1/E1 telecom, SONET |
| **Statistical TDM** | Dynamic time slots | Digital | Slot address headers | Packet networks, modern WANs |
| **CDM** | Orthogonal codes | Digital (Spread) | Higher signal processing | 3G mobile, GPS |

### Why This Works & Why Not

- **Why FDM needs Guard Bands while Synchronous TDM needs Framing/Sync bits:** In FDM, real electronic filters are never razor-sharp walls—without guard bands, neighboring frequencies bleed into each other (**crosstalk**). In TDM, without frame synchronization bits, the receiver would lose track of which time slot belongs to which sender!
- **Why Statistical TDM achieves higher efficiency than Synchronous TDM:** Real computer traffic is "bursty"—a user reads a web page for 20 seconds (idle) and then clicks a link (burst). Synchronous TDM wastes those 20 seconds of empty slots, whereas Statistical TDM hands those unused slots to other busy users right away.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Define **Multiplexing** (combining $n$ signals onto $1$ shared link via **MUX** and splitting back via **DEMUX**).
2. Draw the clean `n Inputs -> MUX === 1 Link === DEMUX -> n Outputs` diagram.
3. Explain the **3 core classic categories** (**FDM**, **WDM**, **TDM**—explicitly splitting TDM into **Synchronous** vs **Statistical**), plus **CDM** as a strong bonus fourth type.
4. Close with a compact comparison table listing domain split, analog/digital, and one real-world example for each.

### High-Yield Exam Traps
1. **Calling WDM a digital technique:** Technically, WDM multiplexes optical carrier waves (light frequencies), so like FDM it is classified as an **analog optical** multiplexing technique—even when those light waves carry digital data!
2. **Forgetting the difference between Synchronous TDM and Statistical TDM:** Exam graders love checking whether you know *which* TDM wastes idle slots (**Synchronous**) and *which* allocates slots dynamically using addresses (**Statistical**).
3. **Confusing Multiplexing with Switching:** Multiplexing shares **one physical link** among multiple signals; Switching routes packets/circuits across **multiple links/nodes** in a network.
