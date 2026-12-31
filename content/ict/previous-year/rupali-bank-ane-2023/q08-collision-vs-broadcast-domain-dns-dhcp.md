---
id: rupali-ane-2023-q8
title: "Collision Domain vs. Broadcast Domain and Functions of DNS & DHCP"
track: ict
trackLabel: ICT & Computer
subject: networking
subjectLabel: Computer Networking
topic: Switching Domains, DNS & DHCP
category: previous-year
itemType: written
difficulty: medium
examSlug: rupali-bank-ane-2023
examInstitute: "Rupali Bank PLC"
examPost: "Assistant Network Engineer"
examYear: 2023
examDate: "2023-11-04"
examAuthority: "MIST"
questionOrder: 8
version: 1
hasErrata: false
inMistakeVault: true
quickSummary: "1. A Collision Domain is a Layer 1/2 segment where simultaneous transmissions can collide (broken by Switches, Bridges, and Routers); a Broadcast Domain is a Layer 2/3 area where one broadcast reaches every host (broken only by Routers or VLANs).\n2. DNS (port 53) acts like the Internet's phonebook, translating human-readable domain names into IP addresses.\n3. DHCP (UDP ports 67/68) automatically leases IP addresses, subnet masks, default gateways, and DNS server details to devices via the DORA handshake."
memoryHook: "Switches break Collisions (every port gets its own quiet lane), while Routers break Broadcasts (brick walls that stop loudspeaker announcements); DNS is the Phonebook and DHCP is the Hotel Front Desk handing out room numbers!"
tags:
  - collision-domain
  - broadcast-domain
  - dns
  - dhcp
  - switch-vs-router
  - networking
  - rupali-bank
  - mist
  - written
---

## Problem Statement

Differentiate between **Collision Domain** and **Broadcast Domain** in a computer network. What is the function of **DNS** and **DHCP**?

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Two People Talking Over Each Other vs. A Hallway Loudspeaker:** Imagine a large open school hall where twenty students sit around one shared table. If two students try to talk at the exact same second, their voices clash and nobody understands either word -- the entire room is one **voice-clash zone**. Now install private glass booths with direct phone lines for every student: two students never talk over each other anymore because each booth has its own private line! Yet if someone clicks the **intercom loudspeaker** ("Attention everyone!"), every booth on that floor still hears the announcement. Only a solid brick wall separating the 1st Floor from the 2nd Floor stops that loudspeaker announcement from leaking across floors.

**Scene 2 -- The Contact Directory and the Hotel Front Desk:** When you walk into a brand-new hotel with your laptop:
- First, you stop by the **Front Desk** and say, "I just arrived -- please assign me a room number, the lobby exit door, and the front-desk phone extension so I can get started." Within a second, the clerk hands you a temporary room slip automatically -- no manual paperwork needed!
- Later, you want to call your friend "Farhan" instead of memorizing his 10-digit number. You look up "Farhan" in the **Contact Directory**, which immediately hands back his exact phone number so your call connects right away.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Shared table where overlapping voices clash | **Collision Domain** (Layer 1/2 segment where simultaneous frames collide). |
| Private glass booths stopping voice clashes | **Switch Ports** (each port of a switch creates its own separate collision domain). |
| Whole floor hearing one intercom loudspeaker | **Broadcast Domain** (all devices receiving a Layer 2 broadcast frame `FF:FF:FF:FF:FF:FF`). |
| Solid brick wall between floors | **Router Interface (or VLAN)** (separates broadcast domains). |
| Contact Directory (name -> number) | **DNS (Domain Name System)** (maps domain names to IP addresses, port 53). |
| Hotel Front Desk assigning room slips automatically | **DHCP (Dynamic Host Configuration Protocol)** (auto-assigns IP, mask, gateway, DNS via DORA). |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Part 1: Collision Domain vs. Broadcast Domain

| Feature | Collision Domain | Broadcast Domain |
|---|---|---|
| **Definition** | A physical/Layer 2 network segment where two devices transmitting simultaneously cause a frame collision | A logical network area where a broadcast frame sent by any host is received by every other host in that area |
| **OSI Layer Scope** | Physical Layer (Layer 1) and Data Link Layer (Layer 2) | Data Link Layer (Layer 2) bounded at Network Layer (Layer 3) |
| **Devices That Extend It** | Hubs and Repeaters (all ports share ONE collision domain) | Hubs, Repeaters, Bridges, and **Switches** (default single VLAN: all ports share ONE broadcast domain) |
| **Devices That Break / Separate It** | **Bridges, Switches, and Routers** (each port is a separate collision domain) | **Routers** (each router interface is a separate broadcast domain) and **VLANs** on managed switches |
| **Triggered By** | Half-duplex simultaneous transmission on shared media | Broadcast frames (e.g., ARP requests, DHCP Discover, NetBIOS broadcasts) |
| **Performance Impact** | Collisions waste bandwidth and force CSMA/CD retransmissions | Excessive broadcasts (broadcast storms) consume CPU and bandwidth of every host in the subnet |
| **Relationship** | Usually smaller; multiple collision domains can exist inside one broadcast domain | Always larger than or equal to a collision domain |

#### Quick Visual Count Example
```text
[PC1]--[Hub]--[PC2]   --->  [Switch]  --->  [Router]  --->  [Switch]--[PC5]
                               |                                |
                             [PC3]                            [PC6]

- Collision Domains = 5: {PC1, PC2 on Hub}, {Switch-PC3}, {Switch-Router}, {Router-Switch2}, {Switch2-PC5}, {Switch2-PC6}
  (Specifically, every Hub shares 1 collision domain; every Switch/Router link is its own collision domain!)
- Broadcast Domains = 2: Left side of Router (1 subnet) and Right side of Router (1 subnet).
```

### Part 2: Function of DNS (Domain Name System)
- **What it is:** A hierarchical, distributed client-server naming system (using **UDP/TCP port 53**) for devices connected to the Internet or private networks.
- **Core Functions:**
  1. **Forward Name Resolution:** Translates human-friendly domain names (e.g., `www.rupalibank.org`) into machine-routable IPv4 (`A` record) or IPv6 (`AAAA` record) addresses.
  2. **Reverse Resolution & Service Discovery:** Maps IPs back to names (`PTR` record), locates mail servers (`MX` record), aliases (`CNAME`), and domain authority (`NS` records).
  3. **Caching & Load Balancing:** Caches recent lookups locally to speed up browsing and can return multiple IPs to balance traffic across servers.

### Part 3: Function of DHCP (Dynamic Host Configuration Protocol)
- **What it is:** A client-server network management protocol (using **UDP port 67** on server and **UDP port 68** on client) that automates host IP configuration.
- **Core Functions:**
  1. **Automatic IP Leasing:** Dynamically assigns an available IP address from a configured address pool for a fixed lease duration, preventing duplicate-IP conflicts.
  2. **Complete Network Parameter Delivery:** Automatically supplies the **Subnet Mask**, **Default Gateway (Router IP)**, and **DNS Server IP(s)** so a user can connect plug-and-play without manual setup.
  3. **Four-Step DORA Handshake:** **D**iscover (client broadcasts) -> **O**ffer (server proposes IP) -> **R**equest (client accepts) -> **A**cknowledge (server confirms lease).

### Why This Works & Why Not
- **Why switches break collision domains but NOT broadcast domains:** A switch learns individual MAC addresses per port and forwards unicast frames *only* out the matching port (preventing collisions). However, when a broadcast arrives (`FF:FF:FF:FF:FF:FF`, like an ARP request asking "Who has IP 192.168.1.1?"), the switch *must* flood it out every port in the same VLAN so the target can reply. Only a **Router** (Layer 3 boundary) stops Layer 2 broadcasts from crossing into another subnet.
- **Why static IPs are still used for servers even when DHCP exists:** Printers, DNS servers, and bank database servers need fixed, unchanging addresses (via static config or DHCP reservation), while hundreds of employee laptops and mobile phones benefit enormously from dynamic DHCP leases.

## 4. Written Exam Blueprint & Common Traps

### Full-Mark Answer Structure
1. **Collision vs. Broadcast Domain Table (6 rows):** Definition, OSI layer, devices that extend it, devices that break it (Hub vs. Switch vs. Router/VLAN), cause, and impact.
2. **DNS (3-4 lines):** Full form, core translation function (domain name -> IP), port 53, and key record types (`A`, `MX`, `CNAME`).
3. **DHCP (3-4 lines):** Full form, automatic assignment of IP + subnet mask + default gateway + DNS, UDP ports 67/68, and DORA steps.

### Common Exam Traps
- **Saying a Hub breaks collision domains:** A Hub is a dumb Layer 1 repeater -- ALL ports on a hub belong to **1 single collision domain** AND **1 single broadcast domain**.
- **Saying a Switch breaks broadcast domains by default:** A default single-VLAN switch breaks **collision domains** (1 per port) but keeps **1 single broadcast domain** unless VLANs are configured!
- **Claiming Collision Domains span multiple IP subnets:** False -- routers sit between IP subnets and break *both* collision domains and broadcast domains.
