---
id: ict-concept-dhcp-dora-nat-pat
title: DHCP (DORA), NAT/PAT & Static vs. Dynamic VLANs
track: ict
trackLabel: ICT & Computer
subject: concepts
subjectLabel: Concepts
topic: Computer Networks
itemType: concept
category: concept-note
hasErrata: false
inMistakeVault: false
quickSummary: |-
  DHCP automatically leases IP, Subnet Mask, Gateway, and DNS over UDP 67/68 via the 4-step DORA handshake (Discover -> Offer -> Request -> Acknowledge).
  NAT/PAT lets hundreds of private LAN IPs share 1 public ISP IP using port translation; VLANs logically slice ONE physical switch into isolated broadcast domains (Static = assigned by switch port; Dynamic = assigned by MAC/802.1X identity).
memoryHook: "DHCP = Hotel check-in (DORA on UDP 67/68); NAT/PAT = 1 building street address for 100 flats; VLAN = invisible glass walls slicing 1 switch into private rooms!"
version: 1
tags:
  - concepts
  - networking
  - dhcp
  - dora
  - nat
  - vlan
---

## The Real-Life Story

Walk into a modern corporate office building and watch three everyday networking workhorses in action:
- **DHCP (DORA — Hotel Check-In):** A brand-new laptop plugs in with zero IP and shouts to the lobby (**Discover**). The receptionist offers Room `192.168.1.42` for 24 hours (**Offer**). The laptop shouts *"I'll take `.42`!"* (**Request**), and the desk locks the lease and hands over the gateway & DNS map (**Acknowledge**).
- **NAT / PAT (One Street Address for 100 Flats):** Every desk has a private flat number (`192.168.x.x`), while the whole office shares ONE public ISP IP. The front router rewrites outgoing packets with unique return-port tags and routes replies back to the right desk.
- **VLANs (Invisible Walls Inside One Switch):** Instead of buying 3 physical switches for HR, Finance, and Guest Wi-Fi, one managed switch paints invisible broadcast walls between ports — **Static VLAN** ties a wall to a physical wall jack (Port 1–8 = Finance), while **Dynamic VLAN** follows the user's laptop ID (MAC/802.1X) wherever they plug in!

## Exam-Ready Contrast

| Technology | Core Job | Key Exam Numbers / Facts |
|---|---|---|
| **DHCP (DORA)** | Automatic IP/Mask/Gateway/DNS leasing | **UDP 67 (Server) / 68 (Client)**; Discover & Request are broadcasts |
| **NAT / PAT** | Maps Private RFC 1918 IPs <-> Public IPv4 | Saves IPv4 addresses; PAT uses unique TCP/UDP source ports |
| **Static vs. Dynamic VLAN** | Splits 1 L2 switch into multiple **broadcast domains** | IEEE **802.1Q** tagging; Static = Port-based, Dynamic = MAC/802.1X-based |
