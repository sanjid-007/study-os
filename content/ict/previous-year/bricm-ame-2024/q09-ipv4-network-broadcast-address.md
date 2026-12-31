---
id: bricm-2024-q9
title: IPv4 Network Address & Broadcast Address Calculation for 192.168.2.0/24
track: ict
trackLabel: ICT & Computer
subject: networking
subjectLabel: Computer Networks
topic: IPv4 Subnetting
itemType: written
category: previous-year
examSlug: bricm-ame-2024
examInstitute: BRICM
examPost: Assistant Maintenance Engineer
examYear: 2024
examDate: "2024-02-24"
questionOrder: 9
hasErrata: false
inMistakeVault: true
quickSummary: "1. For 192.168.2.0/24, the /24 prefix gives subnet mask 255.255.255.0 (24 network bits = 1s, 8 host bits = 0s).\n2. Network Address = IP AND Subnet Mask = 192.168.2.0 (all 8 host bits set to 0); Broadcast Address = IP OR Wildcard Mask (0.0.0.255) = 192.168.2.255 (all 8 host bits set to 1).\n3. Usable host range is 192.168.2.1 to 192.168.2.254 (2^8 - 2 = 254 usable hosts)."
memoryHook: "A 256-house street named '192.168.2': House #0 is the street signboard (Network Address), House #255 is the street loudspeaker that alerts every house (Broadcast Address), and Houses #1–#254 are for real families."
version: 1
tags:
  - ipv4
  - subnetting
  - network-address
  - broadcast-address
  - cidr
  - bricm
  - written
---

## Problem Statement

Given the IPv4 address **`192.168.2.0/24`**, determine the **Network Address** and **Broadcast Address** step by step (also identify the usable host range).

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: A Brand-New Street With 256 Plot Numbers.**
Imagine a city planner lays out a neat residential street named **"192.168.2"** containing 256 numbered plots, labeled from **`0`** all the way up to **`255`**. Every address on this street has two parts: the **street name** (`192.168.2`, fixed for every house on the street) and the **plot number** (`0` to `255`, identifying individual plots).

**Scene 2: Two Special Reserved Plots on Every Street.**
Out of the 256 plots, two are strictly reserved for city services and can NEVER be lived in by a family:
- **Plot `#0` (The Street Signboard):** Represents the entire street as a whole (`192.168.2.0`). Postmen use this address on regional maps to say *"this entire neighborhood lives here."*
- **Plot `#255` (The Neighborhood Megaphone):** Represents **"everybody on this street at once!"** (`192.168.2.255`). If the fire chief sends a message to Plot `#255`, every single home on Street `192.168.2` hears it simultaneously.

**Scene 3: Who Lives in Between?**
All the remaining plots from **`#1` through `#254`** (`192.168.2.1` to `192.168.2.254`) are normal residential addresses that can be handed out to real devices — `256 - 2 = 254` usable homes!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| `/24` rule: first 3 numbers are fixed street name, last number is plot | **CIDR Prefix `/24` & Subnet Mask (`255.255.255.0`):** First 24 bits identify the network; last 8 bits identify hosts |
| Keeping only the street name and zeroing the plot number | **Bitwise `AND` (`IP AND Subnet Mask`):** Forces all host bits to `0` to produce the **Network Address** |
| Flipping all plot bits to `1` to reach the maximum plot (`255`) | **Bitwise `OR` with Inverted Mask (`Wildcard Mask = 0.0.0.255`):** Forces all host bits to `1` to produce the **Broadcast Address** |
| Plot `#0` (`192.168.2.0`) | **Network Address:** Identifies the subnet itself; cannot be assigned to a host |
| Plot `#255` (`192.168.2.255`) | **Directed Broadcast Address:** Delivers a packet to every host in the subnet; cannot be assigned to a host |
| Plots `#1` through `#254` | **Usable Host Range (`192.168.2.1` – `192.168.2.254`):** $2^8 - 2 = 254$ assignable host IPs |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Step 1: Identify Network Bits, Host Bits & Subnet Mask

- An IPv4 address has **$32\text{ bits}$** (4 octets $\times 8\text{ bits}$).
- The CIDR notation **`/24`** means:
  - **Network bits** $= 24$ (first 3 octets)
  - **Host bits** $= 32 - 24 = 8$ (last 1 octet)
- **Subnet Mask (`/24`):** $24$ ones followed by $8$ zeros:
  - Binary: `11111111.11111111.11111111.00000000`
  - Dotted Decimal: **`255.255.255.0`**

### Step 2: Convert Given IP Address to Binary

- `192` $= 128 + 64 = \texttt{11000000}_2$
- `168` $= 128 + 32 + 8 = \texttt{10101000}_2$
- `2` $= \texttt{00000010}_2$
- `0` $= \texttt{00000000}_2$

So `192.168.2.0` in 32-bit binary is:
`11000000.10101000.00000010.00000000`

### Step 3: Compute the Network Address (Bitwise `AND`)

$$\text{Network Address} = \text{IP Address} \;\text{AND}\; \text{Subnet Mask}$$

```text
  IP Address   : 11000000.10101000.00000010.00000000  (192.168.2.0)
  Subnet Mask  : 11111111.11111111.11111111.00000000  (255.255.255.0)
  ---------------------------------------------------------------------
  Bitwise AND  : 11000000.10101000.00000010.00000000  (192.168.2.0)
```

$$\therefore \textbf{Network Address} = \mathbf{192.168.2.0}$$

### Step 4: Compute the Broadcast Address (Bitwise `OR` with Wildcard Mask)

Invert every bit of the Subnet Mask (`NOT Subnet Mask`) to obtain the **Wildcard (Inverted) Mask**:
- Subnet Mask: `11111111.11111111.11111111.00000000` (`255.255.255.0`)
- Wildcard Mask (`NOT Mask`): `00000000.00000000.00000000.11111111` (`0.0.0.255`) — notice the inverted host portion is **`11111111`**, NOT `00000000`!

Now perform bitwise **`OR`** with the Network Address:

$$\text{Broadcast Address} = \text{Network Address} \;\text{OR}\; (\text{NOT Subnet Mask})$$

```text
  Network Addr : 11000000.10101000.00000010.00000000  (192.168.2.0)
  Wildcard Mask: 00000000.00000000.00000000.11111111  (0.0.0.255)
  ---------------------------------------------------------------------
  Bitwise OR   : 11000000.10101000.00000010.11111111  (192.168.2.255)
```

$$\therefore \textbf{Broadcast Address} = \mathbf{192.168.2.255}$$

### Complete Subnet Summary Table

| Parameter | Value |
|---|---|
| **Given CIDR Block** | `192.168.2.0/24` |
| **Subnet Mask** | `255.255.255.0` |
| **Wildcard (Inverted) Mask** | `0.0.0.255` |
| **Network Address** | **`192.168.2.0`** |
| **First Usable Host IP** | `192.168.2.1` |
| **Last Usable Host IP** | `192.168.2.254` |
| **Broadcast Address** | **`192.168.2.255`** |
| **Total / Usable Addresses** | $2^8 = 256$ total / $2^8 - 2 = 254$ usable hosts |

### Why This Works & Why Not

- **Why bitwise `AND` always finds the Network Address:** Any bit `AND 1` stays unchanged (preserving the network prefix), while any bit `AND 0` becomes `0` (clearing all host bits to zero).
- **Why bitwise `OR` with the inverted mask always finds the Broadcast Address:** Any bit `OR 0` stays unchanged (preserving the network prefix), while any bit `OR 1` becomes `1` (setting all host bits to `1`, which is the highest address in the block).
- **Why you must subtract 2 when counting usable hosts ($2^h - 2$):** Because the all-zeros host address (`192.168.2.0`) is reserved for the Network ID and the all-ones host address (`192.168.2.255`) is reserved for Broadcast — neither can be assigned to a computer's NIC!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Checklist
1. **Write the Subnet Mask explicitly** in both dotted decimal (`255.255.255.0`) and 32-bit binary.
2. **Show the aligned bitwise `AND`** calculation to prove **Network Address = `192.168.2.0`**.
3. **Show the inverted mask (`0.0.0.255` -> host bits `11111111`) and aligned bitwise `OR`** calculation to prove **Broadcast Address = `192.168.2.255`**.
4. **Box both final answers** and add the usable host range (`192.168.2.1`–`192.168.2.254`, `254` hosts) for extra clarity.

### High-Yield Exam Traps
1. **Writing Inverted Host Bits as `00000000`:** Inverting the subnet mask's host bits (`00000000`) produces **`11111111` (`255`)**, NOT `00000000`! If you `OR` with `00000000`, you just get `192.168.2.0` back instead of `192.168.2.255`!
2. **Assuming Broadcast Always Ends in `.255`:** That is ONLY true for `/24` (or larger blocks like `/16`). For a `/26` subnet like `192.168.2.0/26`, the broadcast address is `192.168.2.63`, NOT `.255`! Always use the bitwise rule!
3. **Forgetting to Subtract 2 for Usable Hosts:** A `/24` block has **256 total IPs** (`0` to `255`), so **254 usable host IPs** (`1` to `254`).
