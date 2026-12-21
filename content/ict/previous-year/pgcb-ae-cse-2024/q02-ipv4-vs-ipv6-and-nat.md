---
id: pgcb-2024-q2
title: IPv4 (32-bit) vs. IPv6 (128-bit) & Why NAT Is Not Needed in IPv6
track: ict
trackLabel: ICT & Computer
subject: networking
subjectLabel: Computer Networks
topic: IPv4 vs. IPv6 & NAT
itemType: written
category: previous-year
examSlug: pgcb-ae-cse-2024
examInstitute: PGCB
examPost: Assistant Engineer (CSE)
examYear: 2024
examDate: "2024-05-17"
examAuthority: BUET
questionOrder: 2
hasErrata: false
inMistakeVault: false
quickSummary: "IPv4 uses 32 bits (~4.29 billion addresses, dotted decimal) while IPv6 uses 128 bits (~3.4 x 10^38 addresses, colon hexadecimal).\nNAT was invented as a workaround for IPv4 address exhaustion; IPv6 eliminates the need for NAT because its vast address space assigns a globally unique IP to every device, restoring true end-to-end connectivity and simpler stateless routing."
memoryHook: "IPv4 (32-bit) ran out of phone numbers so NAT shared one number per office; IPv6 (128-bit) has 340 undecillion numbers so every grain of sand gets its own direct line!"
version: 1
tags:
  - ipv4
  - ipv6
  - nat
  - networking
  - pgcb
  - buet
  - written
---

## Problem Statement

How many bits are in an **IPv4** address and an **IPv6** address? Explain why **NAT (Network Address Translation)** is not required in IPv6.

## Real-Life Story Analogy

Imagine a rapidly growing city whose telephone exchange only had **4-digit numbers (`0000`–`9999`)**:
- Once the city hit 50,000 residents, they ran out of unique numbers! As an emergency patch, apartment buildings shared **one single external number** and hired a receptionist to translate internal extensions (`NAT`). That worked, but made direct video calls and caller ID messy.
- Then the city upgraded to **38-digit phone numbers (IPv6, 128 bits)**! Suddenly every human, smartwatch, toaster, and sensor on Earth can own a permanent, globally unique phone number -- so you no longer need a receptionist rewriting numbers at every building gate!

## Bit Length & Core Differences: IPv4 vs. IPv6

| Feature | IPv4 | IPv6 |
|---|---|---|
| **Address Size** | **32 bits** (4 bytes) | **128 bits** (16 bytes -- $4\times$ wider!) |
| **Total Address Space** | $2^{32} \approx 4.29 \times 10^9$ (~4.3 billion) | $2^{128} \approx 3.4 \times 10^{38}$ (~340 undecillion) |
| **Notation Format** | Dotted decimal (4 octets): `192.168.1.1` | Colon-hexadecimal (8 groups of 16 bits): `2001:0db8:85a3::8a2e:0370:7334` |
| **Header Size** | Variable: `20–60` bytes | Fixed: `40` bytes (faster hardware forwarding!) |
| **Broadcast Support** | Yes | **No** (replaced by Multicast & Anycast) |
| **Auto-Configuration** | Manual or DHCP | **SLAAC** (Stateless Address Autoconfiguration) or DHCPv6 |
| **NAT Required?** | Yes (essential due to exhaustion) | **No** (global unique addressing restored) |

## 3 Core Reasons NAT Is Not Required in IPv6

1. **Virtually Inexhaustible Address Space ($2^{128}$):**
   - IPv4's `4.3 billion` addresses were quickly exhausted by smartphones, cloud servers, and IoT devices, forcing ISPs and offices to hide private LANs behind shared public IPs via NAT.
   - IPv6 provides $3.4 \times 10^{38}$ addresses (even a standard single home subnet `/64` contains $2^{64}$ unique host addresses!), so every device can hold a **globally unique unicast IPv6 address** without conservation hacks.
2. **Restores True End-to-End Connectivity:**
   - NAT breaks the Internet's original end-to-end design by rewriting IP headers and ports mid-flight, causing traversal headaches for peer-to-peer apps, VoIP (SIP/RTP), online gaming, and **IPsec** (which cryptographically authenticates IP headers).
   - Without NAT, hosts communicate directly end-to-end with clean native IPsec support.
3. **Simplified Network Architecture & Router Performance:**
   - NAT routers must track millions of stateful translation table entries, rewrite IP/TCP checksums on every packet, and add latency/single points of failure.
   - Removing NAT simplifies packet forwarding, troubleshooting, and logging (real source IPs are preserved cleanly).

## Written Exam Angle

- State the exact bit sizes and powers of 2 right at the top: **IPv4 = 32 bits ($2^{32} \approx 4.3$ billion)**, **IPv6 = 128 bits ($2^{128} \approx 3.4 \times 10^{38}$)** with one valid example of each.
- Give the 3 structured reasons NAT is unnecessary in IPv6 (**Huge Address Space**, **End-to-End Connectivity**, **Simpler Routing/No State Tables**) and add the security nuance below!

## Exam-Ready MCQ Traps

1. **"NAT = Security" Myth:** Students often think removing NAT makes IPv6 insecure. **FALSE!** NAT was never a true security mechanism -- a **stateful IPv6 firewall** blocks unsolicited inbound connections cleanly while still allowing outbound traffic without rewriting addresses!
2. **IPv6 Has NO Broadcast:** IPv6 completely eliminated broadcast addresses -- it uses **Unicast, Multicast (`ff00::/8`), and Anycast** instead.
3. **Zero-Compression (`::`) Rule:** Inside an IPv6 address, `::` can replace consecutive all-zero 16-bit groups **AT MOST ONCE** per address (using `::` twice makes the length ambiguous!).
