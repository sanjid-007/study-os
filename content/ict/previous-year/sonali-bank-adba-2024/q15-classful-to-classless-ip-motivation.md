---
id: sb-adba-2024-q15
title: Primary Motivation for Transitioning From Classful to Classless IP Addressing (CIDR)
track: ict
trackLabel: ICT & Computer
subject: networking
subjectLabel: Computer Networks
topic: IPv4 Addressing, CIDR & VLSM
itemType: written
category: previous-year
examSlug: sonali-bank-adba-2024
examInstitute: Sonali Bank PLC
examPost: Assistant Database Administrator
examYear: 2024
examDate: "2024-02-23"
questionOrder: 15
hasErrata: false
inMistakeVault: false
quickSummary: "1. Classful addressing only sold IPv4 addresses in 3 rigid giant sizes (Class A = 16.7M, Class B = 65,534, Class C = 254 hosts) -- causing catastrophic IPv4 wastage and rapid exhaustion.\n2. Classless Inter-Domain Routing (CIDR / prefix notation like /26) removes rigid class boundaries so networks receive exact right-sized blocks via VLSM.\n3. CIDR also enables Route Aggregation (Supernetting), shrinking bloated global Internet router tables."
memoryHook: "Classful IP was like a shoe store selling only sizes 4, 10, and 20 (massive IPv4 waste + giant routing tables); Classless CIDR (/prefix) custom-fits every block (VLSM) and bundles routes together (Supernetting)."
version: 1
tags:
  - networking
  - ipv4
  - cidr
  - vlsm
  - classful-vs-classless
  - sonali-bank
  - written
---

## Problem Statement

What is the **primary motivation for transitioning from classful IP addressing to classless IP addressing**?

## Story Analogy: The 3-Size-Only Shoe Store

Imagine an Internet shoe store that only manufactures **3 fixed sizes**:
- **Class C (Small):** Holds **254** hosts.
- **Class B (Medium):** Holds **65,534** hosts.
- **Class A (Jumbo):** Holds **16,777,214** hosts.

Now suppose a bank branch needs **500 IP addresses**. Class C (`254`) is too small, so under **classful addressing**, the bank had to take an entire **Class B block (`65,534`)** -- **wasting 65,034 IP addresses**! Multiply that waste across thousands of companies, and the world's 4.3 billion IPv4 addresses started running out fast.

**Classless IP Addressing (CIDR -- Classless Inter-Domain Routing)** tore down those 3 rigid sizes and introduced flexible **slash prefixes** (like `/23` = 510 hosts, `/26` = 62 hosts), giving every network the exact block size it actually needs.

## Four Core Motivations Driving Classful -> Classless (CIDR)

| Problem Under Classful IPv4 | How Classless Addressing (CIDR) Solves It |
|---|---|
| **1. Massive Address Wastage** | Rigid `/8`, `/16`, `/24` boundaries forced mid-sized companies (e.g., 500 hosts) to waste >99% of a Class B block. **CIDR** allocates right-sized blocks (`/23` = 510 usable hosts). |
| **2. Rapid IPv4 Address Exhaustion** | Class B blocks depleted dangerously fast in the early 1990s; CIDR dramatically extended IPv4's lifespan alongside NAT. |
| **3. Rigid Subnetting (No VLSM)** | Classful protocols used a fixed mask across an entire network. Classless addressing unlocked **VLSM (Variable-Length Subnet Masking)** -- e.g., `/30` (2 hosts) for router-to-router links and `/24` for offices inside the same organization. |
| **4. Routing Table Explosion** | Giving a company 16 separate Class C networks created 16 entries in global BGP routers. **CIDR Route Aggregation (Supernetting)** merges contiguous blocks into **1 single prefix entry** (e.g., `/20`), keeping backbone routers fast. |

## Exam Tips & Common MCQ Traps

- **CIDR Notation Formula:** A `/n` prefix leaves $h = 32 - n$ host bits, giving $2^h - 2$ usable host addresses (subtracting network ID and broadcast address).
- **Key Acronym Pair:** Always mention **CIDR (RFC 1519 / RFC 4632)** together with **VLSM** (subdividing a block into varied sizes) and **Supernetting / Route Aggregation** (combining blocks to shrink routing tables).
