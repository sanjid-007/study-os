---
id: bpsc-ap-ict-2023-q6a
title: Main Role of Address Resolution Protocol (ARP) in the TCP/IP Network Layer
track: ict
trackLabel: ICT & Computer
subject: networking
subjectLabel: Computer Networks
topic: Address Resolution Protocol (ARP) & LAN Delivery
itemType: written
category: previous-year
difficulty: easy
examSlug: bpsc-ap-ict-2023
examInstitute: "BPSC (Multiple Ministry)"
examPost: "Assistant Programmer (ICT)"
examYear: 2023
examDate: "2023-07-19"
examAuthority: "BPSC"
questionOrder: 12
hasErrata: false
inMistakeVault: false
quickSummary: "1. The main role of ARP (Address Resolution Protocol) is to dynamically translate a known 32-bit logical IPv4 address into its unknown 48-bit physical MAC address within the same local area network (LAN).\n2. Step-by-step: the sender checks its local ARP Cache; on a miss, it sends a Layer-2 Broadcast ARP Request ('Who has 192.168.1.5?') to FF:FF:FF:FF:FF:FF, and only the target host answers with a Unicast ARP Reply containing its MAC address.\n3. ARP caches mappings temporarily (TTL) for speed and operates strictly within a single LAN broadcast domain (routers do not forward ARP broadcasts across networks)."
memoryHook: "Entering a packed classroom knowing only a student's name (IP address) and needing their exact seat number (MAC address): you shout to the whole room 'Who is Rafi?' (Broadcast ARP Request), ONLY Rafi raises his hand and replies 'Seat B4!' (Unicast ARP Reply), and you jot it on your notepad (ARP Cache)!"
version: 1
tags:
  - arp
  - mac-address
  - ipv4
  - tcp-ip
  - broadcast-domain
  - networking
  - bpsc-ap-ict
  - bpsc
  - written
---

## Problem Statement

Discuss the **main role of Address Resolution Protocol (ARP)** in the **network layer of the TCP/IP protocol suite**.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 — Knowing a Student's Name, Not Their Desk Number:** Imagine walking into a crowded 40-seat computer lab to hand an urgent USB drive to a student named **"Rafi"**. You know his logical name ("Rafi"), **but** the lab's automated delivery robot can only deliver packages to an exact engraved **desk hardware tag** (like `Desk-B4`). First, you glance at your pocket sticky-note pad to see if you already wrote down Rafi's desk tag earlier today.

**Scene 2 — Shout to Everyone, Listen to One:** Suppose Rafi is not on your notepad yet. What is the fastest way to find him in that room?
1. **Loud Room-Wide Shout:** You shout loudly so *every* student in the lab hears: *"Hello everyone! Who here is **Rafi**? Please tell **Salma at Desk-A1**!"*
2. **Direct Quiet Reply:** The other 39 students ignore the shout, while the real Rafi turns straight to you and replies directly: *"Hey Salma, I am **Rafi** — my engraved desk tag is **Desk-B4**!"*
3. **Jot It Down for Next Time:** You scribble `Rafi -> Desk-B4` onto your temporary notepad (and erase it after 20 minutes in case Rafi switches desks later!), and now your delivery robot zooms straight to `Desk-B4`!

Notice one smart limit: your shout only echoes inside **this one room** — you never shout across walls into another building! If you need to send a package to someone in another building, you simply shout for the **Lab Door Courier** (your local router) and hand the package to them instead.

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
|---|---|
| Student's logical name ("Rafi") | **32-bit Logical IPv4 Address** (e.g., `192.168.1.5`) — Layer 3. |
| Engraved desk hardware tag (`Desk-B4`) | **48-bit Physical MAC Address** (e.g., `AA:BB:CC:11:22:33`) — Layer 2. |
| Pocket notepad storing recent name-to-desk matches | **ARP Cache (ARP Table)** storing temporary IP $\to$ MAC mappings with TTL. |
| Shouting *"Who is Rafi?"* to every student in the room | **ARP Request** — sent as a **Layer-2 Broadcast** (`FF:FF:FF:FF:FF:FF`). |
| Only Rafi replying directly to Salma with `Desk-B4` | **ARP Reply** — sent as a **Layer-2 Unicast** directly back to the requester's MAC. |
| Shout stays strictly inside one room (doesn't cross walls) | **Single Broadcast Domain (LAN)** — routers block ARP broadcasts; for remote IPs, host ARPs for its **Default Gateway's MAC**! |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Main Role of ARP in TCP/IP

The **Address Resolution Protocol (ARP)** sits at the boundary between the **Network Layer (Layer 3)** and **Data Link Layer (Layer 2)** of the TCP/IP suite. Its core role is **IP-to-MAC Address Resolution**: discovering the **48-bit physical MAC address** associated with a known **32-bit IPv4 address** on the same local area network (LAN) so an Ethernet/Wi-Fi frame can actually be built and delivered across the local physical link.

### Step-by-Step ARP Exchange Walkthrough

Suppose **Host A** (`192.168.1.2`, MAC `AA:AA:AA:AA:AA:AA`) wants to send an IP packet to **Host B** (`192.168.1.5`, unknown MAC) on the same LAN:

```text
  Host A (192.168.1.2)                                      Host B (192.168.1.5)
  MAC: AA:AA:AA:AA:AA:AA                                    MAC: BB:BB:BB:BB:BB:BB
         |                                                           |
         |  1. Check local ARP Cache for 192.168.1.5 -> MISS!        |
         |                                                           |
         |== 2. BROADCAST ARP Request (Dest MAC: FF:FF:FF:FF:FF:FF)==> [All LAN Hosts]
         |     "Who has 192.168.1.5? Tell 192.168.1.2 (AA:...:AA)"   | (Only Host B matches!)
         |                                                           |
         |<-- 3. UNICAST ARP Reply (Dest MAC: AA:AA:AA:AA:AA:AA) ----|
         |     "192.168.1.5 is at BB:BB:BB:BB:BB:BB"                 |
         |                                                           |
         |  4. Save (192.168.1.5 -> BB:...:BB) in ARP Cache (TTL)    |
         |  5. Encapsulate IP packet in Ethernet frame & transmit!   |
```

### Key Responsibilities & Operational Features of ARP

1. **IP-to-MAC Translation:** Bridges logical IPv4 routing with physical Ethernet/Wi-Fi frame delivery.
2. **Broadcast Request & Unicast Reply:** Uses a Layer-2 **broadcast** (`FF:FF:FF:FF:FF:FF`) for discovery, and a targeted **unicast** reply to avoid unnecessary broadcast traffic.
3. **ARP Caching (Performance Optimization):** Saves discovered IP $\to$ MAC entries in a local **ARP cache** (viewable via `arp -a`) with an expiration timer (typically a few minutes) so future packets skip ARP discovery completely.
4. **Dynamic Adaptation:** Automatically handles DHCP IP reassignments or replaced NIC hardware as stale cache entries age out (and supports **Gratuitous ARP** to announce IP/MAC updates and detect duplicate IPs).
5. **Broadcast Domain Scoping:** ARP works strictly within a single LAN broadcast domain. When sending to a **remote IP** outside the local subnet, the host uses ARP to resolve the MAC address of its **Default Gateway (Router)** instead!

### Why This Works & Why Not

- **Why networks need BOTH IP and MAC addresses (making ARP mandatory):** MAC addresses are flat manufacturer IDs burned into hardware — great for local LAN switches, impossible for global Internet routing! IP addresses are hierarchical and routable worldwide — great for routers, unusable directly by Ethernet switches! ARP cleanly glues both layers together automatically.
- **Why ARP is vulnerable to ARP Spoofing (and how IPv6 replaced it):** Because classic ARP is **stateless and unauthenticated**, an attacker on the same LAN can send fake ARP replies claiming *"I am the router!"* (**ARP Poisoning / MitM attack**). Modern **IPv6** completely replaced ARP with the more flexible ICMPv6-based **Neighbor Discovery Protocol (NDP)**!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. State the exact core role in Line 1: **ARP dynamically maps a known 32-bit IPv4 address to its unknown 48-bit physical MAC address within a local network (LAN).**
2. Draw the clean 4-step **ARP Request (Broadcast) $\to$ ARP Reply (Unicast) $\to$ ARP Cache** sequence diagram.
3. Present 5–6 structured bullet points: **IP-to-MAC Resolution**, **ARP Request (Broadcast)**, **ARP Reply (Unicast)**, **ARP Caching (TTL)**, **Dynamic Adaptation**, and **Broadcast Domain Boundary** (including resolving the Default Gateway's MAC for remote destinations).

### High-Yield Exam Traps
- **Trap 1 — Saying BOTH ARP Request and ARP Reply are Broadcasts:** **ARP Request** is a **Broadcast** (`FF:FF:FF:FF:FF:FF`), whereas **ARP Reply** is strictly a **Unicast** sent directly back to the requester!
- **Trap 2 — Claiming ARP resolves remote Internet MAC addresses:** ARP **never** crosses routers! To reach `8.8.8.8`, your laptop uses ARP to find your **local router's (Default Gateway's) MAC address**, NOT Google's MAC address!
