---
id: desco-sae-2023-q4
title: Difference Among Hub, Switch, and Router
track: ict
trackLabel: ICT & Computer
subject: networking
subjectLabel: Computer Networks
topic: Network Devices (Hub, Switch, Router)
category: previous-year
itemType: written
difficulty: easy
examSlug: desco-sae-2023
examInstitute: DESCO
examPost: Sub-Assistant Engineer
examYear: 2023
examDate: "2023-05-20"
examAuthority: DESCO
questionOrder: 4
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: |-
  Hub (Layer 1) blindly broadcasts every incoming bit to ALL ports (1 shared collision domain, half-duplex); Switch (Layer 2) learns MAC addresses to send frames directly to the exact destination port (1 collision domain per port, full-duplex); Router (Layer 3) uses IP addresses and routing tables to connect different networks and break broadcast domains.
memoryHook: "Hub = megaphone shouting to everyone (L1); Switch = smart office intercom dialing one exact desk by MAC (L2); Router = city post-office sorting mail between networks by IP (L3)!"
tags:
  - hub
  - switch
  - router
  - osi-model
  - networking
---

## Problem Statement

Write down the differences among Hub, Switch, and Router.

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine sending a message inside an office building and across cities using three progressively smarter helpers:

1. **The Loud Megaphone (`Hub`):** Rahim hands a note for Nadia to a blindfolded messenger holding a megaphone. The messenger shouts the note out loud to **every single employee in the entire office** — wasting everyone's time, letting everyone overhear secrets, and causing total chaos if two people shout at once!
2. **The Smart Office Switchboard (`Switch`):** Next, the office installs a sharp receptionist who memorizes **every employee's exact desk extension**. When Rahim sends a note for Nadia, the receptionist sends it **straight to Nadia's desk ONLY** — quiet, fast, private, and multiple pairs can talk simultaneously!
3. **The Global Postal Sorting Hub (`Router`):** What if Nadia works in a **different branch office in Chattogram**? The local receptionist doesn't know Chattogram desks — so the message goes to the **City Postal Router**, which reads the full city-and-street address, checks highway maps, and routes it safely across separate networks!

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
| --- | --- |
| Blindfolded megaphone shouting to all desks | **Hub** (OSI Layer 1 — Physical) |
| Smart receptionist forwarding strictly to the target desk | **Switch** (OSI Layer 2 — Data Link, uses **MAC Table**) |
| City postal hub connecting different networks | **Router** (OSI Layer 3 — Network, uses **IP Routing Table**) |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

| Feature | Hub | Switch | Router |
| --- | --- | --- | --- |
| **OSI Model Layer** | **Layer 1 (Physical)** | **Layer 2 (Data Link)** | **Layer 3 (Network)** |
| **Address Used** | **None** (blind electrical repeat) | **MAC Address** (CAM / MAC table) | **IP Address** (Routing table) |
| **Data Unit (PDU)** | Bits | Frames | Packets |
| **Transmission Mode** | **Half-Duplex** (shared bandwidth) | **Full-Duplex** (dedicated per-port bandwidth) | **Full-Duplex** |
| **Collision Domains** | **1 single** shared collision domain | **1 per port** (breaks collision domains) | **1 per interface** |
| **Broadcast Domains** | **1** (floods all broadcasts) | **1** (unless segmented with VLANs) | **1 per interface** (breaks broadcast domains!) |
| **Primary Role** | Legacy dumb LAN repeater | Connects devices inside a **single LAN** | Connects **two or more different networks** (LAN <-> WAN) |
| **Security & Cost** | Lowest security, cheapest (obsolete) | Better (unicast per port), moderate cost | Highest (NAT, ACLs, Firewalling), highest cost |

### Why This Works & Why Not
- **Why Hubs disappeared completely:** Because every port shared 1 collision domain and half-duplex wire, adding PCs slowed everyone down and exposed every packet to sniffers. Modern cheap switches completely replaced hubs.

## 4. Written Exam Blueprint & Common Traps

1. **Present the crisp 3-column table** covering Layer (L1 / L2 / L3), Address (None / MAC / IP), PDU (Bits / Frames / Packets), Collision vs. Broadcast Domains, and Role.
2. **Classic Trap:** Saying a Layer-2 Switch breaks **broadcast domains** — a plain L2 switch breaks **collision domains**, while ONLY a **Router** (or VLANs on a managed switch) breaks **broadcast domains**!
