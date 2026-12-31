---
id: bb-ame-2023-q2
title: Parity Method for Error Detection & ASCII Bit Strings of "Delta"
track: ict
trackLabel: ICT & Computer
subject: data-comm
subjectLabel: Data Communication
topic: Error Detection & Character Encoding
itemType: written
category: previous-year
examSlug: bangladesh-bank-ame-2023
examInstitute: Bangladesh Bank
examPost: Assistant Maintenance Engineer
examYear: 2023
examDate: "2023-02-04"
examAuthority: BIBM
questionOrder: 2
hasErrata: false
inMistakeVault: true
quickSummary: "1. Parity adds 1 extra bit to a data block so the total number of 1s is always Even (even parity) or Odd (odd parity); any single-bit flip breaks that count and gets caught.\n2. ASCII codes for 'Delta' are D=68 (0x44), e=101 (0x65), l=108 (0x6C), t=116 (0x74), a=97 (0x61) — notice uppercase 'D' starts at 65 (A=65) while lowercase starts at 97 (a=97)!\n3. Standard 8-bit ASCII bit string for 'Delta': 01000100 01100101 01101100 01110100 01100001."
memoryHook: "In the Egg-Carton Check, the farmer adds one extra coin if the eggs are odd so every box always leaves with an EVEN count—and for 'Delta', anchor A=65 (so D=68) and a=97 (so e=101, l=108, t=116, a=97)!"
version: 1
tags:
  - parity-bit
  - error-detection
  - ascii
  - data-communication
  - bangladesh-bank
  - bibm
  - written
---

## Problem Statement

1. Explain the **parity method** for error detection.
2. Write down the **bit strings of `"Delta"`** using **ASCII**.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- The Even-Count Delivery Seal:** Imagine Rahim mails small boxes of marbles across a bumpy road, and occasionally one marble either pops out or gets accidentally dropped in during transit. Before sealing every box, Rahim and his friend agree on one dead-simple rule: **every sealed box MUST leave with an EVEN number of black marbles.**
- If Rahim's message has `3` black marbles (odd), he tosses in `1` extra "helper" black marble so the box has `4` (even).
- If his message already has `2` black marbles (even), he tosses in a white marble (`0`) so the count stays `2` (even).

When the box arrives, his friend simply counts the black marbles:
- Count is **even** (`2, 4, 6...`) -> looks fine!
- Count is **odd** (`1, 3, 5...`) -> alarm bell! A marble definitely flipped on the bumpy road!
- **The One Catch:** What if **two** marbles flip during the same bumpy ride? An even number plus or minus `2` is STILL even—so his friend won't notice! That's why this simple check catches every single-bit error (and any *odd* number of flips), yet misses *even* numbers of flips and cannot tell *which* marble flipped to fix it.

**Scene 2 -- Turning the Word `"Delta"` Into Secret Numbers:** Computers don't understand English letters—they assign every letter a fixed ID number from an international alphabet chart:
- Capital letters start at `A = 65` (`A=65, B=66, C=67, D=68`).
- Small letters start at `a = 97` (`a=97, ..., e=101, ..., l=108, ..., t=116`).
Converting each of those five ID numbers (`68, 101, 108, 116, 97`) into binary (`1`s and `0`s) gives the exact bit string for `"Delta"`!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Extra marble added to force an even count | **Even Parity Bit** (`P = d_1 XOR d_2 XOR ... XOR d_k`). |
| Alternative rule forcing an odd count | **Odd Parity Bit** (makes total number of `1`s odd). |
| Friend counting black marbles upon arrival | **Parity Checker** at the receiver (computes XOR of all received bits). |
| Two marbles flipping silently undetected | **2-Bit (Even-Bit) Error Limitation** — simple parity detects only an **odd** number of bit errors (`1, 3, 5...`) and cannot correct errors. |
| International alphabet ID chart (`A=65, a=97`) | **ASCII (American Standard Code for Information Interchange)** — 7-bit standard code usually padded to 8 bits (1 byte) with a leading `0` or a parity bit. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Part 1: Parity Method for Error Detection

In the **Single-Bit Parity Check** method, the sender appends `1` redundant **parity bit ($P$)** to every $k$-bit data block (e.g., a 7-bit ASCII character becomes an 8-bit frame):

1. **Even Parity:** Choose $P \in \{0, 1\}$ so the total count of `1`s in the $(k+1)$-bit codeword is **even**.
   - Example: Data `1011` has three `1`s (odd) -> set $P = 1$ -> transmit **`10111`** (four `1`s, even).
   - Receiver receives `10111` -> counts four `1`s (even) -> accepts data.
   - If bit 3 flips in transit (`10011`) -> receiver counts three `1`s (odd) -> **error detected!**
2. **Odd Parity:** Choose $P \in \{0, 1\}$ so the total count of `1`s in the $(k+1)$-bit codeword is **odd**.
   - Example: Data `1011` already has three `1`s (odd) -> set $P = 0$ -> transmit **`10110`** (three `1`s, odd).

### Part 2: Exact ASCII Bit Strings for `"Delta"`

Remember the two anchor codes: **`'A' = 65`** and **`'a' = 97`**:
- `'D'` is the 4th uppercase letter: $65 + 3 = \mathbf{68}$ (`0x44`)
- `'e'` is the 5th lowercase letter: $97 + 4 = \mathbf{101}$ (`0x65`)
- `'l'` is the 12th lowercase letter: $97 + 11 = \mathbf{108}$ (`0x6C`)
- `'t'` is the 20th lowercase letter: $97 + 19 = \mathbf{116}$ (`0x74`)
- `'a'` is the 1st lowercase letter: $97 + 0 = \mathbf{97}$ (`0x61`)

| Character | Decimal | Hex | 7-Bit ASCII | Standard 8-Bit ASCII (MSB = `0`) | Count of `1`s | 8-Bit With Even Parity (MSB = $P$) |
|---|---|---|---|---|---|---|
| **`D`** | `68` | `44` | `1000100` | `01000100` | 2 (even) | `01000100` ($P=0$) |
| **`e`** | `101` | `65` | `1100101` | `01100101` | 4 (even) | `01100101` ($P=0$) |
| **`l`** | `108` | `6C` | `1101100` | `01101100` | 4 (even) | `01101100` ($P=0$) |
| **`t`** | `116` | `74` | `1110100` | `01110100` | 4 (even) | `01110100` ($P=0$) |
| **`a`** | `97` | `61` | `1100001` | `01100001` | 3 (odd) | `11100001` ($P=1$) |

**Complete 8-Bit Standard ASCII Bit String for `"Delta"`:**
```text
01000100 01100101 01101100 01110100 01100001
```
*(Or concatenated: `0100010001100101011011000111010001100001`, 40 bits total.)*

**Verification of Every Binary Conversion:**
- `01000100` $= 64 + 4 = 68$ (`D`)
- `01100101` $= 64 + 32 + 4 + 1 = 101$ (`e`)
- `01101100` $= 64 + 32 + 8 + 4 = 108$ (`l`)
- `01110100` $= 64 + 32 + 16 + 4 = 116$ (`t`)
- `01100001` $= 64 + 32 + 1 = 97$ (`a`)

### Why This Works & Why Not

- **Why single-bit parity is still used in RAM and serial links:** It adds minimal overhead (just `1` bit per byte/word) and requires only a tiny chain of fast XOR gates in hardware.
- **Why single-bit parity fails on burst errors (2, 4, 6 bits flipped):** Flipping any **even** number of bits leaves the parity unchanged, so the error slips straight past the receiver undetected! That is why Ethernet, Wi-Fi, and TCP/IP use **CRC (Cyclic Redundancy Check)** or **Checksums**, and ECC RAM uses **Hamming Codes** (which detect 2-bit errors and *correct* 1-bit errors).
- **Why `'D'` and `'d'` differ by exactly `32` (`2^5`):** ASCII was deliberately designed so flipping just **bit 5** (`32`) switches between uppercase (`68 = 01000100`) and lowercase (`100 = 01100100`)!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Define **Parity Method** cleanly (both **Even Parity** and **Odd Parity**), give a quick 4-bit example (`1011 -> 10111`), and note its exact capability (detects any *odd* number of bit errors, misses *even* numbers of errors, cannot correct).
2. Write the clean 5-row ASCII conversion table for `D, e, l, t, a` showing **Decimal** (`68, 101, 108, 116, 97`), **Hex** (`44, 65, 6C, 74, 61`), and **8-bit Binary** (`01000100 01100101 01101100 01110100 01100001`).
3. Bonus polish: include one extra column showing the **Even-Parity 8-bit bytes** (`a` gets leading parity bit `1` -> `11100001`) to tie both parts of the question together!

### High-Yield Exam Traps
1. **Mixing Decimal and Hex Values:** Never write `'D' = 68` (decimal) alongside `'e' = 65` (hex)! In decimal they are `68, 101, 108, 116, 97`; in hex they are `44, 65, 6C, 74, 61`.
2. **Case Sensitivity Trap (`'D'` vs `'d'`):** `"Delta"` starts with **capital `'D'` (`68`)**, NOT lowercase `'d'` (`100`)!
3. **Claiming Parity Detects All Errors:** Parity ONLY detects an **odd** number of flipped bits (1, 3, 5...); any even number of flipped bits (2, 4...) goes undetected!
