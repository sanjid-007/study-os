---
id: btcl-am-2023-q5
title: IPv4 Subnetting — Network, Broadcast & Valid Host Range for 192.168.1.50 (/28)
track: ict
trackLabel: ICT & Computer
subject: networking
subjectLabel: Computer Networks
topic: IPv4 Subnetting (/28 Bitwise Masking)
category: previous-year
itemType: written
difficulty: medium
examSlug: btcl-am-tech-2023
examInstitute: BTCL
examPost: Assistant Manager (Technical)
examYear: 2023
examAuthority: BUET
questionOrder: 5
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: |-
  Mask 255.255.255.240 is /28, giving a block size (magic number) of 256 - 240 = 16 addresses (14 usable hosts per subnet).
  Multiples of 16 are 0, 16, 32, 48, 64 — so 192.168.1.50 falls inside 48–63: Network = 192.168.1.48, Broadcast = 192.168.1.63, Valid Host Range = 192.168.1.49 – 192.168.1.62.
memoryHook: "256 - 240 = 16 -> jump by 16s (0, 16, 32, 48, 64) -> .50 lives inside 48..63 -> Network .48, Valid .49–.62, Broadcast .63!"
tags:
  - subnetting
  - ipv4
  - cidr
  - networking
---

## Problem Statement

Given the IP address **`192.168.1.50`** and Subnet Mask **`255.255.255.240`**, find:
1. **Network Address**
2. **Broadcast Address**
3. **Valid Host IP Range** (and number of usable hosts)

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine a street of 256 apartments sliced into tiny equal **16-door blocks**: `0–15`, `16–31`, `32–47`, **`48–63`**, `64–79`, and so on.

Someone asks you about **Apartment #50** (`192.168.1.50`):
- Which 16-door block does `#50` live inside? Look at the multiples of 16: `48` is just below `50`, and `64` is the start of the *next* block — so `#50` lives inside **`48` through `63`**!
- The entrance sign at the start of that block is **`48`** (Network Address).
- The loudspeaker at the very end of that block is **`63`** (Broadcast Address).
- Every apartment in between — **`49` through `62`** (14 apartments total) — is a valid usable home!

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
| --- | --- |
| 16-door slices (`256 - 240 = 16`) | **Block Size / Magic Number = `16`** (`/28` mask) |
| Block start `#48` (`50 & 240 = 48`) | **Network Address:** `192.168.1.48` |
| Block end `#63` (`48 + 16 - 1 = 63`) | **Broadcast Address:** `192.168.1.63` |
| Doors `#49` through `#62` ($2^4 - 2 = 14$) | **Valid Host Range:** `192.168.1.49 – 192.168.1.62` |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Method 1: Fast Block-Size (Magic Number) Calculation
1. **CIDR Prefix:** `240` in binary is `11110000` (4 ones) -> `/24 + 4 = /28`.
2. **Block Size:** $256 - 240 = \mathbf{16}$ (4 host bits -> $2^4 = 16$ total IPs, $16 - 2 = \mathbf{14}$ usable hosts).
3. **Locate `.50`:** Largest multiple of `16` $\le 50$ is **`48`** ($3 \times 16 = 48$); next subnet starts at `64`.
4. **Read Off Exact Answers:**
   - **Network Address:** **`192.168.1.48`**
   - **Broadcast Address:** **`192.168.1.63`** (`64 - 1`)
   - **Valid Host Range:** **`192.168.1.49` to `192.168.1.62`** (14 usable hosts)

### Method 2: Binary Bitwise Verification (4th Octet Only)
```text
IP (.50)    : 0011 0010   (32 + 16 + 2 = 50)
Mask (.240) : 1111 0000   (240)
-----------------------   (AND -> Network; set 4 host bits to 1 -> Broadcast)
Network     : 0011 0000   = 48  -> 192.168.1.48
Broadcast   : 0011 1111   = 63  -> 192.168.1.63
```

### Why This Works & Why Not
- **Why `.48` and `.63` cannot be assigned to laptops or servers:** `.48` identifies the subnet itself (all host bits `0000`), and `.63` is the directed broadcast address (all host bits `1111`).

## 4. Written Exam Blueprint & Common Traps

1. **Show both the block size (`256 - 240 = 16`) and the binary AND verification** for rock-solid full marks.
2. **Classic Trap:** Writing Broadcast = `.64` instead of `.63` — remember `.64` is the Network ID of the *next* `/28` block!
