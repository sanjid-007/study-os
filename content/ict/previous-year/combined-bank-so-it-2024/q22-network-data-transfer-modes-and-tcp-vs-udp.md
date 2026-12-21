---
id: cb-so-it-2024-q22
title: Network Data Transfer Modes (Simplex, Half-Duplex, Full-Duplex) & TCP vs. UDP
track: ict
trackLabel: ICT & Computer
subject: networking
subjectLabel: Computer Networks
topic: Transmission Modes & Transport Layer Protocols (TCP vs. UDP)
itemType: written
category: previous-year
examSlug: combined-bank-so-it-2024
examInstitute: Combined Bank
examPost: Senior Officer (IT)
examYear: 2024
examDate: "2024-05-17"
examAuthority: BIBM
questionOrder: 22
hasErrata: false
inMistakeVault: true
quickSummary: "1. Three data transmission modes exist: Simplex (one-way only, e.g., keyboard/TV broadcast), Half-Duplex (two-way, but ONE at a time taking turns, e.g., walkie-talkie/legacy Hub), and Full-Duplex (two-way SIMULTANEOUSLY, e.g., phone call/modern Ethernet Switch).\n2. TCP (Transmission Control Protocol) is Layer-4 connection-oriented (3-way handshake), reliable (ACKs, retransmission, ordered delivery, flow & congestion control), slower, with a 20-60 byte header (HTTP/HTTPS, SSH, SMTP, Banking).\n3. UDP (User Datagram Protocol) is Layer-4 connectionless, best-effort/unreliable (no handshake, no ACK/retransmit), ultra-fast with a fixed 8-byte header (DNS, VoIP, Live Video, Online Gaming, DHCP)."
memoryHook: "Modes = One-way street (Simplex), One-lane bridge taking turns (Half-Duplex), Two-lane highway (Full-Duplex). TCP = Registered courier with signed receipt (20B header); UDP = Postcard tossed fast with no receipt (8B header)."
version: 1
tags:
  - networking
  - transmission-modes
  - simplex-half-full-duplex
  - tcp-vs-udp
  - transport-layer
  - combined-bank
  - written
---

## Problem Statement

**How many types of modes are used in data transferring through networks? Briefly explain those modes. Differentiate between TCP and UDP.**

---

## Part 1: Network Data Transfer (Transmission) Modes

### Story Analogy: Three Types of Roads

Think of data traveling between Device A and Device B like cars on three kinds of streets:
1. **Simplex = One-Way Street:** Cars can **only** drive from A to B -- never backward. Just like an FM radio tower broadcasting to your car stereo: you can listen, never talk back!
2. **Half-Duplex = Single-Lane Narrow Bridge:** Cars can travel in **both** directions, *but only one direction at a time*! Police officers on a **walkie-talkie** say *"Over!"* before the other person can speak.
3. **Full-Duplex = Divided Two-Lane Highway:** Cars stream smoothly from A to B **and** from B to A at the **exact same millisecond** without ever waiting -- just like a regular mobile phone call where both people can talk and hear simultaneously!

```
  1. SIMPLEX (Unidirectional):
     [ Sender A ] ---------------------> [ Receiver B ]

  2. HALF-DUPLEX (Bidirectional, Alternate / One at a time):
     [ Station A ] --------------------> [ Station B ]   (at time t1)
     [ Station A ] <-------------------- [ Station B ]   (at time t2)

  3. FULL-DUPLEX (Bidirectional, Simultaneous):
     [ Station A ] ===================> [ Station B ]
     [ Station A ] <=================== [ Station B ]   (both at once!)
```

### The Three Data Transfer Modes Explained

1. **Simplex Mode (Unidirectional):**
   - Communication flows strictly in **one fixed direction**: one device only transmits, and the other only receives.
   - The entire channel capacity goes to that single direction.
   - **Examples:** Keyboard $\rightarrow$ CPU, CPU $\rightarrow$ Monitor, TV/FM Radio broadcasting, CCTV camera feed to display.
2. **Half-Duplex Mode (Bidirectional, Non-Simultaneous):**
   - Both stations can transmit and receive, **but not at the same time** -- when one sends, the other must only listen.
   - Full channel capacity is dedicated to whichever side is transmitting, making collisions possible if both talk at once.
   - **Examples:** Walkie-talkies, CB radio, legacy Ethernet hubs (CSMA/CD), standard Wi-Fi radio channel sharing.
3. **Full-Duplex Mode (Bidirectional, Simultaneous):**
   - Both stations can send and receive data **at the exact same time** using two physically separate paths (e.g., separate wire pairs/fibers) or frequency/time multiplexing.
   - Delivers the highest throughput and eliminates half-duplex collisions.
   - **Examples:** Telephone / VoIP networks, modern switched Ethernet (`1 Gbps` / `10 Gbps` full-duplex links), fiber-optic backbones.

| Feature | Simplex | Half-Duplex | Full-Duplex |
|---|---|---|---|
| **Direction of Flow** | One direction only | Both directions, **one at a time** | Both directions **simultaneously** |
| **Performance / Utilization** | Lowest (one-way only) | Moderate (turn-taking delay) | **Highest** (simultaneous two-way) |
| **Collision Risk** | None | Possible (shared medium) | None (dedicated send/receive paths) |
| **Examples** | Keyboard, Radio/TV broadcast | Walkie-talkie, Ethernet Hub | Telephone call, Ethernet Switch |

---

## Part 2: TCP vs. UDP (OSI Layer 4 -- Transport Layer)

### Story Analogy: Signed Registered Courier vs. Fast Postcards

Suppose you need to send a 10-page document across the city:
- **TCP (Transmission Control Protocol)** is a **Registered Courier Service**:
  - First, the courier calls the receiver to confirm they are home (**3-Way Handshake: `SYN -> SYN-ACK -> ACK`**).
  - Pages are numbered `1` to `10` (**Sequence Numbers**). The receiver signs a receipt for every batch (**ACK**). If Page 4 gets lost in the rain, the courier automatically **re-sends Page 4**, and slows down if city traffic jams (**Congestion Control**). Zero missing pages -- slightly slower!
- **UDP (User Datagram Protocol)** is **throwing 10 Postcards into an express chute**:
  - No phone call first (**Connectionless**), no receipts (**No ACKs**), no re-sending lost cards, and they might arrive out of order!
  - Why would anyone use UDP? Think of a **live Zoom video call or online shooter game**: if 1 video frame from 2 seconds ago got dropped, pausing the entire live call to wait for an old frame would ruin the conversation -- speed and low latency matter far more than perfection!

### Comprehensive TCP vs. UDP Comparison Table

| Feature | TCP (Transmission Control Protocol) | UDP (User Datagram Protocol) |
|---|---|---|
| **Connection Model** | **Connection-oriented** (establishes session via **3-Way Handshake** before data transfer; closes via 4-way FIN teardown) | **Connectionless** (fires datagrams immediately with zero handshake overhead) |
| **Reliability** | **Reliable** -- guarantees delivery via Sequence Numbers, ACKs, Checksums, and Retransmissions | **Unreliable / Best-Effort** -- no delivery guarantee, no ACKs, no automatic retransmission (optional checksum only) |
| **Data Ordering** | **Ordered** -- reassembles segments in exact sequence before handing to the app | **Unordered** -- datagrams may arrive out of sequence or duplicated |
| **Flow & Congestion Control** | **Yes** -- Sliding Window (Flow Control) + Slow Start / AIMD (Congestion Control) | **No** -- sends at whatever rate the application produces |
| **Header Size** | **20 bytes** minimum (up to **60 bytes** with options) -> higher overhead | **8 bytes** fixed (Source Port, Dest Port, Length, Checksum) -> ultra-lightweight |
| **Speed & Latency** | Slower / higher latency due to handshake, ACKs, and retransmissions | **Faster / minimal latency** |
| **Data Transmission Unit** | Byte-stream oriented (**Segments**) | Message/Packet oriented (**Datagrams**) |
| **Broadcasting / Multicasting** | **Not supported** (strictly point-to-point unicast) | **Supported** (ideal for DHCP discovery, streaming multicast) |
| **Common Applications & Ports** | **HTTP/HTTPS (80/443)**, **SSH (22)**, **FTP (21)**, **SMTP (25)**, Core Banking APIs, File Downloads | **DNS (53)**, **DHCP (67/68)**, **SNMP (161)**, **TFTP (69)**, VoIP, Live Video Streaming, Online Gaming, QUIC/HTTP3 |

## Written Exam Angle (Full-Marks Structure)

1. **Part 1:** State *"There are **3** transmission modes: Simplex, Half-Duplex, and Full-Duplex"*, draw the quick arrow diagram, give a 2-line definition + 2 concrete examples for each.
2. **Part 2:** Present a crisp **8–10 row TCP vs. UDP comparison table** covering Connection model, Reliability, Ordering, Flow/Congestion Control, Header Size (`20–60B` vs `8B`), Speed, Broadcast support, and Real-World Protocols/Ports.

## Exam Tips & Common MCQ Traps

- **Header Size Numbers (Guaranteed MCQ!):** **TCP header = 20 bytes** (min, up to 60 bytes); **UDP header = 8 bytes** fixed (4 fields $\times$ 2 bytes each: Source Port, Destination Port, Length, Checksum).
- **DNS Uses BOTH UDP and TCP:** Standard DNS queries use **UDP port 53** for speed, while large responses (>512 bytes / DNSSEC) and **Zone Transfers** switch to **TCP port 53**!
- **HTTP/3 (QUIC) Twist:** HTTP/1.1 and HTTP/2 run over **TCP**, whereas modern **HTTP/3** runs over **QUIC on top of UDP** (implementing custom reliability and faster handshakes in user space)!
