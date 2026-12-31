---
id: sj-officer-it-2023-q7
title: Difference Among Switch, Bridge, and Router
track: ict
trackLabel: ICT & Computer
subject: networking
subjectLabel: Computer Networks
topic: Network Connecting Devices (L2 vs L3, Collision & Broadcast Domains)
category: previous-year
itemType: written
difficulty: medium
examSlug: sonali-janata-bank-officer-it-2023
examInstitute: "Sonali & Janata Bank"
examPost: "Officer (IT)"
examYear: 2023
examDate: "2023-10-14"
examAuthority: "MIST"
questionOrder: 7
version: 1
hasErrata: false
inMistakeVault: true
quickSummary: "1. Bridges and Switches both work at OSI Layer 2 (Data Link) forwarding frames using MAC addresses inside one LAN; a Switch is essentially a fast, multi-port hardware (ASIC) Bridge.\n2. Routers work at OSI Layer 3 (Network), connecting DIFFERENT networks/subnets using IP addresses and routing tables (plus NAT and ACLs).\n3. Critical exam rule: Switches and Bridges break COLLISION domains (1 per port), but they STILL flood Layer 2 broadcasts -- ONLY a Router (or VLAN boundary) breaks BROADCAST domains!"
memoryHook: "Bridge = 2-door hallway divider (MAC); Switch = smart 48-door office intercom (MAC); Router = city post-office sorting hub connecting different zip codes (IP) and stopping local shouts!"
tags:
  - switch
  - bridge
  - router
  - osi-layers
  - collision-domain
  - broadcast-domain
  - networking
  - sonali-janata-bank
  - written
---

## Problem Statement

Differentiate among **Switch**, **Bridge**, and **Router**.

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine a large university campus with two buildings — the **Science Building** and the **Arts Building** — each packed with students passing paper notes.

1. **The Two-Door Hallway Divider (Bridge):**
   Originally, one huge noisy hall held 100 Science students. Every time someone spoke, everybody heard it and people talked over each other! So the school puts up a **two-door wall** dividing the hall into Left Wing and Right Wing, with a smart **doorkeeper** sitting in the doorway holding a clipboard of who sits on which side.
   - If Ali (Left Wing) passes a note to Bina (Left Wing), the doorkeeper keeps it on the Left Wing — stopping noise from spilling over!
   - If Ali passes a note to Choton (Right Wing), the doorkeeper lets it cross to the Right Wing.
   - **Notice:** If someone yells *"FIRE DRILL — EVERYONE LISTEN!"*, the doorkeeper STILL passes that megaphone shout to BOTH wings because both wings are still inside the same Science Building!

2. **The Multi-Door Smart Office Receptionist (Switch):**
   Now upgrade that 2-door doorkeeper into a super-fast **48-door reception desk** where **every single student gets their own private door**! The receptionist memorizes every student's personal name-tag and door number in a lightning-fast lookup board. Now Ali (Door 1) can talk privately to Bina (Door 2) at the exact same instant that Choton (Door 3) talks privately to Dina (Door 4) with **zero collisions**!
   - Yet again, if someone yells a **building-wide announcement** (*"Who owns the red umbrella?"*), the receptionist STILL echoes that announcement out through **all 47 other doors** inside the same building!

3. **The City Post-Office Gateway Between Buildings (Router):**
   Now Ali in the **Science Building** wants to send a letter to Zoya in the **Arts Building** across town — or to a friend in **London**! Name-tags alone aren't enough; the letter needs a **Building & City Address**. The **City Post-Office Gateway** stands at the front gate of each building, reads the City/Building address, consults its road map to pick the best highway across cities, **AND refuses to let indoor hallway megaphone shouts leak out onto the city highway**!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| **Two-door divider with clipboard of names** | **Network Bridge (Layer 2)** -- Connects 2 (or a few) LAN segments, filtering frames via software using a MAC table. |
| **Fast 48-door receptionist giving each PC a private door** | **Network Switch (Layer 2)** -- Multi-port hardware-accelerated (ASIC) bridge; each port is a separate **Collision Domain**. |
| **City post-office gateway reading Building/City address** | **Router (Layer 3)** -- Interconnects *different* networks/IP subnets using **IP addresses** and a **Routing Table**. |
| **Personal student name-tag** | **MAC Address (48-bit Physical Layer-2 Address)** -- Used by Bridges and Switches inside a LAN. |
| **Building + City mailing address** | **IP Address (Logical Layer-3 Address)** -- Used by Routers for inter-network path selection. |
| **Two students talking over each other** | **Collision Domain** -- Broken per port by Bridges, Switches, and Routers. |
| **Building-wide megaphone shout** | **Broadcast Domain** -- Passed through by Bridges & default Switches; **blocked/separated by Routers** (or VLANs). |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Visual Architecture Showing All Three Together

```text
  [LAN 1: 192.168.1.0/24]                         [LAN 2: 192.168.2.0/24]
  (Broadcast Domain A)                            (Broadcast Domain B)

  [PC1]---+                                       +---[PC4]
          +-> [ L2 SWITCH ] <===> [ L3 ROUTER ] <===> [ L2 BRIDGE ]
  [PC2]---+   (MAC Table)         (IP Routing     +---[PC5]
          |   Many Ports           Table + NAT)   |   (2-4 Ports)
  [PC3]---+                                       +---[PC6]
              ^ Breaks Collision Domains          ^ Breaks Collision Domains
                            ^ Breaks BOTH Collision & Broadcast Domains!
```

### Complete Three-Way Comparison Table

| Criterion | Bridge | Switch | Router |
|---|---|---|---|
| **OSI Layer** | **Layer 2** (Data Link Layer) | **Layer 2** (Data Link; L3 managed switches also exist) | **Layer 3** (Network Layer) |
| **Data Unit (PDU)** | **Frame** | **Frame** | **Packet** |
| **Address Used** | **MAC Address** (Physical) | **MAC Address** (Physical) | **IP Address** (Logical) |
| **Primary Role** | Connects 2 (or a few) segments of the *same* LAN | Connects many end devices inside a LAN at wire speed | Connects **different networks** (LAN-to-WAN / LAN-to-LAN) |
| **Port Count** | Very few (typically **2 to 4** ports) | Many (**8, 24, 48+** ports) | Few specialized WAN/LAN interfaces |
| **Forwarding Engine** | Historically **software-based** (slower) | **Hardware ASIC-based** (ultra-fast wire-speed) | CPU / TCAM routing table + longest-prefix match |
| **Collision Domains** | **1 per port** (separates segments) | **1 per port** (eliminates collisions in full-duplex) | **1 per interface** |
| **Broadcast Domains** | **Single broadcast domain** (forwards L2 broadcasts!) | **Single broadcast domain** by default (forwards L2 broadcasts unless **VLANs** are configured!) | **1 broadcast domain per interface** (blocks L2 broadcasts!) |
| **Extra Capabilities** | Basic MAC filtering | VLANs, Spanning Tree Protocol (STP), Port Security, PoE | Dynamic routing (OSPF/BGP), **NAT**, **ACLs/Firewalling**, DHCP |
| **Cost** | Low (largely superseded by Switches) | Moderate | Higher (enterprise routers) |

### Why This Works & Why Not

- **Why Switches replaced Bridges in modern LANs:** A Switch is literally a modern, high-port-count, hardware-ASIC evolution of a Bridge — delivering full-duplex wire-speed switching per port at affordable prices.
- **Why you STILL need a Router even with a giant 48-port Switch:** A Layer 2 Switch **floods Layer 2 broadcast frames** (such as ARP `"Who has 192.168.1.5?"`) out of every port in the same VLAN! If you connected 50,000 computers on one flat switched network with no Router, broadcast storms would choke the entire network — and Switches cannot route packets between different IP networks across the Internet!

## 4. Written Exam Blueprint & Common Traps

### High-Scoring Written Exam Structure
1. **Quick Layer-by-Layer Opening (1.5 marks):** State immediately: Bridge & Switch = **Layer 2 (MAC, Frames)**; Router = **Layer 3 (IP, Packets)**.
2. **8-Row Comparison Table (6.5 marks):** Cover OSI Layer, PDU, Addressing, Port Count, Speed/Hardware (Software vs ASIC vs Routing Table), Collision Domains, Broadcast Domains, and Features/Examples.
3. **Mini Network Diagram + Key Takeaway (2 marks):** Show PCs connected to a Switch, connected through a Router to another network/Internet, explicitly labeling Collision vs Broadcast domains.

### Common Exam Traps
- **Trap 1 (THE #1 NETWORKING EXAM TRAP!):** Writing *"Switches block broadcast traffic."* **WRONG!** A standard Layer 2 Switch forwards **unicast** frames only to the destination port, **but it STILL floods broadcast frames (`FF:FF:FF:FF:FF:FF`) to ALL ports in the same VLAN!** Only a **Router** (or VLAN segmentation) stops Layer 2 broadcasts!
- **Trap 2:** Confusing a **Hub** (Layer 1 — repeats everything to all ports, 1 single collision domain) with a **Switch** (Layer 2 — learns MAC addresses, 1 collision domain per port).
- **Trap 3:** Forgetting **NAT (Network Address Translation)** and **inter-network routing** as hallmark features of a Router.
