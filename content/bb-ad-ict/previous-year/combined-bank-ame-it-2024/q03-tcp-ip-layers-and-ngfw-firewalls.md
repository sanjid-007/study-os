---
id: cb-ame-2024-q3
title: TCP/IP 4-Layer Architecture, Firewall Types & NGFW vs. Traditional Firewall
track: bb-ad-ict
trackLabel: Bangladesh Bank AD (ICT)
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
inMistakeVault: false
memoryHook: "TCP/IP has 4 layers (Application, Transport, Internet, Link); traditional firewalls filter L3/L4 ports and state, while NGFW adds L7 Deep Packet Inspection, integrated IPS, and TLS inspection."
version: 1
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

## 1. TCP/IP 4-Layer Architecture Table

| TCP/IP Layer | Core Functions | Key Protocols | Devices & Software |
|---|---|---|---|
| **4. Application** | User-facing network services, data formatting, session & encryption handling | HTTP, HTTPS, DNS, SMTP, IMAP, POP3, FTP, SSH, DHCP | Web browsers, mail clients, DNS/web servers, reverse proxies, WAF |
| **3. Transport** | End-to-end process delivery, segmentation, flow control, congestion control, reliability | TCP, UDP, QUIC | OS TCP/UDP stack, stateful firewalls, L4 load balancers |
| **2. Internet** | Logical IP addressing, packet forwarding, routing across autonomous networks, diagnostics | IPv4, IPv6, ICMP, ARP, OSPF, BGP | Routers, Layer-3 switches, `ping` / `traceroute` |
| **1. Link (Network Access)** | Physical MAC addressing, framing, error detection (FCS), media access control | Ethernet (802.3), Wi-Fi (802.11), PPP | NICs, Layer-2 switches, bridges, Wi-Fi APs, cables |

## 2. Main Types of Network Firewalls

1. **Stateless Packet-Filtering Firewall:** Inspects individual packet headers (source/dest IP, port, protocol) against static ACL rules at Layer 3/4 without tracking connection state.
2. **Stateful Inspection Firewall:** Maintains a dynamic session state table (e.g., TCP handshake state) to allow legitimate return traffic automatically and block spoofed out-of-state packets.
3. **Circuit-Level Gateway:** Operates at the session layer (e.g., SOCKS proxy), validating TCP handshakes before relaying packets without inspecting application payloads.
4. **Application-Level Gateway (Proxy Firewall):** Terminates connections at Layer 7 and inspects specific protocol payloads (HTTP, SMTP, FTP).
5. **Next-Generation Firewall (NGFW):** Unifies stateful L3/L4 filtering with Layer-7 application awareness, integrated IPS, TLS decryption, and threat intelligence.

## 3. NGFW vs. Traditional Firewall

| Feature | Traditional Firewall | Next-Generation Firewall (NGFW) |
|---|---|---|
| **Inspection depth** | Layers 3–4 (IP, port, protocol, connection state) | Layers 3–7 (**Deep Packet Inspection / DPI** + application identification) |
| **Intrusion prevention** | Requires separate standalone IDS/IPS appliance | Built-in **IPS**, anti-malware, and sandboxing |
| **Encrypted traffic** | Blind to payloads inside HTTPS/TLS | Supports **SSL/TLS inspection** to catch hidden threats |
| **User & identity awareness** | Policies tied mainly to IP addresses | Integrates with AD/LDAP for user- and role-based policies |
| **Threat intelligence** | Static manual rule lists | Live cloud-fed threat feeds and automated signature updates |
