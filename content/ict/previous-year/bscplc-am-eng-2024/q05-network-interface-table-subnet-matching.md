---
id: bscplc-2024-q5
title: Determining Target Network & Interface From a 4-Interface Routing Table (CIDR & Longest Prefix Match)
track: ict
trackLabel: ICT & Computer
subject: networking
subjectLabel: Networking
topic: IPv4 Subnetting, Bitwise AND & Longest Prefix Match Routing
itemType: written
category: previous-year
examSlug: bscplc-am-eng-2024
examInstitute: Bangladesh Submarine Cables PLC (BSCPLC)
examPost: Assistant Manager (Engineering)
examYear: 2024
examDate: "2024-12-13"
examAuthority: BUET
questionOrder: 5
hasErrata: false
inMistakeVault: true
quickSummary: "1. To find which network/interface an IP address belongs to, compute Bitwise AND of the target IP with each interface's Subnet Mask and compare the result to that interface's Network Address (or check if the IP falls in [Network, Broadcast]).\n2. When two or more routes/interfaces match the same destination IP (overlapping CIDR prefixes), a router ALWAYS picks the Longest Prefix Match (largest /n mask, e.g., /26 beats /24, which beats default /0).\n3. If no specific prefix matches, the packet falls back to the Default Route (0.0.0.0/0)."
memoryHook: "Post-office sorting bins: test every bin's mask filter on the envelope's address, and if both 'Dhaka' (/16) and 'Dhaka-Dhanmondi' (/24) match, ALWAYS drop it into the most specific bin (/24)!"
version: 1
tags:
  - networking
  - ipv4
  - subnetting
  - routing-table
  - longest-prefix-match
  - cidr
  - bscplc
  - buet
  - written
---

## Problem Statement

Given a table of **4 network interfaces** (with their network prefixes and subnet masks), **determine which network/interface a given destination IP address belongs to**.

*(Note: The original exam sheet provided a 4-row interface table with specific IP addresses to classify; below we teach the exact general algorithm plus a complete 4-interface worked walkthrough including CIDR Longest Prefix Match so you can solve any table instantly.)*

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: Four Delivery Chutes at a Sorting Hub.** Imagine a courier hub with **4 exit chutes** leading to four neighborhoods:
- **Chute 0 (`eth0`):** All of Bangladesh (`192.168.0.0` broad region)
- **Chute 1 (`eth1`):** Dhaka District (`192.168.10.0` smaller region)
- **Chute 2 (`eth2`):** One exact block in Dhaka (`192.168.10.64` to `192.168.10.127`)
- **Chute 3 (`eth3`):** "Everywhere Else in the World" (the catch-all default chute)

**Scene 2: Testing a Parcel Against Every Chute.** A parcel arrives addressed to **`192.168.10.75`**. The sorting clerk checks each chute's stencil mask against the address:
- Does it match **Chute 0** (All of Bangladesh)? **Yes!**
- Does it match **Chute 1** (Dhaka District)? **Yes!**
- Does it match **Chute 2** (Exact Dhaka block `64..127`)? **Yes!**
- Does it match **Chute 3** (Catch-all world chute)? **Yes!**

**Scene 3: Breaking the Tie With the "Most Specific Address" Rule.** All four chutes matched -- which one wins? Obviously **Chute 2**! You would NEVER toss a parcel labeled *"House 75, Block 64, Dhaka"* into the generic *"Rest of the World"* bin when you have a dedicated chute going straight to Block 64! That everyday common sense is literally the core law of internet routing: **the longest, most specific matching prefix ALWAYS wins**!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact Networking Term & Rule |
|---|---|
| The 4 exit chutes at the sorting hub | **4 Router Network Interfaces** (`eth0`, `eth1`, `eth2`, `eth3` in a Forwarding Table) |
| Stencil overlay hiding house digits to reveal street name | **Subnet Mask** (e.g., `/24 = 255.255.255.0`, `/26 = 255.255.255.192`) |
| Applying stencil to parcel address | **Bitwise AND**: $\text{Target IP} \ \& \ \text{Subnet Mask} \stackrel{?}{=} \text{Network Address}$ |
| Picking "Exact Dhaka block" over "All of Dhaka" | **Longest Prefix Match (LPM)** -- highest prefix length `/n` wins! |
| "Everywhere Else in the World" catch-all chute | **Default Route (`0.0.0.0/0`)** (prefix length `/0`, lowest priority) |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### The Universal 3-Step Algorithm (Works on ANY Interface Table)

For any target IP address $X$ and each interface entry $i$ with `(Network_i, Mask_i, PrefixLen_i)`:
1. **Compute Network Match:** Perform **Bitwise AND** on the interesting octet(s):
   $$(X \ \& \ \text{Mask}_i) == \text{Network}_i$$
   *(Shortcut: block size in the interesting octet is $256 - \text{MaskOctet}$; check if $X$ lies inside $[\text{Network}_i,\ \text{Network}_i + \text{BlockSize} - 1]$.)*
2. **Collect All Matching Interfaces:** Never stop at the first match! Test all 4 rows.
3. **Apply Longest Prefix Match (LPM):** Among all matching interfaces, select the one with the **largest prefix length `/n`** (most leading `1`-bits in the subnet mask). If none of the specific subnets match, choose the `0.0.0.0/0` default interface.

---

### Representative 4-Interface Worked Example

Suppose a router has the following **4 network interfaces**:

| Interface | Network Prefix (CIDR) | Subnet Mask | Valid Address Range (Network .. Broadcast) |
|---|---|---|---|
| `eth0` | `192.168.10.0/24` | `255.255.255.0` | `192.168.10.0` – `192.168.10.255` |
| `eth1` | `192.168.10.64/26` | `255.255.255.192` | `192.168.10.64` – `192.168.10.127` |
| `eth2` | `192.168.20.128/25` | `255.255.255.128` | `192.168.20.128` – `192.168.20.255` |
| `eth3` | `0.0.0.0/0` (Default) | `0.0.0.0` | Any IPv4 address |

#### Classify Three Sample Destination IPs Step-by-Step

1. **Destination IP `192.168.10.75`:**
   - Test `eth0` (`/24`, mask `.0`): `75 & 0 = 0` $\implies$ `192.168.10.0` (**Match**, prefix `/24`).
   - Test `eth1` (`/26`, mask `.192 = 11000000`): `75 = 01001011`; `01001011 & 11000000 = 01000000 = 64` $\implies$ `192.168.10.64` (**Match**, prefix `/26`).
   - Test `eth2` (`/25`): 3rd octet `10 != 20` (**No match**).
   - Test `eth3` (`/0`): **Match** (prefix `/0`).
   - **Winner by Longest Prefix Match (`/26 > /24 > /0`):** **`eth1` (`192.168.10.64/26`)**!

2. **Destination IP `192.168.10.200`:**
   - `eth0` (`/24`): `200` in `[0..255]` $\implies$ **Match (`/24`)**.
   - `eth1` (`/26`): `200 = 11001000`; `200 & 192 = 192 != 64` $\implies$ **No match**.
   - `eth2` (`/25`): 3rd octet `10 != 20` $\implies$ **No match**.
   - `eth3` (`/0`): **Match (`/0`)**.
   - **Winner (`/24 > /0`):** **`eth0` (`192.168.10.0/24`)**!

3. **Destination IP `192.168.20.100`:**
   - `eth0` (`/24`): 3rd octet `20 != 10` $\implies$ **No match**.
   - `eth1` (`/26`): 3rd octet `20 != 10` $\implies$ **No match**.
   - `eth2` (`/25`, range `128..255`): `100 & 128 = 0 != 128` $\implies$ **No match**.
   - `eth3` (`/0`): **Match (`/0`)**.
   - **Winner:** **`eth3` (`0.0.0.0/0` Default Gateway)**!

### Quick Subnet-Mask Block-Size Cheat Table (For Fast Exam Math)

| CIDR | Last Non-Zero Mask Octet | Block Size ($256 - \text{Mask}$) | Subnets / Range Step |
|---|---|---|---|
| `/24` | `0` (3rd octet `255`) | `256` | `0..255` |
| `/25` | `128` (`10000000`) | `128` | `0..127`, `128..255` |
| `/26` | `192` (`11000000`) | `64` | `0..63`, `64..127`, `128..191`, `192..255` |
| `/27` | `224` (`11100000`) | `32` | `0..31`, `32..63`, `64..95`, ... |
| `/28` | `240` (`11110000`) | `16` | `0..15`, `16..31`, `32..47`, ... |

### Why This Works & Why Not

- **Why you MUST use Bitwise AND (or exact block multiples) instead of eyeballing prefixes:** `192.168.20.100` starts with `192.168.20.` just like `eth2` (`192.168.20.128/25`), yet its 4th octet `100` is below `128` -- so it does **NOT** belong to `eth2`!
- **Why Longest Prefix Match beats "First Row in Table":** IPv4 routers store aggregated (supernet) routes alongside specific subnet routes; checking top-down without sorting by prefix length would send `192.168.10.75` to the broader `/24` route instead of the intended `/26` subnet!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Checklist
1. For each interface in the exam table, convert the **interesting octet** of both the **Subnet Mask** and the **Target IP** to 8-bit binary (or write out its `[Network .. Broadcast]` block range).
2. Show the explicit **Bitwise AND** verification: `IP AND Mask = Network ID`.
3. If multiple interfaces match, explicitly invoke **Longest Prefix Match (LPM)** and circle the interface with the largest `/n` prefix.

### High-Yield Traps to Avoid
1. **Stopping at the First Matching Row:** Always check ALL 4 interfaces in case a later row has a **longer (more specific) prefix**!
2. **Ignoring Default Route `0.0.0.0/0`:** When no specific subnet matches, the answer is NOT "dropped" if a `0.0.0.0/0` default gateway interface is listed -- forward to the default interface!
3. **Confusing Network Boundary Multiples:** Remember a `/26` block size is `64`, so valid network starts are ONLY `0, 64, 128, 192` -- check your binary AND carefully!
