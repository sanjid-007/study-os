---
id: bricm-2024-q3
title: The 7-Layer OSI Reference Model -- Layers, Functions & Protocols
track: ict
trackLabel: ICT & Computer
subject: networking
subjectLabel: Computer Networks
topic: OSI Reference Model
itemType: written
category: previous-year
examSlug: bricm-ame-2024
examInstitute: BRICM
examPost: Assistant Maintenance Engineer
examYear: 2024
examDate: "2024-02-24"
questionOrder: 3
hasErrata: false
inMistakeVault: false
quickSummary: "1. The OSI (Open Systems Interconnection) model by ISO divides network communication into 7 standard layers: Physical (1), Data Link (2), Network (3), Transport (4), Session (5), Presentation (6), and Application (7).\n2. Bottom 3 layers handle media/network delivery (Bits -> Frames -> Packets); Layer 4 guarantees end-to-end reliable transport (Segments); Top 3 layers handle dialogs, encryption/format, and user apps.\n3. Easy mnemonic from Layer 1 to 7: 'Please Do Not Throw Sausage Pizza Away' (Physical, Data Link, Network, Transport, Session, Presentation, Application)."
memoryHook: "A CEO sending a secret contract abroad goes through 7 office desks: write (App), translate/encrypt (Presentation), book the meeting window (Session), split into numbered folders (Transport), put city postcode (Network), hand to local courier (Data Link), and put on the highway wire (Physical)."
version: 1
tags:
  - osi-model
  - networking
  - protocols
  - iso
  - bricm
  - written
---

## Problem Statement

Write down the **OSI (Open Systems Interconnection) model**, explaining all seven layers along with their core functions, data units, and representative protocols/devices.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: Sending a Confidential Business Contract Overseas.**
Imagine a company director in Dhaka wants to send a 100-page confidential contract to a partner in London. Instead of one clerk doing everything, the company uses a strict **7-floor mailroom building**, where each floor adds one neatly labeled wrapper on the way down and removes it on the way up.

**Scene 2: Going Down the 7 Floors (Sender Side).**
- **Floor 7 (The Director's Desk):** Writes the actual business contract.
- **Floor 6 (The Translator & Locksmith):** Translates the contract into a common format, compresses the pages so it takes less space, and locks it with a secret cipher.
- **Floor 5 (The Receptionist):** Calls London to open a scheduled delivery window, sets checkpoints every 20 pages so if a storm hits they don't restart from page 1, and closes the call when finished.
- **Floor 4 (The Packing Supervisor):** Splits the 100 pages into 10 numbered envelopes (`1 of 10` to `10 of 10`) and demands a signed receipt for each envelope.
- **Floor 3 (The Route Planner):** Stamps the global city-to-city address (`Dhaka -> London`) so international sorting offices know which country to route it to.
- **Floor 2 (The Local Gatekeeper):** Puts each envelope inside a local mailbag tagged for the *very next* transfer truck and checks that no bag tore open during the short trip.
- **Floor 1 (The Highway & Trucks):** Actually drives the physical trucks over asphalt roads, bridges, and cables.

**Scene 3: Going Up the 7 Floors (Receiver Side).**
When the bags arrive in London, Floors 1 through 7 peel off each wrapper in exact reverse order until the London director reads the crisp, clean contract. Even if Dhaka and London use completely different brands of trucks or filing cabinets, they can still work together smoothly because every floor follows one universal rulebook!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| 7-floor universal mailroom rulebook | **ISO OSI 7-Layer Reference Model:** Vendor-neutral blueprint for interoperable computer networking |
| Floor 7 (Director writing contract) | **Layer 7 -- Application Layer:** Network services for user apps (`HTTP`, `SMTP`, `FTP`, `DNS`) |
| Floor 6 (Translator, compressor, locksmith) | **Layer 6 -- Presentation Layer:** Data encoding, compression, and encryption (`TLS/SSL`, `JPEG`, `ASCII/UTF-8`) |
| Floor 5 (Receptionist managing call & checkpoints) | **Layer 5 -- Session Layer:** Opens, synchronizes (checkpoints), and closes communication sessions (`NetBIOS`, `RPC`) |
| Floor 4 (Packing supervisor numbering envelopes & receipts) | **Layer 4 -- Transport Layer:** Process-to-process delivery via ports, segmentation, flow & error control (`TCP`, `UDP`) |
| Floor 3 (Route planner stamping city address) | **Layer 3 -- Network Layer:** Logical addressing (`IP`) and cross-network packet routing (`IP`, `ICMP`, `OSPF`, Routers) |
| Floor 2 (Local gatekeeper tagging next hop & checking damage) | **Layer 2 -- Data Link Layer:** Hop-to-hop framing, `MAC` addressing, and local error detection (`Ethernet`, `Wi-Fi`, Switches) |
| Floor 1 (Physical highway and trucks) | **Layer 1 -- Physical Layer:** Raw bit transmission as voltage, light, or radio waves (Cables, Fiber, Hubs, Repeaters) |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Complete 7-Layer OSI Reference Table

| Layer # | Layer Name | Data Unit (PDU) | Core Functions | Key Protocols & Devices |
|---|---|---|---|---|
| **7** | **Application** | Data | User-facing network services (web, email, file transfer, name lookup) | `HTTP/HTTPS`, `FTP`, `SMTP`, `DNS`, `DHCP`, `SSH` |
| **6** | **Presentation** | Data | Character encoding/translation, data compression, encryption/decryption | `SSL/TLS`, `MIME`, `ASCII`, `UTF-8`, `JPEG`, `MPEG` |
| **5** | **Session** | Data | Session establishment, maintenance, dialog control, checkpointing, teardown | `RPC`, `NetBIOS`, `PPTP`, `SIP` |
| **4** | **Transport** | Segment / Datagram | End-to-end process delivery (port numbers), segmentation, reliability, flow control | `TCP`, `UDP`, Firewalls, L4 Load Balancers |
| **3** | **Network** | Packet | Logical addressing (IP), path selection, packet forwarding/routing across networks | `IPv4`, `IPv6`, `ICMP`, `RIP`, `OSPF`, **Routers** |
| **2** | **Data Link** | Frame | Framing, physical addressing (`MAC`), error detection (`CRC`), access control (`CSMA`) | `Ethernet`, `Wi-Fi (802.11)`, `PPP`, **Switches**, **Bridges**, **NIC** |
| **1** | **Physical** | Bits (`0`/`1`) | Bit-level signaling (electrical/optical/RF), connectors, voltage, bit rate, topology | Twisted-pair, Fiber, Coaxial, **Hubs**, **Repeaters** |

### Encapsulation & Decapsulation Flow

```text
Sender (Top -> Bottom: Encapsulation)          Receiver (Bottom -> Top: Decapsulation)
  [7. Application]   Data                        [7. Application]   Data
        |                                               ^
  [6. Presentation]  Encoded/Encrypted Data      [6. Presentation]  Decrypted/Decoded
        |                                               ^
  [5. Session]       Session Info + Data         [5. Session]       Session Check
        |                                               ^
  [4. Transport]     [TCP/UDP Hdr | Data]        [4. Transport]     Strip L4 Header
        |                                               ^
  [3. Network]       [IP Hdr | Segment]          [3. Network]       Strip L3 Header
        |                                               ^
  [2. Data Link]     [MAC Hdr | Packet | FCS]    [2. Data Link]     Verify FCS & Strip L2
        |                                               ^
  [1. Physical]      010110101... (Wire/Air) ---> [1. Physical]     Receive Raw Bits
```

### Grouping the 7 Layers

- **Upper Layers (Layers 5, 6, 7 -- Host / Software Layers):** Focus on application logic, user interfaces, data format, and session state. Implemented almost entirely in software.
- **Transport Layer (Layer 4 -- The Bridge):** Connects software applications to the underlying network delivery infrastructure.
- **Lower Layers (Layers 1, 2, 3 -- Media / Network Layers):** Focus on moving raw bits, frames, and packets reliably across physical links and routers. Implemented in hardware + OS kernels.

### Why This Works & Why Not

- **Why the OSI model exists even though the Internet runs on TCP/IP:** The OSI model is a **conceptual reference and troubleshooting framework**. When an engineer says *"it's a Layer-2 switch loop"* or *"a Layer-3 routing bug"* or *"a Layer-7 WAF block,"* every engineer on Earth instantly knows which subsystem to inspect!
- **Why Data Link (L2) and Network (L3) BOTH have addresses:** A `MAC` address (Layer 2) is flat and only works inside one local link — it changes at every single router hop. An `IP` address (Layer 3) is hierarchical (like country + city) and stays fixed from original sender to final destination so routers can route globally.
- **Why pure OSI protocols were not adopted by the Internet:** OSI's strict 7-layer implementation became overly complex and slow to standardize, while TCP/IP was already deployed, simple, and free. Today we **build with TCP/IP** and **teach/troubleshoot with OSI**.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Checklist
1. **State the full form and creator:** OSI = **Open Systems Interconnection**, developed by **ISO** (International Organization for Standardization) in 1984.
2. **List all 7 layers in exact order** (either 7 down to 1 or 1 up to 7 — always number them explicitly so there is zero ambiguity!).
3. **Include a clean summary table** with **Layer Number, Layer Name, PDU (Data Unit), Main Role, and 2 Protocols/Devices** for every single layer.
4. **Draw the vertical encapsulation flow** showing headers being added going down and stripped going up.

### High-Yield Exam Traps
1. **Reversing Layer Numbers:** Layer 1 is **Physical** (bottom) and Layer 7 is **Application** (top) — NEVER number Application as Layer 1! Use **"Please Do Not Throw Sausage Pizza Away"** from Layer 1 upward.
2. **Mixing Up Data Link vs. Network:** **Switches** and **MAC addresses** belong to **Layer 2 (Data Link)**; **Routers** and **IP addresses** belong to **Layer 3 (Network)**.
3. **Forgetting Encryption Belongs to Layer 6:** Exam questions frequently ask *"Which OSI layer handles encryption and compression?"* The answer is **Layer 6 (Presentation Layer)**, not Layer 5 or Layer 7.
