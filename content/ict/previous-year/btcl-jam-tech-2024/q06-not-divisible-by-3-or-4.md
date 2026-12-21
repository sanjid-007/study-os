---
id: btcl-2024-q6
title: Count Numbers From 1 to 100 Not Divisible by 3 or 4 (Inclusion-Exclusion)
track: ict
trackLabel: ICT & Computer
subject: algorithms
subjectLabel: Algorithms
topic: Combinatorics & Inclusion-Exclusion
itemType: written
category: previous-year
examSlug: btcl-jam-tech-2024
examInstitute: BTCL
examPost: Junior Assistant Manager (Technical)
examYear: 2024
examDate: "2024-04-05"
examAuthority: BUET
questionOrder: 6
hasErrata: false
inMistakeVault: true
quickSummary: "From 1 to 100: multiples of 3 = 33, multiples of 4 = 25, multiples of lcm(3,4)=12 = 8.\nDivisible by 3 OR 4 = 33 + 25 - 8 = 50. Therefore, divisible by NEITHER 3 nor 4 = 100 - 50 = 50.\n(Note: if the wording strictly asks 'not divisible by BOTH 3 and 4 simultaneously', i.e., not a multiple of 12, the count is 100 - 8 = 92.)"
memoryHook: "Add the two circles (33 + 25), subtract the overlap (8) so you never double-count multiples of 12, then ALWAYS subtract that union from 100."
version: 1
tags:
  - inclusion-exclusion
  - combinatorics
  - discrete-math
  - algorithms
  - btcl
  - buet
  - written
---

## Problem Statement

How many integers from `1` to `100` (inclusive) are **not divisible by 3 or 4**? *(Also clarify the exact count if interpreted as "not divisible by both 3 and 4 simultaneously".)*

## Real-Life Story Analogy

Picture `100` students lined up wearing jersey numbers `1` through `100`.
- You tell every student whose jersey is a multiple of `3` to step into the **Red Circle** (`33` students).
- You tell every student whose jersey is a multiple of `4` to step into the **Blue Circle** (`25` students).
- Wait -- students with jerseys `12, 24, 36, 48, 60, 72, 84, 96` (`8` students) belong to **both** circles, so they stand in the middle overlap!
- If you lazily add `33 + 25 = 58`, you counted those `8` overlapping students twice! Subtract `8` once: `33 + 25 - 8 = 50` students are standing inside at least one circle.
- Everyone still standing **outside both circles** (`100 - 50 = 50` students) has a jersey divisible by **neither `3` nor `4`**.

## Step-by-Step Verified Solution (Principle of Inclusion-Exclusion)

Let the universal set be $U = \{1, 2, \dots, 100\}$, so $|U| = 100$.
Define:
- $A = \{x \in U : 3 \mid x\}$ (numbers divisible by $3$)
- $B = \{x \in U : 4 \mid x\}$ (numbers divisible by $4$)

### Step 1: Count Multiples of 3, 4, and 12

1. **Divisible by 3:**
   $$|A| = \left\lfloor \frac{100}{3} \right\rfloor = 33$$
2. **Divisible by 4:**
   $$|B| = \left\lfloor \frac{100}{4} \right\rfloor = 25$$
3. **Divisible by both 3 and 4** (i.e., divisible by $\text{lcm}(3, 4) = 12$):
   $$|A \cap B| = \left\lfloor \frac{100}{12} \right\rfloor = 8 \quad (\{12, 24, 36, 48, 60, 72, 84, 96\})$$

### Step 2: Count Numbers Divisible by 3 OR 4

By the **Principle of Inclusion-Exclusion**:

$$|A \cup B| = |A| + |B| - |A \cap B| = 33 + 25 - 8 = 50$$

### Step 3: Subtract From Total (`100`) to Get "Neither 3 Nor 4"

By De Morgan's Law, the set of numbers divisible by **neither 3 nor 4** is $(A \cup B)^c = A^c \cap B^c$:

$$|(A \cup B)^c| = |U| - |A \cup B| = 100 - 50 = \mathbf{50}$$

### Visual Venn Diagram

```text
  Universe U (1..100), Total = 100
 +-----------------------------------------+
 |     Multiples of 3    Multiples of 4    |
 |      +-----------+-----------+          |
 |      |  Only 3   |  Both 12  |  Only 4  |
 |      |  33-8=25  |     8     | 25-8=17  |
 |      +-----------+-----------+          |
 |                                         |
 |      Outside (Neither 3 nor 4) = 50     |
 +-----------------------------------------+
 Check: 25 + 8 + 17 + 50 = 100
```

### Independent Cycle Sanity Check (Mod 12)

In every block of `12` consecutive integers (`1..12`), exactly `6` numbers (`1, 2, 5, 7, 10, 11`) are divisible by neither `3` nor `4`:
- Across `8` full blocks (`1..96`): $8 \times 6 = 48$.
- Remaining 4 numbers `{97, 98, 99, 100}`: `97` (valid), `98` (valid), `99` (div by 3), `100` (div by 4) -> `+2`.
- Total = $48 + 2 = \mathbf{50}$. Confirmed!

### Wording Nuance ("Neither 3 nor 4" vs. "Not Both 3 and 4")

In Bangla exam questions (*"৩ ও ৪ দ্বারা বিভাজ্য নয়"*), the standard exam intent is **neither 3 nor 4** (`50`). However, if an English prompt strictly asks *"not divisible by **both** 3 and 4 simultaneously"* (meaning merely excluding multiples of 12):

$$|(A \cap B)^c| = |U| - |A \cap B| = 100 - 8 = \mathbf{92}$$

## Written Exam Angle

- Explicitly write the **final subtraction step** `100 - 50 = 50`! Because `|A U B|` happens to equal `50` AND `100 - 50` ALSO equals `50`, skipping the subtraction looks like an incomplete proof even though the final number matches by coincidence.
- Always compute $\text{lcm}(a, b)$ for the intersection -- do NOT blindly multiply $a \times b$ (for example, if the divisors were `4` and `6`, $\text{lcm}(4, 6) = 12$, NOT `24`!).

## Exam-Ready MCQ Traps

1. **The `100 - 50 = 50` Coincidence Trap:** If the exam changes the range to `1..120`, $|A \cup B| = 40 + 30 - 10 = 60$, and $120 - 60 = 60$; but for `1..50`, $|A \cup B| = 16 + 12 - 4 = 24$, while "neither" is $50 - 24 = \mathbf{26}$! Never forget the final complement step $|U| - |A \cup B|$.
2. **Non-Coprime Divisor Trap:** For divisors `6` and `8`, the overlap is $\text{lcm}(6, 8) = 24$, NOT $6 \times 8 = 48$.
3. **"And" vs. "Or" Logic:** "Not divisible by 3 or 4" means $(A \cup B)^c = 50$; "Not divisible by both 3 and 4" means $(A \cap B)^c = 92$.
