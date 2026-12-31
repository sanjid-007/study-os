---
id: bpsc-ap-cse-2023-q2b
title: Classful IPv4 Default Mask, Network Address, and Broadcast Address of 172.16.99.45
track: ict
trackLabel: ICT & Computer
subject: networking
subjectLabel: Computer Networks
topic: Classful IPv4 Addressing & Bitwise Masking
itemType: written
category: previous-year
difficulty: medium
examSlug: bpsc-ap-cse-2023
examInstitute: "BPSC (Multiple Ministry)"
examPost: "Assistant Programmer (CSE)"
examYear: 2023
examDate: "2023-07-19"
examAuthority: "BPSC"
questionOrder: 4
hasErrata: false
inMistakeVault: true
quickSummary: "1. First octet 172 lies in 128-191 (binary starts with 10), so 172.16.99.45 is a Class B address with default subnet mask 255.255.0.0 (/16).\n2. Bitwise AND of IP (172.16.99.45) and Mask (255.255.0.0) zeroes all 16 host bits, giving Network Address = 172.16.0.0.\n3. Bitwise OR of Network Address (172.16.0.0) with the Wildcard/Inverted Mask (0.0.255.255) sets all 16 host bits to 1, giving Broadcast Address = 172.16.255.255."
memoryHook: "In a giant apartment complex where the first two numbers (172.16) name the Building and the last two (99.45) name your Flat, setting the flat to 0.0 names the whole Building (Network Address), while shouting to 255.255 rings every single doorbell inside (Broadcast Address)!"
version: 1
tags:
  - ipv4
  - classful-addressing
  - subnet-mask
  - network-address
  - broadcast-address
  - networking
  - bpsc-ap-cse
  - bpsc
  - written
---

## Problem Statement

Find out the **default mask**, **network address**, and **broadcast address** of the classful IPv4 address: **`172.16.99.45`**. *(6 marks)*

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 — Reading a Four-Part Street Code:** Picture a mega-city where every house has a four-part number like `172 . 16 . 99 . 45`. The city's postal rulebook checks the **very first number** to know how the code is split into **Neighborhood ID** versus **House Number**:
- If the first number is `0` to `127`, only the first number names the neighborhood (huge neighborhoods!).
- If the first number is `128` to `191`, the **first two numbers** together name the neighborhood, and the **last two numbers** identify the individual house.
- If the first number is `192` to `223`, the first three numbers name a smaller neighborhood.

**Scene 2 — Decoding `172.16.99.45`:** Looking at `172`, it sits comfortably inside `128` to `191`! So `172.16` is the **Neighborhood ID**, and `99.45` is one specific house inside it.
- **The Stencil (Mask):** To separate neighborhood from house automatically, the post office lays down a cardboard stencil that lets the first two numbers shine right through (`255.255`) while covering the last two numbers (`0.0`).
- **The Neighborhood Entrance Sign (Network Address):** Wipe out the specific house part to all zeros (`0.0`), leaving **`172.16.0.0`** — the official ID of the entire neighborhood.
- **The Neighborhood Megaphone (Broadcast Address):** Turn every switch in the house part all the way UP to its maximum (`255.255`), giving **`172.16.255.255`** — the special megaphone number that rings every single doorbell inside neighborhood `172.16` at once!

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
|---|---|
| First number `172` falling inside `128–191` | **Class B IPv4 Address** (leading binary bits `10`, full range `128.0.0.0` to `191.255.255.255`). |
| Cardboard stencil revealing first 2 octets and blocking last 2 | **Default Class B Subnet Mask:** `255.255.0.0` (CIDR `/16`: 16 network bits, 16 host bits). |
| Keeping neighborhood part and setting house part to all `0`s | **Network Address** = `IP AND Subnet Mask` = `172.16.0.0`. |
| Keeping neighborhood part and setting house part to all `1`s | **Broadcast Address** = `Network Address OR (~Subnet Mask)` = `172.16.255.255`. |
| Inverted stencil exposing only the host slots (`0.0.255.255`) | **Wildcard Mask** (bitwise NOT of Subnet Mask: `~255.255.0.0 = 0.0.255.255`). |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Step 1: Identify the IPv4 Class & Default Subnet Mask

Examine the first octet of **`172.16.99.45`**:
- Decimal value: **$172$**
- Binary value: $172 = 128 + 32 + 8 + 4 = \texttt{10101100}_2$ (leading bits are **`10`**)

| Class | Leading Bits | First Octet Range | Network / Host Split | Default Subnet Mask |
|---|---|---|---|---|
| Class A | `0` | `0 – 127` | 8 net / 24 host | `255.0.0.0` (`/8`) |
| **Class B** | **`10`** | **`128 – 191`** | **16 net / 16 host** | **`255.255.0.0` (`/16`)** |
| Class C | `110` | `192 – 223` | 24 net / 8 host | `255.255.255.0` (`/24`) |

Because $128 \le 172 \le 191$, **`172.16.99.45` is a Class B IPv4 address**. *(Note: Full Class B spans `128.0.0.0 – 191.255.255.255`; this address also happens to lie inside the RFC 1918 private Class B block `172.16.0.0 – 172.31.255.255`, but under classful rules its default mask is `/16`.)*

- **Default Subnet Mask:** **`255.255.0.0`** (or `/16`)

### Step 2: Convert IP and Mask to 32-Bit Binary

- `172` = $128 + 32 + 8 + 4$ = `10101100`
- `16` = $16$ = `00010000`
- `99` = $64 + 32 + 2 + 1$ = `01100011`
- `45` = $32 + 8 + 4 + 1$ = `00101101`

### Step 3: Compute the Network Address (Bitwise `IP AND Mask`)

Keep all 16 network bits unchanged and clear all 16 host bits to `0`:

```text
IP Address:       10101100.00010000.01100011.00101101   (172.16.99.45)
Subnet Mask:  AND 11111111.11111111.00000000.00000000   (255.255.0.0)
                  -----------------------------------
Network Address:  10101100.00010000.00000000.00000000   (172.16.0.0)
```

- **Network Address:** **`172.16.0.0`**

### Step 4: Compute the Broadcast Address (Bitwise `Network OR Wildcard Mask`)

Keep all 16 network bits unchanged and set all 16 host bits to `1` by OR-ing with the **bitwise NOT of the subnet mask** (the wildcard mask `0.0.255.255`):

```text
Network Address:  10101100.00010000.00000000.00000000   (172.16.0.0)
Wildcard (~Mask): OR 00000000.00000000.11111111.11111111   (0.0.255.255)
                  -----------------------------------
Broadcast Addr:   10101100.00010000.11111111.11111111   (172.16.255.255)
```

- **Broadcast Address:** **`172.16.255.255`**

### Final Summary Box

| Property | Value |
|---|---|
| **IPv4 Class** | Class B (first octet `172` $\in [128, 191]$) |
| **Default Subnet Mask** | **`255.255.0.0`** (`/16`) |
| **Network Address** | **`172.16.0.0`** |
| **Broadcast Address** | **`172.16.255.255`** |
| **Usable Host Range** *(bonus)* | `172.16.0.1` to `172.16.255.254` ($2^{16} - 2 = 65{,}534$ hosts) |

### Why This Works & Why Not

- **Why `IP AND Mask` finds the Network Address:** In Boolean logic, $x \land 1 = x$ and $x \land 0 = 0$. Therefore AND-ing with `1`s in the network prefix preserves the network ID untouched, while AND-ing with `0`s in the host suffix wipes every host bit to `0`.
- **Why you MUST OR with the *Wildcard Mask* (`~Mask`), NOT the Subnet Mask:** If you mistakenly computed `172.16.0.0 OR 255.255.0.0`, every bit in the first two octets would turn to `1`, producing the completely wrong value `255.255.0.0`! Always invert the mask (`~255.255.0.0 = 0.0.255.255`) before OR-ing so the network bits stay intact (`x OR 0 = x`) and only the host bits flip to `1` (`x OR 1 = 1`).

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. State the class clearly (`172` falls in Class B range `128–191` $\implies$ 16 network bits, 16 host bits).
2. Write the **Default Subnet Mask**: `255.255.0.0` (`/16`).
3. Show the 32-bit binary **AND** calculation to derive **Network Address = `172.16.0.0`**.
4. Show the 32-bit binary **OR with inverted/wildcard mask (`0.0.255.255`)** to derive **Broadcast Address = `172.16.255.255`**.
5. End with a boxed 3-line summary of the final answers.

### High-Yield Exam Traps
- **Trap 1 — OR-ing with the Subnet Mask instead of the Wildcard Mask:** Never write `Network OR Subnet Mask` (`255.255.0.0`)! Always write **`Network OR (~Subnet Mask)`** (`0.0.255.255`) — otherwise the math literally evaluates to `255.255.0.0` instead of `172.16.255.255`.
- **Trap 2 — Mixing up Full Class B Range vs. Private Class B Block:** Full Class B is **`128.0.0.0 – 191.255.255.255`** (mask `/16`). Don't confuse it with the RFC 1918 private block `172.16.0.0 – 172.31.255.255` (`/12`), which would wrongly give broadcast `172.31.255.255` if treated as CIDR instead of classful!
- **Trap 3 — Misconverting `99` or `45` to binary:** Quick check: $99 = 64+32+2+1 = \texttt{01100011}$; $45 = 32+8+4+1 = \texttt{00101101}$. Always verify bit weights add up!
