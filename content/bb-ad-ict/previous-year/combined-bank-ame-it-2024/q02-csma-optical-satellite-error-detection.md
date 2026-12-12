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
hasErrata: false
inMistakeVault: true
memoryHook: "CSMA/CD = Wired 802.3 collision DETECTION + jam + backoff; CSMA/CA = Wireless 802.11 collision AVOIDANCE + RTS/CTS + ACK; CRC beats parity and checksum on burst bit errors."
version: 2
tags:
  - networking
  - csma
  - optical-fiber
  - error-detection
  - combined-bank
  - bibm
  - written
---

## Problem Statement

Differentiate the following networking concepts in crisp tabular form:
- **(A)** CSMA/CD vs. CSMA/CA
- **(B)** Optical Fiber Communication vs. Satellite Communication
- **(C)** Parity Bit Check vs. CRC vs. Checksum

## Plain-English Intuition

- **CSMA/CD vs. CSMA/CA:** Imagine two people talking in a room. Over a wire (**CSMA/CD**), you can hear if someone talks over you mid-sentence, so you stop immediately and wait a random moment before retrying. Over Wi-Fi (**CSMA/CA**), your own loud radio drowns out incoming signals while you transmit, so you cannot hear collisions mid-sentence -- instead, you wait politely beforehand and optionally reserve the floor (`RTS/CTS`) plus require a `"got it"` receipt (`ACK`).
- **Optical vs. Satellite:** Fiber shoots pulses of light down a shielded glass highway (massive speed, tiny delay, fixed route); satellites beam radio waves to orbit and back (covers oceans/mountains and moving vehicles, at the cost of high round-trip delay).
- **Parity vs. Checksum vs. CRC:** All three add extra check bits so the receiver spots corrupted data -- Parity counts 1s (weakest), Checksum adds chunks together (medium, fast in software), and CRC runs binary polynomial division (strongest against burst noise).

## Part A: CSMA/CD vs. CSMA/CA

| Feature | CSMA/CD (Collision Detection) | CSMA/CA (Collision Avoidance) |
|---|---|---|
| **Full Name** | Carrier Sense Multiple Access with Collision Detection | Carrier Sense Multiple Access with Collision Avoidance |
| **IEEE Standard & Medium** | **IEEE 802.3** (Wired Ethernet) | **IEEE 802.11** (Wireless LAN / Wi-Fi) |
| **Collision Handling** | Transmits if idle; **detects** collision mid-frame, sends a jam signal, and runs Binary Exponential Backoff | **Avoids** collisions proactively via Interframe Space (IFS), random backoff timer, optional **RTS/CTS**, and mandatory **ACK** |
| **Why It Exists** | Wired NICs can listen while transmitting | Wireless radios cannot reliably hear while transmitting and face the hidden-node problem |
| **Protocol Overhead** | Lower under light load (no RTS/CTS/ACK per frame) | Higher control-frame overhead |

## Part B: Satellite vs. Optical Fiber Communication

| Feature | Satellite Communication | Optical Fiber Communication |
|---|---|---|
| **Transmission Medium** | Radio / microwave electromagnetic waves through free space | Guided light pulses inside glass/plastic core (total internal reflection) |
| **Propagation Delay** | High (GEO round-trip ~500 ms) | Very low (direct terrestrial path) |
| **Bandwidth & Noise Immunity** | Shared RF spectrum; affected by weather/rain fade & interference | Massive bandwidth (Tbps); completely immune to electromagnetic interference (EMI) |
| **Mobility & Reach** | Supports mobile receivers and wide remote/broadcast coverage | Fixed point-to-point terrestrial links |
| **Cost Profile** | High launch & ground-station cost; economical for wide broadcast | Lower per-bit cost on high-traffic routes; requires trenching/cabling |
| **Typical Uses** | DTH TV, GPS, maritime/aviation links, disaster backup | Internet backbone, FTTH, data center interconnects, Gigabit LANs |

## Part C: Parity Bit Check vs. Checksum vs. CRC

| Feature | Parity Bit Check | Checksum | CRC (Cyclic Redundancy Check) |
|---|---|---|---|
| **How It Works** | Adds 1 bit to make total `1`s even or odd | Sums fixed-width words (1's complement) and complements result | Divides data polynomial by generator $G(x)$ in mod-2 arithmetic and appends remainder |
| **Overhead** | 1 bit per byte/word | 16 or 32 bits per header/segment | 16 or 32 bits (e.g., CRC-32 FCS) |
| **Error Detection Power** | Catches **odd** numbers of bit flips only (misses any 2-bit flip) | Catches single-bit & many multi-bit errors; misses canceling errors | Strongest: catches all single-bit, double-bit, odd-bit, and burst errors up to degree of $G(x)$ |
| **Where Used** | UART serial links, simple memory | IPv4 header, TCP, UDP | Ethernet (802.3 FCS), Wi-Fi, HDLC, storage drives |

## Exam Tips & Common Traps

1. **Collision vs. Bit-Error Trap:** Never describe CSMA/CD or CSMA/CA as "error-correction protocols." Both handle **shared-medium collisions** at the MAC sublayer; bit-error detection is done separately by CRC/FCS.
2. **Always Pair Standard Numbers:** Writing `IEEE 802.3 (Wired)` vs. `IEEE 802.11 (Wireless)` immediately signals precision to technical examiners.
