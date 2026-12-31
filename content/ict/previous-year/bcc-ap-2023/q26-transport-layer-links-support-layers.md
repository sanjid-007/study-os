---
id: bcc-ap-2023-q26
title: "OSI Layer Linking Network Support Layers & User Support Layers (Transport Layer)"
track: ict
trackLabel: ICT & Computer
subject: networking
subjectLabel: Computer Networking
topic: OSI Model Layer Grouping
category: previous-year
itemType: written
difficulty: easy
examSlug: bcc-ap-2023
examInstitute: "BCC"
examPost: "Assistant Programmer"
examYear: 2023
examDate: "2023-11-11"
examAuthority: "BCC"
questionOrder: 26
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: "1. The Transport Layer (Layer 4) links the Network Support Layers (Layers 1-3: Physical, Data Link, Network) with the User Support Layers (Layers 5-7: Session, Presentation, Application).\n2. It guarantees that data produced by the upper software layers is segmented, numbered, and delivered reliably end-to-end across the lower network-moving layers (via TCP or UDP).\n3. Without Layer 4 acting as the bridge, user applications would have no port addressing, flow control, or reliable process-to-process delivery."
memoryHook: "Layers 1-3 move boxes across roads (Network Support); Layers 5-7 are office workers reading documents (User Support); Layer 4 (Transport) is the Mailroom Bridge connecting them both!"
tags:
  - transport-layer
  - osi-model
  - network-support-layers
  - user-support-layers
  - networking
  - bcc
  - written
---

## Problem Statement

Which **layer** is used to **link the network support layers and the user support layers** in the OSI model?

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- The Central Mailroom Linking Upstairs Offices to Downstairs Trucks:** Imagine a 7-story export company building:
- **Floors 1, 2, and 3 (Downstairs Logistics):** Loading docks, local vans, and highway trucks. They excel at moving boxes physically from city to city, but they know nothing about which office clerk upstairs wrote the letter.
- **Floors 5, 6, and 7 (Upstairs Business Offices):** Managers, translators, and apps creating reports and invoices. They know nothing about highways or truck tires.
- **Floor 4 (The Central Bridge Mailroom):** Sits right in the middle! It takes big reports from upstairs, chops them into numbered boxes, labels the exact recipient office door, hands them downstairs to the trucks, and on arrival checks that every single box arrived safely before reassembling the report for upstairs!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Floors 1, 2, 3 (Downstairs Logistics) | **Network Support Layers** — Physical (L1), Data Link (L2), Network (L3). |
| Floors 5, 6, 7 (Upstairs Business Offices) | **User Support Layers** — Session (L5), Presentation (L6), Application (L7). |
| Floor 4 (Central Bridge Mailroom) | **Transport Layer (Layer 4)** — links Layers 1–3 and Layers 5–7 (TCP / UDP). |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Direct Answer
The **Transport Layer (OSI Layer 4)** links the **network support layers** and the **user support layers**.

```text
+--------------------------------------------------+
| Layer 7: Application                             |  \
| Layer 6: Presentation                            |   >  USER SUPPORT LAYERS
| Layer 5: Session                                 |  /   (Software interoperability)
+--------------------------------------------------+
| >>> LAYER 4: TRANSPORT LAYER (TCP / UDP) <<<     |  <-- LINKS BOTH SUBGROUPS
+--------------------------------------------------+
| Layer 3: Network                                 |  \
| Layer 2: Data Link                               |   >  NETWORK SUPPORT LAYERS
| Layer 1: Physical                                |  /   (Physical data movement)
+--------------------------------------------------+
```

### How Layer 4 Bridges the Two Subgroups
- **Network Support Layers (L1–L3):** Handle the physical and electrical mechanics of moving bits, frames, and packets across links and routers.
- **User Support Layers (L5–L7):** Handle user-facing software interoperability, sessions, formatting, encryption, and application services.
- **Transport Layer (L4) Bridge Functions:** Process-to-process delivery using **port numbers**, **segmentation & reassembly**, **flow control**, **error control**, and **congestion control** -- ensuring upper layers receive clean, ordered data streams regardless of underlying network quirks.

### Why This Works & Why Not
- **Why Layer 4 is called the "Heart of the OSI Model":** It is the very first **end-to-end (host-to-host / process-to-process)** layer -- Layers 1–3 operate hop-by-hop across intermediate routers and switches, whereas Layers 4–7 operate directly between the source and destination hosts!

## 4. Written Exam Blueprint & Common Traps

### Full-Mark Answer Structure
1. **Bold direct answer:** **Transport Layer (Layer 4)**.
2. **List both subgroups explicitly:** Network support layers = **Layers 1, 2, 3** (Physical, Data Link, Network); User support layers = **Layers 5, 6, 7** (Session, Presentation, Application).
3. **1-line role:** Connects them via segmentation, reassembly, port addressing, and reliable end-to-end delivery (TCP/UDP).

### Common Exam Traps
- **Picking Session Layer (L5) or Network Layer (L3):** Layer 3 belongs *inside* Network Support, and Layer 5 belongs *inside* User Support -- only **Layer 4 (Transport)** sits between them as the link!
