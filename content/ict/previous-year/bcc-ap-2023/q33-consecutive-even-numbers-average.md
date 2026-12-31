---
id: bcc-ap-2023-q33
title: Consecutive Even Numbers Average Word Problem
track: math
trackLabel: Mathematics
subject: arithmetic
subjectLabel: Arithmetic
topic: Averages & Consecutive Numbers
category: previous-year
itemType: written
difficulty: easy
examSlug: bcc-ap-2023
examInstitute: BCC
examPost: Assistant Programmer
examYear: 2023
examDate: "2023-11-11"
examAuthority: BCC
questionOrder: 33
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: |-
  For an odd count of consecutive even numbers, the average equals the exact middle number, so the 7 numbers centered at 62 are 56, 58, 60, 62, 64, 66, 68.
  First + sixth = 56 + 66 = 122; one-fourth of twice their total = (1/4) * 2 * 122 = 122 / 2 = 61.
memoryHook: "Average of 7 evenly spaced numbers = the 4th (middle) number; step left/right by 2s to grab any position instantly."
tags:
  - math
  - averages
  - consecutive-numbers
  - arithmetic
---

## Problem Statement

If the average of seven consecutive even numbers is $62$, then what is one-fourth of twice the total of the first and sixth numbers?

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine 7 siblings standing in a straight line from youngest to oldest, and every sibling is exactly **2 years older** than the one before them.

Because the age gap between every neighbor is identical, the **average age** of the whole line is simply the exact age of the sibling standing right in the **dead center** — the 4th person!

Here, that middle sibling is **62**. Now you don't need any messy equations to find everyone else — just count backwards by 2 to the left (`60, 58, 56`) and forward by 2 to the right (`64, 66, 68`).

Now pick out the 1st person (`56`) and the 6th person (`66`). Add them together (`122`), double it (`244`), and divide by 4 (`61`). Even faster: "one-fourth of twice a number" is just **half** of that number — and half of `122` is **61**!

## 2. Connecting the Story to Real Math Terms

| In Our Real-Life Story | Real Math / Exam Term |
| --- | --- |
| 7 siblings spaced equally by 2 years each | **Arithmetic Progression** with common difference $d = 2$ |
| The middle (4th) sibling's age equals the group average | **Symmetry Property:** For odd $n$, $\text{Mean} = \text{Median} = a_{(n+1)/2}$ |
| Counting left and right by 2s from 62 | $62 - 6, 62 - 4, 62 - 2, 62, 62 + 2, 62 + 4, 62 + 6$ |
| "One-fourth of twice the total" | $\frac{1}{4} \times 2 \times (a_1 + a_6) = \frac{a_1 + a_6}{2}$ |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Method 1: Middle-Term Shortcut (10 Seconds)
1. There are $7$ consecutive even numbers (an odd count), so their average equals the **4th (middle) number**:
   $$a_4 = 62$$
2. List all 7 consecutive even numbers (stepping by $2$):
   $$a_1 = 56, \quad a_2 = 58, \quad a_3 = 60, \quad a_4 = 62, \quad a_5 = 64, \quad a_6 = 66, \quad a_7 = 68$$
3. Compute the requested expression:
   $$\text{First} + \text{Sixth} = a_1 + a_6 = 56 + 66 = 122$$
   $$\frac{1}{4} \times 2 \times (a_1 + a_6) = \frac{1}{4} \times 2 \times 122 = \frac{244}{4} = \mathbf{61}$$

### Method 2: Formal Algebraic Verification
Let the 7 consecutive even numbers be $x, x+2, x+4, x+6, x+8, x+10, x+12$.
$$\frac{7x + (2 + 4 + 6 + 8 + 10 + 12)}{7} = 62 \implies \frac{7x + 42}{7} = 62 \implies x + 6 = 62 \implies x = 56$$
- First number: $a_1 = x = 56$
- Sixth number: $a_6 = x + 10 = 66$
- Result: $\frac{1}{4} \times 2 \times (56 + 66) = \frac{1}{2} \times 122 = \mathbf{61}$.

### Why This Works & Why Not
- **Why the shortcut always works for evenly spaced sequences:** Every pair symmetric around the center (`56 + 68`, `58 + 66`, `60 + 64`) sums to $2 \times 62 = 124$, so the mean is locked at the center term.
- **Why not step by 1:** The problem specifies consecutive **even** numbers, so the step between adjacent terms is **$2$**, not $1$.

## 4. Written Exam Blueprint & Common Traps

1. **Final Answer:** **61**.
2. **Classic Trap #1:** Using consecutive integers (step 1) instead of consecutive **even** numbers (step 2).
3. **Classic Trap #2:** Miscounting the **sixth** number as $x + 12$ (that is the *seventh* number; the $k$-th term is $x + 2(k-1)$, so $a_6 = x + 10 = 66$).
