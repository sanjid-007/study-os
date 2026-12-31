---
id: wzpgcl-2023-q2
title: Difference Between IPv4 and IPv6
track: ict
trackLabel: ICT & Computer
subject: computer-networks
subjectLabel: Computer Networks
topic: Network Layer & IP Addressing
itemType: written
category: previous-year
difficulty: easy
examSlug: wzpgcl-ae-cse-2023
examInstitute: WZPGCL
examPost: Assistant Engineer (CSE)
examYear: 2023
examDate: "2023-05-27"
examAuthority: WZPGCL
questionOrder: 2
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: "1. IPv4 uses 32-bit dotted-decimal addresses (~4.3 billion total, exhausted—relying on NAT), whereas IPv6 uses 128-bit colon-separated hexadecimal addresses (~3.4 x 10^38 total, eliminating NAT).\n2. IPv4 has a variable 20–60 byte header with a header checksum, router fragmentation, and Broadcast; IPv6 simplifies routing with a fixed 40-byte header, NO IP checksum, sender-only fragmentation, and Multicast/Anycast (no Broadcast!).\n3. IPv6 supports Stateless Address Autoconfiguration (SLAAC) and built-in IPsec architecture, whereas IPv4 relies on manual/DHCP setup and optional IPsec."
memoryHook: "IPv4 = 32-bit dots (4.3B, 20-60B variable header, Broadcast, NAT); IPv6 = 128-bit colons (3.4x10^38, fixed 40B header, NO Broadcast, NO checksum, SLAAC + IPsec)!"
tags:
  - ipv4
  - ipv6
  - ip-addressing
  - network-layer
  - computer-networks
  - wzpgcl
  - written
---

## Problem Statement

Write down the major differences between **IPv4** and **IPv6**.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Running Out of Phone Numbers (Why IPv4 Got Cramped):** Imagine a fast-growing country originally designed its telephone system with short 4-digit phone numbers (`0000` to `9999`). That felt huge when only a few offices had phones! Soon, every person had a smartphone, smart watch, smart TV, and smart electricity meter—`10,000` numbers ran out completely! To survive, buildings had to share ONE public phone number through a busy receptionist who forwarded extensions to every room inside. Meanwhile, the post office envelopes had cluttered, uneven address forms that slowed down every mail sorting center along the way.

**Scene 2 -- Upgrading to the Modern Global Addressing System (IPv6):** Engineers finally designed a brand-new addressing system with **vastly longer, neat standardized addresses**—so many that every grain of sand on Earth could have billions of its own direct addresses! At the same time, they redesigned the postal envelope to have a **clean, fixed-size front label** (so high-speed sorting machines fly through mail without stopping to check variable extras or split oversized parcels mid-route!), stopped noisy "shout to everyone on the street" megaphone blasts, and let new devices plug in and pick their own address automatically!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Running out of short phone numbers & sharing one via a receptionist | **IPv4 32-bit Exhaustion** ($\approx 4.3 \times 10^9$ addresses) mitigated via **NAT** (Network Address Translation). |
| Vastly longer addresses for every device directly | **IPv6 128-bit Address Space** ($2^{128} \approx 3.4 \times 10^{38}$ addresses). |
| Clean fixed-size envelope label without stopping to re-verify or split | **Fixed 40-Byte IPv6 Header**, **no IP-layer header checksum**, and **no router fragmentation** (sender-only via Path MTU Discovery). |
| Stopping noisy "shout to everyone on the street" blasts | **Removal of Broadcast** in IPv6 (replaced by targeted **Multicast** and **Anycast**). |
| Devices plugging in and configuring their own address automatically | **SLAAC** (Stateless Address Autoconfiguration) + NDP (Neighbor Discovery Protocol replacing ARP). |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Comprehensive IPv4 vs. IPv6 Comparison Table

| Feature | IPv4 (Internet Protocol v4) | IPv6 (Internet Protocol v6) |
|---|---|---|
| **Address Length** | **32 bits** (4 bytes) | **128 bits** (16 bytes) |
| **Total Address Space** | $2^{32} \approx 4.29 \times 10^9$ (~4.3 billion) | $2^{128} \approx 3.4 \times 10^{38}$ (virtually inexhaustible) |
| **Address Notation** | **Dotted-Decimal** (4 octets): `192.168.1.10` | **Colon-Hexadecimal** (8 groups of 16 bits): `2001:0db8:85a3::8a2e:0370:7334` |
| **Header Size** | **Variable: 20 to 60 bytes** (due to Options field) | **Fixed: 40 bytes** (optional info moved to chained Extension Headers) |
| **Header Checksum** | **Present** (recomputed at every router hop!) | **Removed** (error checking handled by Layer 2 CRC & Layer 4 TCP/UDP) |
| **Address Types** | Unicast, Multicast, **Broadcast** | Unicast, Multicast, **Anycast** (**NO Broadcast!**) |
| **Packet Fragmentation** | Performed by **both Sender and Intermediate Routers** | Performed **ONLY by Sender** (via Path MTU Discovery) |
| **Address Configuration** | Manual or **DHCP** | **SLAAC** (Stateless Autoconfiguration), DHCPv6, or Manual |
| **Address Resolution** | **ARP** (Address Resolution Protocol — uses broadcast) | **NDP** (Neighbor Discovery Protocol over ICMPv6 — uses multicast) |
| **Security (IPsec)** | Optional add-on | Designed with native **IPsec** architectural support |
| **NAT Requirement** | Heavily relies on **NAT** due to exhaustion | Eliminates the need for NAT (restores true end-to-end connectivity) |
| **Loopback Address** | `127.0.0.1` (`127.0.0.0/8`) | `::1` |

### Why This Works & Why Not

- **Why IPv6 removed the IP Header Checksum and Router Fragmentation:** Every time an IPv4 router decrements `TTL` by 1, it has to **recompute the IP header checksum** and potentially chop large packets into fragments—slowing high-speed backbone routers! Because Ethernet/Wi-Fi (Layer 2) and TCP/UDP (Layer 4) *already* run checksums, IPv6 dropped the redundant IP checksum and pushed fragmentation strictly to the sender, making router forwarding hardware much faster and simpler!
- **Why IPv4 and IPv6 are NOT directly backward-compatible:** An IPv4-only host cannot natively read 128-bit IPv6 packets. That is why the global Internet uses transition mechanisms—**Dual Stack** (running IPv4 and IPv6 side by side), **Tunneling** (wrapping IPv6 inside IPv4), and **Translation (NAT64/DNS64)**—to migrate smoothly without breaking older networks.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Open with a 1-line intro noting that IPv6 was designed by the IETF to solve IPv4 address exhaustion and simplify packet routing.
2. Draw a neat **8–10 row Comparison Table** covering: Address Size (`32` vs `128` bits), Address Count ($2^{32}$ vs $2^{128}$), Format (`192.168.1.1` vs `2001:db8::1`), Header Size (`20–60 B` vs fixed `40 B`), Checksum (`Yes` vs `No`), Fragmentation (`Sender+Routers` vs `Sender only`), Broadcast (`Yes` vs `No — uses Multicast/Anycast`), Configuration (`DHCP` vs `SLAAC`), ARP vs NDP, and IPsec.

### High-Yield Exam Traps
1. **Claiming IPv6 Has Broadcast:** **NEVER!** IPv6 completely eliminated Broadcast and replaced it with **Multicast** (plus **Anycast**).
2. **Writing "128 Bytes" Instead of "128 Bits":** IPv4 is **32 bits (4 bytes)** and IPv6 is **128 bits (16 bytes)**—never confuse bits and bytes!
3. **Saying IPv6 Has a Smaller Header Than IPv4:** IPv6's fixed **40-byte** header is actually *larger* than IPv4's minimum **20-byte** header (because two 128-bit addresses alone take `32 bytes`!), yet IPv6 is **faster to process** because its header has fewer fields (`8` vs `12+`), fixed length, and no checksum!
