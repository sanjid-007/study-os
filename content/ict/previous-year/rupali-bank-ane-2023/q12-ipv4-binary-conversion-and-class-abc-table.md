---
id: rupali-ane-2023-q12
title: "Decimal IPv4 to Binary Conversion (192.168.101.5) & Class A, B, C Address Table"
track: ict
trackLabel: ICT & Computer
subject: networking
subjectLabel: Computer Networking
topic: IPv4 Binary Conversion & Classful Addressing
category: previous-year
itemType: written
difficulty: medium
examSlug: rupali-bank-ane-2023
examInstitute: "Rupali Bank PLC"
examPost: "Assistant Network Engineer"
examYear: 2023
examDate: "2023-11-04"
examAuthority: "MIST"
questionOrder: 12
version: 1
hasErrata: false
inMistakeVault: true
quickSummary: "1. Converting 192.168.101.5 octet-by-octet using 8-bit powers of two (128, 64, 32, 16, 8, 4, 2, 1) yields 11000000.10101000.01100101.00000101.\n2. Class A spans first octet 1-126 (usable, full 0-127) with N.H.H.H; Class B spans 128-191 with N.N.H.H; Class C spans 192-223 with N.N.N.H.\n3. Always pad every octet to exactly 8 bits with leading zeros so the complete IPv4 address totals 32 bits."
memoryHook: "Keep the 8 magic weights (128-64-32-16-8-4-2-1) in your pocket, turn on the weights that add to each octet, and remember A=1st octet Net (1-126), B=first 2 Net (128-191), C=first 3 Net (192-223)!"
tags:
  - ipv4-binary
  - ip-classes
  - classful-addressing
  - network-id
  - host-id
  - networking
  - rupali-bank
  - mist
  - written
---

## Problem Statement

1. Convert the decimal IP address **`192.168.101.5`** into a **binary IP address**.
2. Fill up the following in tabular form:

| Address Class | First Octet Decimal Range | Example of IP Address (IPA) | Network ID of IPA | Host ID of IPA |
|---|---|---|---|---|
| **Class A** | | | | |
| **Class B** | | | | |
| **Class C** | | | | |

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Measuring Weights With Eight Magic Coins:** Suppose a spice merchant has a balance scale and exactly **eight special weights** laid out in order from heaviest to lightest: `128g`, `64g`, `32g`, `16g`, `8g`, `4g`, `2g`, and `1g`. Whenever a customer asks for a weight like `101g`, the merchant simply checks each weight from left to right:
- Too heavy (`128`)? Leave it off (`0`).
- Fits (`64`)? Put it on (`1`), leaving `37g`.
- Fits (`32`)? Put it on (`1`), leaving `5g`.
- Skip `16` (`0`), skip `8` (`0`), put on `4` (`1`, leaving `1g`), skip `2` (`0`), put on `1` (`1`, done!).
Reading the on/off pattern across all eight slots gives `01100101`! Doing that for four numbers separated by dots builds a complete 32-switch address.

**Scene 2 -- Three Sizes of Postal Districts:** Now imagine a country that splits its 4-part postal codes into three sizes of neighborhoods:
- **Giant Cities (Size A):** Only the **first** number identifies the city; the last **three** numbers name millions of houses inside it.
- **Medium Towns (Size B):** The **first two** numbers identify the town; the last **two** numbers name thousands of houses inside it.
- **Small Villages (Size C):** The **first three** numbers identify the village; only the **final** number names up to `254` houses inside it.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Eight weights `128, 64, 32, 16, 8, 4, 2, 1` | **8-bit Octet Place Values** ($2^7, 2^6, 2^5, 2^4, 2^3, 2^2, 2^1, 2^0$). |
| Four groups of 8 on/off switches | **32-bit Binary IPv4 Address** (4 octets $\times$ 8 bits = 32 bits). |
| Giant Cities / Medium Towns / Small Villages | **Class A (`N.H.H.H`), Class B (`N.N.H.H`), Class C (`N.N.N.H`)** IPv4 classes. |
| City/Town/Village part of the code | **Network ID** (identifies the network). |
| House number part of the code | **Host ID** (identifies a specific device inside that network). |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Part 1: Step-by-Step Binary Conversion of `192.168.101.5`

Use the 8-bit binary weights: `128 | 64 | 32 | 16 | 8 | 4 | 2 | 1`.

1. **Octet 1 = `192`:**
   - $192 = 128 + 64$
   - Weights on: `128 (1), 64 (1), 32 (0), 16 (0), 8 (0), 4 (0), 2 (0), 1 (0)`
   - Binary: **`11000000`**

2. **Octet 2 = `168`:**
   - $168 - 128 = 40$; $40 - 32 = 8$; $8 - 8 = 0 \implies 168 = 128 + 32 + 8$
   - Weights on: `128 (1), 64 (0), 32 (1), 16 (0), 8 (1), 4 (0), 2 (0), 1 (0)`
   - Binary: **`10101000`**

3. **Octet 3 = `101`:**
   - $101 - 64 = 37$; $37 - 32 = 5$; $5 - 4 = 1$; $1 - 1 = 0 \implies 101 = 64 + 32 + 4 + 1$
   - Weights on: `128 (0), 64 (1), 32 (1), 16 (0), 8 (0), 4 (1), 2 (0), 1 (1)`
   - Binary: **`01100101`**

4. **Octet 4 = `5`:**
   - $5 = 4 + 1$
   - Weights on: `128 (0), 64 (0), 32 (0), 16 (0), 8 (0), 4 (1), 2 (0), 1 (1)`
   - Binary: **`00000101`**

| Decimal Octet | Sum of Powers of 2 | 8-Bit Binary |
|---:|---|---|
| `192` | $128 + 64$ | `11000000` |
| `168` | $128 + 32 + 8$ | `10101000` |
| `101` | $64 + 32 + 4 + 1$ | `01100101` |
| `5` | $4 + 1$ | `00000101` |

**Final Binary IPv4 Address:**
```text
11000000.10101000.01100101.00000101
```

### Part 2: Completed Class A, Class B, and Class C Table

| Address Class | First Octet Decimal Range | Example of IP Address (IPA) | Network ID of IPA | Host ID of IPA |
|---|---|---|---|---|
| **Class A** | `1 – 126` *(usable; full range `0 – 127`)* | `10.25.40.15` | `10.0.0.0` *(or `10`)* | `0.25.40.15` *(or `25.40.15`)* |
| **Class B** | `128 – 191` | `172.16.45.20` | `172.16.0.0` *(or `172.16`)* | `0.0.45.20` *(or `45.20`)* |
| **Class C** | `192 – 223` | `192.168.101.5` | `192.168.101.0` *(or `192.168.101`)* | `0.0.0.5` *(or `5`)* |

*(Reference leading bits: Class A starts with `0`, Class B starts with `10`, Class C starts with `110`.)*

### Why This Works & Why Not
- **Why leading zeros MUST be written in every octet:** Writing `5` as `101` instead of `00000101` produces a 27-bit string instead of a valid 32-bit IPv4 address! Every octet represents 1 full byte (8 bits).
- **Why `0` and `127` are excluded from usable Class A host networks:** `0.0.0.0/8` is reserved for "this network / default route," and `127.0.0.0/8` (e.g., `127.0.0.1`) is reserved for local **loopback** testing. Mentioning `1–126 (usable; full 0–127)` shows complete mastery!

## 4. Written Exam Blueprint & Common Traps

### Full-Mark Answer Structure
1. **Show the 4-row conversion table** (`192`, `168`, `101`, `5` -> 8-bit binary) + bold combined binary string `11000000.10101000.01100101.00000101`.
2. **Complete ALL 3 rows and ALL 5 columns of the Class A/B/C table** cleanly -- do not leave the table blank!

### Common Exam Traps
- **Forgetting to fill the second half of the question:** Always verify both parts of the prompt (binary conversion AND the Class A/B/C table) are completely answered.
- **Misremembering Class B/C boundaries:** Class A ends at `127` (usable `126`), Class B is `128–191`, Class C is `192–223` (Class D multicast is `224–239`, Class E experimental is `240–255`).
- **Adding binary weights wrong:** Always double-check by adding your `1`-bit weights back together (`64 + 32 + 4 + 1 = 101` -- exact!).
