---
id: bpdb-2024-q7
title: Decimal Conversions -- (423)_10 to Octal and (3000)_10 to Hexadecimal
track: ict
trackLabel: ICT & Computer
subject: digital-logic
subjectLabel: Digital Logic Design
topic: Number System Conversions
itemType: written
category: previous-year
examSlug: bpdb-ae-cse-2024
examInstitute: BPDB
examPost: Assistant Engineer (CSE)
examYear: 2024
examDate: "2024-05-10"
examAuthority: BUET
questionOrder: 7
hasErrata: false
inMistakeVault: false
quickSummary: "1. Repeatedly divide the decimal integer by the target base (8 for Octal, 16 for Hex) until the quotient hits 0, then read remainders BOTTOM-UP (MSB to LSB).\n2. (423)_10 = (647)_8 (verify: 6*64 + 4*8 + 7 = 384 + 32 + 7 = 423).\n3. (3000)_10 = (BB8)_16 using 11 = B (verify: 11*256 + 11*16 + 8 = 2816 + 176 + 8 = 3000)."
memoryHook: "Pack coins into trays of 8 and beads into pouches of 16 (stamping 11 as B), then read the shipping invoice BOTTOM-UP from biggest crates down to loose pieces—never top-down!"
version: 2
tags:
  - number-systems
  - decimal-to-octal
  - decimal-to-hex
  - digital-logic
  - bpdb
  - buet
  - written
---

## Problem Statement

Convert the following decimal numbers:
- **(i)** $(423)_{10}$ to **Octal** (base 8)
- **(ii)** $(3000)_{10}$ to **Hexadecimal** (base 16)

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Packing `423` Gold Coins in Bundles of Eight:** Picture a merchant shipping **`423` gold coins** to a northern harbor where everything packs strictly in bundles of **`8`**—eight loose coins fill a tray, and eight trays (`64` coins) fill a crate. Packing `423` coins into trays of `8` fills `52` trays with **`7` loose coins** left over. Stacking those `52` trays into crates of `8` seals `6` full crates with **`4` leftover trays**. Since `6` crates cannot fill an 8-crate pallet, packing stops with **`6` crates**.

**Scene 2 -- Why the Label Reads Bottom-Up:** Because packing peeled off loose coins *first* and built the largest crates *last*, listing the shipment from biggest container down to loose pieces means reading the leftover tally **bottom to top**: **`6` crates, `4` trays, `7` coins -> `647`**! Reading top-down (`746`) would falsely claim `7` crates (`448` coins) when she only had `423`!

**Scene 3 -- Packing `3,000` Glass Beads in Bundles of Sixteen:** Next, she ships **`3,000` beads** to a southern port packing strictly in bundles of **`16`** (`16` beads per pouch, `16` pouches = `256` beads per chest). Because each label slot holds one character, leftovers `10` through `15` use single-letter stamps: `A=10, B=11, C=12, D=13, E=14, F=15`. Packing `3,000` into pouches of `16` fills `187` pouches with **`8` loose beads**. Packing `187` pouches into chests of `16` fills `11` chests (`B`) with **`11` leftover pouches (`B`)**. Reading bottom-up gives **`BB8`**!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Bundle size (`8` per tray, `16` per pouch) | **Radix / Base ($r$)** — $r = 8$ for **Octal** (digits `0..7`), $r = 16$ for **Hexadecimal** (digits `0..9, A..F`). |
| Repeatedly packing into larger containers | **Repeated Integer Division Method** — divide by base $r$ until the quotient becomes `0`. |
| First leftover loose pieces (`7` coins, `8` beads) | **Least Significant Digit (LSD / LSB)** — coefficient of $r^0 = 1$, placed rightmost. |
| Final largest full containers (`6` crates, `B` chests) | **Most Significant Digit (MSD / MSB)** — coefficient of the highest power $r^k$, placed leftmost. |
| Reading leftover tally from bottom to top | **Bottom-Up Remainder Collection** — assembles digits in positional order $d_k d_{k-1} \dots d_1 d_0$. |
| Single-letter stamps (`A=10 .. F=15`) | **Hexadecimal Alphanumeric Symbols** — represent remainder values `10` through `15` in one digit position. |
| Multiplying crates, trays & coins back out | **Positional Expansion Cross-Check** — $\sum d_i \cdot r^i$ confirms zero arithmetic slips. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Mathematical Proof of Repeated Division

Any non-negative integer $N$ in base $r$ has the unique positional expansion:

$$N = d_k r^k + d_{k-1} r^{k-1} + \dots + d_1 r + d_0, \quad 0 \le d_i < r$$

Factor $r$ out of every term except $d_0$:

$$N = r\bigl(d_k r^{k-1} + \dots + d_1\bigr) + d_0$$

Therefore, dividing $N$ by $r$ yields **remainder $d_0$** (the rightmost digit) and **quotient $Q_1 = d_k r^{k-1} + \dots + d_1$**. Dividing $Q_1$ by $r$ yields **remainder $d_1$**, and repeating until the quotient hits `0` peels off digits strictly from $d_0$ (LSD) up to $d_k$ (MSD). Hence reading remainders **bottom-up** produces $d_k \dots d_1 d_0$!

---

### Part (i): Convert $(423)_{10}$ to Octal (Base 8)

| Step | Division | Quotient | Remainder | Positional Weight |
|---|---|---|---|---|
| 1 | $423 \div 8$ ($52 \times 8 = 416$) | `52` | **`7`** | $8^0 = 1$ (LSD, read last) |
| 2 | $52 \div 8$ ($6 \times 8 = 48$) | `6` | **`4`** | $8^1 = 8$ |
| 3 | $6 \div 8$ ($0 \times 8 = 0$) | `0` | **`6`** | $8^2 = 64$ (MSD, read first) |

```text
  8 | 423
    +-----
  8 |  52  --- rem 7  (LSD)   ^
    +-----                    |
  8 |   6  --- rem 4          | Read Bottom-Up -> (647)_8
    +-----                    |
        0  --- rem 6  (MSD)   |
```

**Result:**

$$(423)_{10} = \mathbf{(647)_8}$$

**Reverse Verification:**

$$6 \times 8^2 + 4 \times 8^1 + 7 \times 8^0 = 6 \times 64 + 4 \times 8 + 7 = 384 + 32 + 7 = 423 \quad \checkmark$$

---

### Part (ii): Convert $(3000)_{10}$ to Hexadecimal (Base 16)

Hexadecimal digit map: `10=A, 11=B, 12=C, 13=D, 14=E, 15=F`.

| Step | Division | Quotient | Remainder (Dec) | Hex Digit | Positional Weight |
|---|---|---|---|---|---|
| 1 | $3000 \div 16$ ($187 \times 16 = 2992$) | `187` | `8` | **`8`** | $16^0 = 1$ (LSD, read last) |
| 2 | $187 \div 16$ ($11 \times 16 = 176$) | `11` | `11` | **`B`** | $16^1 = 16$ |
| 3 | $11 \div 16$ ($0 \times 16 = 0$) | `0` | `11` | **`B`** | $16^2 = 256$ (MSD, read first) |

```text
  16 | 3000
     +------
  16 |  187  --- rem  8  ->  8  (LSD)   ^
     +------                            |
  16 |   11  --- rem 11  ->  B          | Read Bottom-Up -> (BB8)_16
     +------                            |
          0  --- rem 11  ->  B  (MSD)   |
```

**Result:**

$$(3000)_{10} = \mathbf{(\text{BB8})_{16}}$$

**Reverse Verification:**

$$11 \times 16^2 + 11 \times 16^1 + 8 \times 16^0 = 11 \times 256 + 11 \times 16 + 8 = 2816 + 176 + 8 = 3000 \quad \checkmark$$

### Why This Works & Why Not

- **Why integer parts use repeated division (bottom-up) while fractional parts use repeated multiplication (top-down):** Dividing extracts powers $r^0, r^1, r^2, \dots$ from smallest to largest (bottom-up). Conversely, for a fraction $0.f = d_{-1} r^{-1} + d_{-2} r^{-2} + \dots$, multiplying by $r$ pops out the **most significant** fractional digit $d_{-1}$ first as the integer carry, so fractional carries MUST be read **top-down**!
- **Why Octal and Hex are beloved in computer architecture:** Because $8 = 2^3$ and $16 = 2^4$, each Octal digit represents cleanly **3 bits** and each Hex digit represents cleanly **4 bits (1 nibble)**—for example, `(647)_8 = (110 100 111)_2` and `(BB8)_16 = (1011 1011 1000)_2`—giving humans compact, error-resistant shorthand for long binary words!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Draw both division ladders cleanly with remainders aligned on the right and an explicit upward arrow labeled **`MSD -> LSD`**.
2. Explicitly write the hex mapping `11 -> B` next to the remainders so no ambiguity exists.
3. Always spend 5 seconds writing the reverse positional cross-check (`6*64 + 4*8 + 7 = 423` and `11*256 + 11*16 + 8 = 3000`)—it guarantees 100% accuracy under exam pressure!

### High-Yield Exam Traps
1. **Top-Down Reading Slip:** Reading remainders top-to-bottom flips the answers to `746` and `8BB` (completely reversed!). Integer remainders ALWAYS read **bottom-to-top**.
2. **Hex Letter Off-by-One Slip:** Under stress, students frequently write `C` for `11` or `B` for `12`! Anchor quickly: **`A = 10`**, so `11` is immediately **`B`** (`15 = F`).
3. **Mental Anchor Speed Check for `(3000)_10`:** Notice `12 * 256 = 3072 = (C00)_16`. Subtract `72 = 4*16 + 8 = (48)_16` from `C00`: `C00 - 48 = BB8_16`—an instant second confirmation!
