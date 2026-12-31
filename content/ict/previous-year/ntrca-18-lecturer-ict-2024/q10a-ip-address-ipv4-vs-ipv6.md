---
id: ntrca18-lec-2024-q10a
title: What Is an IP Address? IPv4 Classes & Four Major Differences Between IPv4 and IPv6
track: ict
trackLabel: ICT & Computer
subject: networking
subjectLabel: Computer Networks
topic: IP Addressing (IPv4 vs. IPv6)
itemType: written
category: previous-year
examSlug: ntrca-18-lecturer-ict-2024
examInstitute: 18th NTRCA
examPost: College Lecturer (ICT)
examYear: 2024
examDate: "2024-07-13"
questionOrder: 19
hasErrata: false
inMistakeVault: false
quickSummary: "1. An IP (Internet Protocol) Address is a unique logical numeric label assigned to every network interface on a TCP/IP network to identify the host and route packets globally across networks.\n2. IPv4 is 32 bits (~4.29 billion addresses, dotted decimal like 192.168.1.1, divided into Classes A–E), whereas IPv6 is 128 bits (~3.4 x 10^38 addresses, colon-separated hexadecimal like 2001:0db8::1, classless).\n3. Core IPv4 vs. IPv6 upgrades: 32-bit vs. 128-bit size, variable 20–60B vs. fixed 40B header, Broadcast vs. Anycast/Multicast (no broadcast in IPv6), and optional vs. built-in IPsec security & SLAAC auto-configuration."
memoryHook: "IPv4 is an old 4-digit city phone book that completely ran out of numbers once everyone bought smartphones, so IPv6 upgraded to a cosmic 128-bit directory with enough unique addresses to label every grain of sand on Earth billions of times over!"
version: 1
tags:
  - ip-address
  - ipv4
  - ipv6
  - ipv4-classes
  - networking
  - ntrca
  - written
---

## Problem Statement

What is an **IP Address**? Briefly outline the **IPv4 address classes** and state at least **four major differences between IPv4 and IPv6**.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: Why Every House Needs a Unique Postal Address.**
Imagine trying to mail a birthday parcel across Bangladesh if houses had no street numbers or postal codes. The postman could never tell *which city* to put the box on a train for, nor *which exact house* to knock on! On the Internet, every phone, laptop, and server gets a unique logical postal address called an **IP Address** — containing both a **Neighborhood ID (Network part)** and a **House Number (Host part)**.

**Scene 2: Running Out of Phone Numbers (`IPv4 -> IPv6`).**
Back in 1981, engineers built a 32-bit numbering system (**IPv4**) with about **4.3 billion** unique addresses — thinking *"Nobody on Earth will ever need more than 4 billion computers!"* Fast forward to today: 8 billion humans each carry smartphones, laptops, smartwatches, smart TVs, and IoT sensors! The old 4.3-billion address book completely ran dry!

**Scene 3: Launching the Giant, Cleaner Next-Generation Directory (`IPv6`).**
So engineers launched **IPv6** — expanding addresses from **32 bits to 128 bits** ($3.4 \times 10^{38}$ addresses — trillions of addresses for every single square millimeter of Earth!). While upgrading, they also cleaned up the old mail envelopes: making the header a neat **fixed 40-byte size** so routers sort faster, dropping noisy street-wide megaphone shouts (**no Broadcast**), and building strong envelope seals (**IPsec**) and instant plug-and-play numbering (**SLAAC**) right in!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact Networking Term & What It Does |
|---|---|
| Unique global postal address (Neighborhood + House #) | **IP Address (Internet Protocol Address):** Logical Layer-3 address (`Network ID + Host ID`) enabling global packet routing |
| Old 4.3-billion phone book written as 4 decimal numbers | **IPv4 (`32-bit`, Dotted Decimal):** e.g., `192.168.10.1` ($2^{32} \approx 4.29 \times 10^9$ addresses) |
| Giant $3.4 \times 10^{38}$ cosmic directory in hex groups | **IPv6 (`128-bit`, Colon Hexadecimal):** e.g., `2001:0db8:85a3::8a2e:0370:7334` ($2^{128}$ addresses) |
| Neat fixed envelope format for faster router sorting | **Fixed `40-byte` IPv6 Header** (vs. variable `20–60 byte` IPv4 header with checksum recomputed at every router) |
| Built-in plug-and-play numbering & security seals | **SLAAC (Stateless Address Autoconfiguration)** & built-in **IPsec** support in IPv6 |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Part 1: Definition of an IP Address & IPv4 Classes

An **IP (Internet Protocol) Address** is a unique logical numerical identifier assigned to every host interface connected to an IP network. It serves two essential roles: **Host Identification** (who the device is) and **Location Addressing** (which network it resides in so routers can forward packets to it).

#### Quick Overview of Classical IPv4 Classes (A to E)

| Class | First Octet Range | Default Subnet Mask | Leading Bits | Primary Purpose |
|---|---|---|---|---|
| **Class A** | `1 – 126` *(127 = Loopback)* | `255.0.0.0` (`/8`) | `0` | Very large organizations (~16.7 million hosts/net) |
| **Class B** | `128 – 191` | `255.255.0.0` (`/16`) | `10` | Medium-to-large organizations (`65,534` hosts/net) |
| **Class C** | `192 – 223` | `255.255.255.0` (`/24`) | `110` | Small offices & LANs (`254` hosts/net) |
| **Class D** | `224 – 239` | N/A | `1110` | **Multicast** groups |
| **Class E** | `240 – 255` | N/A | `1111` | Experimental / Reserved for future research |

---

### Part 2: Major Differences Between IPv4 and IPv6

| # | Comparison Criterion | IPv4 (Version 4) | IPv6 (Version 6) |
|---|---|---|---|
| **1** | **Address Length** | **32 bits** (4 bytes) | **128 bits** (16 bytes) |
| **2** | **Address Space (Total IPs)** | $2^{32} \approx 4.29 \text{ billion}$ (exhausted; requires NAT) | $2^{128} \approx 3.4 \times 10^{38}$ (virtually inexhaustible; eliminates NAT!) |
| **3** | **Notation Format & Example** | **Dotted Decimal** (4 octets separated by `.`): `192.168.1.10` | **Colon-Separated Hexadecimal** (8 groups of 16-bit hex separated by `:`): `2001:0db8:0000:0000::1` |
| **4** | **Header Size & Complexity** | **Variable `20–60 bytes`** (12+ fields, includes Header Checksum) | **Fixed `40 bytes`** (8 streamlined fields, NO Header Checksum -> faster routing!) |
| **5** | **Address Configuration** | Manual static config or **DHCP** | Supports **SLAAC** (plug-and-play auto-configuration) + DHCPv6 |
| **6** | **Communication Types** | Unicast, Multicast, and **Broadcast** | Unicast, Multicast, and **Anycast** (**NO Broadcast!**) |
| **7** | **Security (IPsec)** | **Optional** (added later as an external extension) | **Designed natively with IPsec** (end-to-end encryption & authentication support) |
| **8** | **Packet Fragmentation** | Performed by **both Sender AND intermediate Routers** | Performed **ONLY by the Sender** (routers never fragment -> higher throughput!) |

### Why This Works & Why Not

- **Why IPv6 removed the IP Header Checksum:** In IPv4, every single router along the path decrements the `TTL` field by `1`, forcing the router to **recalculate the IPv4 header checksum at every hop**! IPv6 realized that Layer-2 links (Ethernet/Wi-Fi CRC) and Layer-4 protocols (TCP/UDP checksums) *already* check for bit corruption — dropping the Layer-3 header checksum makes high-speed backbone routers dramatically faster!
- **Why IPv6 removed Broadcast:** Broadcast storms force every host on a LAN to wake up and process unwanted frames. IPv6 replaces Broadcast with efficient targeted **Multicast** groups (such as All-Nodes multicast `ff02::1`).

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Checklist (5 Marks)
1. **Define IP Address cleanly (1 Mark):** Unique logical Layer-3 identifier (`Network ID + Host ID`) for host identification and packet routing.
2. **Briefly summarize IPv4 Classes (A–E) (1 Mark)** (tiny compact 5-row list or table if relevant).
3. **Write 5–6 crisp side-by-side differences between IPv4 and IPv6 (3 Marks)** in a clean comparison table (always leading with **32-bit vs. 128-bit**, **Dotted Decimal vs. Colon Hex**, **4.29B vs. $3.4 \times 10^{38}$**, **Variable 20–60B vs. Fixed 40B Header**, **Broadcast vs. Anycast/No Broadcast**, and **NAT required vs. No NAT needed**!).

### High-Yield Exam Traps
1. **Saying IPv6 Is `64 bits`:** **Wrong!** IPv4 = **32 bits**, IPv6 = **128 bits** (4 times longer in bits, $2^{96}$ times larger in address space!).
2. **Confusing IP Address (Logical, Layer 3) With MAC Address (Physical, Layer 2):** An IP address is logical and changes when you switch Wi-Fi networks; a `48-bit` MAC address is burned into the NIC hardware!
3. **Saying IPv6 Uses Broadcast:** IPv6 completely **eliminated Broadcast** — it supports **Unicast, Multicast, and Anycast**!
