---
id: cb-ap-2023-q4
title: CRC Error Detection Calculation (Data 11100, Divisor 1001)
track: ict
trackLabel: ICT & Computer
subject: computer-networks
subjectLabel: Computer Networks
topic: Error Detection & CRC
itemType: written
category: previous-year
difficulty: medium
examSlug: combined-bank-ap-2023
examInstitute: Combined Bank
examPost: Assistant Programmer
examYear: 2023
examDate: "2023-06-09"
examAuthority: BIBM
questionOrder: 4
version: 1
hasErrata: false
inMistakeVault: true
quickSummary: "1. Divisor 1001 has 4 bits, so append r = 4 - 1 = 3 zeros to data 11100, forming augmented dividend 11100000.\n2. Perform modulo-2 (XOR) division of 11100000 by 1001: every step gives 1110 XOR 1001 = 0111, ending with 3-bit CRC remainder 111.\n3. Append CRC to original data -> Transmitted Codeword = 11100111; dividing 11100111 by 1001 at the receiver yields remainder 000 (error-free)."
memoryHook: "Append (divisor bits - 1) zeros, divide with XOR (same = 0, different = 1, never borrow!), glue the 3-bit remainder 111 onto 11100 -> 11100111 divides cleanly to 000!"
tags:
  - crc
  - error-detection
  - modulo-2-division
  - data-link-layer
  - computer-networks
  - combined-bank
  - bibm
  - written
---

## Problem Statement

Cyclic Redundancy Check (**CRC**) is a redundancy error-detection technique used to detect transmission errors. Suppose the original dataword is `11100` and the divisor (generator) is `1001`. Compute the **CRC remainder**, form the **transmitted codeword**, and verify error-free reception at the receiver.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Tamper-Proof Invoice Numbers:** Imagine a bank branch in Dhaka sends cash-transfer numbers by phone to a branch in Sylhet. Static on the phone line might accidentally flip one digit! To catch any mistake immediately, the two branch managers agree on a secret rule: *"Every final number we read over the phone must be perfectly divisible by `9`."*

**Scene 2 -- Stamping the Check Digit at the Sender:** Suppose Dhaka wants to send the real transfer code `11100`. Before reading it aloud, Dhaka leaves a small blank space at the end, divides the stretched number by the agreed secret divisor, and looks at the **leftover remainder**. Instead of throwing the remainder away, Dhaka writes that leftover directly into the blank space at the end! Why? Because in this special no-carry arithmetic, gluing the leftover onto the end makes the entire message **perfectly divisible** by the agreed divisor—with zero leftover!

**Scene 3 -- Instant Verification at the Receiver:** When Sylhet receives the full number, Sylhet divides it by the exact same secret divisor.
- If the leftover is **all zeros**, the line stayed clean—Sylhet chops off the extra check digits and accepts `11100`!
- If even a tiny burst of static flips a digit during the call, the division produces a **non-zero leftover**, immediately flashing an alarm: *"Corrupted message! Please resend!"*

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Original transfer code (`11100`) | **Dataword** ($D$, $k = 5$ bits). |
| Agreed secret divisor (`1001`) | **Generator / Divisor** ($G$, $n - k + 1 = 4$ bits, polynomial $x^3 + 1$). |
| Blank spaces added at the end (`000`) | **$r = \text{len}(G) - 1 = 3$ appended zero bits** creating the augmented dividend `11100000`. |
| Special no-carry, no-borrow division | **Modulo-2 Binary Division** using bitwise **XOR** (`0 XOR 0 = 0`, `1 XOR 1 = 0`, `1 XOR 0 = 1`). |
| Leftover stamped onto the end (`111`) | **CRC Remainder (Check Bits / FCS)** — always exactly $r = 3$ bits long. |
| Full number sent over the phone (`11100111`) | **Transmitted Codeword** ($T = \text{Dataword} \parallel \text{CRC}$). |
| Zero leftover at the receiver (`000`) | **Syndrome = `000`** — confirms no detectable transmission error occurred. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Sender Side: Computing the CRC

- **Dataword:** $D = \texttt{11100}$ ($5$ bits)
- **Divisor (Generator):** $G = \texttt{1001}$ ($4$ bits, degree $r = 4 - 1 = 3$)
- **Step 1 (Append $r = 3$ zeros):** Augmented dividend $= \texttt{11100000}$ ($8$ bits)

#### Step 2: Modulo-2 (XOR) Long Division

Rule: At each step, if the leftmost bit of the current 4-bit window is `1`, XOR with `1001` (quotient bit `1`); if it is `0`, XOR with `0000` (quotient bit `0`). Drop the leftmost `0` and bring down the next bit.

```text
          1 1 1 1 1   <-- Quotient
        +-----------------
1 0 0 1 | 1 1 1 0 0 0 0 0
          1 0 0 1         (Step 1: 1110 XOR 1001 = 0111, bring down 0)
          -------
            1 1 1 0
            1 0 0 1       (Step 2: 1110 XOR 1001 = 0111, bring down 0)
            -------
              1 1 1 0
              1 0 0 1     (Step 3: 1110 XOR 1001 = 0111, bring down 0)
              -------
                1 1 1 0
                1 0 0 1   (Step 4: 1110 XOR 1001 = 0111, bring down 0)
                -------
                  1 1 1 0
                  1 0 0 1 (Step 5: 1110 XOR 1001 = 0111, no bits left)
                  -------
                    1 1 1 <-- 3-bit CRC Remainder
```

- **CRC Remainder:** **`111`**
- **Step 3 (Form Transmitted Codeword):** Replace the `3` appended zeros with the CRC remainder:
  $$\text{Codeword} = \texttt{11100} \parallel \texttt{111} = \mathbf{\texttt{11100111}}$$

### Independent Polynomial Verification over $\text{GF}(2)$

- Dataword polynomial: $D(x) = x^4 + x^3 + x^2$
- Multiply by $x^3$: $x^3 D(x) = x^7 + x^6 + x^5$
- Generator polynomial: $G(x) = x^3 + 1 \implies x^3 \equiv 1 \pmod{G(x)}$
- Reduce each term modulo $x^3 + 1$:
  - $x^7 = (x^3)^2 \cdot x \equiv 1^2 \cdot x = x$
  - $x^6 = (x^3)^2 \equiv 1$
  - $x^5 = x^3 \cdot x^2 \equiv x^2$
- Remainder polynomial: $R(x) = x^2 + x + 1 \equiv \mathbf{\texttt{111}}$! Verified 100%!

### Receiver Side: Checking the Received Codeword `11100111`

Divide received codeword `11100111` by the exact same divisor `1001`:

```text
          1 1 1 1 1
        +-----------------
1 0 0 1 | 1 1 1 0 0 1 1 1
          1 0 0 1         (1110 XOR 1001 = 0111, bring down 0)
          -------
            1 1 1 0
            1 0 0 1       (1110 XOR 1001 = 0111, bring down 1)
            -------
              1 1 1 1
              1 0 0 1     (1111 XOR 1001 = 0110, bring down 1)
              -------
                1 1 0 1
                1 0 0 1   (1101 XOR 1001 = 0100, bring down 1)
                -------
                  1 0 0 1
                  1 0 0 1 (1001 XOR 1001 = 0000)
                  -------
                    0 0 0 <-- Syndrome = 000 (No Error!)
```

Since the receiver's syndrome is **`000`**, the receiver accepts the frame, strips the last `3` bits, and recovers the original data **`11100`**.

### Why This Works & Why Not

- **Why CRC beats simple Parity and Checksums:** In modulo-2 arithmetic, addition and subtraction are identical (both are XOR), so appending $R(x)$ guarantees $(x^r D(x) \oplus R(x)) \bmod G(x) = 0$. A well-chosen generator $G(x)$ detects **100% of single-bit errors, 100% of double-bit errors, and 100% of burst errors of length $\le r$**—implemented cheaply in hardware using simple shift registers and XOR gates (used in Ethernet, Wi-Fi, and USB).
- **Why CRC is NOT cryptographically secure:** CRC only catches *accidental* noise, not *intentional* tampering. Because anyone knows the standard generator polynomial, an attacker can modify the data AND recompute a matching CRC. For security against attackers, use **HMAC** or **SHA-256** instead.
- **Why CRC cannot detect an error pattern that is an exact multiple of $G(x)$:** If noise $E(x)$ happens to equal $k(x) \cdot G(x)$, then $(T(x) \oplus E(x)) \bmod G(x) = 0$, slipping past CRC undetected.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. State the degree $r = \text{length}(G) - 1 = 4 - 1 = 3$ and write the padded dividend `11100000`.
2. Show every XOR step of the long division neatly aligned by columns to obtain CRC = `111`.
3. Write the final **Transmitted Codeword = `11100111`** clearly.
4. Show the receiver-side division of `11100111` by `1001` ending in `000` to prove error-free verification.

### High-Yield Exam Traps
1. **Appending 4 Zeros Instead of 3:** Always append **`len(divisor) - 1`** zeros (for a 4-bit divisor `1001`, append **3** zeros, NEVER 4!).
2. **Borrowing Like Normal Binary Subtraction:** CRC uses pure **XOR**—there is NEVER a borrow or carry! For example, `0 - 1` is `1` with zero borrow (`0 XOR 1 = 1`).
3. **Forgetting Leading Zeros in the Remainder:** The CRC must always have **exactly $r = 3$ bits** (e.g., if a remainder came out `10`, you must pad it to `010`). Here `111` already has all 3 bits.
