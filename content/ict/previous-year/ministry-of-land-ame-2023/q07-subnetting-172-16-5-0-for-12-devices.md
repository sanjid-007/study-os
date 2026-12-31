---
id: mol-ame-2023-q7
title: VLSM Subnetting 172.16.5.0/24 for 12 HR Department Devices (/28)
track: ict
trackLabel: ICT & Computer
subject: networking
subjectLabel: Computer Networks
topic: VLSM / Host-Based IPv4 Subnetting
category: previous-year
itemType: written
difficulty: medium
examSlug: ministry-of-land-ame-2023
examInstitute: Ministry of Land
examPost: Assistant Maintenance Engineer
examYear: 2023
examAuthority: Ministry of Land
questionOrder: 7
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: |-
  To fit 12 IP-enabled devices with minimal waste, find the smallest host bit count h where 2^h - 2 >= 12 -> h = 4 (2^4 - 2 = 14 usable IPs), giving prefix 32 - 4 = /28 (mask 255.255.255.240).
  First suitable block from 172.16.5.0/24: Subnet Mask = 255.255.255.240 (/28), Usable IPs = 14, First–Last Usable = 172.16.5.1 to 172.16.5.14, Broadcast = 172.16.5.15.
memoryHook: "Need 12 hosts -> 2^4 - 2 = 14 fits (h = 4) -> 32 - 4 = /28 (255.255.255.240) -> Block 0..15 -> Usable .1–.14, Broadcast .15!"
tags:
  - vlsm
  - subnetting
  - ipv4
  - cidr
  - networking
---

## Problem Statement

An HR department has **12 IP-enabled devices**, and your office has a large IP block **`172.16.5.0/24`**. Find the most suitable (minimal-waste) IP subnet block for the HR department and determine:
- **(i)** Subnet Mask
- **(ii)** Number of usable IP addresses
- **(iii)** First and last usable IP address of that block
- **(iv)** Broadcast IP address

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine your office owns 256 IP addresses (`172.16.5.0` through `172.16.5.255`), and the HR department needs room for **12 computers/printers**.

In networking, every subnet box must be a **power of 2** (`4, 8, 16, 32, 64, ...`), and **2 slots are always reserved** (one for the door sign, one for the loudspeaker):
- Does an **8-slot** box fit 12 devices? `8 - 2 = 6` usable -> too small!
- Does a **16-slot** box fit 12 devices? `16 - 2 = 14` usable -> **YES, perfect fit** with barely 2 spare slots!

Carving off the very first 16-slot slice (`0` through `15`) gives HR `172.16.5.0` (door sign), **`172.16.5.1` to `172.16.5.14`** (14 usable devices), and `172.16.5.15` (loudspeaker) — saving the other 240 addresses for Finance, IT, and Admin!

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
| --- | --- |
| Picking the tightest power-of-2 box for 12 devices | **VLSM (Variable Length Subnet Masking)** |
| Smallest $h$ with $2^h - 2 \ge 12$ ($h = 4$) | **4 Host Bits** ($2^4 = 16$ block size, **14 usable**) |
| Prefix length $32 - 4 = 28$ | **`/28` Subnet Mask (`255.255.255.240`)** |
| First slice `0..15` | `172.16.5.0/28` (`Network .0`, `Usable .1–.14`, `Broadcast .15`) |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Step-by-Step Calculation
1. **Find Minimum Host Bits ($h$):**
   $$2^h - 2 \ge 12 \implies 2^h \ge 14 \implies h = \mathbf{4} \quad (2^4 = 16)$$
2. **Compute New CIDR Prefix & Subnet Mask:**
   $$\text{Prefix} = 32 - 4 = \mathbf{/28}$$
   - 4th octet has `4` network ones and `4` host zeros: `11110000` $= 128 + 64 + 32 + 16 = \mathbf{240}$.
   - **Subnet Mask:** **`255.255.255.240`**
3. **Compute Block Details for 1st Block (`172.16.5.0/28`):**
   - **Block Size:** $256 - 240 = 16$ (addresses `.0` through `.15`).
   - **Network Address:** `172.16.5.0`
   - **Number of Usable IPs:** $2^4 - 2 = \mathbf{14}$
   - **First Usable IP:** **`172.16.5.1`**
   - **Last Usable IP:** **`172.16.5.14`**
   - **Broadcast IP:** **`172.16.5.15`**

### Final Summary Box
- **(i) Subnet Mask:** `255.255.255.240` (`/28`)
- **(ii) Usable IP Addresses:** `14`
- **(iii) First and Last Usable IP:** `172.16.5.1` to `172.16.5.14`
- **(iv) Broadcast IP Address:** `172.16.5.15`

### Why This Works & Why Not
- **Note on Default Gateway:** If those 12 devices ALSO need a router gateway IP inside the same subnet (`12 + 1 = 13` IPs needed), a `/28` with **14 usable IPs** STILL fits comfortably with 1 IP to spare!

## 4. Written Exam Blueprint & Common Traps

1. **Always start with the inequality $2^h - 2 \ge \text{Required Hosts}$** -> solve $h = 4$ -> `/28` -> `255.255.255.240`.
2. **Classic Trap:** Choosing `/27` (30 hosts) wastes 16 extra IPs, while choosing `/29` (6 hosts) cannot even fit 12 devices — **`/28`** is the unique optimal mask!
