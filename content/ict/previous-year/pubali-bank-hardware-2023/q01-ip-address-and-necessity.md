---
id: pubali-hw-2023-q1
title: What Is an IP Address and Why Is It Necessary in a Network?
track: ict
trackLabel: ICT & Computer
subject: networking
subjectLabel: Computer Networks
topic: IP Addressing Fundamentals
category: previous-year
itemType: written
difficulty: easy
examSlug: pubali-bank-hardware-2023
examInstitute: Pubali Bank PLC
examPost: Hardware Engineer
examYear: 2023
examDate: "2023-03-18"
examAuthority: Pubali Bank
questionOrder: 1
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: |-
  An IP (Internet Protocol) address is a unique logical numerical identifier (32-bit IPv4 or 128-bit IPv6) assigned to every device interface on an IP network.
  It is necessary for two essential jobs: (1) uniquely identifying the host/network (who you are) and (2) enabling routers to locate and route packets across networks (where you live).
memoryHook: "MAC address is your unchanging fingerprint (local LAN only); IP address is your street-and-city postal address so worldwide routers know where to deliver!"
tags:
  - ip-address
  - ipv4
  - ipv6
  - networking
---

## Problem Statement

What is an IP address? Explain the necessity of an IP address in a network.

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine trying to order food online if no house in Dhaka had a road number, block number, or house number — only people's names! The delivery rider wouldn't even know which neighborhood to drive toward, and if there are 500 people named "Rahim", the pizza would never arrive.

Instead, every house gets a clear **two-part postal address**: the **neighborhood/city** (so highway drivers get to the right area fast) plus the **exact house number** (so the local rider knocks on the right door). And when you move to a new city, you get a new postal address for that city!

On the Internet, that logical, location-based two-part postal address is your device's **IP Address**.

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
| --- | --- |
| The two-part postal address on an envelope | **IP Address** (IPv4 32-bit e.g. `192.168.1.10`, or IPv6 128-bit) |
| City / Neighborhood portion | **Network ID (Prefix)** |
| Exact house number inside the neighborhood | **Host ID** |
| Highway delivery hubs reading the city part | **Routers** forwarding packets at OSI Layer 3 |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

An **IP (Internet Protocol) address** is a unique logical numerical label assigned to each network interface participating in an IP network (IPv4: 32 bits written as 4 dotted decimal octets; IPv6: 128 bits written in hexadecimal).

### Why an IP Address Is Necessary (5 Core Reasons)
1. **Unique Device Identification:** Distinguishes each sender and receiver unambiguously on a network so reply packets return to the exact originating device.
2. **Global Routing & Location Addressing:** Unlike flat hardware MAC addresses, IP addresses are **hierarchical** (Network Portion + Host Portion), enabling routers to forward packets across the Internet efficiently using small routing tables.
3. **Network Segmentation & Subnetting:** Allows admins to divide large organizations into isolated departments/VLANs for better security and smaller broadcast domains.
4. **Access Control & Security:** Firewalls, ACLs, and IDS/IPS rules filter allowed/blocked traffic based on source and destination IP addresses.
5. **Domain Resolution & Services:** Enables DNS to map human-friendly names (`prostuti.com`) to reachable server addresses and powers services like NAT, VPNs, and geolocation.

### Why This Works & Why Not
- **Why MAC addresses alone cannot replace IP addresses:** MAC addresses are flat manufacturer serial numbers — a router in London has no way of knowing which continent a random MAC address is sitting in! Hierarchical IP addresses make global routing scalable.

## 4. Written Exam Blueprint & Common Traps

1. **Define IP Address:** Unique logical Layer-3 numerical identifier (`32-bit IPv4` / `128-bit IPv6`) split into Network ID + Host ID.
2. **List 4–5 concrete necessities:** Host identification, Inter-network routing, Subnetting/isolation, Security filtering (ACLs/Firewalls), and DNS/remote communication.
3. **Common Trap:** Saying an IP address is "permanently burned into the hardware" — that's a **MAC address**; an **IP address** is *logical* and changes whenever you connect to a different network!
