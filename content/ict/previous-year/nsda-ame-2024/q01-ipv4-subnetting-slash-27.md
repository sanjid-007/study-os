---
id: nsda-2024-q1
title: IPv4 Subnetting of 192.168.5.154/27
track: ict
trackLabel: ICT & Computer
subject: networking
subjectLabel: Computer Networks
topic: IPv4 Subnetting & CIDR
itemType: written
category: previous-year
examSlug: nsda-ame-2024
examInstitute: NSDA
examPost: Assistant Maintenance Engineer
examYear: 2024
examDate: "2024-05-11"
questionOrder: 1
hasErrata: false
inMistakeVault: true
quickSummary: "For 192.168.5.154/27: host bits = 32 - 27 = 5, so block size = 2^5 = 32 and mask = 255.255.255.224.\nMultiples of 32 jump 0, 32, 64, 96, 128, 160 -> 154 sits inside 128..159.\nNetwork = 192.168.5.128, First = .129, Last = .158, Broadcast = .159 (30 usable hosts)."
memoryHook: "/27 leaves 5 host bits -> jump in blocks of 32 (0, 32, 64, 96, 128, 160); 154 lands cleanly between 128 and 159."
version: 1
tags:
  - subnetting
  - cidr
  - ipv4
  - networking
  - nsda
  - written
---

## Problem Statement

Given the IPv4 address **`192.168.5.154/27`**, calculate:
- **(a)** Network Address
- **(b)** First Valid Host Address
- **(c)** Last Valid Host Address
- **(d)** Broadcast Address
- **(e)** Subnet Mask

## Real-Life Story Analogy

Picture a long street named `192.168.5.x` with `256` house plots numbered `0` through `255`. A `/27` zoning rule divides the street into gated neighborhoods of **32 consecutive plots each** (`0–31`, `32–63`, `64–95`, `96–127`, `128–159`, `160–191`, ...).
In every neighborhood:
- The **very first plot** is the neighborhood entrance sign (**Network Address**).
- The **very last plot** is the community loudspeaker tower (**Broadcast Address**).
- Every plot strictly in between is a livable home (**Valid Hosts**).

Your house is `#154`. Which block holds `154`? The neighborhood starting at **`128`** and ending at **`159`**! So the entrance sign is `.128`, the loudspeaker is `.159`, and the homes run from `.129` to `.158`.

## Step-by-Step Verified Calculation

### Step 1: Find the Subnet Mask & Block Size

- Total IPv4 bits = `32`.
- Network prefix bits = `27` $\Rightarrow$ Host bits $h = 32 - 27 = 5$.
- Write 27 ones followed by 5 zeros:

```text
Binary Mask:  11111111 . 11111111 . 11111111 . 11100000
Decimal Mask:   255    .   255    .   255    .   224
```

*(Check 4th octet: $128 + 64 + 32 = 224$.)*

- **Block Size (Magic Number):**

$$\text{Block Size} = 2^h = 2^5 = 32 \quad (\text{equivalently, } 256 - 224 = 32)$$

### Step 2: Locate the Block Containing `.154`

List multiples of `32` in the 4th octet:

| Subnet # | Network Address | Valid Host Range | Broadcast Address |
|---|---|---|---|
| 1 | `.0` | `.1` – `.30` | `.31` |
| 2 | `.32` | `.33` – `.62` | `.63` |
| 3 | `.64` | `.65` – `.94` | `.95` |
| 4 | `.96` | `.97` – `.126` | `.127` |
| **5** | **`.128`** | **`.129` – `.158`** *(contains `.154`!)* | **`.159`** |
| 6 | `.160` | `.161` – `.190` | `.191` |

### Step 3: Bitwise AND Cross-Check (4th Octet)

```text
  154 in binary:  10011010   (128 + 16 + 8 + 2)
  224 in binary:  11100000
  ------------------------   (Bitwise AND)
  Network octet:  10000000 = 128

  Broadcast: set all 5 host bits to 1 -> 10011111 = 128 + 31 = 159
```

## Final Answers Summary

| Parameter | Value |
|---|---|
| **(a) Network Address** | `192.168.5.128` |
| **(b) First Valid Host** | `192.168.5.129` |
| **(c) Last Valid Host** | `192.168.5.158` |
| **(d) Broadcast Address** | `192.168.5.159` |
| **(e) Subnet Mask** | `255.255.255.224` |
| *Usable Hosts per Subnet* | $2^5 - 2 = 30$ (`158 - 129 + 1 = 30`) |

## Written Exam Angle

- Use the **Block Size shortcut** (`256 - 224 = 32`) to find the answer in 15 seconds, then write the **binary mask & bitwise AND** alongside it to secure 100% full marks even under strict rubric grading.

## Exam-Ready MCQ Traps

1. **Broadcast = Next Subnet Minus 1:** Next subnet after `.128` is `.160`, so broadcast is `.159` (NOT `.160`!).
2. **Usable Hosts Formula:** Total IPs = $2^5 = 32$, but **usable hosts** = $2^5 - 2 = 30$ (subtracting Network `.128` and Broadcast `.159`).
3. **Quick `/25` to `/30` Mask Reference:** `/25=.128 (128)`, `/26=.192 (64)`, `/27=.224 (32)`, `/28=.240 (16)`, `/29=.248 (8)`, `/30=.252 (4)`.
