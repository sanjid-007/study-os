---
id: sj-officer-it-2023-q8
title: Routing, Types of Routing, Benefits of Ad Hoc Routing & Shortest Path Algorithm (OSPF / Dijkstra)
track: ict
trackLabel: ICT & Computer
subject: networking
subjectLabel: Computer Networks
topic: IP Routing, Ad Hoc Networks (MANET) & Shortest Path Protocols
category: previous-year
itemType: written
difficulty: medium
examSlug: sonali-janata-bank-officer-it-2023
examInstitute: "Sonali & Janata Bank"
examPost: "Officer (IT)"
examYear: 2023
examDate: "2023-10-14"
examAuthority: "MIST"
questionOrder: 8
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: "1. Routing is the Layer 3 process of choosing the best path for data packets across interconnected networks using routing tables and metrics (cost, hop count, bandwidth, delay).\n2. Three main routing types: Static Routing (manually configured), Default Routing (0.0.0.0/0 fallback gateway), and Dynamic Routing (automatic updates via protocols like RIP, OSPF, BGP).\n3. Ad hoc routing lets mobile devices form self-healing peer-to-peer networks without pre-built towers/routers (ideal for disasters/military); the Shortest Path algorithm used is Dijkstra's Shortest Path First (SPF) algorithm inside OSPF (and IS-IS)."
memoryHook: "Static = printed paper map; Default = 'ask the main highway'; Dynamic = live Google Maps; Ad Hoc = rescue walkers relaying walkie-talkie hops; Shortest Path = Dijkstra + OSPF!"
tags:
  - routing
  - static-routing
  - dynamic-routing
  - ad-hoc-routing
  - ospf
  - dijkstra
  - networking
  - sonali-janata-bank
  - written
---

## Problem Statement

1. What is **Routing**?
2. Explain **different types of Routing**.
3. Why is it beneficial to use **Ad hoc routing**?
4. Which **routing algorithm / protocol** is used in the **shortest path algorithm**?

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine you run a parcel courier network delivering letters from Dhaka to dozens of towns across the country. Every highway junction has a **traffic guide** who decides which road each letter should take next so it arrives fast and safely. That decision process is **path-finding**!

**Part A: Three Styles of Road Instructions (Static, Default, Dynamic)**
1. **Printed Permanent Signboard (Static):** A manager paints a fixed metal sign at every crossroads: *"To Sylhet -> always turn Left."* It costs zero thinking power and nobody can trick it — **but** if a flood washes away the Left bridge, the sign stubbornly keeps sending trucks straight into the mud until a human drives out to repaint it!
2. **The "All Other Cities" Catch-All Arrow (Default):** A tiny village only has **one** paved road leading out to the national highway. Instead of painting 500 city names on a signpost, they hang one simple sign: *"Any city not listed here -> take the Main Highway!"*
3. **Live Traffic GPS Network (Dynamic):** Every junction guide chats continuously with neighboring guides! The instant a bridge collapses or traffic jams up, all guides recalculate the fastest new detour automatically within seconds!

**Part B: Rescue Teams After a Cyclone (Ad Hoc Routing)**
Now imagine a terrible cyclone knocks down every mobile tower and road station in a coastal district. Rescue workers arrive with handheld radios. There is **no central tower**! So the rescue workers become **both walkers AND relay stations**: Worker A hands a message to Worker B, who relays it to Worker C, who reaches the medical boat! If Worker B walks away or loses battery, the team automatically routes around through Worker D — zero towers needed, set up in seconds, self-healing on the move!

**Part C: Picking the Cheapest Road on the Map (Shortest Path First)**
When every junction guide shares a full map of all roads and road speeds, how do they mathematically find the **single quickest route** from Dhaka to every other town? They use a famous step-by-step map rule (**Dijkstra's shortest-path method**) that always locks in the closest unvisited town next until the entire fastest-route tree is complete!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| **Junction guide choosing the best next road** | **Routing (Layer 3 / Network Layer)** -- Selecting optimal paths for IP packets using a **Routing Table** and path metrics. |
| **Permanent hand-painted road sign** | **Static Routing (Non-Adaptive)** -- Routes manually configured by a network administrator; low overhead, no auto-failover. |
| **"Any unlisted city -> Main Highway"** | **Default Routing (`0.0.0.0/0`)** -- Gateway of last resort for stub networks sending unknown traffic to an ISP/upstream router. |
| **Junction guides chatting live to avoid floods** | **Dynamic Routing (Adaptive)** -- Routers automatically discover and update optimal paths via protocols (RIP, OSPF, EIGRP, BGP). |
| **Cyclone rescue radios relaying hops with no tower** | **Ad Hoc Routing (MANET / VANET)** -- Infrastructure-less, mobile, self-healing peer-to-peer multi-hop wireless routing (e.g., AODV, DSR). |
| **Map rule locking in the lowest-cost route everywhere** | **Dijkstra's Shortest Path First (SPF) Algorithm** -- Core graph algorithm powering **OSPF (Open Shortest Path First)** and IS-IS. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Part 1: What Is Routing?

**Routing** is the OSI Layer 3 (Network Layer) process of selecting the optimal path across one or more interconnected networks to deliver IP packets from a source host to a destination host. A **router** builds and consults a **routing table** using **metrics** such as hop count, link bandwidth (cost), delay, load, and reliability.

### Part 2: Types of Routing

1. **Static Routing (Non-Adaptive Routing):**
   - Routes are manually entered into each router's table by a network administrator.
   - *Pros:* Zero routing-protocol bandwidth overhead, minimal CPU usage, predictable and secure.
   - *Cons:* Does not automatically adapt to link failures; tedious to maintain in large networks.
   - *Use case:* Small branch offices or fixed point-to-point links.

2. **Default Routing:**
   - A special static route (`0.0.0.0/0` in IPv4, `::/0` in IPv6) acting as the **"Gateway of Last Resort"** whenever no more specific match exists in the routing table.
   - *Use case:* Stub networks (e.g., an office router forwarding all non-local Internet traffic to its single ISP gateway).

3. **Dynamic Routing (Adaptive Routing):**
   - Routers automatically exchange topology and reachability information using **routing protocols**, recalculating optimal routes whenever links go up or down.
   - Major dynamic families:
     - **Distance-Vector** (e.g., **RIP** — uses Bellman-Ford algorithm & hop count)
     - **Link-State** (e.g., **OSPF**, **IS-IS** — uses **Dijkstra's SPF algorithm** & link cost/bandwidth)
     - **Path-Vector** (e.g., **BGP** — inter-autonomous-system routing across the global Internet)

### Part 3: Benefits of Ad Hoc Routing

In a **Mobile Ad Hoc Network (MANET)** (or Vehicular Ad Hoc Network — VANET), every wireless device acts simultaneously as both a host and a router, relaying packets hop-by-hop without fixed routers or cell towers.

Key benefits:
1. **Infrastructure-Less Operation:** Works immediately where fixed towers, switches, or cables do not exist or have been destroyed.
2. **Rapid Deployment:** Ideal for disaster relief, search-and-rescue operations, battlefields, and remote expeditions.
3. **High Mobility Support:** Dynamically updates paths as nodes move (e.g., connected vehicles or drones).
4. **Self-Healing Resilience:** If one relay node fails or moves out of range, traffic automatically reroutes via neighboring nodes.
5. **Cost-Effective:** Eliminates expensive base-station and cabling infrastructure for temporary or remote setups.
6. **Direct Peer-to-Peer Communication & Scalability:** Lowers local latency between nearby nodes and grows organically as new devices join.

### Part 4: Shortest Path Algorithm & Protocol

- **Core Graph Algorithm:** **Dijkstra's Shortest Path First (SPF) Algorithm** — computes the minimum-cost path from a source router to every other router in a weighted network graph (where weights are non-negative link costs, typically inversely proportional to bandwidth: $\text{Cost} = \frac{\text{Reference Bandwidth}}{\text{Interface Bandwidth}}$).
- **Routing Protocol Using It:** **OSPF (Open Shortest Path First)** (and **IS-IS**) is a **Link-State Interior Gateway Protocol (IGP)** that floods Link-State Advertisements (LSAs) so every router builds an identical Link-State Database (LSDB) map and runs **Dijkstra's SPF algorithm** independently to populate its routing table!

```text
  OSPF Link-State Workflow:
  1. Discover Neighbors (Hello) -> 2. Flood LSAs -> 3. Build Identical Map (LSDB)
                                                             |
                                                             v
                                      4. Run Dijkstra's SPF Algorithm -> 5. Install Best Routes!
```

### Why This Works & Why Not

- **Why OSPF (Dijkstra SPF) beats RIP (Hop Count) in modern enterprise banks:** Suppose Path A has 1 slow 10 Mbps hop and Path B has 2 blazing-fast 10 Gbps hops. RIP blindly picks the slow 1-hop link because it counts hops only; **OSPF** calculates link cost from bandwidth and picks the far faster 10 Gbps path!
- **Why NOT use Ad Hoc routing for a permanent bank headquarters LAN?** Wireless multi-hop relays suffer from battery drain, lower throughput, radio interference, and harder security/access control compared to structured wired fiber/Ethernet switches and routers.

## 4. Written Exam Blueprint & Common Traps

### High-Scoring Written Exam Structure
1. **Routing Definition (1.5 marks):** Layer 3 optimal path selection using routing tables and metrics (hop count, bandwidth, delay, cost).
2. **Types of Routing (3.5 marks):** Define **Static**, **Default (`0.0.0.0/0`)**, and **Dynamic** routing (mentioning Distance-Vector like RIP and Link-State like OSPF).
3. **Benefits of Ad Hoc Routing (3 marks):** 5–6 sharp bullets (infrastructure-less, rapid deployment in disasters/military, mobility, self-healing resilience, cost-effective, peer-to-peer scalability).
4. **Shortest Path Algorithm (2 marks):** Explicitly name **BOTH** **Dijkstra's Shortest Path First (SPF) algorithm** AND **OSPF (Open Shortest Path First)** as the Link-State IGP that implements it!

### Common Exam Traps
- **Trap 1:** Naming *only* "OSPF" without mentioning **Dijkstra's algorithm** (or vice versa) — writing *"OSPF (Open Shortest Path First), a Link-State IGP powered by Dijkstra's Shortest Path First (SPF) algorithm"* guarantees full marks under every marking rubric!
- **Trap 2:** Confusing **OSPF** (Link-State -> Dijkstra) with **RIP** (Distance-Vector -> Bellman-Ford).
- **Trap 3:** Forgetting **Default Routing** alongside Static and Dynamic routing.
