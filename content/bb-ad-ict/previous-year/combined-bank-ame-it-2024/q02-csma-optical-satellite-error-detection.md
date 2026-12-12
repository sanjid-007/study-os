---
id: cb-ame-2024-q2
title: CSMA/CD vs. CSMA/CA, Optical vs. Satellite & Parity vs. CRC vs. Checksum
track: bb-ad-ict
trackLabel: Bangladesh Bank AD (ICT)
subject: networking
subjectLabel: Computer Networks
topic: MAC Protocols, Transmission Media & Error Detection
itemType: written
category: previous-year
examSlug: combined-bank-ame-it-2024
examInstitute: Combined Bank
examPost: Assistant Maintenance Engineer / Assistant Engineer (IT)
examYear: 2024
examDate: "2024-02-24"
examAuthority: BIBM
questionOrder: 2
sourcePage: Compact IT p.300-301
hasErrata: true
errataNote: "On p.300, the book's CSMA/CD vs. CSMA/CA table erroneously claims CSMA/CD 'can only detect error' and CSMA/CA 'can detect error and also solve the error.' Both are Layer-2 collision-handling MAC protocols (CD detects collisions after they start; CA avoids collisions before transmitting via backoff/RTS-CTS/ACK) -- neither is a bit-error correction scheme."
inMistakeVault: true
memoryHook: "CSMA/CD = Wired 802.3 collision DETECTION + jam + backoff; CSMA/CA = Wireless 802.11 collision AVOIDANCE + RTS/CTS + ACK; CRC catches burst errors far better than parity or checksum."
version: 1
tags:
  - networking
  - csma
  - optical-fiber
  - error-detection
  - combined-bank
  - bibm
  - written
---

## Part A: CSMA/CD vs. CSMA/CA

| Feature | CSMA/CD (Collision Detection) | CSMA/CA (Collision Avoidance) |
|---|---|---|
| **Full name** | Carrier Sense Multiple Access with Collision Detection | Carrier Sense Multiple Access with Collision Avoidance |
| **IEEE Standard & Medium** | **IEEE 802.3** (Wired Ethernet) | **IEEE 802.11** (Wireless LAN / Wi-Fi) |
| **Collision handling** | Transmits if idle; **detects** voltage spike if collision occurs, aborts with jam signal, and backs off | **Avoids** collisions proactively using Interframe Space (IFS), random contention window, optional **RTS/CTS**, and mandatory **ACK** |
| **Why it is needed** | Wired transceivers can listen while transmitting | Wireless radios are half-duplex and suffer from the hidden-node problem |
| **Efficiency under light load** | Higher (no extra RTS/CTS/ACK overhead) | Slightly lower due to control-frame overhead |

## Part B: Optical Fiber vs. Satellite Communication

| Feature | Satellite Communication | Optical Fiber Communication |
|---|---|---|
| **Transmission medium** | Radio / microwave electromagnetic waves through free space / air | Guided light pulses through glass/plastic fiber core (total internal reflection) |
| **Propagation delay** | High (GEO round-trip ~500 ms) | Very low (deterministic terrestrial path) |
| **Bandwidth & immunity** | Shared RF spectrum; vulnerable to rain fade & interference | Ultra-high bandwidth (Tbps); immune to electromagnetic interference (EMI) |
| **Mobility & coverage** | Supports mobile receivers and wide remote/mountainous broadcast coverage | Fixed point-to-point terrestrial infrastructure |
| **Installation cost** | Very high upfront launch/ground-station cost | Lower per-bit cost for high-density links; right-of-way trenching required |
| **Typical applications** | DTH TV, GPS, maritime/aviation links, disaster backup | Internet backbone, FTTH, data center interconnects, Gigabit LANs |

## Part C: Parity Bit Check vs. CRC vs. Checksum

| Feature | Parity Bit Check | Checksum | CRC (Cyclic Redundancy Check) |
|---|---|---|---|
| **Mechanism** | Appends 1 bit so total `1`s are even or odd | Sums fixed-width data words (1's complement) and appends inverted sum | Treats data as a polynomial and appends remainder of modulo-2 division by generator $G(x)$ |
| **Overhead** | 1 bit per byte/word | 16 or 32 bits per header/segment | 16 or 32 bits (e.g., CRC-32 FCS) |
| **Error detection power** | Detects only **odd** numbers of bit flips (misses any 2-bit flip) | Detects single-bit errors and many multi-bit errors; misses canceling word errors | Very strong: catches all single-bit, double-bit, odd-bit, and burst errors up to degree of $G(x)$ |
| **Compute speed** | Trivial | Very fast in software | Very fast in hardware shift registers (XOR gates) |
| **Typical layer/usage** | UART serial links, simple RAM | IPv4 header, TCP, UDP | Ethernet (802.3 FCS), Wi-Fi, HDLC, storage drives |
