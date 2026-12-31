---
id: bpsc-ap-ict-2023-q6b
title: Core Networking Definitions — Bandwidth, Latency, MAC Address, and IP Address
track: ict
trackLabel: ICT & Computer
subject: networking
subjectLabel: Computer Networks
topic: Fundamental Networking Metrics & Addressing
itemType: written
category: previous-year
difficulty: easy
examSlug: bpsc-ap-ict-2023
examInstitute: "BPSC (Multiple Ministry)"
examPost: "Assistant Programmer (ICT)"
examYear: 2023
examDate: "2023-07-19"
examAuthority: "BPSC"
questionOrder: 13
hasErrata: false
inMistakeVault: false
quickSummary: "1. Bandwidth is the maximum frequency range of a signal in Hz (f_max - f_min, analog) or the maximum data transmission capacity of a link in bps/Mbps/Gbps (digital).\n2. Latency is the total time from the first bit leaving the source until the complete message arrives at the destination: Latency = Propagation + Transmission + Queuing + Processing delay.\n3. MAC Address is a permanent 48-bit (6-byte hex) Layer-2 physical hardware ID burned into a NIC for local LAN delivery, while IP Address is a logical Layer-3 address (32-bit IPv4 / 128-bit IPv6) identifying a host globally for end-to-end routing."
memoryHook: "On a highway courier trip: Bandwidth is how many lanes wide the highway is, Latency is how long one parcel takes door-to-door, your car's permanent Chassis Number is its MAC Address, and your Home Street Address (which changes when you move cities!) is your IP Address!"
version: 1
tags:
  - bandwidth
  - latency
  - mac-address
  - ip-address
  - networking
  - bpsc-ap-ict
  - bpsc
  - written
---

## Problem Statement

Define the following terms:
**(i) Bandwidth**
**(ii) Latency**
**(iii) MAC Address**
**(iv) IP Address**

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 — Shipping Packages Along a National Highway:** Picture sending birthday parcels from Dhaka to Sylhet using a courier van. Four simple everyday measurements describe the entire delivery:
1. **Road Width (How Much Fits Per Second):** A 12-lane expressway can push thousands of vans past the tollgate every minute, whereas a 1-lane dirt path pushes only a few. That maximum carrying capacity is **Bandwidth**.
2. **Door-to-Door Travel Time (How Long One Parcel Waits):** From the exact moment the courier loads the first box onto the van until the entire parcel reaches your friend's hands — including sorting at the hub, waiting in traffic queues, loading onto the van, and driving down the road — that total wait time is **Latency**.
3. **Permanent Factory Chassis Number:** Every van has a unique serial number stamped permanently onto its metal engine frame at the factory; even if the van moves from Dhaka to Chattogram, that physical serial number stays attached to that exact hardware forever (**MAC Address**).
4. **Current Street Mailing Address:** Your friend's street address (`House 12, Zindabazar, Sylhet`) tells national mail hubs which city and neighborhood to route the parcel to — and if your friend moves to a different city next year, their mailing address changes smoothly (**IP Address**).

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
|---|---|
| Highway lane width (maximum vans per second) | **(i) Bandwidth** — analog frequency span ($\text{Hz}$) or digital bit capacity (`bps`, `Mbps`, `Gbps`). |
| Total door-to-door trip time (drive + load + traffic queue + sorting) | **(ii) Latency** = Propagation + Transmission + Queuing + Processing delay (measured in `ms`). |
| Permanent metal engine serial number stamped at the factory | **(iii) MAC Address** — 48-bit Layer-2 physical hardware identifier burned into a NIC. |
| Current city/neighborhood street mailing address | **(iv) IP Address** — logical Layer-3 network identifier (32-bit IPv4 / 128-bit IPv6) for global routing. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### (i) Bandwidth

- **Analog (Signal) Definition:** The **bandwidth** of a composite signal is the difference between the highest and lowest frequencies contained in that signal, measured in **Hertz ($\text{Hz}$)**:
  $$\text{Bandwidth} = f_{\max} - f_{\min}$$
  *(Example: If a composite signal carries frequencies from $1{,}000\text{ Hz}$ to $5{,}000\text{ Hz}$, its bandwidth is $5{,}000 - 1{,}000 = 4{,}000\text{ Hz}$.)*
- **Digital (Networking) Definition:** The **maximum bit-rate capacity** of a communication link — i.e., the highest number of bits that can pass across the link per second, measured in **bps, Kbps, Mbps, or Gbps**.

### (ii) Latency

- **Definition:** **Latency** (or delay) defines the **total time required for an entire message to arrive completely at the destination from the instant the very first bit leaves the source**, typically measured in **milliseconds ($\text{ms}$)**.
- **Four Fundamental Components of Latency:**
  $$\text{Latency} = \text{Propagation Time} + \text{Transmission Time} + \text{Queuing Time} + \text{Processing Delay}$$
  1. **Propagation Time:** Time for a single bit to travel across the physical medium ($\frac{\text{Distance}}{\text{Propagation Speed}}$).
  2. **Transmission Time:** Time to push all bits of the message onto the wire ($\frac{\text{Message Size}}{\text{Bandwidth}}$).
  3. **Queuing Time:** Time spent waiting inside router/switch buffers during network congestion.
  4. **Processing Delay:** Time routers take to inspect packet headers, verify checksums, and look up the next hop.

### (iii) MAC Address (Media Access Control Address)

- **Definition:** A **MAC Address** is a unique **48-bit (6-byte) physical hardware identifier** assigned by the manufacturer to every Network Interface Card (**NIC** — Ethernet, Wi-Fi, Bluetooth) at the **Data Link Layer (Layer 2)**.
- **Format:** Written as **12 hexadecimal digits** separated by colons or hyphens (e.g., `00:1A:2B:3C:4D:5E`).
  - First 24 bits (3 bytes) = **OUI (Organizationally Unique Identifier)** identifying the vendor (e.g., Intel, Cisco, Apple).
  - Last 24 bits (3 bytes) = **NIC-specific serial number**.
- **Scope:** Used strictly for **hop-by-hop delivery within the local LAN** (Ethernet frame header changes at every router hop!).

### (iv) IP Address (Internet Protocol Address)

- **Definition:** An **IP Address** is a unique **logical numerical identifier** assigned to each device interface on a TCP/IP network at the **Network Layer (Layer 3)** to enable **host identification and end-to-end routing across interconnected networks**.
- **Two Standard Versions:**
  - **IPv4:** **32-bit** address written in dotted decimal (e.g., `192.168.1.25`), split into Network ID + Host ID.
  - **IPv6:** **128-bit** address written in colon-separated hexadecimal (e.g., `2001:0db8:85a3::8a2e:0370:7334`).
- **Scope:** Logical and changeable (reassigned automatically via **DHCP** when you join a different Wi-Fi network); remains constant from source to destination across routers (unless translated by NAT).

### Quick Side-by-Side Comparison: MAC Address vs. IP Address

| Feature | MAC Address | IP Address |
|---|---|---|
| **OSI / TCP-IP Layer** | Layer 2 (Data Link Layer) | Layer 3 (Network Layer) |
| **Address Type** | Physical (burned into NIC hardware) | Logical (assigned by network / DHCP / ISP) |
| **Length** | 48 bits (12 hex digits) | 32 bits (IPv4) or 128 bits (IPv6) |
| **Scope** | Local LAN (hop-to-hop) | End-to-end global routing across networks |

### Why This Works & Why Not

- **Why a high-bandwidth link can STILL feel laggy (Bandwidth vs. Latency):** A GEO satellite link can offer $100\text{ Mbps}$ bandwidth (great for downloading a movie), yet still have **$600\text{ ms}$ latency** (terrible for live online gaming or video calls) because signals must physically travel $71{,}500+\text{ km}$ up to orbit and back!
- **Why every networked device needs BOTH a MAC and an IP address:** Your IP address tells routers worldwide *which city/network* to reach, while the MAC address tells each local Ethernet switch *which physical wire port* to forward the frame onto!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Label all four parts cleanly **(i) Bandwidth**, **(ii) Latency**, **(iii) MAC Address**, and **(iv) IP Address**.
2. Include **exact formulas and bit lengths**:
   - Bandwidth: $f_{\max} - f_{\min}$ ($\text{Hz}$) + digital capacity (`bps`).
   - Latency: $\text{Propagation} + \text{Transmission} + \text{Queuing} + \text{Processing delay}$.
   - MAC Address: **48-bit (6-byte)** Layer-2 physical NIC address (e.g., `00:1A:2B:3C:4D:5E`).
   - IP Address: **32-bit IPv4 / 128-bit IPv6** Layer-3 logical routing address (e.g., `192.168.1.10`).

### High-Yield Exam Traps
- **Trap 1 — Writing only 1 component of Latency (e.g., only Propagation):** Always write the **complete 4-term Latency formula** (`Propagation + Transmission + Queuing + Processing`) — examiners look directly for all four!
- **Trap 2 — Giving wrong bit lengths:** **MAC = 48 bits**, **IPv4 = 32 bits**, **IPv6 = 128 bits** — never mix them up!
