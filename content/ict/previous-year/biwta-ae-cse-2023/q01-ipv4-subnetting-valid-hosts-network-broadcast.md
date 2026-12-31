---
id: biwta-2023-q1
title: IPv4 Subnetting — Valid Host Range, Network Address, and Broadcast Address (192.168.1.50/28)
track: ict
trackLabel: ICT & Computer
subject: networking
subjectLabel: Networking
topic: IPv4 Subnetting & CIDR
itemType: written
category: previous-year
examSlug: biwta-ae-cse-2023
examInstitute: BIWTA
examPost: Assistant Engineer (CSE)
examYear: 2023
examDate: "2023-02-24"
examAuthority: BUET
questionOrder: 1
hasErrata: false
inMistakeVault: false
quickSummary: "1. Subnet mask 255.255.255.240 leaves 4 host bits (block size = 256 - 240 = 16), dividing the last octet into blocks of 16: 0-15, 16-31, 32-47, 48-63.\n2. IP 192.168.1.50 sits inside the 48-63 block, so Network Address = 192.168.1.48 and Broadcast Address = 192.168.1.63.\n3. Removing those two reserved ends leaves 14 usable host addresses: 192.168.1.49 through 192.168.1.62."
memoryHook: "In a 16-room hotel corridor starting at Room 48, Room 48 is the hallway signboard, Room 63 is the loudspeaker room, and Rooms 49 to 62 are the 14 real guest beds!"
version: 1
tags:
  - networking
  - ipv4
  - subnetting
  - cidr
  - biwta
  - buet
  - written
---

## Problem Statement

Given the IP address `192.168.1.50` and the subnet mask `255.255.255.240`, find:
1. The **Network address**
2. The **Broadcast address**
3. The **Valid host range** (and number of usable hosts)

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- A Long Street Divided Into Identical Apartment Blocks:** Imagine a long city street called `192.168.1` with `256` doors numbered `0` through `255`. Instead of managing all `256` doors together, the city splits the street into neat, equal-sized apartment blocks of `16` doors each:
- Block 0 owns doors `0` to `15`.
- Block 1 owns doors `16` to `31`.
- Block 2 owns doors `32` to `47`.
- Block 3 owns doors `48` to `63`.

**Scene 2 -- Finding Which Block Friend #50 Lives In:** You want to visit your friend Rahim at door `50`. You check the block boundaries in jumps of `16`: `0`, `16`, `32`, `48`, `64`. Since `50` is at least `48` and still below `64`, Rahim clearly lives inside the `48–63` apartment block!

**Scene 3 -- Two Doors Nobody Can Rent:** Inside every `16`-door block, two doors are reserved for building management and cannot be rented to any resident:
- The **very first door (`48`)** is just the main entrance signboard with the block's name on it.
- The **very last door (`63`)** is the intercom loudspeaker room—knocking there shouts a message to every single tenant in the block at once.
- That leaves every door strictly in between—doors `49` through `62` (`14` doors total)—as real, usable apartments for residents like Rahim at door `50`.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Street name `192.168.1` with `256` door numbers | An **IPv4 Class C range** (`192.168.1.0` to `192.168.1.255`). |
| Rule that splits the street into blocks of `16` | **Subnet Mask** `255.255.255.240` (`/28`), where block size $= 256 - 240 = 16$. |
| First door of the block (`48`) used as the block signboard | **Network Address** (`192.168.1.48`) — identifies the subnet itself. |
| Last door of the block (`63`) used as the loudspeaker | **Broadcast Address** (`192.168.1.63`) — reaches every device on that subnet. |
| Doors `49` through `62` that real tenants can live in | **Valid Host Range** (`192.168.1.49` – `192.168.1.62`), giving $2^4 - 2 = 14$ usable hosts. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Step 1: Convert the Subnet Mask to Binary & Find Prefix Length

$$255.255.255.240 = \underbrace{11111111.11111111.11111111.1111}_{28 \text{ network bits}}\underbrace{0000}_{4 \text{ host bits}}$$

- **CIDR prefix:** `/28`
- **Host bits ($h$):** $32 - 28 = 4$
- **Block size (total addresses per subnet):** $2^4 = 16$ (shortcut: $256 - 240 = 16$)
- **Usable hosts per subnet:** $2^h - 2 = 2^4 - 2 = 16 - 2 = 14$

### Step 2: Calculate the Network Address (Bitwise AND)

The first three octets of the mask are `255`, so `192.168.1` stays unchanged. In the 4th octet:

```text
IP (50):      0 0 1 1 0 0 1 0
Mask (240):   1 1 1 1 0 0 0 0
-----------------------------  (Bitwise AND)
Network (48): 0 0 1 1 0 0 0 0  = 32 + 16 = 48
```

- **Network Address:** `192.168.1.48`

### Step 3: Calculate the Broadcast Address

Set all $4$ host bits to `1` (equivalently, add `block size - 1 = 15` to the network address, or subtract `1` from the next subnet `192.168.1.64`):

```text
Network (48):   0 0 1 1 0 0 0 0
Host bits = 1:  0 0 0 0 1 1 1 1  (15)
-------------------------------  (Bitwise OR)
Broadcast (63): 0 0 1 1 1 1 1 1  = 48 + 15 = 63
```

- **Broadcast Address:** `192.168.1.63`

### Step 4: Find the Valid Host Range

Exclude the network address (`.48`) and the broadcast address (`.63`):
- **First valid host:** `192.168.1.49`
- **Last valid host:** `192.168.1.62`
- **Valid host range:** `192.168.1.49` to `192.168.1.62` (`14` valid hosts)

### Summary Table

| Parameter | Result |
|---|---|
| Given IP & Mask | `192.168.1.50` / `255.255.255.240` (`/28`) |
| Network Address | `192.168.1.48` |
| Broadcast Address | `192.168.1.63` |
| Valid Host Range | `192.168.1.49` – `192.168.1.62` |
| Number of Valid Hosts | $2^4 - 2 = 14$ |

### Why This Works & Why Not

- **Why bitwise AND gives the network address:** `1` bits in the mask keep the network portion untouched, while `0` bits clear every host bit to `0`—the exact definition of a network ID.
- **Why we subtract 2 for usable hosts:** An all-zeros host part always identifies the subnet itself, and an all-ones host part is reserved for subnet-wide broadcast traffic, so assigning either to a PC or router interface causes routing/ARP failures.
- **Why `.50` does NOT belong to `.0` or `.32`:** Multiples of `16` are `0, 16, 32, 48, 64`. Because $48 \le 50 < 64$, the nearest multiple of `16` at or below `50` is `48`, not `32`.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Show the binary conversion of the interesting octet (`240 = 11110000`) and identify `/28` with $4$ host bits.
2. Compute the Network Address (`192.168.1.48`) via bitwise AND or block-size multiples of `16`.
3. Compute the Broadcast Address (`192.168.1.63`) by setting host bits to `1` (`48 + 15`).
4. Explicitly state the **Valid Host Range** (`192.168.1.49` to `192.168.1.62`) and **Usable Host Count** (`14`).

### High-Yield Exam Traps
1. **Forgetting to Subtract 2:** Writing `16` usable hosts instead of $2^4 - 2 = 14$. Total IP addresses $= 16$; *usable* hosts $= 14$.
2. **Adding Block Size Directly for Broadcast:** Adding `16` to `.48` gives `.64`, which is the **next subnet's network address**, NOT this subnet's broadcast! Always add `block size - 1` (`48 + 15 = 63`).
3. **Misreading the Interesting Octet:** Only the octet that is neither `255` nor `0` (here, the 4th octet `240`) splits the address space.
