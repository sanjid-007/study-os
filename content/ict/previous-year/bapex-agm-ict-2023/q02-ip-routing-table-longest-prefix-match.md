---
id: bapex-2023-q2
title: IP Router Longest Prefix Matching & Subnet Mask Forwarding Table
track: ict
trackLabel: ICT & Computer
subject: networking
subjectLabel: Networking
topic: IP Routing & Longest Prefix Matching
itemType: written
category: previous-year
examSlug: bapex-agm-ict-2023
examInstitute: BAPEX
examPost: Assistant General Manager (ICT)
examYear: 2023
examDate: "2023-01-20"
examAuthority: BUET
questionOrder: 2
hasErrata: false
inMistakeVault: true
quickSummary: "1. Mask 255.255.254.0 (/23) has block size 2 in the 3rd octet (bitwise ANDing with 254 clears the last bit of the 3rd octet, rounding any odd 3rd octet down by 1).\n2. The four specific routes cover: Interface 0 = 164-165, Interface 1 = 166-167, Interface 2 = 168-169, Interface 3 = 170-171; everything outside goes to Interface 4 (Default).\n3. Verified matches: 172.168.165.121 -> Interface 0, 172.168.167.151 -> Interface 1, 172.168.163.151 -> Interface 4 (163 & 254 = 162, outside 164-171!), 172.168.171.92 -> Interface 3, 0.0.0.0 -> Interface 4."
memoryHook: "With mask 254, every route grabs a pair of consecutive 3rd-octet numbers (even + next odd: 164-165, 166-167, 168-169, 170-171)—any parcel like 163 that misses all four pairs drops straight into the catch-all Default chute (Interface 4)!"
version: 1
tags:
  - networking
  - routing-table
  - longest-prefix-match
  - subnet-mask
  - cidr
  - bapex
  - buet
  - written
---

## Problem Statement

Consider the following routing table at an IP router:

| Network | Subnet Mask | Outgoing Interface |
|---|---|---|
| `172.168.164.0` | `255.255.254.0` | Interface 0 |
| `172.168.166.0` | `255.255.254.0` | Interface 1 |
| `172.168.168.0` | `255.255.254.0` | Interface 2 |
| `172.168.170.0` | `255.255.254.0` | Interface 3 |
| `0.0.0.0` | Default | Interface 4 |

For each destination IP address in **Group I**, identify the correct outgoing interface from **Group II** using the routing table above:

| Group I (Destination IP) | Group II (Interfaces) |
|---|---|
| `172.168.165.121` | Interface 0 |
| `172.168.167.151` | Interface 1 |
| `172.168.163.151` | Interface 2 |
| `172.168.171.92` | Interface 3 |
| `0.0.0.0` | Interface 4 |

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Five Sorting Chutes at a Post Office:** Imagine a busy parcel sorting hub with `5` conveyor chutes (`Interface 0` through `Interface 4`). Each parcel has a 4-part zone code like `172.168.165.121`. The sorting supervisor posts simple pair rules for the 3rd number on parcels starting with `172.168`:
- Chute `0` handles zone `164` and `165`
- Chute `1` handles zone `166` and `167`
- Chute `2` handles zone `168` and `169`
- Chute `3` handles zone `170` and `171`
- Chute `4` is the **"Everything Else" catch-all chute** for any address that does not fit Chutes `0–3`!

**Scene 2 -- Sorting Five Parcels Carefully (No Blind Guessing!):** Five parcels roll down the belt:
1. `172.168.165.121`: Look at `165`. It sits right inside `164–165` $\rightarrow$ **Chute 0**!
2. `172.168.167.151`: Look at `167`. It sits right inside `166–167` $\rightarrow$ **Chute 1**!
3. `172.168.163.151`: Look closely at `163`! Is `163` inside `164–165`? No! `166–167`? No! `168–169`? No! `170–171`? No! Because `163` belongs to the `162–163` block (which is NOT listed in Chutes `0–3`), the sorter MUST send it down the catch-all **Chute 4**!
4. `172.168.171.92`: Look at `171`. It sits right inside `170–171` $\rightarrow$ **Chute 3**!
5. `0.0.0.0`: Matches none of `172.168.*` $\rightarrow$ goes straight to the catch-all **Chute 4**!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Sorting hub with 5 conveyor chutes | **IP Router** with 5 **Outgoing Interfaces (`0..4`)**. |
| Rule grouping consecutive pairs (`164–165`, `166–167`, etc.) | **Subnet Mask `255.255.254.0` (`/23`)** — block size $= 256 - 254 = 2$ in the 3rd octet. |
| Checking if a parcel's 3rd number matches a chute's pair | **Bitwise AND Matching**: `(Destination IP) AND (Subnet Mask) == Route Network`. |
| "Everything Else" catch-all chute (`Interface 4`) | **Default Route (`0.0.0.0/0`)** — matches every IPv4 address with prefix length `0` when no longer prefix matches. |
| Picking the most specific matching chute over the catch-all | **Longest Prefix Match (LPM)** — `/23` beats `/0` whenever a `/23` route matches. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Step 1: Decode Each Routing Table Entry (`255.255.254.0` = `/23`)

In binary, `254 = 11111110`. Bitwise ANDing any 3rd octet with `254` simply sets its least significant bit to `0` (keeping even numbers unchanged and turning any odd number into the even number right below it). Thus each `/23` entry covers a contiguous range of $2 \times 256 = 512$ addresses:

| Outgoing Interface | Network / Prefix | Valid IP Range Covered |
|---|---|---|
| **Interface 0** | `172.168.164.0/23` | `172.168.164.0` – `172.168.165.255` |
| **Interface 1** | `172.168.166.0/23` | `172.168.166.0` – `172.168.167.255` |
| **Interface 2** | `172.168.168.0/23` | `172.168.168.0` – `172.168.169.255` |
| **Interface 3** | `172.168.170.0/23` | `172.168.170.0` – `172.168.171.255` |
| **Interface 4** | `0.0.0.0/0` (Default) | All IPv4 addresses (lowest priority `/0`) |

### Step 2: Bitwise AND Verification for Every Destination IP

1. **`172.168.165.121`:**
   - 3rd octet: `165 = 10100101`
   - `165 AND 254 = 10100101 AND 11111110 = 10100100 = 164`
   - Masked network = `172.168.164.0` $\implies$ Matches **Interface 0** (`/23`).

2. **`172.168.167.151`:**
   - 3rd octet: `167 = 10100111`
   - `167 AND 254 = 10100111 AND 11111110 = 10100110 = 166`
   - Masked network = `172.168.166.0` $\implies$ Matches **Interface 1** (`/23`).

3. **`172.168.163.151`:**
   - 3rd octet: `163 = 10100011`
   - `163 AND 254 = 10100011 AND 11111110 = 10100010 = 162`
   - Masked network = `172.168.162.0`, which matches **NONE** of Interfaces 0–3 (`164, 166, 168, 170`)!
   - Falls back to Default Route `0.0.0.0/0` $\implies$ **Interface 4**.
   - *(Note: Interface 2 covers `172.168.168.0` – `172.168.169.255`, which would only match an IP like `172.168.169.151`, NOT `172.168.163.151`!)*

4. **`172.168.171.92`:**
   - 3rd octet: `171 = 10101011`
   - `171 AND 254 = 10101011 AND 11111110 = 10101010 = 170`
   - Masked network = `172.168.170.0` $\implies$ Matches **Interface 3** (`/23`).

5. **`0.0.0.0`:**
   - Does not match any `172.168.*` `/23` prefix.
   - Matches Default Route `0.0.0.0/0` $\implies$ **Interface 4**.

### Final Verified Forwarding Results

| Destination IP | Result of `IP AND 255.255.254.0` | Correct Outgoing Interface |
|---|---|---|
| `172.168.165.121` | `172.168.164.0` | **Interface 0** |
| `172.168.167.151` | `172.168.166.0` | **Interface 1** |
| `172.168.163.151` | `172.168.162.0` (no `/23` match) | **Interface 4 (Default)** |
| `172.168.171.92` | `172.168.170.0` | **Interface 3** |
| `0.0.0.0` | `0.0.0.0` (Default) | **Interface 4 (Default)** |

### Why This Works & Why Not

- **Why a router ALWAYS performs bitwise AND before comparing:** A human might glance at a 5-row "Group I vs. Group II" table and lazily assume a 1-to-1 matching (`Row 3 -> Interface 2`). A real IP router never guesses—it computes `IP & Mask` and compares strictly against each network ID! Here `163 & 254 = 162 != 168`, so `172.168.163.151` MUST exit through `Interface 4`.
- **Why `/23` beats `/0` even though `0.0.0.0/0` matches EVERY IP:** Both `172.168.164.0/23` and `0.0.0.0/0` match `172.168.165.121`, but Longest Prefix Match selects the entry with the highest prefix length (`23 > 0`), so Interface 0 wins.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. First compute the exact IP range covered by every `/23` entry (`164–165`, `166–167`, `168–169`, `170–171`).
2. Perform `IP AND 255.255.254.0` explicitly for all 5 Group I addresses.
3. Highlight the verified match for `172.168.163.151`: explicitly show `163 & 254 = 162`, proving it falls outside `168–169` and routes via **Interface 4 (Default)**.

### High-Yield Exam Traps
1. **Assuming 1-to-1 Pairing in Matching Tables (Huge Trap!):** Never blindly match the 3rd IP (`172.168.163.151`) to the leftover `Interface 2` without checking the binary math! Always verify `IP & Mask` independently.
2. **Thinking `255.255.254.0` Has Block Size 4 or 1:** `256 - 254 = 2`, so each subnet spans exactly **two** consecutive values in the 3rd octet (`even` and `even + 1`).
3. **Forgetting Longest Prefix Match:** Explain briefly *why* the default route `0.0.0.0/0` does not hijack packets that already matched a `/23` route.
