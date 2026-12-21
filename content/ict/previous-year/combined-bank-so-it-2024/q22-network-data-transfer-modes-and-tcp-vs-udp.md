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
quickSummary: "1. Three network data transfer modes exist: Simplex (one-way only, e.g., keyboard, FM radio/TV), Half-Duplex (two-way, ONE direction at a time taking turns, e.g., walkie-talkie, legacy Ethernet Hub), and Full-Duplex (two-way SIMULTANEOUSLY, e.g., telephone call, modern Ethernet Switch).\n2. TCP is Layer-4 connection-oriented (3-way handshake), reliable (ACKs, retransmission, ordered byte stream, flow & congestion control), slower, with a 20-60 byte header (HTTP/HTTPS, SSH, SMTP, Banking).\n3. UDP is Layer-4 connectionless, best-effort/unreliable (no handshake, no ACKs/retransmits), ultra-fast with a fixed 8-byte header supporting broadcast/multicast (DNS, DHCP, VoIP, Live Video, Gaming)."
memoryHook: "Three roads = One-way street (Simplex), Narrow single-lane bridge taking turns (Half-Duplex), Divided two-lane highway (Full-Duplex). Registered signed courier (20B clipboard) = TCP; rapid postcard chute for live sports (8B label) = UDP."
version: 2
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

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: Three Kinds of Roads Between Town A and Town B**

Imagine cars carrying messages back and forth between Town A and Town B. Depending on how the road is built, there are **exactly three ways traffic can move**:
1. **The Strictly One-Way Street:** Arrows point exclusively from Town A toward Town B. Cars can *only* drive forward into Town B -- never in reverse! That works great for a city FM radio tower broadcasting music to your car radio, or a traffic billboard talking to drivers: one side only speaks, the other side only listens.
2. **The Narrow Single-Lane Mountain Bridge:** Cars *can* drive in both directions -- from A to B and from B to A -- **but never at the exact same moment!** A flagman holds up a red sign on Town B's side while Town A's cars cross; once the bridge clears, Town B gets its turn! If two impatient drivers rush onto the narrow bridge simultaneously, they crash head-on! Think of two security guards talking on walkie-talkies: one holds down the talk button, finishes with *"Over!"*, and only then can the second guard reply.
3. **The Divided Two-Lane Expressway:** Town A and Town B build two separate, parallel lanes with a solid barrier down the middle. Now cars stream smoothly from A to B **and** from B to A at the **exact same second** with zero waiting and zero head-on crashes -- just like two friends talking freely on a normal phone call where both can speak and listen simultaneously!

**Scene 2: Mailing a 10-Page Bank Contract vs. Shouting Live Cricket Commentary**

Now suppose the highway is open, and you have **two completely different kinds of cargo** to send across the country!

**Cargo 1: A Signed 10-Page Legal Bank Contract (Zero Missing Pages Allowed!)**
You hire an **Ultra-Careful Registered Courier Service**. Look at everything this courier does to guarantee perfection:
- Before shipping Page 1, the courier phones the receiver to confirm they are awake and ready (*"Hello, ready to receive?"* -> *"Yes, ready!"* -> *"Great, starting now!"*).
- The courier staples a **thick tracking form** to every single parcel, numbers every page `1` through `10`, and asks the receiver to sign a receipt after every batch.
- If a rainstorm destroys Page 4 on the road, the receiver notices Page 4 is missing and the courier **automatically sends a fresh replacement Page 4** -- and refuses to hand the contract to the bank manager until all 10 pages are stacked in exact `1..10` order!
- If the receiver's inbox gets crowded or the city highway jams up, the courier politely slows down so nothing spills over.
- **Trade-off:** Every single page arrives 100% intact and in perfect order -- *but* all those phone calls, thick tracking forms, receipts, and retries make it noticeably slower!

**Cargo 2: Live World-Cup Video & Audio Commentary (Speed Beats Perfection!)**
Now imagine streaming a live cricket final to a friend's screen. Every split second, you toss tiny, lightweight **express postcards** down a fast chute:
- **Zero phone call beforehand**, a tiny bare-bones stamp on each card (just From, To, Size, and a quick scratch-check), **zero signed receipts**, and **zero re-sending** if one card blows away in the wind!
- At first that sounds reckless -- *why would anyone ever skip receipts?!* Think about what happens if **one half-second video frame** drops during a live phone call or live cricket match: would you rather see a tiny 1/30th-second flicker and keep watching live, OR freeze the entire live match for 4 seconds waiting for an ancient, outdated frame to be re-shipped?! For live audio, live video, rapid address lookups, and fast multiplayer games, **arriving right now matters far more than re-sending old lost pieces!** Plus, unlike the registered courier who delivers strictly door-to-door to one person, postcards can be tossed out simultaneously to an entire stadium crowd!

---

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| **Strictly one-way street (only A -> B)** | **Simplex Transmission Mode** -- unidirectional flow (Keyboard -> CPU, TV/FM broadcast). |
| **Narrow single-lane bridge taking turns (walkie-talkies)** | **Half-Duplex Transmission Mode** -- bidirectional, *one direction at a time* (walkie-talkie, legacy Ethernet Hub with CSMA/CD). |
| **Divided two-lane expressway (simultaneous both ways)** | **Full-Duplex Transmission Mode** -- simultaneous bidirectional flow (phone call, modern Ethernet Switch). |
| **Registered Courier phoning ahead, numbering pages, getting receipts & resending lost pages** | **TCP (Transmission Control Protocol, OSI Layer 4)** -- connection-oriented (**3-Way Handshake**), reliable, ordered delivery via Sequence Numbers, ACKs, Retransmissions, Flow & Congestion Control. |
| **Thick courier tracking form vs. tiny lightweight postcard stamp** | **Header Size: TCP (`20-60 bytes`) vs. UDP (`8 bytes` fixed)** -- TCP carries rich reliability metadata; UDP carries only Source Port, Dest Port, Length, Checksum. |
| **Express postcard chute: no call, no receipts, ultra-fast live stream** | **UDP (User Datagram Protocol, OSI Layer 4)** -- connectionless, best-effort/unreliable, unordered, ultra-low-latency datagrams. |
| **Tossing postcards out to an entire stadium crowd at once** | **Broadcast & Multicast Support** -- supported natively by **UDP** (e.g., DHCP discovery, IPTV), NOT supported by point-to-point **TCP**. |

---

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Part 1: The Three Network Data Transfer (Transmission) Modes

There are **3 types of transmission modes** governing data flow direction across a communication channel:

```
  1. SIMPLEX (Unidirectional -- one fixed direction):
     [ Sender A ] ---------------------> [ Receiver B ]

  2. HALF-DUPLEX (Bidirectional -- alternating, one at a time):
     [ Station A ] --------------------> [ Station B ]   (at time t1)
     [ Station A ] <-------------------- [ Station B ]   (at time t2)

  3. FULL-DUPLEX (Bidirectional -- simultaneous both ways):
     [ Station A ] ===================> [ Station B ]
     [ Station A ] <=================== [ Station B ]   (at the exact same instant!)
```

1. **Simplex Mode:** Data flows strictly in **one fixed direction** -- one device only transmits, the other only receives. All channel capacity is dedicated to that single direction.
   - *Examples:* Keyboard $\rightarrow$ CPU, CPU $\rightarrow$ Monitor, AM/FM Radio & TV broadcasting, one-way sensor telemetry.
2. **Half-Duplex Mode:** Both stations can transmit and receive, **but not simultaneously** -- when Station A sends, Station B must only listen. Full channel capacity goes to whichever side currently transmits, and collisions can occur if both transmit simultaneously on a shared medium.
   - *Examples:* Walkie-talkies, CB radio, legacy Ethernet Hubs (CSMA/CD), standard single-channel Wi-Fi.
3. **Full-Duplex Mode:** Both stations transmit and receive **at the exact same time**, achieved via separate physical transmit/receive conductors (e.g., separate UTP pairs or dual fiber strands) or frequency/time multiplexing. Eliminates half-duplex turn-taking delays and collisions, maximizing throughput.
   - *Examples:* Telephone/mobile calls, modern switched Ethernet (`1 Gbps` / `10 Gbps` full-duplex), fiber-optic links.

| Feature | Simplex | Half-Duplex | Full-Duplex |
|---|---|---|---|
| **Direction of Flow** | One direction only | Both directions, **one at a time** | Both directions **simultaneously** |
| **Effective Throughput** | Lowest (unidirectional) | Moderate (turn-taking overhead) | **Highest** (simultaneous two-way) |
| **Collision Risk** | None | Present on shared media | None (dedicated TX/RX paths) |
| **Real Examples** | Keyboard, Radio/TV broadcast | Walkie-talkie, Ethernet Hub | Phone call, Ethernet Switch |

---

### Part 2: TCP vs. UDP (OSI Layer 4 -- Transport Layer)

Both **TCP** and **UDP** operate at the **Transport Layer (OSI Layer 4)**, using **16-bit Port Numbers** to deliver network traffic to the exact target process on a host -- but with opposite engineering philosophies.

```
  TCP 3-Way Handshake (Before Sending Data):        UDP (Zero Handshake):
  Client                 Server                     Client                 Server
    | --- SYN (seq=x) -----> |                        | --- Datagram 1 -----> |
    | <-- SYN-ACK (x+1,y) -- |                        | --- Datagram 2 -----> |
    | --- ACK (ack=y+1) ---> |                        |  (No ACK, no retry!)  |
    | === Reliable Data ===> |
```

| Dimension | TCP (Transmission Control Protocol) | UDP (User Datagram Protocol) |
|---|---|---|
| **Connection Model** | **Connection-oriented**: opens session with **3-Way Handshake** (`SYN -> SYN-ACK -> ACK`), closes via 4-way `FIN` teardown | **Connectionless**: transmits datagrams immediately with zero session setup |
| **Reliability** | **Reliable**: guarantees error-free delivery via Checksums, Sequence Numbers, **ACKs**, and automatic **Retransmissions** | **Unreliable / Best-Effort**: no ACKs, no delivery guarantee, no automatic retransmission (optional checksum drops bad packets silently) |
| **Data Ordering** | **Guaranteed In-Order**: buffers and reassembles out-of-order segments into a seamless byte stream | **Unordered**: datagrams may arrive out of order, duplicated, or dropped |
| **Flow & Congestion Control** | **Yes**: Receiver **Sliding Window** (Flow Control) + Slow Start / AIMD (Congestion Control) | **No**: transmits at whatever rate the application sends |
| **Header Overhead** | **20 bytes** minimum (up to **60 bytes** with options) -> heavier | **8 bytes** fixed (Source Port, Dest Port, Length, Checksum) -> ultra-light |
| **Speed & Latency** | Slower / higher latency (handshake + ACK round-trips + head-of-line blocking) | **Faster / lowest latency** |
| **Transmission Unit** | Continuous byte stream (**Segments**) | Independent message boundaries (**Datagrams**) |
| **Broadcast / Multicast** | **Not supported** (strictly 1-to-1 unicast) | **Supported** (essential for DHCP discovery, multicast streaming) |
| **Standard Protocols & Ports** | **HTTP/HTTPS (80/443)**, **SSH (22)**, **FTP (21)**, **SMTP (25)**, Core Banking APIs, File Transfer | **DNS (53)**, **DHCP (67/68)**, **SNMP (161)**, **TFTP (69)**, VoIP, Live Video, Online Gaming, HTTP/3 (QUIC) |

### Why This Works & Why Not Other Approaches

- **Why not use TCP for EVERYTHING (including VoIP and live gaming)?** TCP suffers from **Head-of-Line (HoL) Blocking** -- if Segment #5 is dropped on a congested link, TCP *freezes* delivery of Segments #6, #7, and #8 until Segment #5 is retransmitted and acknowledged! That causes jarring 1-second audio/video freezes during a live Zoom call or online match. UDP delivers fresh frames immediately and lets the voice/video codec smoothly conceal tiny gaps.
- **Why not use UDP for online banking or downloading an installer?** Losing even a single bit of an `.exe` file or dropping part of a fund-transfer request without retransmission would corrupt the file or break the transaction -- TCP's guaranteed, ordered byte stream prevents silent data corruption!
- **Why did modern Ethernet abandon Half-Duplex for Full-Duplex?** Full-duplex switches give every PC simultaneous send+receive lanes with zero CSMA/CD collisions -- effectively doubling link utilization and eliminating collision-backoff delays.

---

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Written Structure
1. **Part 1 -- Transmission Modes (4 marks):** Explicitly state *"There are **3** network data transfer modes: Simplex, Half-Duplex, and Full-Duplex"*, draw the quick directional arrow diagram, define each in 2 lines, and give 2 crisp real examples per mode.
2. **Part 2 -- TCP vs. UDP (6 marks):** Present a structured **9-row comparison table** highlighting Connection Model (3-Way Handshake vs. Connectionless), Reliability, Ordering, Flow/Congestion Control, Header Size (`20-60B` vs. `8B`), Speed, Broadcast/Multicast support, and Key Applications/Port Numbers.

### High-Yield Exam Traps
- **Exact Header Sizes (Top MCQ!):** **TCP header = 20 bytes** minimum (up to 60 bytes); **UDP header = 8 bytes** fixed (4 fields $\times$ 2 bytes each: Source Port, Destination Port, Length, Checksum).
- **DNS Uses BOTH UDP and TCP!** Standard short DNS queries use **UDP port 53** for speed, while oversized replies (>512 bytes / DNSSEC) and **Zone Transfers** switch to **TCP port 53**!
- **HTTP/3 (QUIC) Exception:** HTTP/1.1 and HTTP/2 run over **TCP**, whereas modern **HTTP/3** runs over **QUIC on top of UDP** (implementing faster handshakes and stream-independent reliability in user space to avoid TCP's head-of-line blocking).
- **Flow Control vs. Congestion Control:** **Flow Control** protects a slow *receiver* from being overwhelmed (Sliding Window); **Congestion Control** protects the *intermediate network routers* from collapsing under traffic (Slow Start / AIMD). Both exist in **TCP**, neither in **UDP**!
