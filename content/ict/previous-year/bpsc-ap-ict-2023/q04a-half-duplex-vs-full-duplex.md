---
id: bpsc-ap-ict-2023-q4a
title: Difference Between Half-Duplex and Full-Duplex Data Transmission
track: ict
trackLabel: ICT & Computer
subject: data-comm
subjectLabel: Data Communication
topic: Transmission Modes (Half-Duplex vs. Full-Duplex)
itemType: written
category: previous-year
difficulty: easy
examSlug: bpsc-ap-ict-2023
examInstitute: "BPSC (Multiple Ministry)"
examPost: "Assistant Programmer (ICT)"
examYear: 2023
examDate: "2023-07-19"
examAuthority: "BPSC"
questionOrder: 7
hasErrata: false
inMistakeVault: false
quickSummary: "1. Both Half-Duplex and Full-Duplex support bidirectional (two-way) communication, but differ in whether both sides can transmit simultaneously.\n2. In Half-Duplex, data flows both ways ONLY ONE AT A TIME over a shared path (e.g., walkie-talkies, legacy Ethernet hubs), so collisions occur if both transmit at once.\n3. In Full-Duplex, data flows both ways SIMULTANEOUSLY over dedicated separate paths or frequency bands (e.g., telephone calls, modern switched Ethernet), delivering roughly double the throughput with zero collisions."
memoryHook: "Half-Duplex is a narrow one-lane mountain bridge where traffic flows both ways but cars must take turns ('Over!' on a walkie-talkie), whereas Full-Duplex is a wide two-lane highway where cars zoom in both directions at the exact same time (a phone call)!"
version: 1
tags:
  - half-duplex
  - full-duplex
  - transmission-modes
  - data-communication
  - networking
  - bpsc-ap-ict
  - bpsc
  - written
---

## Problem Statement

**Differentiate between half-duplex and full-duplex transmission.**

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 — The One-Lane Mountain Bridge (Taking Turns):** Imagine a narrow single-lane stone bridge crossing a canyon between two villages. Cars can drive from Village A to Village B, AND cars can drive from Village B to Village A — so travel works in **both directions**. However, because the bridge is only one car wide, Eastbound cars must wait patiently until Westbound cars finish crossing! If two drivers rush onto the bridge at the exact same moment, they crash head-on in the middle and both have to back up. That is just like security guards using **walkie-talkies**: one guard holds the button, speaks, says *"Over!"*, and releases the button before the other guard can reply.

**Scene 2 — The Two-Lane Divided Highway (Simultaneous Both Ways):** Now imagine engineers building a modern two-lane divided bridge — one dedicated lane heading East and a separate dedicated lane heading West. Cars now stream smoothly from A to B and from B to A **at the exact same instant** with zero waiting and zero head-on collisions! That is just like a normal **telephone call**: you can hear your friend laughing even while you are still talking.

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
|---|---|
| Narrow one-lane bridge / walkie-talkie ("Over!") | **Half-Duplex Transmission Mode** — bidirectional, **one direction at a time**. |
| Two-lane divided bridge / normal phone call | **Full-Duplex Transmission Mode** — bidirectional, **both directions simultaneously**. |
| Head-on crash if both cars enter the single lane together | **Signal Collision** (requires contention protocols like CSMA/CD in legacy half-duplex Ethernet). |
| Dedicated Eastbound and Westbound lanes | **Separate Physical Wires (Tx/Rx pairs)** or **Separate Frequency/Time Channels** in Full-Duplex. |
| Double the cars crossing per minute on two lanes | **Higher Throughput** (e.g., 1 Gbps Full-Duplex = 1 Gbps send + 1 Gbps receive concurrently). |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Signal Flow Diagrams

```text
  HALF-DUPLEX (Two-way, ALTERNATING one at a time):
  +----------+   ======= Time t1 (A sends) =======>   +----------+
  | Device A |                                        | Device B |
  +----------+   <====== Time t2 (B sends) ========   +----------+

  FULL-DUPLEX (Two-way, SIMULTANEOUS at the same instant):
  +----------+   ============= Send (Tx) ==========>  +----------+
  | Device A |                                        | Device B |
  +----------+   <=========== Receive (Rx) =========  +----------+
```

### Detailed Side-by-Side Comparison Table

| Feature | Half-Duplex Transmission | Full-Duplex Transmission |
|---|---|---|
| **Direction of Data Flow** | Bidirectional (**two-way, one direction at a time**) | Bidirectional (**two-way, simultaneous**) |
| **Send & Receive Concurrency** | A device can either send OR receive at a given instant, never both | A device can send AND receive at the exact same instant |
| **Channel / Bandwidth Usage** | Entire channel capacity is used by whichever device is currently transmitting | Channel uses **two physically separate paths** (e.g., separate Tx/Rx wire pairs) OR divides capacity into two sub-channels (FDD/TDD) |
| **Collision Risk** | **Yes** — collisions occur if both transmit together (needs CSMA/CD or turn-taking) | **No** — dedicated send and receive paths eliminate transmit/receive collisions |
| **Performance / Throughput** | Better than Simplex, but **lower** than Full-Duplex due to turnaround waiting | **Highest performance** (up to $2\times$ aggregate throughput vs. half-duplex) |
| **Hardware & Cost** | Simpler hardware, lower cost | Slightly more complex transceivers / extra cable pairs |
| **Real-World Examples** | **Walkie-talkies**, CB radios, legacy **Ethernet Hubs**, classic Wi-Fi radio channel | **Telephone network**, modern **Switched Ethernet (100/1000BASE-T)**, optical fiber duplex links |

### Why This Works & Why Not

- **Why Full-Duplex dominates wired LANs & telecom:** Modern Ethernet switches dedicate separate twisted pairs (or echo-canceling hybrid circuits) for transmit and receive, completely eliminating Ethernet collisions and doubling aggregate bandwidth ($1\text{ Gbps}$ in + $1\text{ Gbps}$ out simultaneously!).
- **Why Half-Duplex still exists in wireless & walkie-talkies:** On a shared radio frequency band (like classic Wi-Fi or emergency walkie-talkies), a device's own local transmitter is millions of times louder than a distant incoming radio signal — drowning out its own receiver on the same frequency — so stations gracefully take turns!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Draw the tiny 2-line **Half-Duplex vs. Full-Duplex arrow diagram** (alternating $t_1 / t_2$ arrows vs. simultaneous top/bottom arrows).
2. Present a crisp **6-row comparison table** covering: Direction & Timing, Channel Usage, Collisions, Performance/Throughput, Hardware Cost, and Concrete Examples (**Walkie-Talkie / Hub** vs. **Telephone / Switched Ethernet**).
3. Briefly note **Simplex** (one-way only, like FM radio/keyboard) in one sentence for relative performance ranking: `Full-Duplex > Half-Duplex > Simplex`.

### High-Yield Exam Traps
- **Trap 1 — Calling Half-Duplex "one-way" (confusing it with Simplex):** **Simplex** is strictly one-way (A $\to$ B only); **Half-Duplex** IS two-way — just **not simultaneously**!
- **Trap 2 — Giving "TV broadcast" as a Half-Duplex example:** TV and FM radio are **Simplex** (one-way only). Always use **Walkie-Talkie** or **legacy Ethernet Hub** for Half-Duplex, and **Telephone** or **Switched Ethernet** for Full-Duplex!
