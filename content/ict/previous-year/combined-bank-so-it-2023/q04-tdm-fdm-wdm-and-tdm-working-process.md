---
id: cb-so-it-2023-q4
title: TDM vs FDM vs WDM Multiplexing & Working Process of TDM
track: ict
trackLabel: ICT & Computer
subject: data-comm
subjectLabel: Data Communications
topic: Multiplexing Techniques (FDM, TDM, WDM)
category: previous-year
itemType: written
difficulty: medium
examSlug: combined-bank-so-it-2023
examInstitute: "Combined Bank"
examPost: "Senior Officer (IT)"
examYear: 2023
examDate: "2023-10-13"
examAuthority: "MIST"
questionOrder: 4
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: "1. Multiplexing shares one expensive communication link among many users: FDM splits frequency bands (analog), TDM splits rotating time slots (digital), and WDM combines different colors/wavelengths of light over optical fiber.\n2. In TDM, a Multiplexer (MUX) polls each sender in fixed turns, packs their pieces into a Frame with synchronization bits, sends them over one high-speed channel, and a synchronized Demultiplexer (DEMUX) separates them back to each receiver."
memoryHook: "FDM = separate highway lanes at once; TDM = one single-lane bridge taking fast timed turns; WDM = rainbow of colored light beams down one glass tube."
tags:
  - multiplexing
  - tdm
  - fdm
  - wdm
  - data-communications
  - combined-bank
  - written
---

## Problem Statement

1. Differentiate among **TDM**, **FDM**, and **WDM**.
2. How does the **working process in TDM** work?

## 1. The Full Real-Life Story First (Zero IT Jargon)

Suppose three villages (Village A, Village B, and Village C) all want to send trucks across a river to three matching markets on the other side. Building three separate bridges is way too expensive — they only have **one shared bridge**. How can all three villages share that single bridge without their trucks crashing into each other?

There are **three clever ways** to organize the bridge:

1. **Method 1 — Painting Separate Parallel Lanes (FDM):**
   You paint **three side-by-side lanes** along the bridge, with tiny empty painted stripes between lanes so trucks do not scrape mirrors. Village A uses Lane 1 nonstop, Village B uses Lane 2 nonstop, and Village C uses Lane 3 nonstop — **all at the exact same time**, each using a thinner slice of the bridge's width.

2. **Method 2 — Taking Super-Fast Timed Turns Across the Full Width (TDM):**
   You keep **one wide lane**, and put a synchronized traffic whistle at both ends of the bridge:
   - Second 1: Only Village A's truck crosses using the **entire bridge width**.
   - Second 2: Only Village B's truck crosses using the **entire bridge width**.
   - Second 3: Only Village C's truck crosses using the **entire bridge width**.
   - Then the cycle repeats (`A, B, C | A, B, C | ...`) so fast that every village feels like it owns a smooth continuous road! At the far side, a matching gatekeeper opens Gate A during Second 1, Gate B during Second 2, and Gate C during Second 3 so every parcel lands at the right market.

3. **Method 3 — Shining Different Colors of Flashlight Through One Glass Tunnel (WDM):**
   Instead of trucks, imagine sending signals as **beams of colored light** down a single hollow glass pipe! Village A shines a **Red beam**, Village B shines a **Blue beam**, and Village C shines a **Green beam**. A glass prism blends all three colors into one rainbow beam shooting through the pipe simultaneously — without mixing up their messages — and a second prism at the far end splits Red, Blue, and Green cleanly back apart!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| **One shared river bridge** | **Shared Communication Channel / Link** -- One physical medium (copper, radio spectrum, or fiber) carrying many signals. |
| **Separate parallel lanes + buffer stripes** | **FDM (Frequency Division Multiplexing) + Guard Bands** -- Splits total bandwidth into distinct frequency sub-channels with guard bands to prevent interference. |
| **Taking fast rotating turns across the full width** | **TDM (Time Division Multiplexing)** -- Gives every user the entire channel bandwidth during a fixed, repeating **Time Slot**. |
| **One complete round (`A, B, C`)** | **TDM Frame** -- One full cycle containing one slot from each input source plus framing/synchronization bits. |
| **Colored light beams merged & split by prisms** | **WDM (Wavelength Division Multiplexing)** -- Optical multiplexing combining multiple light wavelengths (colors) onto a single optical fiber. |
| **Start-side traffic controller & far-side gatekeeper** | **Multiplexer (MUX) & Demultiplexer (DEMUX)** -- MUX combines $n$ inputs onto 1 link; synchronized DEMUX splits them to $n$ outputs. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Part 1: Comparison of FDM, TDM, and WDM

| Criterion | FDM (Frequency Division Multiplexing) | TDM (Time Division Multiplexing) | WDM (Wavelength Division Multiplexing) |
|---|---|---|---|
| **Full Name** | Frequency Division Multiplexing | Time Division Multiplexing | Wavelength Division Multiplexing |
| **Signal Type** | **Analog** signals | **Digital** signals (or sampled/digitized analog) | **Optical (light)** signals |
| **How Channel Is Shared** | Total bandwidth split into non-overlapping **frequency sub-bands**; all users send simultaneously | Entire bandwidth given to each user in rotating **time slots** | Multiple **wavelengths (colors)** of laser light combined simultaneously on one fiber |
| **Transmission Medium** | Copper cables, coaxial, radio/wireless spectrum | Twisted pair, coaxial, fiber, digital trunks | **Optical fiber** cables only |
| **Interference Prevention** | Requires **Guard Bands** (unused frequency gaps) | Requires **Synchronization / Framing bits** (and guard times) | Requires precise wavelength spacing (CWDM / DWDM optical filters/prisms) |
| **Circuitry / Cost** | Moderate (analog modulators & bandpass filters) | Lower cost & simpler digital logic | Higher cost (lasers, optical MUX/DEMUX, amplifiers) |
| **Bandwidth Capacity** | Low to moderate | High (digital links like T1/E1, SONET) | **Ultra-high** (terabits per second on DWDM fiber) |
| **Real-World Examples** | AM/FM Radio broadcasting, Cable TV | Digital telephony (T1/E1 lines), GSM cellular, ISDN | Undersea Internet backbone fiber cables, ISP core networks |

### Part 2: Working Process of TDM (Step-by-Step)

```text
  Sender A: [A3][A2][A1] ---\                         /---> [A3][A2][A1] Receiver A
                             \      TDM Frames       /
  Sender B: [B3][B2][B1] -----> [MUX] ====[C1|B1|A1|S]==> [DEMUX] ---> [B3][B2][B1] Receiver B
                             /    (Shared High-Speed) \
  Sender C: [C3][C2][C1] ---/          Link            \---> [C3][C2][C1] Receiver C
                             ^                         ^
                             +--- Synchronized Clock --+
```

How **Synchronous TDM** works in 5 clear steps:
1. **Input Buffering / Sampling:** Each input source (A, B, C) produces a stream of bits or bytes (e.g., at rate $R$ bps) and stores the next unit in a small input buffer.
2. **Time-Slot Allocation (Interleaving):** The **Multiplexer (MUX)** acts like a high-speed rotating switch. During Time Slot 1 it reads a unit from A; during Time Slot 2 from B; during Time Slot 3 from C.
3. **Frame Formation & Synchronization Bits:** One full rotation across all $n$ sources forms a **TDM Frame**. Extra **framing (synchronization) bits** (`S`) are added at the start of each frame so the receiver knows exactly where Slot 1 begins.
4. **High-Speed Link Transmission:** The composite stream is transmitted over the single shared link at a speed at least equal to the sum of all input rates (plus framing overhead):
   $$R_{\text{link}} \ge n \times R_{\text{input}} + R_{\text{sync}}$$
   *Example:* If 3 channels each send at $10\text{ kbps}$, the shared TDM link must run at least at $30\text{ kbps}$ (plus sync overhead).
5. **Synchronized Demultiplexing:** At the receiving end, the **Demultiplexer (DEMUX)** locks onto the framing bits, rotates in exact lockstep with the MUX, and routes Slot 1 to Receiver A, Slot 2 to Receiver B, and Slot 3 to Receiver C — reconstructing each original stream seamlessly.

*(Bonus distinction for full marks: **Synchronous TDM** reserves a fixed slot for every user even if a user is idle — wasting that slot — whereas **Statistical / Asynchronous TDM** assigns slots dynamically only to active users and attaches a small address tag to each slot to avoid wasted capacity!)*

### Why This Works & Why Not

- **Why TDM dominates digital networks:** Digital switches and clocks are cheap, noise-resistant, and easy to synchronize without bulky analog filters or wasted guard bands.
- **Why not use Synchronous TDM when users are mostly idle?** Because empty slots travel down the wire carrying nothing! That is why modern bursty Internet traffic favors **Statistical TDM** (packet switching).
- **Why WDM is essentially "optical FDM":** Since wavelength $\lambda$ and frequency $f$ are directly linked by $c = f\lambda$, splitting light by wavelength is physically the exact optical counterpart of splitting radio waves by frequency — just at vastly higher speeds!

## 4. Written Exam Blueprint & Common Traps

### High-Scoring Written Exam Structure (10 Marks)
1. **3-Way Comparison Table (5 marks):** Compare FDM, TDM, and WDM across Signal Type, Sharing Mechanism, Medium, Guard/Sync Mechanism, Capacity, and Examples.
2. **TDM Working Process + ASCII Diagram (5 marks):** Draw the 3-input MUX -> Framed Link -> DEMUX diagram, walk through the 5 numbered steps (Input -> Slot allocation -> Framing/Sync bits -> Link transmission -> Demultiplexing), and add a 2-line note distinguishing Synchronous vs. Statistical TDM.

### Common Exam Traps
- **Trap 1:** Saying TDM users transmit "at the same exact instant". Technically they transmit one at a time in ultra-short rotating slices — it only *appears* simultaneous because slices switch thousands or millions of times per second.
- **Trap 2:** Forgetting **synchronization / framing bits** in TDM. Without sync bits, a slight clock drift causes Receiver A's data to spill into Receiver B!
- **Trap 3:** Confusing WDM with TDM — WDM transmits multiple wavelengths **simultaneously** (like optical FDM), NOT in rotating time slots.
