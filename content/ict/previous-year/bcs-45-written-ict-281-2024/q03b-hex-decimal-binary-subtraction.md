---
id: bcs45-ict281-q03b
title: Hex-to-Decimal Conversion (39.B8)16 & Binary Subtraction (1100101001 - 1100110110)
track: ict
trackLabel: ICT & Computer
subject: digital-logic
subjectLabel: Digital Logic Design
topic: Number Systems & Binary Arithmetic
itemType: written
category: previous-year
examSlug: bcs-45-written-ict-281-2024
examInstitute: 45th BCS (BPSC)
examPost: Written Technical Cadre (ICT-281)
examYear: 2024
examDate: "2024-01-31"
examAuthority: BPSC
questionOrder: 4
hasErrata: false
inMistakeVault: true
quickSummary: "1. Expand (39.B8)_16 by powers of 16: 3*16 + 9*1 + 11/16 + 8/256 = 48 + 9 + 0.6875 + 0.03125 = 57.71875 in decimal.\n2. In 1100101001_2 (809) - 1100110110_2 (822), the second number is larger, so compute -(B - A) = -0000001101_2 = -(1101)_2 = -13.\n3. Verified by 10-bit 2's complement: A + (-B) = 1100101001 + 0011001010 = 1111110011 (no carry-out -> negative, magnitude 0000001101 = 13 -> -13)."
memoryHook: "Saffron crates come in 16s (3*16 + 9 + 11/16 + 8/256 = 57.71875), and when a wholesale bill of 822 beads outweighs your 809-bead drawer, flip to find the 13-coin debt (-1101)!"
version: 2
tags:
  - digital-logic
  - number-systems
  - hexadecimal
  - binary-subtraction
  - twos-complement
  - bcs-45
  - bpsc
  - written
---

## Problem Statement

1. Convert $(39.\text{B8})_{16}$ into **decimal**.
2. Find the difference: $(1100101001)_2 - (1100110110)_2$.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 — The Sixteen-Bundle Saffron Scales:** At an old harbor bazaar, saffron is weighed in **sixteen-based bundles** instead of tens: a big crate holds **16** packets, a standard packet is **1**, a small spoon holds **one-sixteenth**, and a tiny pinch holds **one two-hundred-fifty-sixth**. Since single digits stop at `9`, merchants mark ten through fifteen as `A` through `F` (`A = 10`, `B = 11`, and so on). When an invoice reads **`39.B8`**, the merchant tallies **3 crates** (`48`), **9 packets** (`9`), **11 spoons** (`0.6875`), and **8 pinches** (`0.03125`), arriving cleanly at **`57.71875`** everyday packets.

**Scene 2 — The Doubling-Bead Cash Ledger:** Next, the merchant compares two ten-column bead strips where each column doubles in value right-to-left (`1, 2, 4, ... , 512`). His cash drawer holds **`809` coins**, while a wholesaler's bill demands **`822` coins**. Scanning from the heaviest leftmost column, the first five columns match until the bill shows a bead where the cash drawer is empty — proving immediately that the **bill exceeds his cash**.

**Scene 3 — Why Blind Borrowing Fails & Two Safe Fixes:** If a clerk blindly subtracts the bigger bill directly from the smaller drawer column by column, he runs out of beads at the far left with an unpayable borrow! Instead, two clean paths work: either **flip and sign** (compute `822 - 809 = 13` coins, written as bead pattern `1101`, and attach a **minus sign** for debt), or use a **fixed 10-slot rollover odometer** that turns subtraction into adding the rollover distance — when no final top rollover clicks, it automatically flags a negative shortfall whose distance below zero confirms the exact same `13`-coin debt!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Sixteen-based trays (`16`, `1`, `1/16`, `1/256`) & letters `A–F` | **Hexadecimal (Base-16) Positional Weights** ($16^1, 16^0, 16^{-1}, 16^{-2}$) with symbols `0–9` and `A=10..F=15`. |
| Summing crates, packets, spoons, and pinches | **Positional Expansion to Decimal (Base-10)** — multiplying each hex digit by $16^k$. |
| Ten-column doubling bead strip (`1, 2, 4, ..., 512`) | **10-Bit Binary Representation** where bit $k$ carries weight $2^k$. |
| Comparing leftmost columns to spot `bill > cash` | **MSB-to-LSB Magnitude Comparison** — discovers $A < B$ before borrowing runs off the left end. |
| Flipping to find `(bill - cash)` with a minus sign | **Direct Magnitude Subtraction**: $A - B = -(B - A)$ when $A < B$. |
| Mechanical rollover wheel turning subtraction into addition | **2's Complement Subtraction** ($A + (\text{2's comp of } B)$) — absence of end-around carry-out signals a negative result. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Part 1: Converting $(39.\text{B8})_{16}$ to Decimal

In hexadecimal (base 16), $\text{A} = 10,\; \text{B} = 11,\; \text{C} = 12,\; \text{D} = 13,\; \text{E} = 14,\; \text{F} = 15$.

Expand $(39.\text{B8})_{16}$ by positional weights ($16^1, 16^0, 16^{-1}, 16^{-2}$):

$$(39.\text{B8})_{16} = (3 \times 16^1) + (9 \times 16^0) + (11 \times 16^{-1}) + (8 \times 16^{-2})$$

Evaluate each positional term explicitly:

| Hex Digit | Decimal Value | Position Weight | Term Value |
|---|---|---|---|
| `3` | $3$ | $16^{1} = 16$ | $3 \times 16 = 48$ |
| `9` | $9$ | $16^{0} = 1$ | $9 \times 1 = 9$ |
| `B` | $11$ | $16^{-1} = \dfrac{1}{16} = 0.0625$ | $\dfrac{11}{16} = 0.6875$ |
| `8` | $8$ | $16^{-2} = \dfrac{1}{256} = 0.00390625$ | $\dfrac{8}{256} = \dfrac{1}{32} = 0.03125$ |

Add the integer and fractional sums:
- Integer part: $48 + 9 = 57$
- Fractional part: $0.6875 + 0.03125 = 0.71875$

$$(39.\text{B8})_{16} = \mathbf{57.71875_{10}}$$

### Part 2: Binary Subtraction $(1100101001)_2 - (1100110110)_2$

Let:
- $A = (1100101001)_2$ (10-bit minuend)
- $B = (1100110110)_2$ (10-bit subtrahend)

#### Step 1: Compare Magnitudes (MSB to LSB)
- Bits 9 down to 5 are identical (`11001`).
- At bit 4 ($2^4 = 16$), $A$ has `0` while $B$ has `1`.
- Hence **$A < B$**, so the difference $A - B$ is strictly **negative**.

#### Method A: Direct Magnitude Subtraction via $A - B = -(B - A)$

Subtract $A$ from $B$ right-to-left (LSB to MSB):

```text
  Bit Index :  9 8 7 6 5 4 3 2 1 0
  B (822)   :  1 1 0 0 1 1 0 1 1 0
- A (809)   :  1 1 0 0 1 0 1 0 0 1
-----------------------------------
  B - A     :  0 0 0 0 0 0 1 1 0 1   (= 13)
```

Column-by-column borrow trace:
- **Bit 0:** `0 - 1` $\to$ borrow `1` from Bit 1 (Bit 1 drops `1` $\to$ `0`); `2 - 1 = 1`
- **Bit 1:** `0 - 0 = 0`
- **Bit 2:** `1 - 0 = 1`
- **Bit 3:** `0 - 1` $\to$ borrow `1` from Bit 4 (Bit 4 drops `1` $\to$ `0`); `2 - 1 = 1`
- **Bit 4:** `0 - 0 = 0`
- **Bits 5–9:** `11001 - 11001 = 00000`

Since $A < B$, attach the negative sign:

$$(1100101001)_2 - (1100110110)_2 = \mathbf{-(0000001101)_2 = -(1101)_2 = -13_{10}}$$

#### Method B: 10-Bit 2's Complement Verification

To compute $A - B$ using 10-bit 2's complement arithmetic:

1. **1's complement of $B$ (`1100110110`):** invert every bit $\to$ `0011001001`
2. **2's complement of $B$:** add `1` $\to$ `0011001010`
3. **Add $A + (\text{2's comp of } B)$:**
   ```text
     Carry :  0 0 0 0 0 1 0 0 0 0
     A     :  1 1 0 0 1 0 1 0 0 1
   + (-B)  :  0 0 1 1 0 0 1 0 1 0
   ------------------------------
     Sum   :  1 1 1 1 1 1 0 0 1 1   (Carry-out = 0 -> NEGATIVE result!)
   ```
4. **Recover exact magnitude** (since carry-out is `0`, take 2's complement of `1111110011`):
   - 1's complement of `1111110011` = `0000001100`
   - Add `1` = `0000001101` $= 8 + 4 + 1 = 13$
   - Attach negative sign $\implies \mathbf{-(1101)_2 = -13_{10}}$.

#### Independent Decimal Cross-Check
- $A = (1100101001)_2 = 512 + 256 + 32 + 8 + 1 = \mathbf{809}$
- $B = (1100110110)_2 = 512 + 256 + 32 + 16 + 4 + 2 = \mathbf{822}$
- $A - B = 809 - 822 = \mathbf{-13}$ (Exact match!)

### Why This Works & Why Not

- **Why fractional hex conversion terminates cleanly here:** Because $16 = 2^4$, any finite hexadecimal fraction has a denominator that is a power of 2 ($16, 256, 4096, \dots$), and every fraction $k / 2^m$ terminates exactly in base 10! Specifically, $1/16 = 0.0625$ and $1/256 = 0.00390625$, making decimal arithmetic exact with zero rounding error.
- **Why 2's complement needs no separate subtractor hardware:** In $n$-bit modulo-$2^n$ arithmetic, subtracting $B$ is congruent to adding $(2^n - B)$:
  $$A + (2^n - B) = 2^n + (A - B)$$
  If $A \ge B$, the sum reaches or exceeds $2^n$, producing a **carry-out of `1`** (which is discarded, leaving positive $A - B$). If $A < B$, the sum stays strictly below $2^n$ (**carry-out = `0`**), leaving $2^n - (B - A)$ — the exact 2's complement encoding of $-(B - A)$.
- **Why naive column-by-column borrowing on $A - B$ when $A < B$ fails:** When $A < B$, bit 9 eventually requests a borrow from non-existent bit 10; forgetting that unhandled borrow yields the raw 2's complement bits `1111110011` (`1011` in unsigned decimal) instead of `-13`!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Writing Checklist
1. **Part 1 (Hex $\to$ Decimal):** Write the full positional expansion $(3 \times 16^1) + (9 \times 16^0) + (11 \times 16^{-1}) + (8 \times 16^{-2})$, show every term clearly (`48 + 9 + 0.6875 + 0.03125`), and box **`57.71875`**.
2. **Part 2 (Binary Subtraction):** Explicitly note $A < B$ first, show **both** Method A (direct `-(B - A)` with borrows) **and** Method B (10-bit 2's complement), and confirm with the decimal check `809 - 822 = -13`.
3. **Box the final binary answer cleanly:** State **`-(1101)_2`** (or `-0000001101_2`), and optionally note its 10-bit 2's complement form `1111110011_2`.

### High-Yield Exam Traps
- **Trap 1 — Hex Letter & Fraction Slips:** Remember `B = 11` (not 12!) and $16^{-2} = 1/256$ (so $8/256 = 1/32 = 0.03125$, not $8/32$). Always double-check `B = 11` and `9 * 16^0 = 9`.
- **Trap 2 — Missing That $A < B$:** Both binary numbers start with `11001`, making them look deceptively close; students who start borrowing right-to-left without checking size first often panic at the leftmost column.
- **Trap 3 — Stopping One Step Early in 2's Complement:** Writing `1111110011` as the final answer without stating *"no carry-out $\implies$ negative $\implies$ take 2's complement to get `-(1101)_2 = -13`"* leaves the human-readable magnitude unfinished.
