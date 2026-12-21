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
quickSummary: "1. Bottom-up OSI layers (Please Do Not Throw Sausage Pizza Away): 1 Physical (Bits), 2 Data Link (Frames), 3 Network (Packets), 4 Transport (Segments/Datagrams), 5 Session, 6 Presentation, 7 Application.\n2. Core protocols: L1 Ethernet PHY/RS-232/Fiber, L2 Ethernet 802.3/Wi-Fi 802.11/PPP/ARP, L3 IPv4/IPv6/ICMP/OSPF, L4 TCP/UDP, L5 NetBIOS/RPC, L6 TLS-SSL/MIME/JPEG, L7 HTTP/HTTPS/SMTP/FTP/DNS.\n3. Encapsulation adds headers top-down (L7 -> L1), and ONLY Layer 2 adds both a Header and a Trailer (FCS/CRC)."
memoryHook: "Please Do Not Throw Sausage Pizza Away (Physical -> Application) is a 7-desk international courier pipeline where each desk adds its own label so you can swap cargo trucks for jets without rewriting the CEO's letter!"
version: 2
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

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: The Confidential Contract Starts at the Top Desk.**
Imagine a business founder in Dhaka sending an urgent, confidential 500-page Bangla contract to a partner office in Tokyo. Rather than forcing the founder to drive a cargo truck across continents, the company runs a smooth seven-desk dispatch chain. At **Desk 7**, the founder simply writes the contract. At **Desk 6**, a language specialist translates the pages into an agreed standard format, compresses the bulky stack neatly, and locks it inside a secret coded safe so snoops cannot read a single word. At **Desk 5**, a coordinator rings Tokyo's reception desk to open an official delivery conversation, track conversation turns, and place bookmark checkpoints so a sudden phone drop doesn't force starting over from page one.

**Scene 2: Packing, Global Addressing, Local Handoffs, and Physical Roads.**
At **Desk 4**, the packing supervisor splits the heavy contract into five numbered crates (`Crate 1 of 5` to `Crate 5 of 5`) and chooses either signed delivery receipts with re-shipping for lost crates or fast, lightweight postcards with no receipt. At **Desk 3**, the international postmaster stamps the final city and country destination on every crate so global hubs know which route leads toward Tokyo. At **Desk 2**, each local delivery van only worries about the *next* warehouse gate along one hop — stamping the local gate ID on the front AND attaching a tamper-check weight seal on the back of every crate! Finally, at **Desk 1**, actual asphalt roads, cargo planes, and sea lanes move the physical crates from Dhaka to Tokyo.

**Scene 3: Unwrapping in Reverse — and Why Seven Desks Beat One.**
When the crates land in Tokyo, Tokyo's seven desks unwrap them from **Desk 1 up to Desk 7**: checking the weight seal, verifying the city address, reassembling crates 1 through 5 in order, verifying the checkpoint, unlocking the safe, translating back, and placing the crisp contract onto the Tokyo partner's desk. Notice the magic of splitting the job into seven independent desks: if the transport company upgrades from propeller planes to high-speed jets at Desk 1, the founder at Desk 7 never has to change how contracts are written!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Desk 7: Founder writing the contract | **Layer 7 — Application Layer** (PDU: Data) — user-facing network services (`HTTP`, `HTTPS`, `SMTP`, `FTP`, `DNS`, `POP3`, `IMAP`, `DHCP`, `SNMP`) |
| Desk 6: Translator, folder & secret safe locker | **Layer 6 — Presentation Layer** (PDU: Data) — syntax translation, compression, and encryption (`TLS/SSL`, `MIME`, `ASCII`, `UTF-8`, `JPEG`, `MPEG`) |
| Desk 5: Coordinator opening dialogue & checkpoints | **Layer 5 — Session Layer** (PDU: Data) — dialog control, session setup, synchronization checkpoints, and teardown (`NetBIOS`, `RPC`, `PPTP`, `SMB`) |
| Desk 4: Packing supervisor numbering crates & receipts | **Layer 4 — Transport Layer** (PDU: Segment / Datagram) — end-to-end process delivery via ports, segmentation, flow & error control (`TCP`, `UDP`, `SCTP`) |
| Desk 3: Postmaster stamping city/country route | **Layer 3 — Network Layer** (PDU: Packet) — logical addressing and multi-hop routing across networks (`IPv4`, `IPv6`, `ICMP`, `OSPF`, `BGP`, `IPsec`) |
| Desk 2: Local van checking next gate + front/back seal | **Layer 2 — Data Link Layer** (PDU: Frame) — hop-to-hop delivery, MAC addressing, and error detection via Header + Trailer (`Ethernet 802.3`, `Wi-Fi 802.11`, `PPP`, `ARP`, `HDLC`) |
| Desk 1: Physical roads, planes & sea lanes | **Layer 1 — Physical Layer** (PDU: Bits) — raw electrical, optical, or radio transmission (`100BASE-TX`, `RS-232`, `DSL`, `Optical Fiber`, `USB`, `Bluetooth PHY`) |
| Packing top-down in Dhaka & unwrapping bottom-up in Tokyo | **Encapsulation & Decapsulation** — adding layer headers on transmit (L7 -> L1) and stripping them in reverse order on receive (L1 -> L7) |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Complete 7-Layer OSI Reference Table

The **ISO/OSI Reference Model** divides network communication into **7 modular layers** (numbered **Layer 1** at the bottom to **Layer 7** at the top):

| Layer # | Layer Name | PDU (Data Unit) | Primary Responsibility | Core Protocols & Standards | Key Hardware |
|---|---|---|---|---|---|
| **Layer 7** | **Application** | Data | End-user network interfaces & services | `HTTP`, `HTTPS`, `SMTP`, `FTP`, `DNS`, `POP3`, `IMAP`, `DHCP`, `SNMP`, `SSH` | Application Gateway / L7 Firewall |
| **Layer 6** | **Presentation** | Data | Data format translation, encryption, compression | `TLS/SSL`, `MIME`, `ASCII`, `UTF-8`, `JPEG`, `GIF`, `MPEG` | Gateway / Software |
| **Layer 5** | **Session** | Data | Establishing, synchronizing & terminating sessions | `NetBIOS`, `RPC`, `PPTP`, `SMB`, `SAP`, `L2TP` | Gateway / OS APIs |
| **Layer 4** | **Transport** | Segment (TCP) / Datagram (UDP) | End-to-end delivery, port multiplexing, reliability & flow control | `TCP`, `UDP`, `SCTP` | Stateful Firewall / Load Balancer |
| **Layer 3** | **Network** | Packet | Logical IP addressing & best-path routing | `IPv4`, `IPv6`, `ICMP`, `OSPF`, `BGP`, `RIP`, `IGMP`, `IPsec` | Router / Layer-3 Switch |
| **Layer 2** | **Data Link** | Frame | Node-to-node local delivery, MAC addressing, framing & CRC error check | `Ethernet (IEEE 802.3)`, `Wi-Fi (IEEE 802.11)`, `PPP`, `ARP`, `HDLC`, `Frame Relay`, `STP` | Switch / Bridge / NIC |
| **Layer 1** | **Physical** | Bits | Transmitting raw binary signals over physical media | `100BASE-TX`, `RS-232`, `ISDN`, `DSL`, `SONET/SDH`, `USB`, `Bluetooth PHY` | Hub / Repeater / Cables / Fiber |

### Encapsulation & Decapsulation Walkthrough (Sending an HTTP Request)

```text
  Sender (Top-Down Encapsulation)            Receiver (Bottom-Up Decapsulation)
  +--------------------------------+         +--------------------------------+
  | L7 Application  [  HTTP Data  ]|         | L7 Application  [  HTTP Data  ]|
  | L6 Presentation [  TLS Data   ]|         | L6 Presentation [  TLS Data   ]|
  | L5 Session      [  Sync Data  ]|         | L5 Session      [  Sync Data  ]|
  | L4 Transport    [TCP|  Data   ]| Segment | L4 Transport    [TCP|  Data   ]|
  | L3 Network      [IP | Segment ]| Packet  | L3 Network      [IP | Segment ]|
  | L2 Data Link [MAC|Packet|FCS]  | Frame   | L2 Data Link [MAC|Packet|FCS]  |
  | L1 Physical  1011001010110...  |  Bits   | L1 Physical  1011001010110...  |
  +---------------+----------------+         +----------------+---------------+
                  |              Physical Medium              ^
                  +-------------------------------------------+
```

Notice the exact structural trace on a single hop:
- **L4 (`TCP` header)** attaches Source/Destination **Port numbers** (e.g., `51234 -> 443`) so the receiver hands data to the exact app.
- **L3 (`IP` header)** attaches Source/Destination **IP addresses** that stay end-to-end (barring NAT).
- **L2 (`Ethernet` header + `FCS` trailer)** attaches Source/Destination **MAC addresses** (rewritten at every router hop!) plus a **Frame Check Sequence (CRC)** trailer to detect corrupted bits on that wire.

### Why This Works & Why Not

- **Why a Layered Architecture Works:** Strict **modularity and vendor interoperability**. Upgrading Layer 1/2 from Ethernet copper to Wi-Fi 6 requires zero changes to `IP` (L3), `TCP` (L4), or `HTTP` (L7). Troubleshooting also becomes systematic (check L1 cable -> L2 link -> L3 ping -> L4 port -> L7 service).
- **Why Not Build One Monolithic All-in-One Protocol:** If web browsers had to know whether data travels over fiber, 5G radio, or twisted-pair copper, every new hardware invention would break every application on the Internet!
- **Why OSI Is Mostly a Teaching/Reference Model While TCP/IP Runs the Real Internet:** The real Internet runs the streamlined 4-layer **TCP/IP model** (combining OSI Layers 5–7 into Application and Layers 1–2 into Network Access), because separate Session/Presentation protocols proved redundant in practice — yet engineers still speak in OSI layer numbers ("Layer 2 switch", "Layer 3 router", "Layer 7 load balancer").

## 4. Written Exam Blueprint & Common Traps

### Exam-Sheet Checklist (For Full Marks)
1. **List all 7 layers in strict numbered order** (either Layer 7 down to Layer 1, or Layer 1 up to Layer 7 — always write the layer number explicitly!).
2. **Pair each layer with its PDU** (`Data`, `Segment/Datagram`, `Packet`, `Frame`, `Bits`) and **3–4 verified, typo-free protocols**.
3. **Sketch the Encapsulation arrow diagram** (`L7 -> L1 -> Medium -> L1 -> L7`) to visually lock in full marks.

### High-Yield Exam Traps
1. **Header + Trailer Trap:** **Layer 2 (Data Link)** is the **ONLY** OSI layer that adds *both* a **Header** and a **Trailer** (the Ethernet FCS/CRC checksum).
2. **Hardware Device Layer Trap:** Hub/Repeater = **Layer 1**; Switch/Bridge = **Layer 2**; Router = **Layer 3**; Application Proxy/Firewall = **Layer 7**. Never call a standard Switch a Layer 3 device or a Hub a Layer 2 device.
3. **ARP & MPLS Boundary Trap:** `ARP` (Address Resolution Protocol) translates L3 IP addresses to L2 MAC addresses and is classically placed at **Layer 2 (Data Link / L2–L3 boundary)**; `MPLS` is nicknamed a **"Layer 2.5"** WAN protocol.
