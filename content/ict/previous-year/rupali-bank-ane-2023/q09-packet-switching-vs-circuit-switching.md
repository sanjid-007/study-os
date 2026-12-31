---
id: rupali-ane-2023-q9
title: "Packet Switching vs. Circuit Switching: Preference, Step-by-Step Working & Applications"
track: ict
trackLabel: ICT & Computer
subject: networking
subjectLabel: Computer Networking
topic: Switching Techniques
category: previous-year
itemType: written
difficulty: medium
examSlug: rupali-bank-ane-2023
examInstitute: "Rupali Bank PLC"
examPost: "Assistant Network Engineer"
examYear: 2023
examDate: "2023-11-04"
examAuthority: "MIST"
questionOrder: 9
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: "1. Yes, packet switching is strongly preferred over circuit switching for modern data networks because it shares bandwidth dynamically without reserving idle lines and routes around link failures automatically.\n2. Packet switching works in 5 steps: split data into packets -> attach header (source/dest IP, sequence #) -> forward independently hop-by-hop -> queue/route dynamically -> reassemble in order and verify integrity at destination.\n3. Applications include the Internet/Web (HTTP/HTTPS), Email, VoIP calls, video streaming, online banking, file transfers, and cloud APIs."
memoryHook: "Circuit switching closes an entire highway just for one VIP convoy (even when empty); Packet switching puts labeled parcels onto shared delivery trucks that detour around traffic jams and rebuild the shipment at the destination!"
tags:
  - packet-switching
  - circuit-switching
  - switching-techniques
  - networking
  - rupali-bank
  - mist
  - written
---

## Problem Statement

Do you **prefer packet switching compared to circuit switching** in a communication network? **If yes, why?** How does **packet switching work step by step**? What **applications** use packet switching?

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- The Reserved VIP Highway vs. The Smart Parcel Post:** Imagine sending a 500-page book from Dhaka to Sylhet using two completely different road systems:
- **System 1 (Reserved Private Road):** Before sending a single page, police block off an entire dedicated lane from Dhaka to Sylhet strictly for you. Nobody else is allowed on that lane until you hang up and say you are finished. While you pause to sip tea for ten minutes, the whole lane sits completely empty and wasted! Worse, if a single bridge along that locked route breaks, your whole trip fails immediately.
- **System 2 (Smart Parcel Post):** Instead of blocking an entire road, you split the 500-page book into 10 neat bundles of 50 pages each. On every bundle, you write: *From: Dhaka*, *To: Sylhet*, and *Bundle 1 of 10*, *Bundle 2 of 10*, etc. Each bundle hops onto whichever delivery van is leaving right now. If Bridge A gets jammed, Bundle 4 simply takes Bridge B instead! Hundreds of other customers share the same roads seamlessly without wasting space. At Sylhet, the receiver checks the numbers (`1..10`), puts any out-of-order bundles back in neat sequence, asks for a replacement if Bundle 7 got rained on, and hands over the complete book!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Locking a dedicated road lane for one user | **Circuit Switching** (dedicated physical/channel path reserved for entire session, e.g., PSTN). |
| Splitting a 500-page book into 10 bundles | **Segmentation / Packetization** (breaking data into discrete packets). |
| Label with From, To, and "Bundle 3 of 10" | **Packet Header** (Source IP, Destination IP, Sequence Number, Checksum). |
| Delivery vans taking Bridge B around a jam | **Dynamic Routing** (store-and-forward routers choose the best live path per packet). |
| Putting out-of-order bundles back in order `1..10` | **Reassembly & Sequencing** (handled by TCP at the destination host). |
| Sharing roads with hundreds of other customers | **Statistical Multiplexing / Dynamic Bandwidth Sharing**. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Part 1: Preference & Why Packet Switching Is Preferred
**Yes, packet switching is strongly preferred over circuit switching** for modern data communication networks for five key reasons:
1. **High Bandwidth Efficiency (No Idle Waste):** Because no dedicated physical circuit is reserved during silent pauses, multiple users share the same links dynamically (*statistical multiplexing*).
2. **Fault Tolerance & Resilience:** If a link or router fails mid-transfer, routers dynamically reroute subsequent packets along alternate paths without dropping the whole session.
3. **Zero Call-Setup Wait for Data:** Connectionless datagram packets begin transmitting immediately without reserving end-to-end circuits beforehand.
4. **Lower Cost & Better Scalability:** Sharing trunk lines among millions of bursty data users drastically lowers infrastructure cost per user.
5. **Handles Variable Data Rates:** Senders and receivers with different link speeds can communicate smoothly because intermediate routers buffer and forward packets asynchronously.

### Circuit Switching vs. Packet Switching Comparison

| Feature | Circuit Switching | Packet Switching |
|---|---|---|
| **Dedicated Path** | Dedicated end-to-end path reserved for entire session | No dedicated path; links shared dynamically among all users |
| **Bandwidth Allocation** | Fixed bandwidth (wasted during silent intervals) | Dynamic bandwidth (used only when packets are sent) |
| **Setup Phase** | Mandatory call setup delay before data transfer | No physical circuit setup (packets sent immediately) |
| **Routing Behavior** | All data follows the exact same fixed path | Each packet can take a different optimal path |
| **Behavior Under Congestion** | New calls are blocked/rejected when lines are full | Packets are queued (increased delay) or dropped and retransmitted |
| **Overhead Bits** | Minimal header overhead after call setup | Every packet carries routing/control header overhead |
| **Fault Tolerance** | Link break terminates the entire call | Routers reroute packets around broken links automatically |
| **Classic Example** | Traditional landline telephone network (PSTN) | The Internet (IP networks) |

### Part 2: How Packet Switching Works Step by Step
```text
[Sender] --(1) Split & Header--> [Packet 1, 2, 3]
                                      |
          (2-3) Dynamic Store-and-Forward Routing across Routers
                 /                    |                    \
           [Router A]            [Router B]            [Router C]
                 \                    |                    /
                                      v
[Receiver] <--(4-5) Reorder, Verify Checksum & Reassemble-- [Complete Data]
```

1. **Data Segmentation:** The sending host divides a large message/file into small, manageable chunks called **packets** (each containing a **header** and a **payload**).
2. **Header Attachment:** The protocol stack attaches control metadata to each packet's header: Source IP, Destination IP, Packet Sequence Number, Protocol ID, and Error Checksum.
3. **Independent Hop-by-Hop Routing (Store-and-Forward):** Each packet enters the network. Every intermediate router inspects the destination IP, checks its routing table, buffers (queues) the packet briefly if needed, and forwards it over the best currently available outgoing link. Packets from the same file may follow different paths.
4. **Arrival & Reassembly:** At the destination, packets may arrive out of order due to varying path delays. Using the sequence numbers in the headers, the receiving Transport layer (e.g., TCP) reorders them into the original sequence.
5. **Error Checking & Acknowledgment:** The receiver verifies checksums; if any packet is missing or corrupted, it requests retransmission of only that lost packet (not the entire file), then delivers the complete clean data to the application.

### Part 3: Applications That Use Packet Switching
- **World Wide Web (HTTP/HTTPS):** Loading web pages, images, and web apps.
- **Email & Messaging:** SMTP, IMAP, POP3, WhatsApp, Slack, and chat platforms.
- **Online Banking & E-Commerce:** Core banking APIs, ATM/POS card networks, and payment gateways.
- **File Transfer & Cloud Storage:** FTP/SFTP, Google Drive, Git, software downloads.
- **Voice over IP (VoIP) & Video Conferencing:** Zoom, Teams, WhatsApp Calls (using RTP/UDP packets with QoS).
- **Video & Audio Streaming:** YouTube, Netflix, live broadcasts.

### Why This Works & Why Not
- **Why circuit switching still makes sense for tiny niches:** Circuit switching provides strictly guaranteed constant delay (zero jitter) once connected, which made it ideal for legacy analog voice calls. However, modern packet networks with high bandwidth and QoS prioritization achieve near-instant voice/video quality while serving data 10x more efficiently.
- **Why packet switching is called "less reliable" at the network layer alone:** Raw IP packet delivery is "best effort" (packets can arrive late, out of order, or be dropped under congestion). Reliability is provided cleanly at Layer 4 by **TCP** acknowledgments and retransmissions without wasting link capacity!

## 4. Written Exam Blueprint & Common Traps

### Full-Mark Answer Structure
1. **Direct Answer ("Yes") + 4-5 crisp reasons** why packet switching wins.
2. **6-row Circuit vs. Packet Switching table** (dedicated path, bandwidth, setup delay, congestion behavior, fault tolerance, example).
3. **5 numbered step-by-step stages** of packet switching + tiny ASCII flow diagram.
4. **5-6 real-world applications** (Web, Email, VoIP, Video Streaming, Online Banking, File Transfer).

### Common Exam Traps
- **Forgetting the last two sub-questions:** This prompt has FOUR parts (Preference? Why? Step-by-step working? Applications?) -- make sure every single part has its own clear subheading!
- **Saying packets always travel along the same path:** In datagram packet switching (the Internet), every packet is routed independently and can follow different paths.
