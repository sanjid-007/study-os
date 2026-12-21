---
id: nsda-2024-q6
title: Full Forms & Roles of NAT, DHCP, MAC, and TCP/IP
track: ict
trackLabel: ICT & Computer
subject: networking
subjectLabel: Computer Networks
topic: Core Networking Acronyms & Services
itemType: written
category: previous-year
examSlug: nsda-ame-2024
examInstitute: NSDA
examPost: Assistant Maintenance Engineer
examYear: 2024
examDate: "2024-05-11"
questionOrder: 6
hasErrata: false
inMistakeVault: false
quickSummary: "NAT = Network Address Translation (maps private LAN IPs to public IPs); DHCP = Dynamic Host Configuration Protocol (auto-assigns IP, mask, gateway, DNS via DORA).\nMAC = Media Access Control (48-bit physical NIC address at Layer 2); TCP/IP = Transmission Control Protocol / Internet Protocol (the core Internet protocol suite)."
memoryHook: "DHCP hands out your hotel room number, MAC is your passport ID, NAT is the hotel front desk forwarding external mail, and TCP/IP is the postal rulebook tying it all together."
version: 1
tags:
  - nat
  - dhcp
  - mac
  - tcp-ip
  - networking
  - nsda
  - written
---

## Problem Statement

Write the full forms of **NAT**, **DHCP**, **MAC**, and **TCP/IP**, along with a concise explanation of each.

## Real-Life Story Analogy

Walk into a modern hotel with your laptop:
- **MAC** is your **permanent passport number** stamped on your laptop's Wi-Fi chip at the factory -- it never changes from hotel to hotel.
- **DHCP** is the **check-in receptionist** who automatically hands you a temporary room number (IP address), floor map (subnet mask), front exit (default gateway), and directory (DNS) the second you connect.
- **NAT** is the **hotel's shared street address**: all 200 guests order packages using the hotel's single public street address, and the front desk routes every incoming parcel to the right room number.
- **TCP/IP** is the **global postal rulebook** ensuring packages leave the hotel, hop across cities, and arrive intact in the right order.

## Verified Full Forms & Core Technical Roles

| Acronym | Exact Full Form | OSI Layer | Primary Role |
|---|---|---|---|
| **NAT** | **Network Address Translation** | Layer 3 / 4 (Router/Gateway) | Translates private internal IPv4 addresses (e.g., `192.168.1.x`) into one or more public IPv4 addresses so many LAN devices can share a single public IP and conserve IPv4 space. |
| **DHCP** | **Dynamic Host Configuration Protocol** | Layer 7 (UDP ports `67`/`68`) | Automatically leases IP addresses, subnet masks, default gateways, and DNS servers to joining devices using the 4-step **DORA** exchange (`Discover -> Offer -> Request -> Acknowledge`). |
| **MAC** | **Media Access Control** | Layer 2 (Data Link) | A globally unique **48-bit (6-byte)** hardware address (e.g., `00:1A:2B:3C:4D:5E`) burned into a Network Interface Card (NIC) for local hop-to-hop frame delivery. |
| **TCP/IP** | **Transmission Control Protocol / Internet Protocol** | Layer 4 (`TCP`) + Layer 3 (`IP`) | The foundational protocol suite of the Internet: **IP** handles logical addressing and routing across networks, while **TCP** guarantees reliable, ordered, error-checked byte delivery. |

## Quick Protocol Architecture Sketch

```text
  [ Laptop ] --(MAC: 48-bit L2)--> [ Home Router (DHCP Server + NAT) ] --(Public IP)--> [ Internet ]
       |                                        |
       +--- Gets IP via DHCP (DORA) ------------+
       +--- Sends web data using TCP/IP -------> (NAT translates private IP <-> public IP)
```

## Written Exam Angle

- Write the **exact full form verbatim** first (even one wrong word -- such as "Machine Access Control" instead of **Media Access Control** -- costs the entire mark!).
- Follow each full form with **1 crisp sentence** stating its layer/size/purpose (e.g., 48-bit for MAC, DORA for DHCP).

## Exam-Ready MCQ Traps

1. **MAC Full Form Trap:** MAC in networking stands for **Media Access Control** (NOT "Machine Access Control" or "Memory Access Control"). Note: in cryptography, MAC separately means *Message Authentication Code*.
2. **DHCP Transport Protocol Trap:** DHCP runs over **UDP** (Server port `67`, Client port `68`), NOT TCP -- because a brand-new host has no IP address yet and must broadcast its initial `DHCP Discover`!
3. **NAT & Port Numbers (PAT):** Most home routers actually run **PAT (Port Address Translation / NAT Overload)**, multiplexing thousands of private devices onto **one** public IP using unique source port numbers.
