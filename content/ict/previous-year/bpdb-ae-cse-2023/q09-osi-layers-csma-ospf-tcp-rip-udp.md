---
id: bpdb-2023-q9
title: OSI Model Layers of Network Protocols (CSMA, OSPF, TCP, RIP, UDP)
track: ict
trackLabel: ICT & Computer
subject: networking
subjectLabel: Computer Networks
topic: OSI Model & Protocol Layer Mapping
itemType: written
category: previous-year
examSlug: bpdb-ae-cse-2023
examInstitute: BPDB
examPost: Assistant Engineer (CSE)
examYear: 2023
examDate: "2023-02-24"
examAuthority: BUET
questionOrder: 9
hasErrata: false
inMistakeVault: true
quickSummary: "1. CSMA (Carrier-Sense Multiple Access) -> Data Link Layer (Layer 2, MAC sublayer) — controls who speaks on a shared physical wire/wireless channel.\n2. OSPF (Open Shortest Path First) & RIP (Routing Information Protocol) -> Network Layer (Layer 3) — dynamic routing protocols that build IP routing tables (note: RIP packets ride inside UDP port 520 even though RIP's functional role is Layer 3 routing!).\n3. TCP (Transmission Control Protocol) & UDP (User Datagram Protocol) -> Transport Layer (Layer 4) — handle process-to-process port delivery (reliable vs. connectionless)."
memoryHook: "Listen-before-speaking on the wire is Layer 2 (CSMA), finding highway routes across routers is Layer 3 (OSPF & RIP), and delivering parcels to the right apartment door/port is Layer 4 (TCP & UDP)!"
version: 1
tags:
  - osi-model
  - csma
  - ospf
  - rip
  - tcp
  - udp
  - networking
  - bpdb
  - buet
  - written
---

## Problem Statement

Fill up the following protocol table by specifying at which **layer of the OSI model** each protocol works:

| Protocol Name | Layer |
|---|---|
| Carrier-Sense Multiple Access (CSMA) | ? |
| Open Shortest Path First (OSPF) | ? |
| Transmission Control Protocol (TCP) | ? |
| Routing Information Protocol (RIP) | ? |
| User Datagram Protocol (UDP) | ? |

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Three Jobs in a National Postal System:** Imagine mailing a birthday gift from Dhaka to Rajshahi through three very different postal workers:
1. **The Single-Lane Bridge Guard (Layer 2 — Sharing One Wire):** Two delivery scooters share one narrow village bridge. Before riding onto the bridge, each driver listens carefully to make sure nobody else is currently crossing—that polite *"listen before you talk on the local link"* rule is **CSMA**.
2. **The Highway Route Planners (Layer 3 — Choosing City-to-City Paths):** Between big city sorting centers, map-makers constantly share road updates so every center knows the best highway route toward every city:
   - One planner builds a complete city-wide road map and computes shortest paths (**OSPF**).
   - A simpler planner just asks neighboring towns *"how many hops to Rajshahi?"* (**RIP**).
   Both do the exact same job: **choosing routes across the network**!
3. **The Apartment Building Delivery Clerks (Layer 4 — Reaching the Right App/Door):** Once the truck reaches the right street address, two different clerks bring packages to the exact apartment number (port):
   - One careful clerk knocks, checks signatures, and re-delivers anything dropped (**TCP**).
   - One super-fast courier tosses newspapers right onto the porch with zero signature delay (**UDP**).

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & OSI Layer |
|---|---|
| Polite listen-before-crossing on a shared local link | **CSMA** -> **Data Link Layer (Layer 2, MAC Sublayer)**. |
| Link-state map-maker finding shortest paths across routers | **OSPF** -> **Network Layer (Layer 3)** (runs directly over IP, protocol `89`). |
| Distance-vector hop-counting route planner | **RIP** -> **Network Layer (Layer 3)** functionally (routing control plane; encapsulated in UDP port `520`). |
| Careful signature-verified apartment delivery | **TCP** -> **Transport Layer (Layer 4)** — connection-oriented, reliable byte stream. |
| Fast no-signature porch delivery | **UDP** -> **Transport Layer (Layer 4)** — connectionless, low-overhead datagrams. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Completed Protocol-to-OSI Layer Table

| Protocol Name | OSI Layer | Primary Function & Key Detail |
|---|---|---|
| **Carrier-Sense Multiple Access (CSMA)** | **Data Link Layer (Layer 2)** | MAC-sublayer media access control protocol (`CSMA/CD` in classic Ethernet, `CSMA/CA` in Wi-Fi) governing shared-channel access. |
| **Open Shortest Path First (OSPF)** | **Network Layer (Layer 3)** | Link-state interior gateway routing protocol using Dijkstra's SPF algorithm; runs directly over IP (IP Protocol `89`). |
| **Transmission Control Protocol (TCP)** | **Transport Layer (Layer 4)** | Connection-oriented, reliable end-to-end transport with 3-way handshake, ACKs, flow control, and congestion control. |
| **Routing Information Protocol (RIP)** | **Network Layer (Layer 3)** | Distance-vector interior gateway routing protocol using Bellman-Ford (hop count max `15`); updates IP routing tables *(encapsulated inside UDP port `520`)*. |
| **User Datagram Protocol (UDP)** | **Transport Layer (Layer 4)** | Connectionless, lightweight end-to-end transport ideal for DNS, VoIP, video streaming, and SNMP. |

### Why This Works & Why Not

- **Why BOTH OSPF and RIP are answered as Network Layer (Layer 3) on exams (and the subtle RIP encapsulation nuance):**
  - Functionally, **every IP routing protocol** (`OSPF`, `RIP`, `BGP`, `IS-IS`) exists to populate the **Network Layer (Layer 3) routing table** so routers know how to forward IP packets.
  - At the packet-encapsulation level: **OSPF** rides directly inside IP (`IP Protocol 89`, strictly Layer 3), while **RIP** messages are carried inside **UDP port 520** (and BGP inside TCP port 179), which is why strict TCP/IP packet-encapsulation diagrams sometimes call RIP an Application-layer process serving Network-layer routing! In standard OSI-layer table exams like BPDB/BUET, writing **Network Layer (Layer 3)** for both OSPF and RIP—optionally noting *"encapsulated in UDP port 520"* in parentheses—earns full marks cleanly.
- **Why CSMA is Layer 2 (Data Link) and NOT Layer 1 (Physical):** Even though CSMA *senses* carrier voltage/energy on the physical medium, deciding **when to transmit frames, backoff timers, and collision handling** is the core responsibility of the **MAC (Medium Access Control) sublayer**, which is the lower half of **Layer 2 (Data Link Layer)**.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Redraw the clean 2-column table with exact layer names (and layer numbers in parentheses):
   - **CSMA** -> Data Link Layer (Layer 2)
   - **OSPF** -> Network Layer (Layer 3)
   - **TCP** -> Transport Layer (Layer 4)
   - **RIP** -> Network Layer (Layer 3)
   - **UDP** -> Transport Layer (Layer 4)
2. Double-check spelling (`Data Link Layer`, `Network Layer`, `Transport Layer`).

### High-Yield Exam Traps
1. **Putting CSMA in Physical Layer (Layer 1):** CSMA/CD and CSMA/CA belong to the **MAC sublayer of the Data Link Layer (Layer 2)**!
2. **Putting OSPF or RIP in Transport Layer (Layer 4):** Routing protocols build Layer 3 IP forwarding tables—they are **Network Layer (Layer 3)** protocols, NOT Transport Layer!
3. **Confusing UDP With Network Layer:** Both **TCP** and **UDP** live side-by-side at the **Transport Layer (Layer 4)**.
