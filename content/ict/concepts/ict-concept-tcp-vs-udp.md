---
id: ict-concept-tcp-vs-udp
title: TCP vs. UDP & Simplex / Half-Duplex / Full-Duplex Transfer Modes
track: ict
trackLabel: ICT & Computer
subject: concepts
subjectLabel: Concepts
topic: Networking
itemType: concept
category: concept-note
hasErrata: false
inMistakeVault: false
quickSummary: "TCP is a registered courier who calls first (3-Way Handshake), numbers every page, demands signed receipts (ACKs), and re-sends lost pages (20-byte header -- banking, HTTPS, SSH); UDP tosses fast postcards with no call and no receipts (8-byte header -- live video, VoIP, gaming, DNS).\nData Transfer Modes work like roads: Simplex = one-way street (TV/keyboard), Half-Duplex = one-lane bridge taking turns (walkie-talkie/Hub), Full-Duplex = two-lane highway moving both ways at once (phone/Switch)."
memoryHook: "TCP = Signed Courier (reliable, ordered, 20B header, slower); UDP = Fast Postcard (connectionless, 8B header, live speed). Simplex = 1-way, Half-Duplex = take turns, Full-Duplex = simultaneous 2-way."
version: 1
tags:
  - concepts
  - networking
  - tcp-vs-udp
  - transport-layer
  - duplex-modes
---

## The Real-Life Story

### 1. TCP vs. UDP: Registered Courier vs. Express Postcards
Imagine mailing a 10-page loan contract vs. shouting live cricket scores across a stadium:
- **TCP (Transmission Control Protocol)** is the **Registered Courier** for the loan contract: knocks first (`SYN -> SYN-ACK -> ACK`), numbers every page (`1..10`), waits for signed receipts (**ACKs**), re-delivers any rain-soaked page (**Retransmission**), and slows down during traffic jams (**Congestion Control**). Zero missing bytes, ideal for **HTTPS, Banking, Email, SSH, File Transfers**!
- **UDP (User Datagram Protocol)** is **shouting live commentary** or tossing quick postcards: no handshake, no receipts, tiny **8-byte** envelope! If one syllable of a live Zoom call drops 2 seconds ago, nobody wants the whole call frozen waiting for a re-send -- real-time speed beats 100% recovery (**VoIP, Live Video, Online Gaming, DNS, DHCP**)!

### 2. Three Road Styles = Three Data Transfer Modes
- **Simplex (One-Way Street):** Data flows strictly A $\rightarrow$ B (Keyboard $\rightarrow$ PC, FM Radio, TV broadcast).
- **Half-Duplex (Single-Lane Bridge):** Both sides can talk, **one at a time** -- *"Roger, over!"* (Walkie-talkie, legacy Ethernet Hub).
- **Full-Duplex (Two-Lane Highway):** Both sides talk and listen **simultaneously** (Mobile phone call, modern Ethernet Switch).

| Feature | TCP (Reliable Stream) | UDP (Fast Datagrams) |
|---|---|---|
| **Connection** | Connection-oriented (**3-Way Handshake**) | Connectionless (instant send) |
| **Reliability & Order** | Guaranteed ACKs, Retransmit, In-Order | Best-effort, no ACKs, may arrive out of order |
| **Header Size** | **20–60 bytes** | **8 bytes** (fixed!) |
| **Broadcast/Multicast** | No (Unicast only) | **Yes** |
| **Classic Protocols** | HTTP/HTTPS, SSH, FTP, SMTP | DNS, DHCP, VoIP, Live Video, Gaming, QUIC |

## Quick Real-Life Traps

- **Header Sizes Are Guaranteed MCQs:** **TCP = 20 bytes minimum** (up to 60 bytes with options); **UDP = 8 bytes fixed** (Source Port, Dest Port, Length, Checksum).
- **DNS Uses BOTH:** Fast lookups use **UDP 53**, while large DNSSEC replies and Zone Transfers fall back to **TCP 53**!
- **Why HTTP/3 Moved to UDP:** HTTP/3 runs over **QUIC (on UDP)** to eliminate TCP's head-of-line blocking and speed up handshakes while implementing smart reliability at the application/QUIC layer!
