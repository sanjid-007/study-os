---
id: cb-so-it-2024-q12
title: Network Devices Explained (Repeater, Hub, Bridge, Switch & Router)
track: ict
trackLabel: ICT & Computer
subject: networking
subjectLabel: Computer Networks
topic: OSI Layer Devices, Collision Domains & Broadcast Domains
itemType: written
category: previous-year
examSlug: combined-bank-so-it-2024
examInstitute: Combined Bank
examPost: Senior Officer (IT)
examYear: 2024
examDate: "2024-05-17"
examAuthority: BIBM
questionOrder: 12
hasErrata: false
inMistakeVault: true
quickSummary: "1. Layer 1 (Physical): Repeater regenerates weak signals on 2 ports; Hub is a multi-port repeater broadcasting every bit to all ports (1 shared collision domain + 1 broadcast domain).\n2. Layer 2 (Data Link): Bridge (2-4 ports, software) and Switch (many ports, fast ASIC hardware) inspect destination MAC addresses to forward frames only to the target port (each port = separate collision domain, still 1 broadcast domain unless VLANs are used).\n3. Layer 3 (Network): Router inspects IP addresses to connect DIFFERENT networks/subnets, breaks BOTH collision and broadcast domains, and picks the best path using a routing table."
memoryHook: "Repeater/Hub = megaphones (L1, dumb echo); Bridge/Switch = smart mail-room sorters reading MAC tags (L2, kills collisions); Router = city post-office GPS reading IP zip codes (L3, kills broadcasts and links networks)."
version: 1
tags:
  - networking
  - network-devices
  - osi-model
  - switch-vs-router
  - collision-domain
  - combined-bank
  - written
---

## Problem Statement

**Briefly describe the following network devices: Repeater, Hub, Bridge, Switch, and Router.**

## Story Analogy: From a Hallway Megaphone to a City Post Office

Imagine delivering messages across a large company campus:
1. **Repeater (Layer 1 -- Hallway Relay Shouter):** You shout across a 200-meter corridor, and your voice fades halfway. A person standing at 100 meters catches your fading words and **shouts them fresh and loud** down the next 100 meters -- without even understanding what the words mean!
2. **Hub (Layer 1 -- Multi-Corridor Megaphone):** Stands at a 4-way hallway intersection and **screams every incoming sentence down ALL other corridors at once**. Everyone hears everyone else's private talk, and if two people speak at once, their voices collide!
3. **Bridge (Layer 2 -- Two-Door Guard With a Name List):** Separates the East wing from the West wing. Keeps a clipboard of who sits in each wing (**MAC address table**). If Rahim talks to Karim in the same wing, the guard keeps the door closed so the other wing stays quiet!
4. **Switch (Layer 2 -- High-Speed Multi-Desk Mail Sorter):** Like a super-fast multi-port Bridge with a dedicated private lane to every single desk. Reads the exact **MAC address** on an envelope and shoots it **straight to that one recipient's port** -- zero collisions, full speed!
5. **Router (Layer 3 -- City Post Office with GPS Maps):** Connects **completely separate buildings/cities (different IP networks)**. Looks at the **IP address**, consults its street map (**Routing Table**), chooses the best highway to the destination network, and blocks noisy local broadcasts from spilling into other networks!

## Network Topology & OSI Layer Progression

```
  [PC A] ---- [Repeater] ---- [PC B]        <-- Layer 1: Signal regeneration only
  [PC C] \
  [PC D] --- [ Hub ] --- (Broadcasts to ALL ports; Half-Duplex; Collisions!)
  [PC E] /

  LAN Seg 1 --- [ Bridge ] --- LAN Seg 2    <-- Layer 2: Filters by MAC (2 segments)

  [PC 1] \                                      [LAN 1: 192.168.1.0/24]
  [PC 2] === [ Switch ] ============================= [ Router ] === (WAN / Internet)
  [PC 3] /    (L2: MAC Table,                    (L3: IP Routing Table,
               1 Collision Domain/port)           Breaks Broadcast Domains!)
```

## Detailed Description of Each Device

### 1. Repeater (OSI Layer 1 -- Physical Layer)
- **Role:** Regenerates (re-shapes and re-times) attenuated electrical or optical signals so data can travel beyond a cable's maximum distance limit (e.g., beyond 100 m on Ethernet UTP).
- **Intelligence:** None -- works strictly on raw bits/signals, performs **no filtering** and does not inspect MAC or IP addresses.
- **Note:** A repeater **regenerates** a clean digital copy of the bit stream rather than simply amplifying noise along with the signal. Both sides remain part of the **same collision domain and same broadcast domain**.

### 2. Hub (OSI Layer 1 -- Physical Layer)
- **Role:** A central multi-port connection point (essentially a **multi-port repeater**) used in legacy star-topology Ethernet LANs.
- **Behavior:** Whenever a signal arrives on one port, the hub blindly copies and transmits it out **all other ports** simultaneously.
- **Limitations:** Operates in **half-duplex**, shares total bandwidth across all connected devices, creates **one giant collision domain** (causing frequent CSMA/CD collisions), and offers zero privacy since every port sees all traffic. Largely obsolete today, replaced by switches.

### 3. Bridge (OSI Layer 2 -- Data Link Layer)
- **Role:** Connects two (or a few) LAN segments into a single logical network while intelligently **filtering traffic** between them.
- **Behavior:** Learns the **MAC (physical) addresses** of devices on each side in a filtering table. If both source and destination sit on the same segment, the bridge drops/blocks the frame from crossing; if the destination is on the other segment (or unknown/broadcast), it forwards the frame across.
- **Impact:** Splits a busy LAN into **separate collision domains** (reducing congestion), though all segments still share **one broadcast domain**. Usually software-based with few ports (2–4).

### 4. Switch (OSI Layer 2 -- Data Link Layer)
- **Role:** The modern workhorse of Ethernet LANs -- essentially a **high-speed, hardware-accelerated (ASIC) multi-port bridge**.
- **Behavior:** Builds a dynamic **MAC Address Table (CAM table)** mapping each device's MAC address to a specific switch port. Incoming frames are forwarded **exclusively to the destination port** (unicast), instead of flooding every port like a hub.
- **Advantages:** Supports **full-duplex** communication, gives **every single port its own dedicated collision domain** (virtually eliminating collisions!), and delivers dedicated wire-speed bandwidth per port. *(Note: Switches still flood Layer-2 broadcasts across all ports in the same VLAN; Layer-3/Managed Switches also add VLAN segmentation and routing.)*

### 5. Router (OSI Layer 3 -- Network Layer)
- **Role:** Connects **two or more distinct networks or subnets** (e.g., office LAN to ISP WAN, or Finance subnet to HR subnet) and forwards IP packets hop-by-hop toward their destination.
- **Behavior:** Strips the incoming Layer-2 frame header, reads the **destination IP address**, looks up the best next-hop path in its **Routing Table** (built statically or via protocols like OSPF/BGP), decrements the IP **TTL**, and re-encapsulates the packet in a fresh Layer-2 frame (updating the hop-by-hop source/destination MAC addresses while preserving the end-to-end IP addresses, unless NAT is applied).
- **Impact:** Breaks **BOTH collision domains AND broadcast domains**, provides gateway routing, supports firewalling/ACLs, and enables internetworking across heterogeneous link technologies (Ethernet to Fiber/WAN).

## Master Comparison Table (Exam Gold)

| Device | OSI Layer | Address Used | Forwarding Logic | Collision Domains | Broadcast Domains | Duplex / Speed |
|---|---|---|---|---|---|---|
| **Repeater** | Layer 1 (Physical) | None | Regenerates raw bits to other port | 1 shared | 1 shared | Shared |
| **Hub** | Layer 1 (Physical) | None | Floods raw signal to **all** other ports | 1 shared | 1 shared | Half-duplex (shared BW) |
| **Bridge** | Layer 2 (Data Link) | **MAC** | Filters/forwards between 2–4 LAN segments | 1 per port (segment) | 1 shared | Software-based |
| **Switch** | Layer 2 (Data Link) | **MAC** | Hardware ASIC forwards to **exact target port** | **1 per port** | 1 (unless VLANs) | **Full-duplex** (dedicated BW) |
| **Router** | Layer 3 (Network) | **IP** | Routes packets across **different networks** via Routing Table | **1 per interface** | **1 per interface** (blocks L2 broadcasts!) | Full-duplex, inter-network |

## Written Exam Angle (Full-Marks Structure)

1. Give a **crisp 3–4 line definition** of each of the 5 devices clearly mentioning its **OSI layer**, **addressing mechanism (none / MAC / IP)**, and **forwarding behavior**.
2. Draw the **5-row Master Comparison Table** highlighting **OSI Layer, Address Type, Collision Domain, and Broadcast Domain** -- examiners award instant full marks when they see accurate domain separation.

## Exam Tips & Common MCQ Traps

- **Collision vs. Broadcast Domain Counting (High-Frequency MCQ!):**
  - **Hub / Repeater:** `1` Collision Domain, `1` Broadcast Domain.
  - **16-port Switch:** `16` Collision Domains, `1` Broadcast Domain (by default without VLANs).
  - **Router with 4 active interfaces:** `4` Collision Domains, `4` Broadcast Domains (routers **never** forward standard Layer-2 broadcasts by default!).
- **What Changes at Every Router Hop?** Source/Destination **MAC addresses change** at every hop (re-encapsulated for the next physical link), while Source/Destination **IP addresses stay the same** end-to-end (assuming no NAT).
- **Repeater vs. Amplifier:** An analog **amplifier** boosts both the signal AND the noise; a digital **repeater** regenerates a fresh, noise-free bit pattern!
