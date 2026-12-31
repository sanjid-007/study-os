---
id: bpsc-ap-cse-2023-q2a
title: Seven Layers of the OSI Model in Top-Down Order
track: ict
trackLabel: ICT & Computer
subject: networking
subjectLabel: Computer Networks
topic: OSI Reference Model
itemType: written
category: previous-year
difficulty: easy
examSlug: bpsc-ap-cse-2023
examInstitute: "BPSC (Multiple Ministry)"
examPost: "Assistant Programmer (CSE)"
examYear: 2023
examDate: "2023-07-19"
examAuthority: "BPSC"
questionOrder: 3
hasErrata: false
inMistakeVault: false
quickSummary: "1. In strict top-down order (Layer 7 down to Layer 1), the seven OSI layers are: Application, Presentation, Session, Transport, Network, Data Link, and Physical.\n2. At the sender, user data travels downward from Layer 7 to Layer 1 gaining headers (encapsulation); at the receiver, it travels upward from Layer 1 to Layer 7 stripping headers (decapsulation).\n3. Remember top-down order instantly with the mnemonic: All People Seem To Need Data Processing."
memoryHook: "All People Seem To Need Data Processing — Application (7), Presentation (6), Session (5), Transport (4), Network (3), Data Link (2), Physical (1): like writing a letter (7), translating & sealing it (6), opening a phone schedule (5), splitting into numbered parcels (4), writing city zip codes (3), putting local apartment numbers on boxes (2), and loading them onto delivery trucks (1)!"
version: 1
tags:
  - osi-model
  - networking
  - tcp-ip
  - layers
  - bpsc-ap-cse
  - bpsc
  - written
---

## Problem Statement

List down the **layers of the OSI model** in **top-down manner**. *(4 marks)*

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 — Mailing a Confidential Multi-Page Report Abroad:** Imagine a company director in Dhaka sending a 20-page confidential business report to a partner office in Tokyo. Rather than one person doing every single job, seven specialized office floors pass the package straight **downward** from the top executive floor to the ground-floor loading dock:
- **Floor 7 (Executive Desk):** The director writes the actual business report.
- **Floor 6 (Translation & Seal Room):** A translator converts the text into a common agreed language, compresses bulky charts, and seals the pages in a tamper-proof privacy lock.
- **Floor 5 (Meeting Coordinator):** Calls Tokyo to open an official delivery window and keeps track of checkpoints in case the conversation drops halfway.
- **Floor 4 (Parcel Splitting Desk):** Splits the thick 20-page report into numbered envelopes (`1 of 4`, `2 of 4`, `3 of 4`, `4 of 4`) and requests signed receipts so no page goes missing.
- **Floor 3 (International Routing Desk):** Stamps the global destination address (country and city) and chooses the best international route across airports.
- **Floor 2 (Local Courier Counter):** Places each envelope into a local delivery crate marked with the exact next building's door number and stamps a quick damage-check code.
- **Floor 1 (Ground Loading Dock):** Loads the physical crates onto vans, planes, and wires to actually travel across the world!

**Scene 2 — Unpacking in Tokyo:** When the crates arrive in Tokyo, the exact same seven floors work in reverse — from Ground Floor 1 upward to Executive Floor 7 — unwrapping one layer at each floor until the Tokyo partner reads the clean report.

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
|---|---|
| Floor 7 — Executive writing the report | **Layer 7: Application Layer** (user-facing protocols: HTTP, SMTP, DNS, FTP) |
| Floor 6 — Translation, compression & privacy lock | **Layer 6: Presentation Layer** (encoding, encryption/TLS, compression) |
| Floor 5 — Opening/syncing the delivery window | **Layer 5: Session Layer** (dialog control, session setup & checkpointing) |
| Floor 4 — Splitting into numbered envelopes with receipts | **Layer 4: Transport Layer** (segmentation, TCP/UDP, ports, reliability) |
| Floor 3 — Stamping global city address & picking route | **Layer 3: Network Layer** (IP addressing, logical routing across networks) |
| Floor 2 — Local next-door address & damage-check stamp | **Layer 2: Data Link Layer** (MAC framing, CRC error check, local switching) |
| Floor 1 — Loading physical vans and cables | **Layer 1: Physical Layer** (raw binary bits over copper, fiber, or radio) |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Top-Down OSI Reference Model Diagram

The **OSI (Open Systems Interconnection)** model (standardized by ISO) organizes network communication into **7 hierarchical layers**. Listed strictly **top-down (Layer 7 $\to$ Layer 1)**:

```text
   Transmit Data (Sender)                              Receive Data (Receiver)
            |                                                     ^
            v                                                     |
    +-------------------------------------------------------------+
    |  Layer 7 : Application Layer    (PDU: Data)                 |
    +-------------------------------------------------------------+
    |  Layer 6 : Presentation Layer   (PDU: Data)                 |
    +-------------------------------------------------------------+
    |  Layer 5 : Session Layer        (PDU: Data)                 |
    +-------------------------------------------------------------+
    |  Layer 4 : Transport Layer      (PDU: Segment / Datagram)   |
    +-------------------------------------------------------------+
    |  Layer 3 : Network Layer        (PDU: Packet)               |
    +-------------------------------------------------------------+
    |  Layer 2 : Data Link Layer      (PDU: Frame)                |
    +-------------------------------------------------------------+
    |  Layer 1 : Physical Layer       (PDU: Bits)                 |
    +-------------------------------------------------------------+
            |                                                     ^
            +================== Physical Link ====================+
```

### Complete Top-Down Layer Reference Table

| Order | Layer Name | Data Unit (PDU) | Core Responsibility | Common Protocols / Devices |
|---|---|---|---|---|
| **Layer 7** | **Application** | Data | Provides network services directly to user applications | HTTP/HTTPS, DNS, SMTP, FTP, SSH |
| **Layer 6** | **Presentation** | Data | Data translation, character encoding, compression, encryption | ASCII/UTF-8, JPEG, TLS/SSL formatting |
| **Layer 5** | **Session** | Data | Establishes, manages, synchronizes, and terminates sessions | NetBIOS, RPC, SQL sessions |
| **Layer 4** | **Transport** | Segment / Datagram | End-to-end process delivery, port addressing, flow & error control | TCP, UDP |
| **Layer 3** | **Network** | Packet | Logical addressing and path routing across different networks | IPv4, IPv6, ICMP, OSPF; **Router** |
| **Layer 2** | **Data Link** | Frame | Node-to-node local delivery, MAC addressing, framing, error detection | Ethernet, Wi-Fi (802.11), PPP; **Switch** |
| **Layer 1** | **Physical** | Bits (`0`/`1`) | Transmits raw bit streams as electrical, optical, or radio signals | Fiber, UTP cables, Hubs, Repeaters |

### Quick Mnemonic (Top-Down: 7 $\to$ 1)

> **A**ll **P**eople **S**eem **T**o **N**eed **D**ata **P**rocessing
> (**A**pplication $\to$ **P**resentation $\to$ **S**ession $\to$ **T**ransport $\to$ **N**etwork $\to$ **D**ata Link $\to$ **P**hysical)

### Why This Works & Why Not

- **Why layering works:** Modularity! You can upgrade your Physical & Data Link layer from copper Ethernet to Wi-Fi 6 or fiber optic without rewriting a single line of HTTP (Layer 7) or TCP (Layer 4). Different vendors can interoperate smoothly because each layer honors strict interfaces.
- **Why one giant monolithic protocol fails:** Without layered separation, every web browser or email app would have to handle electrical voltages, Wi-Fi collisions, global routing tables, and packet retries directly — making upgrades and cross-vendor compatibility impossible.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. List all 7 layers **strictly top-down from Layer 7 down to Layer 1** (`7. Application` -> `6. Presentation` -> `5. Session` -> `4. Transport` -> `3. Network` -> `2. Data Link` -> `1. Physical`).
2. Draw the neat vertical 7-layer stack diagram showing `Transmit Data` going downward on the left, `Physical Link` at the bottom, and `Receive Data` going upward on the right.
3. Include a concise 1-line role and PDU (`Data`, `Segment`, `Packet`, `Frame`, `Bits`) for each layer to lock in full 4/4 marks.

### High-Yield Exam Traps
- **Trap 1 — Listing Bottom-Up instead of Top-Down!** The question explicitly demands **"top-down manner"**! Starting from Physical (Layer 1) at the top violates the exact instruction. Always put **Layer 7: Application** at the very top and **Layer 1: Physical** at the bottom.
- **Trap 2 — Swapping Presentation (6) and Session (5):** Check with *All **P**eople **S**eem...* — **P**resentation (6) always sits directly *above* **S**ession (5).
