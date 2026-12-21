---
id: nsda-2024-q4
title: The 7 OSI Model Layers & Core Protocols at Every Layer
track: ict
trackLabel: ICT & Computer
subject: networking
subjectLabel: Computer Networks
topic: OSI Reference Model & Protocols
itemType: written
category: previous-year
examSlug: nsda-ame-2024
examInstitute: NSDA
examPost: Assistant Maintenance Engineer
examYear: 2024
examDate: "2024-05-11"
questionOrder: 4
hasErrata: false
inMistakeVault: false
quickSummary: "OSI 7 layers bottom-up (PDNT-SPA): 1 Physical (Bits: Ethernet PHY/RS-232/Fiber), 2 Data Link (Frames: Ethernet 802.3/Wi-Fi 802.11/PPP), 3 Network (Packets: IPv4/IPv6/ICMP/OSPF/IPsec), 4 Transport (Segments: TCP/UDP).\nUpper layers: 5 Session (NetBIOS/RPC/PPTP), 6 Presentation (TLS-SSL/MIME/JPEG/ASCII), 7 Application (HTTP/HTTPS/SMTP/FTP/DNS/POP3/SNMP)."
memoryHook: "Bottom-up mnemonic 'Please Do Not Throw Sausage Pizza Away' = Physical, Data Link, Network, Transport, Session, Presentation, Application."
version: 1
tags:
  - osi-model
  - protocols
  - networking
  - nsda
  - written
---

## Problem Statement

1. Write the names of all **7 layers** of the **OSI (Open Systems Interconnection)** reference model in order.
2. List the core **protocols and standards** operating at each of the 7 OSI layers.

## Real-Life Story Analogy

Imagine a CEO in Dhaka mailing a confidential Bangla contract to a partner CEO in Tokyo:
- **Layer 7 (Application):** The CEO drafts the contract (like HTTP/SMTP).
- **Layer 6 (Presentation):** A translator translates it into English and locks it inside a tamper-proof safe (encoding, compression, TLS/SSL encryption).
- **Layer 5 (Session):** A receptionist opens a scheduled courier dialogue and tracks checkpoints (session setup/sync).
- **Layer 4 (Transport):** The mailroom splits a thick 500-page file into numbered boxes (`Box 1 of 5...`) and asks for signed delivery receipts (TCP) or sends fast unconfirmed postcards (UDP).
- **Layer 3 (Network):** The postal service writes global city/country routing addresses on every box (IPv4/IPv6).
- **Layer 2 (Data Link):** Each local delivery truck checks the exact street/building gate ID along one hop (MAC / Ethernet / Wi-Fi).
- **Layer 1 (Physical):** The actual roads, airplanes, copper wires, fiber light pulses, and radio waves moving raw `1`s and `0`s!

## Complete 7-Layer OSI Reference Table

| Layer # | Layer Name | PDU (Data Unit) | Core Responsibility | Standard Protocols / Technologies |
|---|---|---|---|---|
| **Layer 7** | **Application** | Data | End-user network services & APIs | `HTTP`, `HTTPS`, `SMTP`, `FTP`, `DNS`, `POP3`, `IMAP`, `DHCP`, `SNMP`, `SSH` |
| **Layer 6** | **Presentation** | Data | Syntax translation, encryption, compression | `TLS/SSL`, `MIME`, `ASCII`, `UTF-8`, `JPEG`, `MPEG`, `GIF` |
| **Layer 5** | **Session** | Data | Dialog control, session setup, checkpoints & teardown | `NetBIOS`, `RPC`, `PPTP`, `SMB`, `SAP`, `L2TP` |
| **Layer 4** | **Transport** | Segment (TCP) / Datagram (UDP) | End-to-end process delivery, ports, flow & error control | `TCP`, `UDP`, `SCTP` |
| **Layer 3** | **Network** | Packet | Logical addressing & cross-network routing | `IPv4`, `IPv6`, `ICMP`, `IPsec`, `OSPF`, `BGP`, `RIP`, `IGMP` |
| **Layer 2** | **Data Link** | Frame | Hop-to-hop delivery, MAC addressing, error detection | `Ethernet (IEEE 802.3)`, `Wi-Fi (IEEE 802.11)`, `PPP`, `Frame Relay`, `ATM`, `ARP`, `HDLC`, `STP` |
| **Layer 1** | **Physical** | Bits | Raw electrical, optical, or radio signal transmission | `100BASE-TX`, `RS-232`, `ISDN`, `DSL`, `USB`, `Bluetooth PHY`, `Optical Fiber (SONET/SDH)` |

## Data Encapsulation Flow (Sender -> Receiver)

```text
  Sender (Top-Down Encapsulation)          Receiver (Bottom-Up Decapsulation)
  +------------------------------+         +------------------------------+
  | L7 Application  [   Data   ] |         | L7 Application  [   Data   ] |
  | L6 Presentation [   Data   ] |         | L6 Presentation [   Data   ] |
  | L5 Session      [   Data   ] |         | L5 Session      [   Data   ] |
  | L4 Transport    [H4|  Data ] | Segment | L4 Transport    [H4|  Data ] |
  | L3 Network      [H3|Segment] | Packet  | L3 Network      [H3|Segment] |
  | L2 Data Link [H2|Packet|T2]  | Frame   | L2 Data Link [H2|Packet|T2]  |
  | L1 Physical  10110010101...  |  Bits   | L1 Physical  10110010101...  |
  +--------------+---------------+         +---------------+--------------+
                 |            Physical Medium              ^
                 +-----------------------------------------+
```

*(Note: Layer 2 is the ONLY layer that adds both a **Header** and a **Trailer** -- e.g., Ethernet FCS/CRC!)*

## Written Exam Angle

- Always number layers explicitly from **Layer 7 (top)** down to **Layer 1 (bottom)** (or 1 to 7) -- never leave layer numbers ambiguous.
- Include at least **3–4 verified, typo-free protocols** per layer and mention the **PDU** (`Data -> Segment -> Packet -> Frame -> Bits`) to stand out.

## Exam-Ready MCQ Traps

1. **Header + Trailer Layer:** Only **Layer 2 (Data Link)** appends a trailer (Frame Check Sequence / CRC) in addition to a header.
2. **ARP Layer Placement:** `ARP` (Address Resolution Protocol) maps Layer 3 IP addresses to Layer 2 MAC addresses -- it sits at the **Layer 2 / Layer 3 boundary** (most networking standards classify it as Layer 2 / Link Layer).
3. **Devices by Layer:** Hub/Repeater = **Layer 1**; Switch/Bridge = **Layer 2**; Router = **Layer 3**; Application Gateway/Firewall = **Layer 7**.
4. **MPLS Note:** MPLS is famously called a **"Layer 2.5"** protocol (often listed with Layer 3 WAN routing in exam tables).
