---
id: mra-sco-2023-q1
title: Subnetting IP 200.1.2.0 into Four Equal Subnets (/26)
track: ict
trackLabel: ICT & Computer
subject: networking
subjectLabel: Computer Networks
topic: IPv4 Subnetting (/26 Four Equal Blocks)
category: previous-year
itemType: written
difficulty: medium
examSlug: mra-sco-2023
examInstitute: MRA
examPost: Senior Computer Operator
examYear: 2023
examDate: "2023-02-24"
examAuthority: IBA
questionOrder: 1
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: |-
  Class C network 200.1.2.0/24 split into 4 equal subnets borrows 2 host bits -> /26 (mask 255.255.255.192), block size 64, giving 62 usable hosts per subnet (248 total usable hosts across all 4 blocks).
  First block: 200.1.2.0/26 (Usable: 200.1.2.1 – 200.1.2.62, Broadcast: 200.1.2.63); blocks start at .0, .64, .128, and .192.
memoryHook: "4 equal Class C blocks = /26 (255.255.255.192), jump by 64 (.0, .64, .128, .192), 62 usable hosts per block (248 total)!"
tags:
  - subnetting
  - ipv4
  - cidr
  - networking
---

## Problem Statement

Given the IP address `200.1.2.0`, divide it into **four equal subnets** and find:
**(i)** The first block's network address  
**(ii)** Total usable hosts (per subnet and across all 4 subnets)  
**(iii)** Block-wise IP address table (Network, Usable Range, and Broadcast for all 4 blocks)

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine an office complex owns one whole block of **256 parking bays** numbered `0` through `255` on Street `200.1.2`.

The manager needs to divide those 256 bays into **4 equal company wings**: `256 ÷ 4 = 64` bays per wing (`0–63`, `64–127`, `128–191`, `192–255`).

In every wing, 2 bays are off-limits for regular cars — the very **first** bay holds the wing's entrance sign, and the very **last** bay holds the emergency siren tower. That leaves `64 - 2 = 62` usable parking spots per wing, or `62 × 4 = 248` usable spots in total across the whole complex!

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
| --- | --- |
| Full 256-bay Class C street (`200.1.2.0`) | Default `/24` Class C Network (`255.255.255.0`) |
| Splitting into 4 equal wings ($2^2 = 4$) | Borrowing **2 subnet bits** -> **`/26`** (`255.255.255.192`) |
| 64 bays per wing | **Block Size** $= 2^6 = 64$ |
| 62 usable spots per wing / 248 overall | $2^6 - 2 = \mathbf{62}$ usable hosts per subnet ($\mathbf{248}$ total) |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Step-by-Step Calculation
1. **Default Class:** `200.1.2.0` starts with `200` (`192–223`) -> **Class C**, default mask `/24` (`255.255.255.0`).
2. **Bits Borrowed for 4 Subnets:** $2^s \ge 4 \implies s = 2$ bits.
3. **New Prefix & Mask:** `/24 + 2 = /26` -> **`255.255.255.192`**.
4. **Block Size:** $256 - 192 = \mathbf{64}$ addresses per block.
5. **Usable Hosts:**
   - **Per subnet:** $2^6 - 2 = \mathbf{62}$ usable hosts.
   - **Total across all 4 subnets:** $4 \times 62 = \mathbf{248}$ usable hosts.

### (i) First Block Address
- **`200.1.2.0/26`** (Network: `200.1.2.0`, Usable: `200.1.2.1 – 200.1.2.62`, Broadcast: `200.1.2.63`).

### (ii) Total Usable Hosts
- **62 usable hosts per subnet** (**248 total usable hosts** across all 4 blocks).

### (iii) Complete Block-Wise IP Table
| Subnet Block | Network Address | Usable Host Range | Broadcast Address |
| :---: | --- | --- | --- |
| **Block 1** | `200.1.2.0/26` | `200.1.2.1 – 200.1.2.62` | `200.1.2.63` |
| **Block 2** | `200.1.2.64/26` | `200.1.2.65 – 200.1.2.126` | `200.1.2.127` |
| **Block 3** | `200.1.2.128/26` | `200.1.2.129 – 200.1.2.190` | `200.1.2.191` |
| **Block 4** | `200.1.2.192/26` | `200.1.2.193 – 200.1.2.254` | `200.1.2.255` |

### Why This Works & Why Not
- **Why total usable hosts drops from 254 (unsubnetted `/24`) to 248 (four `/26`s):** Each subnet reserves its own Network ID and Broadcast ID (4 blocks × 2 reserved = 8 reserved addresses; $256 - 8 = 248$).

## 4. Written Exam Blueprint & Common Traps

1. **Answer all 3 sub-parts clearly** — First block (`200.1.2.0/26`), Usable hosts (`62` per block / `248` total), and the clean 4-row table.
2. **Common Trap:** Answering `254` for total usable hosts — after creating 4 subnets, 8 addresses are reserved, leaving **`248`** total usable hosts!
