---
id: rupali-ane-2023-q2
title: "Network Topology: Bus, Ring, Tree & Star Comparison and How Bus Topology Works"
track: ict
trackLabel: ICT & Computer
subject: networking
subjectLabel: Computer Networking
topic: Network Topologies
category: previous-year
itemType: written
difficulty: easy
examSlug: rupali-bank-ane-2023
examInstitute: "Rupali Bank PLC"
examPost: "Assistant Network Engineer"
examYear: 2023
examDate: "2023-11-04"
examAuthority: "MIST"
questionOrder: 2
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: "1. Network topology is the physical or logical layout showing how devices and cables are arranged to communicate.\n2. Bus uses one shared backbone cable with terminators; Ring passes data around a closed loop; Star connects every device to a central switch/hub; Tree stacks stars into a hierarchy.\n3. In Bus topology, a sender broadcasts on the shared wire, every tap reads the address, only the matching receiver accepts it, and end terminators absorb leftover signals to prevent bounce-back."
memoryHook: "Bus = one hallway clothesline with end-stoppers; Ring = circle pass-the-parcel; Star = bike wheel hub; Tree = company org chart of stars."
tags:
  - network-topology
  - bus-topology
  - ring-topology
  - star-topology
  - tree-topology
  - networking
  - rupali-bank
  - mist
  - written
---

## Problem Statement

What is **Network Topology**? Distinguish between **Bus**, **Ring**, **Tree**, and **Star** topology. Discuss how the **Bus topology** works.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Four Ways to Arrange Desks in an Office:** Suppose a small bank branch wants eight desks to pass paper notes to each other quickly. They try four different room layouts:
- **The Single Hallway Rope (Layout 1):** They stretch one long clothesline straight down the hallway and clip every desk to it with a short string. Anyone can hang a labeled note on the rope, and it slides past every desk. Both ends of the rope have thick cushions so notes stop cleanly instead of bouncing back. If the main rope snaps, the whole hallway stops working.
- **The Round Table Circle (Layout 2):** Everyone sits in a closed circle. Each desk only hands notes to the neighbor on its right until the note reaches the right person. It stays tidy with no two notes colliding, but if one chair breaks or leaves the circle, the passing chain stops.
- **The Central Reception Desk (Layout 3):** Every desk gets its own private wire straight to a smart receptionist in the middle of the room. If Desk 2 wants to reach Desk 7, the receptionist hands it directly over. If one desk's wire snaps, everyone else keeps working smoothly -- only if the receptionist goes down does the room halt.
- **The Department Building (Layout 4):** When the bank grows to three floors, each floor keeps its own small central reception desk, and all three reception desks connect up to the branch manager's main line. This creates a clean branch-by-branch tree structure.

**Scene 2 -- Watching the Hallway Rope in Action:** On the single hallway rope, Desk 1 wants to send a message to Desk 4. First, Desk 1 checks if the rope is free. Then it clips the message labeled "For Desk 4" onto the rope. The message travels in both directions down the rope. Desks 2, 3, and 5 peek at the label, see it is not for them, and ignore it. Desk 4 sees its name and copies the note. When the note hits either end of the rope, the end-cushion absorbs it cleanly so it never rebounds and ruins future notes.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Room layout of desks and strings | **Network Topology** (physical or logical arrangement of nodes and links). |
| Single hallway rope + short strings | **Bus Topology** (one shared backbone coaxial cable with drop lines and taps). |
| End cushions absorbing notes | **Terminators** (resistors at both ends of a bus cable that prevent signal reflection). |
| Round table passing notes clockwise | **Ring Topology** (closed loop with unidirectional/bidirectional token or frame passing). |
| Smart central receptionist | **Star Topology** (every host connects via dedicated cable to a central Switch or Hub). |
| Floors connected to branch manager | **Tree Topology** (hierarchical combination of Star clusters on a Bus/root backbone). |
| Checking if the rope is free before sending | **CSMA/CD** (Carrier Sense Multiple Access with Collision Detection on shared bus Ethernet). |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Definition of Network Topology
**Network topology** is the geometric or logical arrangement of devices (nodes such as computers, switches, and routers) and communication links (cables or wireless channels) in a computer network.
- **Physical topology:** Actual physical layout of cables and hardware.
- **Logical topology:** Path data signals follow as they travel across the network.

### ASCII Diagrams of the Four Topologies

```text
BUS TOPOLOGY                         STAR TOPOLOGY
[Term]==+====+====+====+==[Term]           [PC1]
        |    |    |    |                     |
       PC1  PC2  PC3  PC4            [PC4]-[Switch]-[PC2]
                                             |
RING TOPOLOGY                              [PC3]
      [PC1] ---> [PC2]
        ^          |                 TREE TOPOLOGY
        |          v                     [Root Switch]
      [PC4] <--- [PC3]                   /           \
                                    [Switch A]     [Switch B]
                                     /     \        /      \
                                   PC1     PC2    PC3      PC4
```

### Comparison: Bus vs. Ring vs. Tree vs. Star Topology

| Feature | Bus Topology | Ring Topology | Star Topology | Tree Topology |
|---|---|---|---|---|
| **Structure** | All nodes share one linear backbone cable | Nodes connected in a closed circular loop | All nodes connect directly to a central Switch/Hub | Hierarchical root-and-branch layout combining Star + Bus |
| **Central Device** | None (passive backbone + 2 terminators) | None (each node acts as a repeater) | Required (Switch or Hub) | Multiple switches/hubs arranged in levels |
| **Cable Cost** | Lowest (least cable length) | Moderate | Higher (dedicated cable per node) | High (backbone + multiple star drops) |
| **Single Node Failure** | Does not affect other nodes | Can break the entire ring (unless dual-ring/FDDI) | Isolated to that single node only | Isolated to that node (unless a parent switch fails) |
| **Backbone / Hub Failure** | Backbone break crashes entire network | Any cable break halts a single ring | Central switch failure crashes entire network | Root/branch failure disables its entire subtree |
| **Collision & Performance** | High collisions under heavy load (shared medium) | Minimal collisions (often token-passing) | Very high speed with Switches (no collisions per port) | Good scalability and segmented traffic per branch |
| **Troubleshooting & Expansion** | Hard to isolate faults; adding nodes disrupts bus | Difficult to reconfigure without breaking loop | Easiest to troubleshoot and add/remove devices | Easy to expand by adding new star branches |
| **Typical Use Case** | Legacy 10BASE2/10BASE5 LANs, small temp setups | Legacy Token Ring, FDDI, SONET fiber rings | Modern office/home Ethernet LANs | Campus, enterprise, and multi-floor networks |

### How Bus Topology Works (Step by Step)
1. **Shared Transmission Medium:** Every computer connects to a single central cable (the **backbone**, typically coaxial cable) via a **T-connector (tap)** and a short **drop line**.
2. **Carrier Sensing (Listening First):** Before transmitting, a sending device checks whether the shared cable is idle (using **CSMA/CD** in classic Ethernet).
3. **Broadcast Propagation:** Once free, the sender places its frame (containing source MAC, destination MAC, and data) onto the backbone. The electrical signal travels in **both directions** along the entire cable.
4. **Address Filtering at Every Node:** Every connected computer's Network Interface Card (NIC) receives the signal and inspects the destination address.
   - If the address **matches**, the node accepts and processes the frame.
   - If it **does not match**, the node silently discards the frame.
5. **Collision Handling:** Because the medium is shared, if two nodes transmit at the exact same instant, their electrical signals collide and corrupt the frame. Both detect the collision, send a jam signal, wait a random backoff time, and retry.
6. **Signal Absorption by Terminators:** Both physical ends of the backbone cable are capped with **50-ohm terminators**. When the electrical signal reaches either end, the terminator absorbs its energy so it does not reflect back down the wire and interfere with new transmissions.

### Why This Works & Why Not
- **Why Star replaced Bus in modern LANs:** Bus topology is cheap to wire, but one loose terminator or nicked backbone takes down every computer, and all devices share a single collision domain. Star topology with a Layer 2 switch gives every port its own dedicated full-duplex lane, eliminating collisions and isolating faults.
- **Why Tree is preferred for large campuses:** A single Star switch runs out of ports and cable-length limits (`100 m` for twisted pair). Tree topology links Star switches hierarchically across floors or buildings while keeping management clean.

## 4. Written Exam Blueprint & Common Traps

### Full-Mark Answer Structure
1. **2-line definition** of Network Topology (physical + logical).
2. **4 tiny labelled sketches** (Bus, Ring, Star, Tree) -- examiners award instant clarity marks for diagrams.
3. **5-6 row comparison table** covering structure, cable cost, fault tolerance, performance, and scalability.
4. **5 numbered steps for Bus topology** explicitly naming **backbone**, **drop line/tap**, **broadcast**, **CSMA/CD collision**, and **terminators**.

### Common Exam Traps
- **Forgetting terminators in Bus topology:** Without terminators at both ends, signals bounce back (signal reflection) and jam the entire bus.
- **Saying Ring has a central hub:** A pure Ring has no central controller; each node regenerates and passes the signal to the next node.
- **Mixing up Star with Hub vs. Switch:** In a Star with a *hub*, all ports still share one collision domain; in a modern Star with a *switch*, every port is its own collision domain.
