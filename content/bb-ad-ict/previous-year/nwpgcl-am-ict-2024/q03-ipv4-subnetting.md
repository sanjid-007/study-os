---
id: nwpgcl-2024-q3
title: IPv4 Subnetting -- Network, Broadcast & Valid Host Range (/28)
track: bb-ad-ict
trackLabel: Bangladesh Bank AD (ICT)
subject: networking
subjectLabel: Computer Networks
topic: IPv4 Subnetting & CIDR Bitwise Masking
itemType: written
category: previous-year
examSlug: nwpgcl-am-ict-2024
examInstitute: NWPGCL
examPost: Assistant Manager (ICT)
examYear: 2024
examDate: "2024-01-12"
examAuthority: BUET
questionOrder: 3
sourcePage: Compact IT p.292
hasErrata: false
inMistakeVault: false
memoryHook: "Block size is 256 minus the interesting mask octet (256 - 240 = 16); snap 50 down to the nearest multiple of 16 (48) for Network, next multiple minus 1 (63) for Broadcast."
version: 1
tags:
  - networking
  - subnetting
  - ipv4
  - nwpgcl
  - buet
  - written
---

## Problem Statement

Given IP address `192.168.1.50` and Subnet Mask `255.255.255.240`, find:
1. Network Address
2. Broadcast Address
3. Valid Host IP Range

## Fast Block-Size Method (Exam Shortcut)

- Prefix length: `240` in binary is `11110000` (4 network bits in the 4th octet), so mask is `/28`.
- Host bits: $h = 32 - 28 = 4 \implies$ block size $= 2^4 = 16$ (equivalently $256 - 240 = 16$).
- Usable hosts per subnet: $2^4 - 2 = 14$.
- Multiples of $16$ in the 4th octet: `0, 16, 32, 48, 64, ...`
- Since `50` lies in `[48, 63]`:
  - **Network Address:** `192.168.1.48`
  - **Broadcast Address:** `192.168.1.63`
  - **Valid Host IP Range:** `192.168.1.49` to `192.168.1.62`

## Bitwise Verification

| Component | Dotted Decimal | Binary (32-bit) |
|---|---|---|
| **IP Address** | `192.168.1.50` | `11000000.10101000.00000001.00110010` |
| **Subnet Mask (`/28`)** | `255.255.255.240` | `11111111.11111111.11111111.11110000` |
| **Network (`IP AND Mask`)** | `192.168.1.48` | `11000000.10101000.00000001.00110000` |
| **Wildcard (`NOT Mask`)** | `0.0.0.15` | `00000000.00000000.00000000.00001111` |
| **Broadcast (`Net OR Wildcard`)** | `192.168.1.63` | `11000000.10101000.00000001.00111111` |

## Final Summary

- **Network Address:** `192.168.1.48/28`
- **Broadcast Address:** `192.168.1.63`
- **Valid Host IP Range:** `192.168.1.49` -- `192.168.1.62` (14 usable addresses)
