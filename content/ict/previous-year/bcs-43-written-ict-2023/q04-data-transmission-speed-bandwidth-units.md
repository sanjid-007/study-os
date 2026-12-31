---
id: bcs43-ict-2023-q4
title: Data Transmission Speed, Bandwidth, and Their Measurement Units
track: ict
trackLabel: ICT & Computer
subject: data-comm
subjectLabel: Data Communication
topic: Data Transmission Speed & Network Bandwidth
itemType: written
category: previous-year
difficulty: easy
examSlug: bcs-43-written-ict-2023
examInstitute: "43rd BCS (BPSC)"
examPost: "Written Exam (ICT)"
examYear: 2023
examAuthority: "BPSC"
questionOrder: 4
hasErrata: false
inMistakeVault: false
quickSummary: "1. Data transmission speed (digital bandwidth) is the maximum rate at which binary data (bits) can travel from one device to another over a network link per second.\n2. Its base unit is bits per second (bps), scaling up in powers of 1,000 to Kbps, Mbps, Gbps, and Tbps (while analog signal bandwidth is measured in Hertz, Hz).\n3. Watch the classic unit trap: lowercase 'b' means bits and uppercase 'B' means Bytes (1 Byte = 8 bits), so a 100 Mbps internet link delivers at most 12.5 MB/s."
memoryHook: "Bandwidth is the number of highway lanes (how many cars can cross the tollgate per second), Latency is how long one car takes to finish the trip, and 8 tiny bit-motorbikes pack together to make 1 big Byte-truck!"
version: 1
tags:
  - bandwidth
  - transmission-speed
  - bps
  - data-communication
  - networking
  - bcs-43
  - bpsc
  - written
---

## Problem Statement

What is meant by **data transmission speed / bandwidth** in information flow over a computer network? What are its **units**? *(Original prompt: কম্পিউটার নেটওয়ার্কে ইনফরমেশন প্রবাহে ট্রান্সমিশন স্পিড/ব্যান্ডউইডথ বলতে কী বোঝায়? এর একক কী?)*

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 — Two Water Pipes Filling a Tank:** Picture two gardens connected to the same rooftop water tank. One garden uses a thin drinking-straw hose; the other uses a wide firefighter's pipe. Even if the water moves at the same speed through both pipes, the wide pipe fills a bucket in 2 seconds while the thin hose takes 2 minutes because **far more liters of water pass through the wide pipe every single second**.

**Scene 2 — Highway Lanes vs. Travel Time:** Now think of a toll highway connecting two cities. The **width** of the highway (2 lanes vs. 12 lanes) decides the maximum number of cars that can pour past the tollgate every second — that capacity is what people call **bandwidth**. If traffic is light, the actual number of cars passing per second might be lower than the maximum capacity, just as real-life downloads can run slower than your internet plan's top limit when the road is congested.

**Scene 3 — Small Coins vs. Big Notes:** Finally, imagine counting money at the tollgate. The highway company measures capacity in individual single-coin units, while your bank app displays whole bundles of 8 coins stuck together. If 80 single coins arrive every second, your bank app shows 10 full bundles per second — the exact same amount of money, just written in two different sizes of units!

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
|---|---|
| Width of the pipe / number of highway lanes | **Digital Bandwidth / Data Transmission Speed** — maximum bits transferred per second. |
| One tiny drop of water / single coin (`0` or `1`) | **Bit (`b`)** — smallest binary unit of digital information. |
| Bundle of 8 coins counted together | **Byte (`B`)** — $1\text{ Byte} = 8\text{ bits}$ (used for file sizes like MB/GB). |
| Maximum cars per second the tollgate can handle | **Bandwidth** (theoretical maximum link capacity, in `bps`). |
| Actual cars passing during rush hour | **Throughput** (actual achieved data transfer rate in real conditions). |
| Time for one single car to travel city to city | **Latency (Delay)** — travel time, distinct from bandwidth! |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Definition of Data Transmission Speed & Bandwidth

- **Data Transmission Speed (Data Transfer Rate):** The amount of digital data (measured in **bits**, where each bit is a binary `0` or `1`) transmitted from one device to another across a communication channel in **one second**.
- **Bandwidth (Digital Context):** In computer networking, **bandwidth** refers to the **maximum data transmission capacity** of a communication link — i.e., the highest bit rate the channel can carry per second.
- **Bandwidth (Analog Context — Important Distinction):** For analog physical signals (such as radio waves or copper frequencies), bandwidth is defined as the **width of the frequency range** the channel can carry, measured in **Hertz ($\text{Hz}$)**:
  $$\text{Analog Bandwidth} = f_{\max} - f_{\min} \quad (\text{in Hz})$$

### Units of Data Transmission Speed / Digital Bandwidth

The fundamental unit is **bps (bits per second)**, denoted with lowercase **`b`** (`b` = bit, `B` = Byte). In networking, metric decimal prefixes (powers of $10^3 = 1{,}000$) are standard:

| Unit | Full Name | Exact Value in `bps` | Typical Real-World Example |
|---|---|---|---|
| **bps** | Bits per second | $1\text{ bps}$ | Base unit (single bit per second) |
| **Kbps** | Kilobits per second | $10^3 = 1{,}000\text{ bps}$ | Voice calls ($64\text{ Kbps}$), old dial-up ($56\text{ Kbps}$) |
| **Mbps** | Megabits per second | $10^6 = 1{,}000\text{ Kbps}$ | Home broadband ($50-500\text{ Mbps}$), 4G LTE |
| **Gbps** | Gigabits per second | $10^9 = 1{,}000\text{ Mbps}$ | Gigabit Ethernet, fiber backbones, 5G |
| **Tbps** | Terabits per second | $10^{12} = 1{,}000\text{ Gbps}$ | Undersea submarine optical fiber cables |

### Worked Conversion Example (The `Mbps` vs. `MB/s` Calculation)

Suppose your ISP provides an **$80\text{ Mbps}$** broadband connection and you download a **$200\text{ MB}$** file:

1. Convert link speed from **Megabits/sec** to **Megabytes/sec** (divide by $8$, since $1\text{ Byte} = 8\text{ bits}$):
   $$\text{Speed in MB/s} = \frac{80\text{ Mbps}}{8} = 10\text{ MB/s}$$
2. Compute theoretical minimum download time:
   $$\text{Time} = \frac{200\text{ MB}}{10\text{ MB/s}} = 20\text{ seconds}$$

### Classic Bandwidth Categories (Traditional Classification)

1. **Narrowband:** Very low speed ($45\text{ bps} - 300\text{ bps}$), historically used in telegraphy/telex.
2. **Voiceband:** Up to $\approx 9{,}600\text{ bps}$ (up to $56\text{ Kbps}$ with modems), used over traditional telephone voice lines.
3. **Broadband:** High-speed channels ($1\text{ Mbps}$ to multi-$\text{Gbps}$), used in fiber optics, DSL, cable internet, Wi-Fi, and 4G/5G networks.

### Why This Works & Why Not

- **Why networks measure speed in bits (`bps`) rather than Bytes (`B/s`):** Serial communication links send one binary pulse (`0` or `1`) at a time down a wire, fiber, or radio wave, and protocol overhead (start/stop bits, framing headers) is counted at the bit level.
- **Why actual download speed is always slightly below advertised bandwidth:** Advertised **bandwidth** is the link's theoretical ceiling. Real-world **throughput** is lower due to protocol headers (Ethernet/IP/TCP), packet retransmissions, Wi-Fi interference, router queuing, and server congestion.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Define **Data Transmission Speed / Digital Bandwidth** clearly (bits transferred per second from one device to another).
2. State the base unit (**bps** = bits per second, symbol `b`) and list the full ladder (`bps`, `Kbps`, `Mbps`, `Gbps`, `Tbps`) with their $10^3$ conversion factors.
3. Add a crisp 2-line distinction between **Digital Bandwidth (`bps`)** vs. **Analog Bandwidth (`Hz`)**, plus one quick `Mbps` $\to$ `MB/s` conversion example.

### High-Yield Exam Traps
- **Trap 1 — Confusing `b` (bit) and `B` (Byte):** Writing `MBps` when you mean `Mbps` changes the value by a factor of **8**! Always keep lowercase `b` for network bit rates (`bps`, `Mbps`).
- **Trap 2 — Confusing Bandwidth with Latency:** Higher bandwidth lets *more data* flow per second (wider pipe), whereas lower latency makes *each packet arrive sooner* (shorter travel time).
- **Trap 3 — Using $1024$ instead of $1000$ for network speeds:** While RAM uses binary multiples ($1\text{ KiB} = 1024\text{ bytes}$), standard data-communication bit rates (`Kbps`, `Mbps`, `Gbps`) strictly use **decimal multiples of $1{,}000$**.
