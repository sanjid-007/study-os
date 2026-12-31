---
id: shniyd-2023-q6
title: Finding Subnet Address & Valid Blocks for Subnet Mask 255.255.255.224 (/27)
track: ict
trackLabel: ICT & Computer
subject: computer-networks
subjectLabel: Computer Networks
topic: IPv4 Subnetting & CIDR
itemType: written
category: previous-year
difficulty: medium
examSlug: shniyd-instructor-ict-2023
examInstitute: SHNIYD
examPost: Instructor (ICT)
examYear: 2023
examDate: "2023-05-20"
examAuthority: SHNIYD
questionOrder: 6
version: 1
hasErrata: false
inMistakeVault: true
quickSummary: "1. Subnet mask 255.255.255.224 = 11111111.11111111.11111111.11100000 (/27): 3 borrowed subnet bits -> 2^3 = 8 subnets, 5 host bits -> block size = 256 - 224 = 32 addresses (30 usable hosts per subnet).\n2. Valid subnet network addresses in any A.B.C.x /24 block step by 32: .0, .32, .64, .96, .128, .160, .192, and .224.\n3. For any given IP A.B.C.D, compute Subnet Address = A.B.C.(D AND 224) — e.g., for 192.168.10.220 (220 = 11011100), 11011100 AND 11100000 = 11000000 = 192 -> Subnet Address 192.168.10.192/27!"
memoryHook: "Mask .224 -> Magic Block Size = 256 - 224 = 32! Count by 32s (0, 32, 64, 96, 128, 160, 192, 224) and round ANY host IP down to the nearest multiple of 32!"
tags:
  - subnetting
  - ipv4
  - cidr
  - bitwise-and
  - computer-networks
  - shniyd
  - written
---

## Problem Statement

An IPv4 network uses the subnet mask `255.255.255.224`. How do you find the **subnet (network) address** for an IP address in this block? Show the bitwise `AND` formula, list all valid `/27` subnet blocks with usable host ranges, and trace a worked numerical example.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Dividing a 256-Room Hotel Into Equal Wings:** Imagine a hotel floor has `256` rooms numbered `0` through `255`. Instead of managing all `256` rooms as one giant crowd, the manager splits the floor into **8 neat equal wings** of **`32` rooms each**:
- Wing 1 starts at Room **`0`** (`0–31`)
- Wing 2 starts at Room **`32`** (`32–63`)
- Wing 3 starts at Room **`64`** (`64–95`)
- Wing 4 starts at Room **`96`** (`96–127`)
- Wing 5 starts at Room **`128`** (`128–159`)
- Wing 6 starts at Room **`160`** (`160–191`)
- Wing 7 starts at Room **`192`** (`192–223`)
- Wing 8 starts at Room **`224`** (`224–255`)

Inside each 32-room wing, the **very first room** is the Wing Lobby (identifies the wing itself!) and the **very last room** is the Intercom Speaker Room (calls everyone in that wing!). That leaves **`32 - 2 = 30`** actual guest bedrooms per wing!

**Scene 2 -- Finding Any Guest's Wing in Two Seconds:** Suppose a guest hands you keycard **`Room 220`**. Which wing does Room `220` belong to? Simply find the biggest multiple of `32` at or below `220`: `6 x 32 = 192` (`<= 220 < 224`)! Instantly you know Room `220` lives inside **Wing `192`** (`192–223`), with Wing Lobby `192`, Guest Rooms `193–222`, and Intercom Room `223`! Computers do that exact same rounding-down step in one nanosecond using a binary filter!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Binary filter keeping the top `27` bits and zeroing the bottom `5` bits | **Subnet Mask `255.255.255.224`** = **`/27`** in CIDR notation (`11111111.11111111.11111111.11100000`). |
| Wing size of `32` rooms (`256 - 224 = 32`) | **Subnet Block Size (Magic Number)** $= 2^5 = 32$ total IP addresses per subnet. |
| `8` equal wings across `0–255` | **$2^3 = 8$ Subnets** (3 borrowed bits `111` in the 4th octet). |
| Wing Lobby (first address, e.g., `.192`) | **Subnet / Network Address** (host bits all `0` — cannot be assigned to a host). |
| Intercom Room (last address, e.g., `.223`) | **Broadcast Address** (host bits all `1` — sends to all hosts in the subnet). |
| `30` actual guest rooms (`.193` to `.222`) | **Usable Host Addresses** $= 2^5 - 2 = 30$ hosts per subnet. |
| Rounding Room `220` down to Wing `192` | **Bitwise AND Operation**: $\text{Subnet Address} = \text{IP} \mathbin{\&} \text{Subnet Mask}$. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Step 1: Decode the Subnet Mask `255.255.255.224`
Convert each octet to 8-bit binary:
- `255` = `11111111`
- `224` = $128 + 64 + 32$ = **`11100000`**

Full 32-bit binary mask:
```text
11111111.11111111.11111111.11100000  --> 27 ones (/27), 5 zeros (host bits)
```

Key `/27` parameters (for a standard Class C `/24` parent network `A.B.C.0/24`):
- **Borrowed Subnet Bits ($s$):** $3$ bits $\implies 2^3 = \mathbf{8\text{ subnets}}$
- **Host Bits ($h$):** $32 - 27 = 5$ bits $\implies 2^5 = \mathbf{32\text{ addresses per subnet}}$
- **Usable Hosts per Subnet:** $2^5 - 2 = \mathbf{30\text{ usable hosts}}$
- **Block Size (Increment):** $256 - 224 = \mathbf{32}$

### Step 2: General Bitwise `AND` Formula for ANY IP `A.B.C.D`

$$\text{Subnet Address} = (A \mathbin{\&} 255).(B \mathbin{\&} 255).(C \mathbin{\&} 255).(D \mathbin{\&} 224) = A.B.C.(D \mathbin{\&} 224)$$

### Step 3: Worked Binary Verification Example (`192.168.10.220 /27`)

Take IP = `192.168.10.220`, Mask = `255.255.255.224`:
- First three octets stay unchanged (`AND 255`): **`192.168.10`**
- Fourth octet (`D = 220` vs `Mask = 224`):
  ```text
  IP last octet (220):    1 1 0 1 1 1 0 0   (128 + 64 + 16 + 8 + 4 = 220)
  Mask last octet (224):  1 1 1 0 0 0 0 0   (128 + 64 + 32 = 224)
  ---------------------------------------  (Bitwise AND)
  Subnet last octet:      1 1 0 0 0 0 0 0   (128 + 64 = 192)
  ```
- **Subnet Address:** **`192.168.10.192/27`**
- **Usable Host Range:** `192.168.10.193` – `192.168.10.222` (`30` hosts)
- **Broadcast Address:** `192.168.10.223` (`192 + 32 - 1 = 223`)

### Step 4: Complete Table of All 8 Valid `/27` Subnet Blocks (`A.B.C.x`)

| Subnet # | Subnet (Network) Address | First Usable Host | Last Usable Host | Broadcast Address |
|---:|---|---|---|---|
| 1 | `A.B.C.0/27` | `A.B.C.1` | `A.B.C.30` | `A.B.C.31` |
| 2 | `A.B.C.32/27` | `A.B.C.33` | `A.B.C.62` | `A.B.C.63` |
| 3 | `A.B.C.64/27` | `A.B.C.65` | `A.B.C.94` | `A.B.C.95` |
| 4 | `A.B.C.96/27` | `A.B.C.97` | `A.B.C.126` | `A.B.C.127` |
| 5 | `A.B.C.128/27` | `A.B.C.129` | `A.B.C.158` | `A.B.C.159` |
| 6 | `A.B.C.160/27` | `A.B.C.161` | `A.B.C.190` | `A.B.C.191` |
| 7 | `A.B.C.192/27` | `A.B.C.193` | `A.B.C.222` | `A.B.C.223` |
| 8 | `A.B.C.224/27` | `A.B.C.225` | `A.B.C.254` | `A.B.C.255` |

### Why This Works & Why Not

- **Why Bitwise `AND` with `224` ALWAYS produces an exact multiple of `32`:** In binary, `224 = 11100000` forces the lowest 5 bits (`16, 8, 4, 2, 1`) straight to `0` while preserving the top 3 bits (`128, 64, 32`). Any number whose lowest 5 bits are `0` is mathematically guaranteed to be an exact multiple of $2^5 = 32$ (`0, 32, 64, 96, 128, 160, 192, 224`)!
- **Why you MUST subtract `2` for usable hosts ($32 - 2 = 30$):** Every IPv4 subnet reserves its lowest address (all host bits `0`) as the **Network/Subnet ID** and its highest address (all host bits `1`) as the **Broadcast Address**—assigning either `.192` or `.223` to a PC breaks routing in that subnet!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Convert `255.255.255.224` to binary (`...11100000`) and state CIDR **`/27`**, **block size = `32`**, **`8` subnets**, and **`30` usable hosts/subnet**.
2. State the general rule: $\text{Subnet Address} = \text{IP} \mathbin{\&} \text{Mask} = A.B.C.(D \mathbin{\&} 224)$.
3. List all **8 valid `/27` subnet addresses** (`.0, .32, .64, .96, .128, .160, .192, .224`) and show one complete bitwise `AND` example (e.g., `192.168.10.220 -> 192.168.10.192/27`).

### High-Yield Exam Traps
1. **Confusing `224` (`11100000`, `/27`, block `32`) with `192` (`11000000`, `/26`, block `64`) or `240` (`11110000`, `/28`, block `16`):** Memorize the 1-second trick: **Block Size = `256 - interesting_octet`** (`256 - 224 = 32`)!
2. **Writing `32` Usable Hosts Instead of `30`:** There are `32` *total* IPs per `/27` subnet, but ONLY **`30` usable host IPs** (`32 - 2`)!
3. **Picking a Single Subnet Address Without Explaining the Host IP:** If the exam prompt gives only the mask (`255.255.255.224`) without specifying a host IP, ALWAYS show **all 8 valid subnet blocks** AND demonstrate the bitwise `AND` on a clearly labeled sample IP!
