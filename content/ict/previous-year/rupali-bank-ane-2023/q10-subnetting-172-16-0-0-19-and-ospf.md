---
id: rupali-ane-2023-q10
title: "Subnet, Subnet Mask, 172.16.0.0/19 Subnets & Hosts Calculation, and OSPF Function"
track: ict
trackLabel: ICT & Computer
subject: networking
subjectLabel: Computer Networking
topic: IPv4 Subnetting & OSPF Routing
category: previous-year
itemType: written
difficulty: hard
examSlug: rupali-bank-ane-2023
examInstitute: "Rupali Bank PLC"
examPost: "Assistant Network Engineer"
examYear: 2023
examDate: "2023-11-04"
examAuthority: "MIST"
questionOrder: 10
version: 1
hasErrata: false
inMistakeVault: true
quickSummary: "1. A Subnet is a smaller logical sub-network carved out of a larger IP network; a Subnet Mask is a 32-bit binary mask separating the Network ID (1s) from the Host ID (0s).\n2. For 172.16.0.0/19 (Class B default /16): borrowed subnet bits = 19 - 16 = 3 -> 2^3 = 8 subnets; host bits = 32 - 19 = 13 -> 2^13 - 2 = 8,190 usable hosts per subnet (mask 255.255.224.0).\n3. OSPF (Open Shortest Path First) is a classless link-state routing protocol using Dijkstra's shortest-path algorithm (metric = bandwidth-based cost) to find loop-free optimal routes with fast convergence."
memoryHook: "Class B starts at /16, so /19 borrows 3 fingers (2^3 = 8 rooms) and leaves 13 host bits (2^13 - 2 = 8,190 desks per room); OSPF is the live GPS map that picks the fastest highway automatically!"
tags:
  - subnetting
  - subnet-mask
  - cidr
  - ipv4-calculation
  - ospf
  - routing-protocols
  - networking
  - rupali-bank
  - mist
  - written
---

## Problem Statement

What do you mean by **Subnet** and **Subnet Mask**? The network address **`172.16.0.0/19`** provides **how many subnets and hosts**? What is the **function of OSPF**?

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Dividing a Huge Apartment Block Into Managed Wings:** Suppose Rupali Bank buys one gigantic building containing `65,536` empty offices all sharing one giant open floor. Putting all `65,536` workers in one single room creates total chaos -- every loudspeaker call disturbs everybody, and security is impossible. So the building manager splits the building into **8 neat, separate wings** (Accounts, Loans, IT, HR, etc.), giving each wing roughly `8,190` usable desks. To tell which wing and which desk any ID badge belongs to, every employee badge has a clear divider line: the left part names the **Wing**, and the right part names the **Desk** inside that wing.

**Scene 2 -- The Live Road-Map Navigator:** Across all those buildings and branches, dozens of connecting roads exist -- some wide fiber expressways, some narrow old lanes. Rather than guessing blindly or passing rumors from neighbor to neighbor, every branch router shares an exact live map of all its direct roads and their speeds with every other router. Using that complete map, each router calculates the shortest, fastest, loop-free path to every destination. If one highway gets blocked, every router updates its map and switches to the next fastest route within seconds!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Dividing one huge building into 8 separate wings | **Subnetting** (carving a large IP network into smaller logical **Subnets**). |
| Clear divider line on badge (Wing vs. Desk) | **Subnet Mask** (32-bit mask of consecutive `1`s for Network/Subnet and `0`s for Host). |
| `8` separate wings (`2^3 = 8`) | **Number of Subnets** created by borrowing `3` bits from the default `/16` Class B mask. |
| `8,190` usable desks per wing (`2^13 - 2`) | **Usable Hosts per Subnet** (excluding Network ID and Broadcast address). |
| Shared live map + fastest-path GPS calculator | **OSPF (Open Shortest Path First)** using Link-State Advertisements (LSAs) and **Dijkstra's SPF algorithm**. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Part 1: Subnet and Subnet Mask
- **Subnet (Subnetwork):** A smaller, logically segmented IP network created by dividing a larger IP network. Subnetting reduces broadcast traffic, improves routing efficiency, conserves IP addresses, and enhances security isolation.
- **Subnet Mask:** A **32-bit** binary number (written in dotted decimal, e.g., `255.255.224.0`, or CIDR prefix `/19`) paired with an IPv4 address. Continuous `1` bits identify the **Network + Subnet portion**, and continuous `0` bits identify the **Host portion**. Routers perform a bitwise `AND` between an IP address and its subnet mask to find the network address.

### Part 2: Complete Step-by-Step Calculation for `172.16.0.0/19`

1. **Identify the Class and Default Prefix:**
   - First octet is `172`, which falls in the **Class B** range (`128–191`).
   - Default Class B subnet mask is `/16` (`255.255.0.0`), meaning `16` default network bits and `16` original host bits.

2. **Convert `/19` to Binary and Dotted-Decimal Subnet Mask:**
   - Total `1` bits = `19`, remaining `0` bits = $32 - 19 = 13$:
     $$\underbrace{11111111}_{255}.\underbrace{11111111}_{255}.\underbrace{11100000}_{224}.\underbrace{00000000}_{0}$$
   - Dotted-decimal subnet mask: **`255.255.224.0`** (since $128 + 64 + 32 = 224$).

3. **Calculate Borrowed Subnet Bits and Number of Subnets:**
   - Borrowed subnet bits $s = 19 - 16 = \mathbf{3\text{ bits}}$.
   - Number of subnets:
     $$\text{Subnets} = 2^s = 2^3 = \mathbf{8\text{ subnets}}$$

4. **Calculate Host Bits and Usable Hosts per Subnet:**
   - Remaining host bits $h = 32 - 19 = \mathbf{13\text{ bits}}$.
   - Total IP addresses per subnet:
     $$2^{13} = 8{,}192$$
   - **Usable hosts per subnet** (subtract `1` for Network Address and `1` for Broadcast Address):
     $$\text{Usable Hosts per Subnet} = 2^{13} - 2 = 8{,}192 - 2 = \mathbf{8{,}190\text{ hosts}}$$
   - *(Total usable hosts across all 8 subnets combined = $8 \times 8{,}190 = 65{,}520$.)*

5. **Verification — Listing the Block Size & Subnets:**
   - Block size (increment in the 3rd octet) $= 256 - 224 = \mathbf{32}$.

| Subnet # | Network Address | First Usable Host | Last Usable Host | Broadcast Address |
|---:|---|---|---|---|
| 1 | `172.16.0.0/19` | `172.16.0.1` | `172.16.31.254` | `172.16.31.255` |
| 2 | `172.16.32.0/19` | `172.16.32.1` | `172.16.63.254` | `172.16.63.255` |
| 3 | `172.16.64.0/19` | `172.16.64.1` | `172.16.95.254` | `172.16.95.255` |
| ... | ... | ... | ... | ... |
| 8 | `172.16.224.0/19` | `172.16.224.1` | `172.16.255.254` | `172.16.255.255` |

### Part 3: Function of OSPF (Open Shortest Path First)
**OSPF** is an open-standard, **classless Link-State Interior Gateway Protocol (IGP)** used to dynamically route IP packets within an Autonomous System (enterprise or ISP network).
- **Core Functions:**
  1. **Neighbor Discovery & Topology Sharing:** Routers form adjacencies and flood **Link-State Advertisements (LSAs)** so every router in an area builds an identical **Link-State Database (LSDB)** map.
  2. **Shortest Path Computation:** Runs **Dijkstra's Shortest Path First (SPF)** algorithm using **Cost** (inversely proportional to link bandwidth: $\text{Cost} = \frac{\text{Reference Bandwidth}}{\text{Interface Bandwidth}}$) to select optimal, loop-free routes.
  3. **Fast Convergence & Triggered Updates:** Immediately recalculates alternate paths upon link failure instead of waiting for slow periodic timers.
  4. **Scalable Hierarchical Areas:** Supports Single-Area OSPF and Multi-Area OSPF (anchored around Backbone **Area 0**) to shrink routing tables and CPU load.
  5. **Classless & Protocol Versions:** Fully supports VLSM/CIDR, MD5/SHA authentication, Administrative Distance `110`, IP protocol `89`; **OSPFv2** routes IPv4 and **OSPFv3** routes IPv6.

### Why This Works & Why Not
- **Why we subtract 2 when counting usable hosts ($2^{13} - 2$):** In every subnet, the all-zeros host address (`172.16.0.0`) identifies the **subnet itself** (Network ID), and the all-ones host address (`172.16.31.255`) is the **directed broadcast address**. Neither can be assigned to a PC or router interface.
- **Why OSPF outperforms RIP in enterprise networks:** RIP uses hop count (max 15 hops, treats a slow 1 Mbps link the same as a 10 Gbps fiber link) and converges slowly; OSPF uses bandwidth-based cost, has no 15-hop limit, is loop-free by design, and converges rapidly.

## 4. Written Exam Blueprint & Common Traps

### Full-Mark Answer Structure
1. **Crisp definitions** of Subnet and Subnet Mask (2 lines each).
2. **Clean math block for `172.16.0.0/19`:** Default `/16`, new mask `255.255.224.0`, borrowed bits $= 3 \implies 2^3 = \mathbf{8}$ subnets, host bits $= 13 \implies 2^{13} - 2 = \mathbf{8{,}190}$ usable hosts/subnet (plus first 2 and last subnet ranges for bonus clarity).
3. **OSPF definition + 5 key features:** Link-state IGP, Dijkstra SPF, bandwidth-based cost, classless/VLSM, **Fast Convergence** (and Single-Area vs. Multi-Area, OSPFv2/v3).

### Common Exam Traps
- **Using Class C `/24` default for `172.16.0.0`:** Always check the first octet! `172` is in `128–191` (**Class B**, default `/16`).
- **Forgetting the `- 2` in usable hosts:** Writing `8,192` instead of **`8,190`** loses points unless you clearly distinguish total IPs (`8,192`) from usable hosts (`8,190`).
- **Writing "First Convergence" instead of "Fast Convergence":** OSPF's hallmark feature is **Fast Convergence**!
