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
quickSummary: "1. Circuit Switching reserves a dedicated physical end-to-end path before data flows (3 phases: Setup, Transfer, Teardown -- like traditional PSTN phone calls; zero jitter but wastes idle bandwidth).\n2. Packet Switching chops data into numbered packets routed independently hop-by-hop using store-and-forward (high link utilization & fault tolerance; powers the Internet).\n3. Network Topology defines physical cable layout (Physical Topology) and data-flow path (Logical Topology). A true BUS Topology Lab LAN connects all PCs/Server/Printer via drop lines & BNC T-connectors onto ONE single coaxial backbone cable capped with 50-ohm Terminators at BOTH ends (NOT a central Hub!)."
memoryHook: "Circuit Switching = private reserved telephone line (Setup -> Talk -> Hang up); Packet Switching = numbered postcards taking different postal routes; Bus LAN = one shared backbone highway with Terminators at BOTH ends (a central Hub makes it a STAR, not a Bus!)."
version: 1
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

## Part 1: Circuit Switching vs. Packet Switching

### Real-Life Story Analogy (Zero Prerequisites)

Suppose you want to send a **10-page handwritten story** from Dhaka to Sylhet:

- **Circuit Switching = Booking a Private Dedicated Phone Call:** Before speaking a single word, the telephone company reserves one continuous copper/circuit path exclusively for you (`Setup`). Even during 30 seconds of silence while you sip tea, **nobody else** can use that reserved line -- wasteful, yet zero voice jitter and guaranteed order. When finished, you hang up (`Teardown`).
- **Packet Switching = Mailing 10 Numbered Postcards:** You split the 10-page story onto 10 numbered postcards (`1/10`, `2/10`, ..., `10/10`) and drop them into the postal system. Each post office (**Router**) forwards each postcard along whichever road is currently least congested -- Card #2 might take an express highway and arrive before Card #1! At Sylhet, the receiver reads the sequence numbers and reassembles the story in exact order. No empty line is ever wasted!

### 1. Circuit Switching

- **How It Works:** A **connection-oriented** technique operating primarily at the **Physical Layer**. It runs in **three mandatory phases**:
  1. **Circuit Establishment (Setup):** Reserve a dedicated end-to-end path through intermediate switches before any user data is sent.
  2. **Data Transfer:** Continuous stream of bits flows across the reserved path at fixed delay (no per-packet routing decisions).
  3. **Circuit Disconnection (Teardown):** Release the reserved links once communication ends.
- **Example:** Traditional Public Switched Telephone Network (PSTN).

```text
CIRCUIT SWITCHING (Dedicated End-to-End Path Reserved Before Transfer)

                 [Switch S2]
                /           \
[Sender A] ====[Switch S1]=====[Switch S3]=====[Receiver B]
                \           /
                 [Switch S4]

  ====> Dedicated reserved physical channel (exclusive to A <-> B until teardown)
```

### 2. Packet Switching

- **How It Works:** Breaks messages into discrete chunks called **packets** (each carrying header metadata: Source IP, Destination IP, Sequence Number). Intermediate routers use **Store-and-Forward** switching: receive an entire packet, inspect its header, consult the routing table, and forward it toward the next hop.
- **Two Approaches:**
  - **Datagram (Connectionless, e.g., IP/Internet):** Every packet is routed independently; packets may follow different paths and arrive out of order.
  - **Virtual Circuit (Connection-Oriented, e.g., MPLS, Frame Relay, ATM):** A logical path identifier (VCI/label) is set up first so all packets follow the same route in order while still sharing link bandwidth statistically.

```text
PACKET SWITCHING (Independent Store-and-Forward Routing Over Shared Links)

                        Pkt 2 --> [ R2 ] --\
                       /                    \
[Sender A] --[P3][P2][P1]--> [ R1 ] -- Pkt 1 --> [ R4 ] --[P1][P2][P3]--> [Receiver B]
                       \                    /   (Reassembled in order)
                        Pkt 3 --> [ R3 ] --/
```

### Comparison Table: Circuit Switching vs. Packet Switching

| Feature | Circuit Switching | Packet Switching |
|---|---|---|
| **Connection Model** | Strictly **Connection-Oriented** | **Connectionless** (Datagram) or Virtual Circuit |
| **Dedicated Path?** | **Yes** (reserved end-to-end before transfer) | **No** (links shared dynamically among many users) |
| **Bandwidth Utilization** | **Low** (idle silence wastes reserved capacity) | **High** (statistical multiplexing shares links efficiently) |
| **Switching Method** | Real-time continuous bit stream (no store-and-forward) | **Store-and-Forward** at every router/switch |
| **Packet Ordering & Jitter** | Guaranteed in-order arrival; constant low jitter | Packets may arrive out of order; variable queuing delay |
| **Fault Tolerance** | **Low** (if one link breaks, entire call drops) | **High** (routers dynamically reroute packets around broken links) |
| **OSI Layer & Examples** | Physical Layer -- PSTN landline telephone network | Network Layer -- Internet (IP), Ethernet LANs, VoIP |

## Part 2: Network Topologies

### Real-Life Story Analogy

Think of **Network Topology** as the **floorplan of roads connecting classrooms on a campus**: *Physical Topology* is where the actual asphalt roads are paved, while *Logical Topology* is the one-way traffic rule cars follow on top of those roads.

### Formal Definition

**Network Topology** defines the **geometric arrangement and interconnection pattern** of nodes (computers, switches, servers) and communication links in a network. It has two perspectives:
1. **Physical Topology:** The actual physical layout of cables, devices, and hardware links.
2. **Logical Topology:** The logical pathway data signals actually travel from node to node regardless of physical wiring (e.g., an Ethernet Hub wired physically as a Star behaves *logically* as a shared Bus!).

**Six Primary Topologies:**
- **Bus:** Single shared backbone cable with terminators at both ends.
- **Star:** Every device connects via a dedicated link to a central Switch/Hub.
- **Ring:** Each node connects to exactly two neighbors forming a closed loop.
- **Mesh:** Every node connects directly to every other node (Full Mesh needs $\frac{n(n-1)}{2}$ links).
- **Tree (Hierarchical):** Multiple Star networks joined to a backbone hierarchy.
- **Hybrid:** Combines two or more topologies (e.g., Star-Bus or Star-Ring).

## Part 3: Designing a Computer Lab LAN Using BUS Topology

### Real-Life Story Analogy

Picture a **long university computer lab corridor** with a single heavy **main coax spine (Backbone)** bolted neatly along the desk edge. Each PC plugs into the spine using a short **T-shaped splitter**, and rubber **stoppers (Terminators)** cap both ends of the spine so electrical signals don't bounce back and scramble conversations.

### Complete Bus Topology Computer Lab LAN Schematic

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

### Required Hardware & Design Specifications

1. **Backbone Cable:** Single continuous **Coaxial Cable** (e.g., Thinnet `10Base2` RG-58 up to 185 m, or Thicknet `10Base5` up to 500 m) running across the lab benches.
2. **Terminators (MANDATORY -- Both Ends!):** Two **50-ohm Terminators** installed at the left and right endpoints of the backbone to **absorb reaching electrical signals** and prevent **signal reflection / echo interference**.
3. **Drop Lines & BNC T-Connectors (Taps):** Short drop cables connecting each NIC (Network Interface Card) to the main trunk via **BNC T-connectors**.
4. **Lab End Devices & Shared Infrastructure:**
   - **Instructor Workstation & File/Auth Server:** Stores lab software, user profiles, and exam submissions.
   - **Shared Network Printer:** Accessible to all student PCs over the shared bus.
   - **Student PCs (`PC-1` to `PC-20`):** Each equipped with a NIC supporting **CSMA/CD** (half-duplex collision detection).
   - **Gateway Router:** Connects the lab LAN to the campus network / Internet.
5. **Key Trade-Offs to Mention for Full Marks:**
   - *Advantages:* Very low cable cost, simple to install in a linear classroom layout, easy to add a new workstation.
   - *Limitations:* **Single Point of Failure** (one cut in the backbone or a missing terminator halts the entire lab), **shared collision domain** (performance drops as PCs increase), and difficult fault isolation.

## Written Exam Blueprint & High-Frequency MCQ Traps

- **Full-Marks Written Structure:** (1) Draw both **Circuit Switching** and **Packet Switching** diagrams + a crisp 6-row comparison table, (2) define **Physical vs. Logical Topology** in 3 lines, and (3) draw the **true Bus Topology lab diagram** explicitly labeling **Backbone Cable**, **Drop Lines**, **T-Connectors**, **50-ohm Terminators at BOTH ends**, Server, Printer, and Student PCs.
- **MCQ Trap 1 (Hub Diagram = STAR, NOT BUS!):** Never draw a central Hub/Switch with spokes radiating to PCs and call it a Physical Bus topology -- a central Hub with spokes is a **Physical Star** (even if a Hub acts as a *logical* bus). A true **Physical Bus** has ONE linear backbone cable with **Terminators at both ends**.
- **MCQ Trap 2 (Why Are Terminators Required on a Bus?):** To **absorb electrical signals at cable endpoints and prevent signal reflection** (which would collide with incoming frames and corrupt the entire bus).
- **MCQ Trap 3 (Packet Switching Delay Components):** Total end-to-end packet delay consists of 4 parts: **Transmission Delay** ($L/R$), **Propagation Delay** ($d/s$), **Queuing Delay**, and **Processing Delay** -- and store-and-forward routers introduce queuing delay that Circuit Switching avoids.
