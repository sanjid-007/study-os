---
id: cb-so-it-2023-q5
title: Network Topology (Bus, Ring, Tree & Star) and Purpose of IEEE 802.11 Committee
track: ict
trackLabel: ICT & Computer
subject: networking
subjectLabel: Computer Networks
topic: Network Topologies & Wireless Standards (IEEE 802.11)
category: previous-year
itemType: written
difficulty: easy
examSlug: combined-bank-so-it-2023
examInstitute: "Combined Bank"
examPost: "Senior Officer (IT)"
examYear: 2023
examDate: "2023-10-13"
examAuthority: "MIST"
questionOrder: 5
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: "1. Network topology is the physical or logical layout of devices and links in a network.\n2. Bus shares one main backbone cable, Ring links nodes in a closed loop, Star connects every node to a central hub/switch (easiest to troubleshoot), and Tree links multiple Star groups in a hierarchy.\n3. The IEEE 802.11 committee develops and maintains Wireless LAN (Wi-Fi) standards defining physical and MAC layer rules for wireless communication."
memoryHook: "Bus = one hallway; Ring = circle pass-the-parcel; Star = central receptionist; Tree = company org chart; IEEE 802.11 = Wi-Fi rulebook."
tags:
  - network-topology
  - bus-topology
  - ring-topology
  - star-topology
  - tree-topology
  - ieee-802-11
  - wifi
  - networking
  - combined-bank
  - written
---

## Problem Statement

1. What is **Topology** in data communication?
2. What are the differences among **Bus, Ring, Tree, and Star topology**?
3. What is the **purpose of the IEEE 802.11 committee**?

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine four different schools designing how classrooms pass urgent paper notices to one another:

- **School 1 — The Single Long Hallway (Bus):**
  Every classroom door opens onto one long straight hallway with a wall at both ends so runners bounce back if not stopped. A messenger shouts the notice down the hallway; every room hears it, and only the room whose name is called picks it up. It uses very little hallway construction, **but** if two messengers shout at once they clash — and if the main hallway is blocked anywhere, the whole school stops!

- **School 2 — The Circle of Desks (Ring):**
  All classrooms sit in a big closed circle. Room 1 hands the note only to Room 2, Room 2 hands it to Room 3, and so on around the circle until it reaches the right room. Everyone gets an equal, orderly turn without shouting — **but** if even a single classroom locks its door (in a simple one-way circle), the chain breaks!

- **School 3 — The Central Reception Desk (Star):**
  Every classroom has its own private corridor leading straight to one **Central Receptionist** in the middle. Room 1 sends a note to Reception, and Reception hands it directly to Room 4. If Room 2's corridor floods, every other room keeps working happily! The only big worry: if the Central Receptionist goes home sick, no one can talk to anyone else.

- **School 4 — The Multi-Building Campus Chart (Tree):**
  A huge university links several "Central Reception Desk" buildings together onto one main campus avenue, like branches growing from a tree trunk. It scales smoothly to hundreds of rooms across departments, **but** if the main trunk breaks, whole branches lose touch with each other.

**And What About the Wireless Rulebook (IEEE 802.11)?**
Now imagine students throw away paper corridors and want to send notes **through the air using walkie-talkies** made by dozens of different brands (Apple, Samsung, Dell, TP-Link). Without a shared rulebook, a Dell walkie-talkie could never understand a Samsung one! So an international group of engineers writes one universal **wireless rulebook** — deciding which radio channels to use, how fast to talk, how to avoid talking over each other, and how to lock messages against eavesdroppers. Because every brand follows that rulebook, any laptop connects smoothly to any router anywhere in the world!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| **Map of how classrooms & corridors connect** | **Network Topology** -- Physical (actual cable layout) and logical (how data flows) arrangement of nodes and links. |
| **Single long hallway with end walls** | **Bus Topology (+ Terminators)** -- One shared backbone cable with terminators at both ends to absorb signal reflections. |
| **Closed circle passing notes one by one** | **Ring Topology** -- Each node connects to exactly two neighbors in a closed loop; data travels unidirectionally (or bidirectionally in dual-ring). |
| **Private corridors to a Central Receptionist** | **Star Topology** -- Every device has a dedicated link to a central **Switch or Hub**. |
| **Multiple reception-desk buildings on a main trunk** | **Tree (Hierarchical) Topology** -- Hybrid layout combining Star groups connected along a hierarchical Bus/backbone. |
| **International wireless walkie-talkie rulebook** | **IEEE 802.11 Committee (Wi-Fi Standards)** -- Working group under IEEE 802 defining PHY and MAC standards for Wireless LANs (WLANs). |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Part 1: What Is Topology in Data Communication?

**Network Topology** is the geometric arrangement of devices (nodes) and transmission links in a communication network. It has two perspectives:
- **Physical Topology:** How cables, switches, and devices are physically wired together.
- **Logical Topology:** The path signals actually travel from one node to another (e.g., an Ethernet network wired physically as a Star can behave logically like a Bus if using an old Hub).

### Part 2: Visual Diagrams & Comparison of Bus, Ring, Star, and Tree Topologies

```text
  BUS TOPOLOGY                    RING TOPOLOGY
  |==[PC1]==[PC2]==[PC3]==|         [PC1] --- [PC2]
  (T)     Backbone      (T)           |         |
                                    [PC4] --- [PC3]

  STAR TOPOLOGY                   TREE TOPOLOGY
          [PC1]                         [Root Switch]
            |                            /         \
  [PC2]--[Switch]--[PC3]            [Switch A]   [Switch B]
            |                        /    \       /    \
          [PC4]                   [PC1]  [PC2] [PC3]  [PC4]
```

| Criterion | Bus Topology | Ring Topology | Star Topology | Tree Topology |
|---|---|---|---|---|
| **Structure** | Single shared backbone cable with drop lines & terminators | Closed loop; each node connects to 2 neighbors | Every node connects point-to-point to a central Switch/Hub | Hierarchical combination of Star sub-networks on a backbone |
| **Central Device** | None | None | **Required** (Switch or Hub) | **Required** (Root + branch Switches/Hubs) |
| **Cable Required** | Least cabling (cheapest) | Low to moderate | High (1 dedicated cable per node) | High (backbone + per-node cables) |
| **Single Node/Link Failure** | One node failure doesn't stop network; **backbone break downs entire network** | Single cable/node break downs a simple ring (unless dual-ring) | **Isolated** -- only the affected node goes offline | Isolated within a leaf; **backbone/root failure splits branches** |
| **Single Point of Failure** | Main backbone cable | Any link/node in single ring | Central Switch / Hub | Root Switch / main backbone |
| **Performance Under Heavy Load** | Degrades sharply due to collisions | Predictable/equal access (token passing) | **High** (with a Switch, each port is a separate collision domain) | High and scalable across large campuses/enterprises |
| **Troubleshooting & Expansion** | Hard to pinpoint cable breaks; hard to expand | Moderate; adding a node briefly disrupts the ring | **Easiest** to diagnose, add, or remove nodes | Easy to expand branch by branch; needs careful hierarchy design |
| **Typical Use Case** | Legacy coaxial Ethernet (10BASE2) | Legacy Token Ring, FDDI, SONET fiber rings | Modern home & office Ethernet LANs | University campuses, corporate WAN/LAN backbones |

### Part 3: Purpose of the IEEE 802.11 Committee

**IEEE 802.11** is a working group under the **IEEE 802 LAN/MAN Standards Committee** responsible for creating and maintaining the global standards for **Wireless Local Area Networks (WLANs)** — commercially branded as **Wi-Fi**.

Key purposes of the IEEE 802.11 committee:
1. **Standardize PHY & MAC Layers for Wireless:** Defines how wireless devices modulate radio signals (2.4 GHz, 5 GHz, and 6 GHz bands) and share the airwaves without colliding (using **CSMA/CA** — Carrier Sense Multiple Access with Collision Avoidance).
2. **Ensure Multi-Vendor Interoperability:** Guarantees that laptops, phones, and routers from completely different manufacturers communicate seamlessly.
3. **Evolve Speed & Efficiency:** Publishes successive generations — 802.11a/b/g, 802.11n (Wi-Fi 4), 802.11ac (Wi-Fi 5), 802.11ax (Wi-Fi 6/6E), and 802.11be (Wi-Fi 7).
4. **Define Wireless Security Standards:** Establishes robust authentication and encryption protocols (e.g., 802.11i -> WPA2 / WPA3) to protect data sent over open radio waves.

### Why This Works & Why Not

- **Why Star (and Tree for big offices) dominates modern LANs:** One broken desk cable never takes down an entire bank branch, and switches eliminate shared-wire collisions.
- **Why not Bus or Ring for modern office PCs?** A single loose connector in a Bus or simple Ring can disconnect the entire office, and diagnosing which exact meter of cable failed takes far longer than checking one blinking LED on a central Switch.

## 4. Written Exam Blueprint & Common Traps

### High-Scoring Written Exam Structure (10 Marks)
1. **Topology Definition (1.5 marks):** Define physical vs. logical topology in 2 crisp lines.
2. **ASCII Diagrams + 4-Way Comparison Table (6 marks):** Sketch Bus, Ring, Star, and Tree, then compare Structure, Central Device, Fault Tolerance, Cost/Cabling, Performance, and Expansion.
3. **Purpose of IEEE 802.11 Committee (2.5 marks):** State that it belongs to IEEE 802 LAN/MAN Standards Committee, governs WLAN / Wi-Fi PHY & MAC standards (CSMA/CA), guarantees interoperability, drives Wi-Fi speed generations (n/ac/ax/be), and standardizes wireless security (WPA2/WPA3).

### Common Exam Traps
- **Trap 1:** Confusing **IEEE 802.3** (Wired Ethernet) with **IEEE 802.11** (Wireless LAN / Wi-Fi) or **IEEE 802.15** (Bluetooth/WPAN).
- **Trap 2:** Forgetting **Terminators** at both ends of a Bus topology — without them, signals bounce back and corrupt the line.
- **Trap 3:** Claiming a Star topology has *no* single point of failure — if the central Switch fails, all connected nodes lose connectivity.
