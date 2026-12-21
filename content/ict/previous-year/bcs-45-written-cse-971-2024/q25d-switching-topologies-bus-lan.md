---
id: bcs45-cse-q25d
title: Circuit vs. Packet Switching, Network Topologies & Bus Topology Computer Lab LAN Design
track: ict
trackLabel: ICT & Computer
subject: networking
subjectLabel: Computer Networks
topic: Switching Techniques & LAN Topology Design
itemType: written
category: previous-year
examSlug: bcs-45-written-cse-971-2024
examInstitute: 45th BCS (BPSC)
examPost: Written Technical (CSE-971)
examYear: 2024
examDate: "2024-01-31"
examAuthority: BPSC
questionOrder: 31
hasErrata: false
inMistakeVault: true
quickSummary: "1. Circuit Switching reserves an exclusive end-to-end physical path before transfer (Setup -> Transfer -> Teardown, e.g., PSTN landlines) -- guaranteed order and steady delay, but wastes idle capacity.\n2. Packet Switching splits messages into numbered packets routed independently hop-by-hop via store-and-forward (high link utilization and fault tolerance; powers IP/Internet).\n3. Network Topology covers physical cable layout (Physical Topology) and actual signal path (Logical Topology). A true BUS Topology computer lab LAN connects all PCs, Server, Printer, and Gateway via drop lines and BNC T-connectors onto ONE coaxial backbone capped with 50-ohm Terminators at BOTH ends (NOT a central Hub!)."
memoryHook: "Circuit Switching books a private train track (empty whenever you pause for tea), Packet Switching mails numbered postcards around flooded roads, and a Bus Lab LAN taps every bench into one long main water pipe sealed with shock-absorbing stoppers at BOTH ends."
version: 2
tags:
  - networking
  - circuit-switching
  - packet-switching
  - network-topology
  - bus-topology
  - lan-design
  - bcs-45
  - bpsc
  - written
---

## Problem Statement

1. Discuss **circuit switching** and **packet switching** techniques with appropriate **diagrams**.
2. Define **topologies** in a network.
3. **Design a LAN** for setting up a computer lab using **BUS topology**.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Two Ways to Send a Ten-Page Story:** Imagine Rafiq in Dhaka sending a ten-page story to his cousin in Sylhet. Under the first method, he books a private, unbroken express track exclusively for himself before speaking, delivers his story smoothly in exact order, and releases the track when done. Yet whenever he pauses to sip tea, that reserved track sits wasted -- and if one bridge breaks, the session drops immediately. Under the second method, Rafiq writes the story onto ten numbered postcards ("1 of 10" to "10 of 10"). Each sorting office forwards every card along whichever road is clearest right then. Card 2 may arrive before Card 1, flooded roads are bypassed automatically, his cousin reassembles the numbered pages, and no road sits idle!

**Scene 2 -- Floorplans vs. Traffic Rules:** Meanwhile, Rafiq's college designs a workshop hall. The architect separates where physical walkways sit from the exact path supplies travel -- whether along one straight hall, spokes meeting a central roundabout, a closed loop, or direct paths joining every room to every other room.

**Scene 3 -- Plumbing a Single-Corridor Workshop:** Along one straight row of twenty student benches, the plumber runs a single main water pipe down the desk edge. Each bench, the instructor's station, the shared sink, and the street inlet tap in via short side tubes and T-shaped joints. Tight shock-absorbing stoppers seal **both** ends so water pressure never bounces back as destructive echoes. If the main pipe breaks -- or a stopper is missing -- every bench stops at once; whereas placing a central tank with radiating spokes would be a wheel-and-spoke layout, never a single-corridor pipe!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Reserving a private express track (book -> ride -> release) | **Circuit Switching** -- 3 phases: **Setup, Data Transfer, Teardown** (e.g., PSTN telephony) |
| Track sitting empty while Rafiq sips tea | **Wasted Idle Bandwidth** -- reserved channel cannot be shared during silence |
| Ten numbered postcards routed by sorting offices | **Packet Switching** -- packets with headers/sequence numbers + **Store-and-Forward Routers** |
| Sending cards around a flooded road automatically | **Dynamic Fault Tolerance** -- routers reroute packets around broken links |
| Actual floorplan vs. actual travel path | **Physical Topology** (cable/hardware layout) vs. **Logical Topology** (data-flow path) |
| Single straight main water pipe along the desk edge | **Coaxial Backbone Cable** (e.g., `10Base2` RG-58 Thinnet or `10Base5` Thicknet) |
| Short side tubes & T-shaped joints | **Drop Lines & BNC T-Connectors (Taps)** connecting each device's NIC to the backbone |
| Shock-absorbing stoppers screwed onto BOTH pipe ends | **50-ohm Terminators** absorbing end-of-line signals to prevent **signal reflection** |
| Single main pipe snapping halts every bench | **Single Point of Failure** & shared **Collision Domain** (`CSMA/CD`) in Bus LAN |
| Big central tank with radiating separate pipes | **Physical Star Topology** (Hub/Switch center) -- NOT a Physical Bus! |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Part A: Circuit Switching vs. Packet Switching

#### 1. Circuit Switching
- **Mechanism:** A **connection-oriented** switching method operating primarily at the **Physical Layer** in **three mandatory phases**:
  1. **Circuit Establishment (Setup):** Reserves a dedicated end-to-end physical path across intermediate switches before transmitting user data.
  2. **Data Transfer:** Continuous bit stream flows across the dedicated channel with fixed propagation delay and guaranteed in-order arrival.
  3. **Circuit Disconnection (Teardown):** Releases the reserved links once the session ends.
- **Classic Example:** Traditional Public Switched Telephone Network (PSTN).

```text
CIRCUIT SWITCHING (Dedicated End-to-End Path Reserved Before Transfer)

                 [Switch S2]
                /           \
[Sender A] ====[Switch S1]=====[Switch S3]=====[Receiver B]
                \           /
                 [Switch S4]

  ====> Dedicated physical channel reserved exclusively for A <-> B until teardown
```

#### 2. Packet Switching
- **Mechanism:** Breaks messages into finite chunks called **packets** (each carrying header fields: Source IP, Destination IP, Sequence Number). Intermediate routers perform **Store-and-Forward** switching: buffer the complete packet, inspect its destination header, consult the routing table, and forward it to the next hop.
- **Two Modes:**
  - **Datagram (Connectionless, e.g., IP/Internet):** Each packet is routed independently; packets may traverse different routes and arrive out of order for reassembly at the destination.
  - **Virtual Circuit (Connection-Oriented, e.g., MPLS, Frame Relay, ATM):** Establishes a logical path label (VCI) first so all packets follow the same path in order while still sharing physical link bandwidth statistically.

```text
PACKET SWITCHING (Independent Store-and-Forward Routing Over Shared Links)

                        Pkt 2 --> [ R2 ] --\
                       /                    \
[Sender A] --[P3][P2][P1]--> [ R1 ] -- Pkt 1 --> [ R4 ] --[P1][P2][P3]--> [Receiver B]
                       \                    /   (Reassembled in sequence)
                        Pkt 3 --> [ R3 ] --/
```

#### Comparison Table: Circuit Switching vs. Packet Switching

| Feature | Circuit Switching | Packet Switching |
|---|---|---|
| **Connection Model** | Strictly **Connection-Oriented** | **Connectionless** (Datagram) or Virtual Circuit |
| **Dedicated Path?** | **Yes** (reserved end-to-end before transfer) | **No** (shared dynamically among many flows) |
| **Bandwidth Utilization** | **Low** (idle silence wastes reserved capacity) | **High** (statistical multiplexing shares links efficiently) |
| **Forwarding Method** | Continuous real-time stream (no per-packet buffering) | **Store-and-Forward** at every intermediate router |
| **Ordering & Jitter** | Guaranteed in-order delivery; constant low jitter | Possible out-of-order arrival; variable queuing delay |
| **Fault Tolerance** | **Low** (one broken link drops the entire call) | **High** (routers dynamically reroute around link failures) |
| **OSI Layer & Examples** | Physical Layer -- legacy PSTN telephone lines | Network Layer -- Internet (IP), Ethernet LANs, VoIP |

### Part B: Network Topologies

**Network Topology** is the geometric arrangement and interconnection pattern of network nodes (hosts, servers, switches, routers) and communication links. It is examined from two viewpoints:
1. **Physical Topology:** The tangible physical layout of cables, connectors, and hardware devices.
2. **Logical Topology:** The logical pathway signals actually follow between nodes regardless of physical wiring (e.g., an Ethernet Hub wired physically as a Star acts *logically* as a shared Bus).

**Six Canonical Topologies:**
- **Bus:** Single shared linear backbone cable capped with terminators at both ends.
- **Star:** Every host connects via a dedicated point-to-point cable to a central Switch or Hub.
- **Ring:** Each node connects to exactly two neighbors forming a closed loop (token passing).
- **Mesh:** Direct links between pairs of nodes; a Full Mesh of $n$ nodes requires $\frac{n(n-1)}{2}$ links.
- **Tree (Hierarchical):** Multiple Star segments linked onto a hierarchical backbone.
- **Hybrid:** Combines two or more topologies (e.g., Star-Bus or Star-Ring).

### Part C: Computer Lab LAN Design Using BUS Topology

```text
+-----+   T-Conn   T-Conn   T-Conn   T-Conn   T-Conn   T-Conn   T-Conn   +-----+
|50ohm|=====+========+========+========+========+========+========+======|50ohm|
|TERM |     |        |        |        |        |        |        |      |TERM |
+-----+     | Drop   | Drop   | Drop   | Drop   | Drop   | Drop   |      +-----+
            | Line   | Line   | Line   | Line   | Line   | Line   |
            v        v        v        v        v        v        v
        +-------+ +-------+ +-------+ +-----+ +-----+ +-----+ +-------+
        | Lab   | | File/ | |Shared | |PC-1 | |PC-2 | | ... | |PC-20  |
        |Router/| | Auth  | |Laser  | |Stdnt| |Stdnt| |     | |Stdnt  |
        |Gateway| |Server | |Printer| +-----+ +-----+ +-----+ +-------+
        +-------+ +-------+ +-------+
            |
            v
      [ ISP / Internet ]
```

**Design Components & Specifications:**
1. **Backbone Cable:** One continuous **Coaxial Cable** (Thinnet `10Base2` RG-58 up to $185\text{ m}$ or Thicknet `10Base5` up to $500\text{ m}$) routed neatly along the lab benches.
2. **50-ohm Terminators (Mandatory at BOTH Ends):** Two matched $50\,\Omega$ resistive terminators capping the left and right ends of the backbone to absorb arriving electrical signals and prevent **signal reflection / echo interference**.
3. **Drop Lines & BNC T-Connectors:** Short tap cables joining each device's **NIC (Network Interface Card)** onto the coaxial trunk via **BNC T-connectors**.
4. **End Devices & Shared Resources:**
   - **Instructor PC & File/Auth Server:** Hosts lab software, user authentication, and assignment submissions.
   - **Shared Network Laser Printer:** Shared across all workstations on the bus.
   - **Student PCs (`PC-1` through `PC-20`):** Equipped with Ethernet NICs using **CSMA/CD** (half-duplex collision detection).
   - **Gateway Router:** Bridges the lab LAN to the campus network and Internet.
5. **Trade-Offs:**
   - *Advantages:* Minimal cabling cost, clean installation along straight lab tables, straightforward to attach an additional bench.
   - *Limitations:* **Single point of failure** (a single backbone break or loose terminator takes down the entire lab), **shared collision domain** (throughput degrades under heavy traffic), and hard fault isolation.

### Why This Works & Why Not

- **Why Packet Switching powers the modern Internet instead of Circuit Switching:** Computer data traffic (web browsing, emails, API calls) is **bursty** -- short spikes separated by long idle gaps. Reserving dedicated end-to-end circuits for millions of bursty users would waste over 90% of global link capacity; Packet Switching achieves high utilization via statistical multiplexing and survives router/link failures gracefully.
- **Why a Bus LAN fails without 50-ohm terminators:** An unterminated coaxial cable acts like an acoustic mirror: electrical voltage pulses bounce back from the open end, collide with incoming signals as standing waves, and make the bus unreadable.
- **Why modern computer labs replaced Physical Bus with Switched Star:** A central Layer-2 Switch gives every PC a dedicated full-duplex collision-free link, so one snapped student cable affects only that single workstation rather than halting the entire lab.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Writing Checklist
1. **Circuit vs. Packet Switching (4 marks):** Draw clean labeled diagrams for BOTH techniques, state the 3 circuit-switching phases (`Setup, Transfer, Teardown`), mention Datagram vs. Virtual Circuit in packet switching, and present a 6-to-7-row comparison table.
2. **Network Topologies (2 marks):** Define **Physical vs. Logical Topology** in 3 lines and briefly name the 6 standard topologies (note Full Mesh link formula $\frac{n(n-1)}{2}$).
3. **BUS Topology Lab Design (4 marks):** Draw the linear coaxial backbone diagram explicitly labeling **50-ohm Terminators at BOTH ends**, **Coaxial Backbone**, **Drop Lines**, **BNC T-Connectors**, **Server**, **Printer**, **Gateway Router**, and **Student PCs**, plus 2 pros and 2 cons.

### High-Yield Exam Traps
- **Trap 1 -- Drawing a Central Hub and Calling It a Bus:** A central Hub or Switch with separate cables radiating outward to PCs is a **Physical Star Topology**, NOT a Physical Bus (even though a Hub behaves *logically* as a bus). Always draw ONE straight backbone cable with terminators at both ends.
- **Trap 2 -- Forgetting Terminators (or Why They Exist):** Examiners look immediately for **50-ohm Terminators at BOTH ends** of a Bus diagram; their exact job is to **absorb signals and prevent signal reflection**.
- **Trap 3 -- Four Components of Packet Switching Delay:** End-to-end nodal delay equals **Processing Delay + Queuing Delay + Transmission Delay ($L/R$) + Propagation Delay ($d/s$)**. Variable **queuing delay** is the main source of jitter absent in dedicated Circuit Switching.
