---
id: bcc-ap-2023-q25
title: "Protocol Data Unit (PDU) of the Data Link Layer: Frame"
track: ict
trackLabel: ICT & Computer
subject: networking
subjectLabel: Computer Networking
topic: OSI Model PDUs & Data Link Layer
category: previous-year
itemType: written
difficulty: easy
examSlug: bcc-ap-2023
examInstitute: "BCC"
examPost: "Assistant Programmer"
examYear: 2023
examDate: "2023-11-11"
examAuthority: "BCC"
questionOrder: 25
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: "1. The Protocol Data Unit (PDU) of the Data Link Layer (OSI Layer 2) is a Frame.\n2. A frame wraps a Network Layer packet inside a Data Link header (source & destination MAC addresses, EtherType) and trailer (FCS/CRC error check) for hop-to-hop delivery across a local link.\n3. Memorize the full OSI PDU stack bottom-up: Layer 1 = Bits, Layer 2 = Frame, Layer 3 = Packet, Layer 4 = Segment (TCP) / Datagram (UDP), Layers 5-7 = Data."
memoryHook: "Climb the OSI stairs carrying your parcel: Bits (L1) -> Frame (L2) -> Packet (L3) -> Segment (L4) -> Data (L5-7) -- 'Big Friendly Penguins Swim Daily'!"
tags:
  - data-link-layer
  - frame
  - osi-pdu
  - networking
  - bcc
  - written
---

## Problem Statement

What is the **data unit (PDU) of the Data Link Layer**?

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Putting a Wooden Shipping Crate Around a Postal Parcel:** Imagine mailing a glass vase across the country. First, you wrap the vase inside a labeled postal box with the final city address. Next, to carry that box safely on a local truck across town to the airport, the local loader places the box inside a sturdy **wooden shipping frame** stamped with the local truck's license plate and a tamper-check seal on the back. Once it reaches the airport, the local wooden frame is removed and a fresh frame is attached for the next leg of the trip!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Wooden shipping crate used for one local truck hop | **Frame** (Protocol Data Unit of OSI Layer 2 — Data Link Layer). |
| Postal box with final city address inside the crate | **Packet** (Layer 3 IP payload encapsulated inside the Frame). |
| Local truck license plate + tamper seal on the back | **MAC Header (Src/Dst MAC)** + **FCS/CRC Trailer** of an Ethernet Frame. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Direct Answer
The data unit (Protocol Data Unit / PDU) of the **Data Link Layer (OSI Layer 2)** is the **Frame**.

### Complete OSI Layer PDU Reference Table

| OSI Layer | Layer Name | Data Unit (PDU) | Key Devices |
|---:|---|---|---|
| 7, 6, 5 | Application, Presentation, Session | **Data** (Message) | Gateways, Proxies, Hosts |
| 4 | Transport Layer | **Segment** (TCP) / **Datagram** (UDP) | Firewalls, Load Balancers |
| 3 | Network Layer | **Packet** | Routers |
| **2** | **Data Link Layer** | **Frame** | **Switches, Bridges, NICs** |
| 1 | Physical Layer | **Bit** | Hubs, Repeaters, Cables |

```text
Ethernet Frame Structure:
+------------------+--------------------+------------+------------------+-----------+
| Destination MAC  |    Source MAC      | EtherType  | Payload (Packet) | FCS (CRC) |
+------------------+--------------------+------------+------------------+-----------+
```

### Why This Works & Why Not
- **Why Data Link is the ONLY OSI layer that adds BOTH a header AND a trailer:** Placing the **FCS (CRC checksum)** in the *trailer* at the end allows the NIC hardware to compute the checksum on-the-fly as the packet streams out, and immediately drop corrupted frames upon arrival!
- **Spelling precision:** The unit is **Frame** (noun), NOT "Framed" (verb/adjective).

## 4. Written Exam Blueprint & Common Traps

### Full-Mark Answer Structure
1. **Bold direct answer:** **Frame**.
2. **1-line explanation:** Encapsulates a Network Layer packet with MAC addresses (header) and CRC/FCS error detection (trailer) for node-to-node delivery.

### Common Exam Traps
- **Confusing Packet (Layer 3) with Frame (Layer 2) or Segment (Layer 4):** Remember **L1 = Bits, L2 = Frame, L3 = Packet, L4 = Segment/Datagram**.
