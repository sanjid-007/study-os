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
quickSummary: "1. For 192.168.5.154/27: host bits = 32 - 27 = 5 -> block size = 2^5 = 32 and Subnet Mask = 255.255.255.224.\n2. Multiples of 32 jump 0, 32, 64, 96, 128, 160 -> 154 sits inside the 128..159 block.\n3. Network = 192.168.5.128, First Host = .129, Last Host = .158, Broadcast = .159 (30 usable hosts)."
memoryHook: "A /27 neighborhood fences a 256-plot avenue into equal 32-plot gated blocks: plot 154 sits inside block 128..159, with gatepost .128, siren tower .159, and 30 homes from .129 to .158."
version: 2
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

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: One Crowded Avenue Gets Divided Into Gated Blocks.**
Picture a long residential avenue with exactly `256` numbered plots running from Plot `0` at the south end all the way to Plot `255` at the north end. Leaving all `256` plots in one wide-open zone turns neighborhood announcements into chaos, because every megaphone message echoes down the entire avenue. So the town planner builds sturdy fences that chop the avenue into identical gated neighborhoods, each holding exactly `32` consecutive plots: `0` to `31`, `32` to `63`, `64` to `95`, `96` to `127`, `128` to `159`, `160` to `191`, and so on.

**Scene 2: Two Plots in Every Block Can Never Hold a House.**
Inside every 32-plot neighborhood, the town enforces two strict civic rules. The very first plot (`0`, `32`, `64`, `96`, `128`, `160`...) is permanently reserved for the stone entrance archway that names the neighborhood. The very last plot (`31`, `63`, `95`, `127`, `159`, `191`...) is permanently reserved for the tall community siren tower that alerts every home inside that block at once. That leaves strictly `30` plots in the middle where real families can actually build homes and receive personal mail.

**Scene 3: Finding Your Cousin's Neighborhood.**
Your cousin moves into Plot `154` and invites you over. Counting up in steps of `32` (`0, 32, 64, 96, 128, 160`), you immediately see that `154` sits comfortably after `128` and before `160`. That means your cousin's gated neighborhood begins at the stone archway on Plot `128`, ends at the siren tower on Plot `159`, and contains livable family homes from Plot `129` through Plot `158`.

**Scene 4: Why Guessing Wrong Ruins Delivery.**
If a rushed postman thinks the siren tower is Plot `160`, he will actually be standing at the stone entrance gate of the *next* neighborhood! And if a builder tries to assign Plot `128` or Plot `159` to a family, the town registry rejects it immediately because nobody is allowed to live inside an entrance archway or climb into a siren tower.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Long 256-plot residential avenue (`0` to `255`) | **4th Octet of an IPv4 `/24` Address Space (`192.168.5.0` – `192.168.5.255`)** — 8 bits yielding $2^8 = 256$ possible addresses |
| Town planner's fencing rule creating 32-plot blocks | **CIDR Prefix `/27` & Subnet Mask `255.255.255.224`** — fixes 27 network bits and leaves $h = 32 - 27 = 5$ host bits, giving a block size of $2^5 = 32$ |
| Stone entrance archway at the start of the block (`128`) | **Network Address (`192.168.5.128`)** — identifies the subnet itself (all host bits set to `0`); cannot be assigned to a host |
| Community siren tower at the end of the block (`159`) | **Broadcast Address (`192.168.5.159`)** — reaches every device inside that subnet simultaneously (all host bits set to `1`); cannot be assigned to a host |
| The 30 plots strictly between archway and siren (`129`–`158`) | **Valid / Usable Host Range (`192.168.5.129` – `192.168.5.158`)** — $2^h - 2 = 2^5 - 2 = 30$ assignable device IP addresses |
| Cousin's house on Plot `154` | **Given Host IPv4 Address (`192.168.5.154/27`)** — one valid host located inside Subnet #5 (`192.168.5.128/27`) |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Formal CIDR & Subnetting Definitions

An IPv4 address is a **32-bit** binary number grouped into four 8-bit octets. In **CIDR (Classless Inter-Domain Routing)** notation `A.B.C.D/n`:
- $n$ = number of leading **`1`** bits (the **Network + Subnet prefix**).
- $h = 32 - n$ = number of trailing **`0`** bits (the **Host portion**).
- **Block Size (Magic Number):** $2^h$ (in the interesting octet), equivalently $256 - \text{mask octet}$.
- **Total Addresses per Subnet:** $2^h$.
- **Usable Host Addresses per Subnet:** $2^h - 2$ (subtracting the Network Address and Broadcast Address).

### Step 1: Derive the Subnet Mask & Block Size for `/27`

For `192.168.5.154/27`:
- Prefix bits $n = 27$
- Host bits $h = 32 - 27 = 5$

Write 27 consecutive `1` bits followed by 5 consecutive `0` bits across four octets:

```text
Binary Mask:   11111111 . 11111111 . 11111111 . 11100000
Octet Values:    255    .   255    .   255    .   224
```

Verify the 4th octet (`11100000`):

$$128 + 64 + 32 + 0 + 0 + 0 + 0 + 0 = 224$$

Compute the **Block Size**:

$$\text{Block Size} = 2^5 = 32 \quad \text{(cross-check: } 256 - 224 = 32\text{)}$$

### Step 2: Map the `/27` Subnets & Locate `.154`

Every `/27` subnet in `192.168.5.x` starts on a multiple of `32`:

| Subnet # | Network Address | First Valid Host | Last Valid Host | Broadcast Address | Contains `.154`? |
|---|---|---|---|---|---|
| 1 | `192.168.5.0` | `.1` | `.30` | `192.168.5.31` | No |
| 2 | `192.168.5.32` | `.33` | `.62` | `192.168.5.63` | No |
| 3 | `192.168.5.64` | `.65` | `.94` | `192.168.5.95` | No |
| 4 | `192.168.5.96` | `.97` | `.126` | `192.168.5.127` | No |
| **5** | **`192.168.5.128`** | **`.129`** | **`.158`** | **`192.168.5.159`** | **Yes (`128 < 154 < 159`)** |
| 6 | `192.168.5.160` | `.161` | `.190` | `192.168.5.191` | No |

### Step 3: Exact Binary Bitwise-AND Dry-Run Proof (4th Octet)

Routers compute the Network Address by taking the **Bitwise AND** of the IP address and the Subnet Mask. Since the first three octets of the mask are `255.255.255` (all `1`s), `192.168.5` stays unchanged. In the 4th octet:

```text
  Bit weights:     128  64  32 | 16   8   4   2   1
                   <-- Net --->|<------ Host ------>
  IP octet (154):    1   0   0 |  1   1   0   1   0   (128 + 16 + 8 + 2 = 154)
  Mask (224):        1   1   1 |  0   0   0   0   0   (128 + 64 + 32 = 224)
  -----------------------------+-------------------   (Bitwise AND)
  Network (128):     1   0   0 |  0   0   0   0   0   = 128

  First Host (+1):   1   0   0 |  0   0   0   0   1   = 129
  Last Host (-1):    1   0   0 |  1   1   1   1   0   = 158
  Broadcast (all 1): 1   0   0 |  1   1   1   1   1   = 128 + 31 = 159
```

### Final Verified Answers

| Parameter | Calculated Value |
|---|---|
| **(a) Network Address** | `192.168.5.128` |
| **(b) First Valid Host Address** | `192.168.5.129` |
| **(c) Last Valid Host Address** | `192.168.5.158` |
| **(d) Broadcast Address** | `192.168.5.159` |
| **(e) Subnet Mask** | `255.255.255.224` |
| *Block Size / Usable Hosts* | $2^5 = 32$ total IPs; $2^5 - 2 = 30$ usable hosts (`158 - 129 + 1 = 30`) |

### Why This Works & Why Not

- **Why Bitwise AND Always Finds the Exact Subnet:** Because the mask has `1`s across all 27 network/subnet bits (preserving the subnet identity) and `0`s across all 5 host bits (zeroing out the individual host offset). Setting all 5 host bits back to `1` (`128 + 31 = 159`) always yields the highest address in that block — the Broadcast Address.
- **Why We Subtract 2 for Usable Hosts:** Every IPv4 subnet (for `/30` or larger) must reserve the all-zeros host address as the **Network ID** (used in routing tables) and the all-ones host address as the **Subnet Broadcast** (used to address every node in the subnet at once). Thus $32 - 2 = 30$ usable host addresses.
- **Why Not Use `192.168.5.160` as Broadcast:** `160` flips the third subnet bit from `100` (`128`) to `101` (`160`), which crosses into Subnet #6. Broadcast is always `Next Subnet - 1` (`160 - 1 = 159`).

## 4. Written Exam Blueprint & Common Traps

### Exam-Sheet Checklist (For Full Marks)
1. **State $h = 32 - 27 = 5$** and write the **binary + dotted-decimal Subnet Mask** (`11111111.11111111.11111111.11100000` = `255.255.255.224`).
2. **Compute Block Size** ($2^5 = 32$ or $256 - 224 = 32$) and show the target interval (`128` to `159`) containing `154`.
3. **Include the 4th-octet Bitwise AND** (`10011010 AND 11100000 = 10000000 = 128`) so strict rubric graders see formal binary proof.
4. **Box all five labeled answers (a)–(e)** cleanly and mention `30 usable hosts` ($2^5 - 2$).

### High-Yield Exam Traps
1. **Next-Subnet-as-Broadcast Trap:** Writing `.160` instead of `.159` for the Broadcast Address is the #1 subnetting slip — always subtract `1` from the next multiple of the block size (`160 - 1 = 159`).
2. **Total IPs vs. Usable Hosts Trap:** `/27` has `32` total addresses, but only **`30` usable host addresses** (never forget the `- 2`!).
3. **Fast `/25`–`/30` Reference Confusion:** Memorize the 4th-octet mask + block pairs cleanly: `/25 = .128 (128)`, `/26 = .192 (64)`, `/27 = .224 (32)`, `/28 = .240 (16)`, `/29 = .248 (8)`, `/30 = .252 (4)`.
