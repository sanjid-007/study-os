---
id: ntrca18-at-2024-q5
title: 2's Complement Method -- Subtract (+11)_10 From (-15)_10 Using 2's Complement
track: ict
trackLabel: ICT & Computer
subject: digital-logic
subjectLabel: Digital Logic Design
topic: Signed Binary Arithmetic (2's Complement)
itemType: written
category: previous-year
examSlug: ntrca-18-asst-teacher-ict-2024
examInstitute: 18th NTRCA
examPost: Assistant Teacher (ICT)
examYear: 2024
examDate: "2024-07-12"
questionOrder: 5
hasErrata: false
inMistakeVault: true
quickSummary: "1. The 2's Complement method represents signed integers in binary (1's complement + 1 for negatives) so computers can perform subtraction using the exact same hardware adder circuit: A - B = A + (-B).\n2. Subtracting (+11)_10 from (-15)_10 means (-15) - (+11) = (-15) + (-11) = (-26)_10. In 8-bit 2's complement: (-15) = 11110001 and (-11) = 11110101.\n3. Adding 11110001 + 11110101 gives (1) 11100110; discarding the carry-out 1 leaves 11100110 (MSB = 1 -> negative; its 2's complement is 00011010 = 26), confirming the exact answer (-26)_10."
memoryHook: "Like a car odometer spinning backward below 0000: 1 step below zero is 9999! In 8-bit binary, -15 is 11110001 and -11 is 11110101 -- just add them on the same dial and ignore the wrap-around tick!"
version: 1
tags:
  - twos-complement
  - binary-subtraction
  - signed-binary
  - digital-logic
  - ntrca
  - written
---

## Problem Statement

What is the **2's Complement method**? Using the **8-bit 2's complement method**, subtract **$(+11)_{10}$ from $(-15)_{10}$**.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: A Mechanical Car Odometer That Only Knows How to Roll Forward.**
Imagine an old 4-digit car mileage counter (`0000` to `9999`) whose gears can ONLY add forward — it has no reverse gear! Suppose you want to represent **negative 15 kilometers** (`-15`) and subtract **11 more kilometers** (`-11`) using only forward addition.

**Scene 2: Spinning Below Zero.**
Look at what happens on a circular 4-digit dial if you roll `1` step backward from `0000`: you land on `9999`!
- So `9999` behaves just like **`-1`** (because `9999 + 1 = (1)0000`, and ignoring the dropped extra `1` on the left leaves `0000`!).
- Roll 15 steps back from `0000`, and you sit at **`9985`** (that represents **`-15`**).
- Roll 11 steps back from `0000`, and you sit at **`9989`** (that represents **`-11`**).
- Now ADD those two dial positions together using plain forward addition:
  `9985 + 9989 = (1) 9974`.
- Throw away the extra `1` that spilled off the 4-digit dial, and you read **`9974`**, which is **26 steps below `10000`** -> exactly **`-26`**!

**Scene 3: Computers Use That Exact Trick in Binary!**
Instead of building one heavy circuit for adding and a second separate circuit for subtracting, computer engineers build **only an Adder** and represent negative numbers on an 8-bit binary "odometer" (**2's Complement**). Every subtraction $A - B$ simply flips $B$ into its 2's complement $(-B)$ and adds!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact Digital Logic Term & What It Does |
|---|---|
| Spinning a fixed-width dial backward below zero | **2's Complement Representation ($2^n - |x|$):** Represents negative integers cleanly in fixed-width $n$-bit binary (range $-2^{n-1}$ to $+2^{n-1}-1$) |
| Flipping every digit and adding `1` to find the negative code | **2's Complement Formula:** $\text{2's Comp}(x) = (\text{1's Comp of } x) + 1$ |
| Turning subtraction into plain forward addition | **Additive Subtraction Identity:** $A - B = A + (\text{2's Complement of } B)$ |
| Looking at the leftmost digit to tell negative vs. positive | **Sign Bit (MSB):** `0` means positive/zero; `1` means negative |
| Dropping the extra digit that spills past the 8-bit dial | **Carry-Out Discard Rule:** In 2's complement addition, an extra carry past bit 7 is discarded (not added back like in 1's complement!) |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Part 1: What Is the 2's Complement Method?

The **2's Complement method** is the universal system computers use to represent signed integers (positive, zero, and negative) and perform subtraction via addition.
- **How to compute the 2's complement of an $n$-bit binary number:**
  1. Take the **1's complement** (invert every bit: `0 -> 1`, `1 -> 0`).
  2. Add **`1`** to the least significant bit (LSB).
- **8-bit Signed Range:** $-128$ (`10000000`) to $+127$ (`01111111`), with **only ONE unique zero** (`00000000`).

---

### Part 2: Step-by-Step Subtraction of $(+11)_{10}$ From $(-15)_{10}$

Carefully read the order of subtraction ("subtract $+11$ **from** $-15$"):

$$(-15)_{10} - (+11)_{10} = (-15)_{10} + (-11)_{10}$$

We use **8-bit registers** (the standard exam width; easily fits $-26 \in [-128, +127]$).

#### Step 1: Represent $(-15)_{10}$ in 8-bit 2's Complement
- Magnitude $(+15)_{10}$ in 8-bit binary: `0000 1111`
- 1's Complement (flip every bit): `1111 0000`
- Add `1` -> **2's Complement of `15` (`-15`)**:
  ```text
    1111 0000
  +         1
  -----------
    1111 0001   = (-15)_10
  ```

#### Step 2: Represent $(-11)_{10}$ (Negation of $+11$) in 8-bit 2's Complement
- Magnitude $(+11)_{10}$ in 8-bit binary: `0000 1011`
- 1's Complement (flip every bit): `1111 0100`
- Add `1` -> **2's Complement of `11` (`-11`)**:
  ```text
    1111 0100
  +         1
  -----------
    1111 0101   = (-11)_10
  ```

#### Step 3: Add $(-15)_{10} + (-11)_{10}$ in Binary

```text
  Carry :   1 1 1 1   0 1 0 1
  (-15) :     1 1 1 1   0 0 0 1
+ (-11) :     1 1 1 1   0 1 0 1
  -----------------------------
  Sum   : (1) 1 1 1 0   0 1 1 0
           ^  ^
           |  +-- Sign Bit (MSB) = 1 -> Negative number!
           +----- Final Carry-Out = 1 -> DISCARD in 8-bit 2's complement!
```

Remaining 8-bit result = **`11100110`**$_2$.

#### Step 4: Verify Overflow & Decode Final Answer
- **Overflow Check:** Carry *into* MSB (bit 7) $= 1$, Carry *out of* MSB $= 1$. Since $C_{\text{in}} \oplus C_{\text{out}} = 1 \oplus 1 = 0$, **no signed overflow occurred!**
- **Decode `11100110`:** Because the sign bit (MSB) is **`1`**, the result is **negative**. To read its decimal magnitude, take the 2's complement of `11100110`:
  - 1's Complement of `1110 0110` = `0001 1001`
  - Add `1`: `0001 1001 + 1` = `0001 1010`
  - Convert `0001 1010` to decimal: $16 + 8 + 2 = 26$.
- Therefore:

$$(11100110)_2 \text{ (in 8-bit 2's complement)} = \mathbf{(-26)_{10}}$$

Check by ordinary decimal math: $(-15) - (+11) = -26$. **100% Verified!**

### Why This Works & Why Not

- **Why 2's Complement beats Sign-Magnitude and 1's Complement:**
  1. **Single representation of Zero:** Sign-Magnitude (`00000000` and `10000000`) and 1's Complement (`00000000` and `11111111`) waste two codes on `+0` and `-0`. 2's Complement has only ONE zero (`00000000`) and gains an extra negative value (`-128`).
  2. **No End-Around Carry:** In 1's complement subtraction, a carry-out `1` must be looped back and added to the LSB, slowing down the hardware. In 2's complement, any carry-out past the fixed bit width is simply **discarded**!
- **Why you MUST NOT use 5-bit registers for this problem:** A 5-bit signed 2's complement register only holds $[-16, +15]$. Since $-26 < -16$, a 5-bit register would overflow! Always use at least **8 bits** ($[-128, +127]$) in exams so there is plenty of headroom.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Checklist (2 + 8 = 10 Marks)
1. **Part 1 (2 Marks):** Define the **2's complement method** clearly (1's complement + 1; turns subtraction into addition using one adder circuit; single zero).
2. **Part 2 (8 Marks):**
   - Explicitly write the mathematical expression: $(-15) - (+11) = (-15) + (-11)$.
   - Show the 8-bit binary, 1's complement, and 2's complement for **both** `-15` (`11110001`) and `-11` (`11110101`).
   - Show the column-aligned 8-bit binary addition, explicitly marking the **discarded carry-out `1`** and the **MSB sign bit `1`**.
   - Take the 2's complement of `11100110` to show its magnitude is `00011010` ($26$), concluding **`(-26)_10`**.

### High-Yield Exam Traps
1. **Reversing the Subtraction Order:** "Subtract $(+11)$ from $(-15)$" is **$(-15) - (+11) = -26$**, NOT $(+11) - (-15) = +26$! Read the words *"from"* carefully!
2. **Adding the Carry-Out Back to the LSB:** That "end-around carry" rule belongs ONLY to **1's complement**, NEVER 2's complement! In 2's complement, **discard** the carry-out bit.
3. **Forgetting to Convert the Negative Answer Back to Readable Magnitude:** Leaving `11100110` without noting MSB = `1` (negative) and showing its 2's complement (`00011010 = 26 -> -26`) loses verification marks!
