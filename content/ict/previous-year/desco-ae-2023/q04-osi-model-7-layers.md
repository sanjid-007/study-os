---
id: desco-ae-2023-q4
title: OSI 7-Layer Model — Top-to-Bottom Layer Sequence & Functions
track: ict
trackLabel: ICT & Computer
subject: networking
subjectLabel: Computer Networks
topic: OSI 7-Layer Model
category: previous-year
itemType: written
difficulty: easy
examSlug: desco-ae-2023
examInstitute: DESCO
examPost: Assistant Engineer
examYear: 2023
examDate: "2023-05-20"
examAuthority: DESCO
questionOrder: 5
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: |-
  The OSI (Open Systems Interconnection) Model is ISO's 7-layer conceptual framework standardizing how network communication moves from user apps down to physical wires.
  Top-to-bottom (L7 -> L1): Application, Presentation, Session, Transport, Network, Data Link, Physical ("All People Seem To Need Data Processing").
memoryHook: "Top-Down (L7->L1): All People Seem To Need Data Processing — Bottom-Up (L1->L7): Please Do Not Throw Sausage Pizza Away!"
tags:
  - osi-model
  - networking
  - protocols
---

## Problem Statement

What is the OSI Model? Write all 7 layer names in sequence (from top to bottom or bottom to top) with their core roles.

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine the CEO of a Dhaka company mailing a confidential contract to a partner in London through a **7-floor corporate mailroom**:

- **Floor 7 (CEO's Desk):** Writes the actual business letter.
- **Floor 6 (Translator & Sealer):** Translates it into English, compresses the pages, and locks it in an encrypted envelope.
- **Floor 5 (Secretary):** Calls London to open a conversation slot and keeps track of which meeting the letter belongs to.
- **Floor 4 (Packing Department):** Splits the thick contract into numbered boxes ("Box 1 of 4...") with return receipts so none go missing.
- **Floor 3 (International Routing Desk):** Stamps the global street-and-country address and picks the best international flight path.
- **Floor 2 (Local Truck Gate):** Puts each box into a local delivery crate stamped with the exact neighborhood depot code and checks for dents.
- **Floor 1 (Physical Roads & Planes):** Physically drives the trucks and flies the crates across cables and airwaves!

At London, the letter travels **up** from Floor 1 back to Floor 7 in exact reverse order!

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
| --- | --- |
| Floor 7 — CEO's Desk | **Layer 7: Application** (HTTP, DNS, SMTP) |
| Floor 6 — Translator & Encryptor | **Layer 6: Presentation** (TLS/SSL, JPEG, UTF-8) |
| Floor 5 — Secretary managing calls | **Layer 5: Session** (RPC, NetBIOS, Sessions) |
| Floor 4 — Numbered tracked boxes | **Layer 4: Transport** (TCP, UDP — Port numbers) |
| Floor 3 — Global routing desk | **Layer 3: Network** (IP, ICMP, Routers) |
| Floor 2 — Local depot crates | **Layer 2: Data Link** (Ethernet, MAC, Switches) |
| Floor 1 — Physical roads & wires | **Layer 1: Physical** (Cables, Fiber, Hubs, Bits) |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

The **OSI (Open Systems Interconnection)** model, developed by **ISO**, divides network communication into **7 modular layers** so hardware and software from different vendors interoperate cleanly.

| Layer # | Layer Name (Top -> Bottom) | Core Function | PDU | Key Protocols / Devices |
| :---: | --- | --- | --- | --- |
| **7** | **Application** | End-user network services & APIs | Data | HTTP/HTTPS, DNS, SMTP, FTP |
| **6** | **Presentation** | Encoding, compression, encryption | Data | SSL/TLS, ASCII/UTF-8, JPEG |
| **5** | **Session** | Session setup, checkpointing, teardown | Data | NetBIOS, PPTP, RPC |
| **4** | **Transport** | Process-to-process delivery, ports, reliability | Segment / Datagram | **TCP, UDP** |
| **3** | **Network** | Logical IP addressing & global routing | **Packet** | IPv4/IPv6, ICMP, **Routers** |
| **2** | **Data Link** | MAC addressing, framing, CRC error check | **Frame** | Ethernet, Wi-Fi, **Switches** |
| **1** | **Physical** | Raw bit transmission over electrical/optical/RF media | **Bits** | Cables, Fiber, Repeaters, Hubs |

### Why This Works & Why Not
- **Why strict ordering matters:** On the sender, each layer wraps a header around the data going **down** (L7 -> L1, **Encapsulation**); on the receiver, each layer peels off its matching header going **up** (L1 -> L7, **Decapsulation**).

## 4. Written Exam Blueprint & Common Traps

1. **Always number the layers explicitly (`Layer 7` down to `Layer 1`)** so the examiner sees immediately whether your list is top-down or bottom-up!
2. **Common Trap:** Swapping Layer 5 (**Session**) and Layer 6 (**Presentation**) — remember **P**resentation sits right under **A**pplication (`A-P-S-T-N-D-P`)!
