---
id: brdb-ap-2023-q4
title: IPv4 Subnetting 192.168.1.0 with Mask 255.255.255.192 (/26) into 4 Blocks
track: ict
trackLabel: ICT & Computer
subject: networking
subjectLabel: Computer Networks
topic: IPv4 Subnetting (/26 Block Breakdown)
category: previous-year
itemType: written
difficulty: medium
examSlug: brdb-ap-2023
examInstitute: BRDB
examPost: Assistant Programmer
examYear: 2023
examDate: "2023-03-18"
examAuthority: BUET
questionOrder: 4
version: 1
hasErrata: false
inMistakeVault: true
quickSummary: |-
  Mask 255.255.255.192 is /26 (borrowing 2 host bits from Class C /24), giving 2^2 = 4 subnets with block size 256 - 192 = 64 addresses each (62 usable hosts per block).
  1st Block (192.168.1.0/26): Network = 192.168.1.0, Broadcast = 192.168.1.63, 1st Valid Host = 192.168.1.1, Last Valid Host = 192.168.1.62.
memoryHook: "Magic Number = 256 - 192 = 64 -> 4 clean slices: 0–63, 64–127, 128–191, 192–255; strip first (Network) and last (Broadcast) for valid hosts!"
tags:
  - subnetting
  - ipv4
  - cidr
  - networking
---

## Problem Statement

Given the following parameters:
- **IP Address:** `192.168.1.0`
- **Subnet Mask:** `255.255.255.192`

Divide the network into **four subnets (blocks)** and find the following for the **1st Block**:
- **(a)** Network Address
- **(b)** Broadcast Address
- **(c)** 1st Valid Host
- **(d)** Last Valid Host

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine an apartment developer owns **one big street of 256 house numbers**, numbered `0` through `255`.

The developer wants to slice this street into **4 perfectly equal gated neighborhoods**:
- Divide `256 ÷ 4 = 64` numbers per neighborhood!
- Neighborhood 1 gets **`0` to `63`**.
- Neighborhood 2 gets **`64` to `127`**.
- Neighborhood 3 gets **`128` to `191`**.
- Neighborhood 4 gets **`192` to `255`**.

Now look inside **Neighborhood 1 (`0` to `63`)**:
- Number **`0`** is reserved for the neighborhood's front entrance gate sign (cannot be assigned to a family).
- Number **`63`** is reserved for the neighborhood loudspeaker that shouts announcements to every house at once (cannot be assigned to a family).
- That leaves **houses `1` through `62`** — **62 usable family homes**!

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
| --- | --- |
| Full 256-number Class C street | `192.168.1.0/24` (`255.255.255.0`) |
| Slicing into 4 equal neighborhoods (borrowing 2 bits) | **Subnet Mask `255.255.255.192` (`/26`)** |
| 64 numbers per neighborhood (`256 - 192 = 64`) | **Block Size (Magic Number)** = `64` |
| Front entrance sign (`0`) / Loudspeaker (`63`) | **Network Address (`192.168.1.0`)** / **Broadcast Address (`192.168.1.63`)** |
| Family homes `1` through `62` ($2^6 - 2 = 62$) | **Usable Host Range (`192.168.1.1` – `192.168.1.62`)** |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Step 1: Analyze the Subnet Mask (`255.255.255.192`)
- Binary of `192`: $128 + 64 = \texttt{11000000}_2$
- Full 32-bit mask: `11111111.11111111.11111111.11000000` -> **`/26`**
- **Borrowed Subnet Bits ($s$):** $26 - 24 = 2 \implies \text{Number of Subnets} = 2^2 = \mathbf{4}$
- **Remaining Host Bits ($h$):** $32 - 26 = 6 \implies \text{Addresses per Subnet} = 2^6 = \mathbf{64}$ (Usable hosts $= 64 - 2 = \mathbf{62}$)
- **Magic Number (Block Size):** $256 - 192 = \mathbf{64}$

### Step 2: All 4 Equal Subnets (`/26`)
| Block | Network Address | 1st Valid Host | Last Valid Host | Broadcast Address |
| :---: | --- | --- | --- | --- |
| **1st Block** | **`192.168.1.0`** | **`192.168.1.1`** | **`192.168.1.62`** | **`192.168.1.63`** |
| **2nd Block** | `192.168.1.64` | `192.168.1.65` | `192.168.1.126` | `192.168.1.127` |
| **3rd Block** | `192.168.1.128` | `192.168.1.129` | `192.168.1.190` | `192.168.1.191` |
| **4th Block** | `192.168.1.192` | `192.168.1.193` | `192.168.1.254` | `192.168.1.255` |

### Final Answers for the 1st Block
- **(a) Network Address:** `192.168.1.0`
- **(b) Broadcast Address:** `192.168.1.63`
- **(c) 1st Valid Host:** `192.168.1.1`
- **(d) Last Valid Host:** `192.168.1.62`

### Why This Works & Why Not
- **Why Broadcast is `.63` and NOT `.64`:** Counting 64 numbers starting at `0` ends at `63` (just like 10 numbers starting at `0` end at `9`). `.64` is already the **Network Address of Block 2**!

## 4. Written Exam Blueprint & Common Traps

1. **Show the binary mask (`/26`), borrowed bits (`2`), and block size (`256 - 192 = 64`).**
2. **Write the 4-block table** and clearly box the 4 answers `(a)`–`(d)` for the 1st Block.
3. **Classic Trap:** Writing Broadcast = `.64` (off-by-one error!) or forgetting that usable hosts are `62`, not `64`.
