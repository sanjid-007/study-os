---
id: bcc-ap-2023-q24
title: "Largest Two-Digit Natural Number (Number System)"
track: math
trackLabel: Mathematics
subject: number-system
subjectLabel: Number System
topic: Natural Numbers & Place Value
category: previous-year
itemType: written
difficulty: easy
examSlug: bcc-ap-2023
examInstitute: "BCC"
examPost: "Assistant Programmer"
examYear: 2023
examDate: "2023-11-11"
examAuthority: "BCC"
questionOrder: 24
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: "1. Natural numbers are the positive counting integers {1, 2, 3, ...}.\n2. Two-digit natural numbers span from 10 (smallest) through 99 (largest) -- 90 numbers in total.\n3. Therefore, the largest two-digit natural number is 99 (since 99 + 1 = 100 becomes a three-digit number)."
memoryHook: "Fill both place-value slots (tens and ones) with the biggest single digit `9` -> `99`, just one step below the smallest 3-digit number `100`!"
tags:
  - number-system
  - natural-numbers
  - two-digit-number
  - mathematics
  - bcc
  - written
---

## Problem Statement

What is the **largest two-digit natural number** (a part of the number system, which includes all positive integers from `1` to infinity)?

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- The Two-Wheel Token Counter:** Imagine a bank queue machine whose ticket display has only **two rotating digit wheels** (a tens wheel and a ones wheel). Each wheel carries the ten digits `0` through `9`. The first two-digit token starts at `10`. As customers keep taking tickets, the wheels climb `11, 12, ... 97, 98,` until both wheels hit their maximum digit at **`99`**. One more customer after `99` requires adding a brand-new third wheel to display `100`! So `99` is the absolute ceiling of any two-digit counting number.

## 2. Connecting the Story to Real Math Terms

| In the Story | Exact Math Term & What It Does |
|---|---|
| Counting tickets `1, 2, 3, ...` upward | **Set of Natural Numbers** $\mathbb{N} = \{1, 2, 3, \dots\}$. |
| Two rotating digit wheels (tens & ones) | **Base-10 Two-Digit Place Value** ($10a + b$, where $1 \le a \le 9$ and $0 \le b \le 9$). |
| Both wheels maxed at `9` and `9` | **Largest Two-Digit Natural Number** $= 10(9) + 9 = 99 = 10^2 - 1$. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Direct Answer
The largest two-digit natural number is **`99`**.

### Formal Verification
- **Natural numbers:** $\mathbb{N} = \{1, 2, 3, \dots\}$.
- **General two-digit base-10 integer:** $N = 10a + b$, with tens digit $a \in \{1, 2, \dots, 9\}$ and ones digit $b \in \{0, 1, \dots, 9\}$.
- **Maximizing $N$:** Pick the largest possible value for both digits ($a = 9$ and $b = 9$):
  $$N_{\max} = 10(9) + 9 = \mathbf{99}$$
- **General $k$-digit rule:**
  - Smallest $k$-digit natural number $= 10^{k-1}$ (for $k=2$: $10^1 = 10$).
  - Largest $k$-digit natural number $= 10^k - 1$ (for $k=2$: $10^2 - 1 = \mathbf{99}$).
  - Total count of two-digit natural numbers $= 99 - 10 + 1 = 90$.

### Why This Works & Why Not
- **Why `100` is NOT valid:** `100` has **three** digits (`1`, `0`, `0`), making it the *smallest three-digit* natural number.
- **Why `98` or `97` would only apply if extra conditions were added:** `98` is the largest two-digit *even* number and `97` is the largest two-digit *prime* number -- always read whether the question asks for a plain natural number (`99`), even (`98`), or prime (`97`)!

## 4. Written Exam Blueprint & Common Traps

### Full-Mark Answer Structure
1. **Bold direct answer:** **`99`**.
2. **1-line justification:** Two-digit natural numbers run from `10` to `99` ($10^2 - 1 = 99$); the next natural number `100` has three digits.

### Common Exam Traps
- **Misreading "two-digit prime" vs. "two-digit natural":** Largest two-digit natural = **`99`**; largest two-digit prime = `97`; largest two-digit with distinct digits = `98`.
