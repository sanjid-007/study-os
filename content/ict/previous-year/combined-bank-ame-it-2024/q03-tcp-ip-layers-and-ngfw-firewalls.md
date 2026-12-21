---
id: cb-ame-2024-q3
title: TCP/IP 4-Layer Architecture, Firewall Types & NGFW vs. Traditional Firewall
track: ict
trackLabel: ICT & Computer
subject: networking
subjectLabel: Computer Networks
topic: TCP/IP Suite & Network Security Appliances
itemType: written
category: previous-year
examSlug: combined-bank-ame-it-2024
examInstitute: Combined Bank
examPost: Assistant Maintenance Engineer / Assistant Engineer (IT)
examYear: 2024
examDate: "2024-02-24"
examAuthority: BIBM
questionOrder: 3
hasErrata: false
inMistakeVault: true
quickSummary: "1. TCP/IP has 4 layers: Application (HTTP/DNS, Data), Transport (TCP/UDP, Segment/Datagram), Internet (IP/ICMP/OSPF, Packet), Network Access/Link (Ethernet/Wi-Fi/ARP, Frame/Bits).\n2. 5 Firewall types: Stateless Packet Filter (L3/L4), Circuit-Level (L5), Stateful Inspection (L3/L4), Application Proxy (L7), and NGFW (L3-L7).\n3. NGFW upgrades traditional IP/port blocking with Deep Packet Inspection (DPI), SSL/TLS decryption, application/user identity control, and built-in IPS."
memoryHook: "TCP/IP collapses OSI's 7 layers into 4 (App - Transport - Internet - Link) like shipping an online order; firewalls evolve from blind header checkers (Stateless/Stateful) to full middlemen (Proxy); and an NGFW upgrades traditional L3-L4 tollbooth checks with L7 Deep Packet Inspection, built-in IPS, and SSL decryption."
version: 2
tags:
  - networking
  - tcp-ip
  - firewall
  - ngfw
  - combined-bank
  - bibm
  - written
---

## Problem Statement

1. Present a **tabular representation of the TCP/IP layers**, listing the core functions, associated protocols, and devices/software at each layer.
2. Briefly describe the **different types of network firewalls**.
3. Explain **Next-Generation Firewalls (NGFW)** compared to traditional firewalls.

## 1. TCP/IP 4-Layer Architecture

### Story Analogy (Sending an Online Order Across the Country)

- **Application (L4):** Writing out the actual **order form** (what item you want and in what format).
- **Transport (L3):** Packing the items into **numbered boxes with tracking** so nothing arrives out of order or missing.
- **Internet (L2):** Writing the **city-to-city street address** on each box and choosing which highways to take.
- **Network Access / Link (L1):** The actual **delivery truck** driving over physical roads from one stop to the next.

| TCP/IP Layer (OSI Equivalent) | Core Functions | Key Protocols | Devices / Software | PDU |
|---|---|---|---|---|
| **4. Application** *(OSI L5-L7)* | End-user network services, data formatting, encryption, and session handling | HTTP/HTTPS, DNS, SMTP, POP3, IMAP, FTP, SSH, Telnet, DHCP, SNMP | Web browsers, Email clients, Proxy Servers, WAF, L7 Load Balancers, NGFW | Data / Message |
| **3. Transport** *(OSI L4)* | Process-to-process delivery via **port numbers**, segmentation, flow control, and reliability (TCP) | TCP, UDP, SCTP | OS Network Stack, Stateful Firewalls, L4 Load Balancers | Segment *(TCP)* / Datagram *(UDP)* |
| **2. Internet** *(OSI L3)* | Logical addressing (**IP**), packet routing across networks, and fragmentation | IPv4, IPv6, ICMP, IGMP, IPSec, OSPF, BGP | **Routers**, Layer-3 Switches, Packet-Filtering Firewalls | Packet |
| **1. Network Access / Link** *(OSI L1-L2)* | Physical bit transmission, **MAC addressing**, framing, error detection (CRC), media access | Ethernet (802.3), Wi-Fi (802.11), PPP, ARP, Frame Relay | **Switches (L2)**, NICs, Bridges, Hubs, Access Points, Cables | Frame / Bits |

## 2. Types of Network Firewalls

### Story Analogy (Building Security Guards)

Think of firewalls as **building security guards** with increasing levels of paranoia -- from glancing quickly at an envelope's address to x-raying every package and verifying your biometric ID badge:

1. **Packet-Filtering Firewall (Stateless -- L3/L4):** Inspects each packet *independently* against static Access Control List (ACL) rules (Source/Dest IP, Port, Protocol). Very fast and low-cost, but cannot track ongoing conversations or see inside the payload.
2. **Circuit-Level Gateway (Session -- L5):** Validates the TCP handshake and monitors session legitimacy without inspecting the data inside. Hides internal private IP addresses from the outside network.
3. **Stateful Inspection Firewall (Dynamic -- L3/L4):** Maintains a **State Table** tracking active connections (handshake status, ports, sequence numbers). Allows incoming packets only if they match an established outgoing session -- blocking unsolicited spoofed packets.
4. **Application-Level Gateway / Proxy Firewall (L7):** Acts as a strict **middleman**. It terminates the client's connection, deeply inspects the actual application commands (e.g., HTTP requests, FTP commands), and opens a brand-new connection to the destination. High security, but higher latency.
5. **Next-Generation Firewall -- NGFW (L3-L7):** Combines traditional stateful inspection with **Deep Packet Inspection (DPI)**, integrated **IPS (Intrusion Prevention System)**, application awareness, user identity control, and live threat intelligence.

## 3. Next-Generation Firewall (NGFW) vs. Traditional Firewall

### Story Analogy (Tollbooth Guard vs. Full Customs Inspector)

- A **Traditional Firewall** is a **tollbooth guard** who only checks license plates (**IPs**) and which lane you are in (**Ports**) -- if a thief hides inside a delivery van driving in the VIP lane (`Port 443`), the guard waves them straight through.
- An **NGFW** opens the back of the van (**Deep Packet Inspection**), checks the driver's biometric ID (**User Awareness**), and scans the cargo against a live Most-Wanted database (**IPS + Threat Intelligence**).

| Feature | Traditional Firewall (Packet / Stateful) | Next-Generation Firewall (NGFW) |
|---|---|---|
| **OSI Inspection Scope** | Network & Transport layers (**L3-L4**) | Full stack up to Application layer (**L3-L7**) |
| **Filtering Criteria** | IP address, Port number, Protocol (5-tuple) | **Application identity**, **User/Group identity**, Content, and Geo-IP |
| **Payload Visibility** | Reads packet **headers only** (blind to payload) | **Deep Packet Inspection (DPI)** reads inside the payload |
| **Encrypted Traffic** | Cannot inspect HTTPS/TLS traffic | Performs **SSL/TLS Decryption** and re-encryption to catch hidden malware |
| **Port-Hopping Evasion** | Easily fooled (e.g., malware tunneling over Port 80/443) | Identifies the **actual app** regardless of which port it uses |
| **Integrated Security** | Basic blocking only (needs separate IPS/AV boxes) | Built-in **IPS**, Anti-Malware, URL Filtering, Sandboxing, and Live Threat Feeds |

## Written Exam Angle (How to Score Full Marks)

1. Keep the **TCP/IP table** compact (4 rows, 4-5 columns) and explicitly map each row to the **7 OSI layers** in parentheses -- examiners actively look for that mapping.
2. List all **5 firewall types** with their **OSI layer** in bold right beside each name.
3. For **NGFW vs. Traditional**, open with a 2-line definition highlighting **DPI + built-in IPS + Application Awareness**, then draw the 5-6 row comparison table.

## Exam-Ready Facts & Common MCQ Traps

- **MCQ Trap #1 (TCP/IP Layer Count):** Official RFC 1122 / DoD TCP/IP has **4 layers** (Application, Transport, Internet, Network Access). Some university curricula split the bottom layer into Physical + Data Link to call it a **5-layer hybrid model** -- if an exam explicitly asks for the *TCP/IP architecture*, always draw **4 layers**.
- **MCQ Trap #2 (ARP Layer Placement):** **ARP** sits on the boundary between Network Access (L1) and Internet (L2). In strict MCQs asking *"Which layer does ARP belong to?"*, **Data Link / Network Access** is the standard answer because ARP frames are not routed across IP networks.
- **MCQ Trap #3 (Default Firewall Policy):** Firewalls end their rule list with an **Implicit Deny All** -- any traffic not explicitly allowed is dropped.
- **MCQ Trap #4 (NGFW vs. WAF):** An **NGFW** protects the entire **corporate network perimeter** across all protocols (HTTP, DNS, SSH, SMB), whereas a **WAF (Web Application Firewall)** specifically protects **web servers** against L7 web attacks like SQL Injection and XSS.
