---
id: mol-ame-2023-q5
title: Straight-Through vs. Cross-Over Ethernet Cables with Examples
track: ict
trackLabel: ICT & Computer
subject: networking
subjectLabel: Computer Networks
topic: Ethernet Cabling (T568A/T568B, Straight-Through & Cross-Over)
category: previous-year
itemType: written
difficulty: easy
examSlug: ministry-of-land-ame-2023
examInstitute: Ministry of Land
examPost: Assistant Maintenance Engineer
examYear: 2023
examAuthority: Ministry of Land
questionOrder: 5
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: |-
  A Straight-Through Ethernet cable wires both ends identically (T568B–T568B or T568A–T568A, Pin 1->1, 2->2, etc.) and connects DIFFERENT device types (PC to Switch, Router to Switch, Router to Hub).
  A Cross-Over cable swaps Transmit (TX) and Receive (RX) pairs between ends (T568A on one end, T568B on the other: Pins 1<->3 and 2<->6 for 100BASE-TX) and connects SIMILAR devices directly (PC to PC, Switch to Switch, Router to Router, PC to Router).
memoryHook: "Different devices (PC <-> Switch) = Straight-Through; Same devices (PC <-> PC, Switch <-> Switch) = Cross-Over (mouth-to-ear TX->RX crossing)!"
tags:
  - ethernet-cable
  - straight-through
  - crossover-cable
  - t568a-t568b
  - networking
---

## Problem Statement

Why do we use **Straight-Through** and **Cross-Over** cables in networking? Explain each with wiring standards and examples.

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine two people talking through two tin cans connected by strings — one string is the **Mouth (Talk)** wire and the other string is the **Ear (Listen)** wire:

- **Case 1 (Different Devices — Visitor Talking to a Switchboard):** A PC puts its Mouth on Pins 1–2 and its Ear on Pins 3–6. A Network Switch is ALREADY built opposite on purpose: it puts its **Ear** on Pins 1–2 and its **Mouth** on Pins 3–6! So running **straight parallel wires** (`1->1`, `2->2`, `3->3`, `6->6`) naturally connects the PC's Mouth right to the Switch's Ear!
- **Case 2 (Same Devices — Two PCs Talking Directly):** Now plug two PCs straight into each other! Both PCs have their **Mouth** on Pins 1–2 and their **Ear** on Pins 3–6. If you use a straight cable, Mouth talks into Mouth and Ear listens to Ear — total silence! You MUST **cross the wires** inside the cable (`1<->3`, `2<->6`) so PC 1's Mouth lands right on PC 2's Ear!

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
| --- | --- |
| Mouth wire / Ear wire | **Transmit (`TX+ / TX-`)** and **Receive (`RX+ / RX-`)** pairs |
| Straight wires (`1->1, 2->2, 3->3, 6->6`) for unlike devices | **Straight-Through Cable** (`T568B–T568B` or `T568A–T568A`) |
| Crossed wires (`1<->3, 2<->6`) for like devices | **Cross-Over Cable** (`T568A` on one end, `T568B` on the other) |
| Modern ports that auto-flip wires automatically | **Auto-MDIX** (Gigabit Ethernet standard) |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

| Feature | Straight-Through Cable | Cross-Over Cable |
| --- | --- | --- |
| **Wiring Standard** | Same on both ends (**T568B–T568B** or **T568A–T568A**) | Different on each end (**T568A on one end, T568B on the other**) |
| **Pin Mapping (10/100 Mbps)** | `1->1, 2->2, 3->3, 6->6` (direct 1-to-1) | **`1<->3`** and **`2<->6`** swapped (TX connects to RX; Gigabit crosses all 4 pairs) |
| **Device Rule** | Connects **DISSIMILAR (unlike)** devices | Connects **SIMILAR (like)** devices |
| **Classic Examples** | **PC <-> Switch**, **Router <-> Switch**, **PC <-> Hub** | **PC <-> PC**, **Switch <-> Switch**, **Router <-> Router**, **PC <-> Router*** |

*\*Why **PC <-> Router** uses a Cross-Over cable:* Both a PC NIC and a Router Ethernet port transmit on Pins `1–2` and receive on Pins `3–6` (both are MDI hosts at Layer 1), whereas Switches/Hubs are wired opposite (MDI-X)!

### Why This Works & Why Not
- **Modern Real-World Note (Auto-MDIX):** Nearly all modern Gigabit Ethernet switches and NICs include **Auto-MDIX**, which automatically senses TX/RX pins and adapts internally so a standard Straight-Through cable works almost everywhere today — yet exam questions still test the classic physical TX/RX rule!

## 4. Written Exam Blueprint & Common Traps

1. **Present the crisp comparison table** (Wiring `T568B–T568B` vs. `T568A–T568B`, Pins `1->1, 2->2` vs. `1<->3, 2<->6`, Unlike vs. Like devices, Examples).
2. **Classic Trap:** Putting **PC <-> Router** under Straight-Through — PCs and Routers transmit on the SAME pins (`1–2`), so they require a **Cross-Over** cable (absent Auto-MDIX)!
