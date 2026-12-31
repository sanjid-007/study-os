---
id: cb-so-it-2023-q3
title: OSI Model vs TCP/IP Model & Data, Segment, Packet, Frame, Bit Relationship
track: ict
trackLabel: ICT & Computer
subject: networking
subjectLabel: Computer Networks
topic: Network Reference Models & Encapsulation (PDUs)
category: previous-year
itemType: written
difficulty: easy
examSlug: combined-bank-so-it-2023
examInstitute: "Combined Bank"
examPost: "Senior Officer (IT)"
examYear: 2023
examDate: "2023-10-13"
examAuthority: "MIST"
questionOrder: 3
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: "1. OSI is a 7-layer theoretical reference model designed by ISO before its protocols; TCP/IP is a practical 4-layer model built around real Internet protocols.\n2. As a message moves down the OSI layers, each layer wraps a new label around it: Data (L7-L5) -> Segment (L4) -> Packet (L3) -> Frame (L2) -> Bits (L1).\n3. Remember: Segment adds Port numbers, Packet adds IP addresses, Frame adds MAC addresses, and Bits are the raw 0s and 1s on the wire."
memoryHook: "Letter (Data) -> Numbered pages (Segment) -> City envelope (Packet) -> Local delivery bag (Frame) -> Moving truck pulses (Bits)."
tags:
  - osi-model
  - tcp-ip-model
  - pdu
  - encapsulation
  - data-segment-packet-bit
  - networking
  - combined-bank
  - written
---

## Problem Statement

1. Differentiate between the **OSI Model** and the **TCP/IP Model**.
2. Explain the relationship among **Data**, **Segment**, **Packet**, and **Bit** in the OSI model.

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine Tariq in Dhaka wants to mail a 5-page business contract to his partner Mina in Chattogram using a well-organized courier service.

**Part A: Two Rulebooks for the Same Courier Company (OSI vs. TCP/IP)**
Suppose two managers write manuals for how couriers should work:
- **Manager A's Ideal Textbook Manual** splits the entire job into **7 super-neat, separate departments** — one for writing the letter, one for translating languages, one for opening a phone call, one for slicing pages, one for city routing, one for local van delivery, and one for the physical road. It was written on paper *first* as a clean teaching blueprint, before anyone chose specific vans or stamps.
- **Manager B's Practical Field Manual** was written by workers who were *already* running a nationwide delivery system! They merged several paperwork desks together into just **4 practical departments** that match the real trucks and stamps used every single day.

Both manuals deliver the exact same parcel — Manager A's 7-step manual is wonderful for learning and troubleshooting, while Manager B's 4-step manual is what actually runs the real global postal system!

**Part B: Wrapping the Contract Layer by Layer (Data -> Segment -> Packet -> Frame -> Bits)**
Now watch what happens to Tariq's 5-page contract as it travels down from his desk to the highway:
1. **The Raw Letter (Top Desks):** Tariq writes his contract. At this stage, it is just plain **message content**.
2. **Numbered Slices (Packing Desk):** A 5-page contract is too big for one tiny courier pouch, so the packing clerk splits it into numbered chunks ("Chunk 1 of 5, for Mina's Accounting Desk") so Mina can reassemble them in order and ask for a resend if Chunk 3 gets lost.
3. **City-to-City Envelope (Routing Desk):** Next, the routing clerk puts each numbered chunk inside a **highway envelope** with "From: Dhaka Branch -> To: Chattogram Branch" so every sorting hub between cities knows which road to send it down.
4. **Local Van Tag (Local Delivery Desk):** Before loading onto a specific local van, the dispatcher puts a **local van tag** ("From Van Dock A -> To Next Hub Gate B") and a tamper-check seal on the back.
5. **Wheels Rolling on the Highway (Physical Road):** Finally, the sealed pouch is turned into actual physical motion — light flashes, radio waves, or electric pulses — zooming down the road to the next stop!

At Mina's office, the exact reverse happens: each desk strips off its own wrapper until Mina reads the original 5-page contract.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| **Manager A's 7-department textbook manual** | **OSI Reference Model (7 Layers)** -- ISO standard conceptual model separating networking into 7 distinct layers. |
| **Manager B's 4-department practical manual** | **TCP/IP Model (4 Layers)** -- Practical DARPA/Internet protocol suite model used on the real Internet. |
| **Raw letter content (Top Desks)** | **Data (Layers 7, 6, 5: Application, Presentation, Session)** -- User application payload before transport headers. |
| **Numbered chunks with desk numbers** | **Segment (Layer 4: Transport)** -- Data + TCP header (Source/Destination Port numbers, sequence numbers). |
| **City-to-city highway envelope** | **Packet (Layer 3: Network)** -- Segment + IP header (Source/Destination IP addresses for end-to-end routing). |
| **Local van tag + tamper seal** | **Frame (Layer 2: Data Link)** -- Packet + MAC header (hop-by-hop physical addresses) + FCS error-check trailer. |
| **Electric/light/radio pulses on the road** | **Bits (Layer 1: Physical)** -- Raw stream of binary `0`s and `1`s sent as electrical voltages, light pulses, or RF waves. |
| **Wrapping layer by layer going down** | **Encapsulation** -- Each layer adds its own header (and trailer at L2) to form a Protocol Data Unit (PDU). |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Part 1: OSI Model vs. TCP/IP Model

```text
   OSI Model (7 Layers)                TCP/IP Model (4 Layers)
+-------------------------+         +-------------------------+
| 7. Application          |         |                         |
| 6. Presentation         | <-----> | 4. Application          |
| 5. Session              |         |                         |
+-------------------------+         +-------------------------+
| 4. Transport            | <-----> | 3. Transport            |
+-------------------------+         +-------------------------+
| 3. Network              | <-----> | 2. Internet             |
+-------------------------+         +-------------------------+
| 2. Data Link            | <-----> | 1. Network Access       |
| 1. Physical             |         |    (Link Layer)         |
+-------------------------+         +-------------------------+
```

| Feature | OSI Model | TCP/IP Model |
|---|---|---|
| **Full Form** | Open Systems Interconnection | Transmission Control Protocol / Internet Protocol |
| **Developed By** | ISO (International Organization for Standardization) | DARPA / U.S. Department of Defense (DoD) |
| **Number of Layers** | **7 layers** | **4 layers** (sometimes drawn as 5 layers) |
| **Nature / Usage** | Theoretical reference & teaching model | Practical model powering the actual Internet |
| **Design Approach** | Model defined first, protocols fitted later (protocol-independent) | Protocols built first, model described afterward (protocol-dependent) |
| **Session & Presentation Layers** | Separate distinct layers (Layers 5 and 6) | Merged inside the Application layer |
| **Data Link & Physical Layers** | Separate distinct layers (Layers 2 and 1) | Combined into the Network Access (Link) layer |
| **Strictness of Layering** | Strict separation between layers | More flexible / pragmatic layering |
| **Transport Delivery** | Supports connection-oriented & connectionless modes | Supports reliable (**TCP**) and unreliable (**UDP**) delivery |

### Part 2: Relationship Among Data, Segment, Packet, (Frame,) and Bit in OSI

In the OSI model, the unit of information at each layer is called a **Protocol Data Unit (PDU)**. As a user's message travels down the sender's stack (**Encapsulation**), each layer wraps the upper layer's PDU inside its own header:

```text
L7-L5 (App/Pres/Sess) : [          DATA          ]
                                    |  + TCP/UDP Header (Ports, Seq#)
L4    (Transport)     : [ L4 Hdr |     DATA      ]  --> SEGMENT (TCP) / Datagram (UDP)
                                    |  + IP Header (Source & Dest IP)
L3    (Network)       : [ L3 Hdr | L4 Hdr | DATA ]  --> PACKET
                                    |  + MAC Header & FCS Trailer
L2    (Data Link)     : [L2 Hdr|L3|L4|DATA| FCS  ]  --> FRAME
                                    |  Convert to physical signals
L1    (Physical)      :  101101001011001010010101   --> BITS
```

1. **Data (Layers 7–5: Application, Presentation, Session):** The raw application message (such as an HTTP request or email body), formatted, encrypted, and session-managed.
2. **Segment (Layer 4: Transport):** The Transport layer breaks Data into manageable pieces and attaches a **TCP header** (containing source/destination port numbers, sequence numbers, and error checks). *(Note: when using UDP, this unit is called a Datagram.)*
3. **Packet (Layer 3: Network):** The Network layer takes the Segment and wraps it with an **IP header** (source IP, destination IP, TTL, protocol field) so routers can forward it across networks.
4. **Frame (Layer 2: Data Link):** Although the question jumps from Packet to Bit, mentioning **Frame** earns full marks: the Data Link layer wraps the Packet with source/destination **MAC addresses** and a **Frame Check Sequence (FCS)** trailer for hop-to-hop delivery.
5. **Bit (Layer 1: Physical):** The Physical layer converts the entire Frame into a raw sequence of binary **bits (`0` and `1`)** transmitted as electrical voltages (copper), light pulses (fiber), or radio waves (Wi-Fi).

At the receiver, **Decapsulation** reverses the chain: **Bits -> Frame -> Packet -> Segment -> Data**.

### Why This Works & Why Not

- **Why layered encapsulation works:** Each layer only reads its own header! A core Internet router only needs to inspect Layer 3 (**Packet** IP header) without needing to understand whether the hidden **Data** inside is a video call, a web page, or a bank transfer.
- **Why not skip layers and send raw Data directly as Bits?** Without **Segments** (ports), your computer could not separate a browser tab from a chat app; without **Packets** (IPs), routers could not route globally; without **Frames** (MAC + FCS), local switches could not detect corrupted bits on a wire.

## 4. Written Exam Blueprint & Common Traps

### High-Scoring Written Exam Structure (10 Marks)
1. **OSI vs TCP/IP Side-by-Side Diagram + 6-Row Table (5 marks):** Show layer mapping clearly (7 vs 4 layers) and contrast ISO vs DARPA, theoretical vs practical, protocol-independent vs protocol-specific.
2. **PDU Relationship Chain & ASCII Encapsulation Diagram (5 marks):** Define Data (L7-L5), Segment (L4), Packet (L3), briefly note Frame (L2) to show deep mastery, and Bit (L1), showing how each wraps the previous unit going down (Encapsulation) and unwraps going up (Decapsulation).

### Common Exam Traps
- **Trap 1:** Calling **Data** a "Network layer unit" — wrong! Data belongs to the upper layers (L7–L5); **Packet** is Layer 3 (Network).
- **Trap 2:** Claiming TCP/IP has "no reliable transport". Both OSI and TCP/IP support reliable (TCP) AND unreliable (UDP) transport options!
- **Trap 3:** Forgetting **Frame** between Packet and Bit — explicitly mentioning Layer 2 Frame as the bridge between Layer 3 Packet and Layer 1 Bits makes your answer airtight.
