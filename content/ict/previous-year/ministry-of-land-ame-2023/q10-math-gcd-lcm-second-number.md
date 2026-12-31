---
id: mol-ame-2023-q10
title: Finding the Second Number Using GCD and LCM (GCD = 11, LCM = 7700, First = 275)
track: math
trackLabel: Mathematics
subject: arithmetic
subjectLabel: Arithmetic
topic: GCD & LCM Fundamental Identity
category: previous-year
itemType: written
difficulty: easy
examSlug: ministry-of-land-ame-2023
examInstitute: Ministry of Land
examPost: Assistant Maintenance Engineer
examYear: 2023
examAuthority: Ministry of Land
questionOrder: 10
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: |-
  For any two positive integers a and b, Product of the two numbers = GCD(a, b) * LCM(a, b).
  Therefore, Second Number = (GCD * LCM) / First Number = (11 * 7700) / 275 = 7700 / 25 = 308!
memoryHook: "a * b = GCD * LCM -> divide (11 * 7700) by 275 -> cancel 11 into 275 (= 25) -> 7700 / 25 = 308!"
tags:
  - math
  - gcd
  - lcm
  - number-theory
  - arithmetic
---

## Problem Statement

The **GCD (HCF)** of two numbers is **$11$** and their **LCM** is **$7700$**. If one of the numbers is **$275$**, find the **other number**.

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine two gift boxes `A` and `B` built from prime-number LEGO blocks.
- The **GCD** picks the **smaller stack** of every shared prime block between the two boxes.
- The **LCM** picks the **larger stack** of every prime block between the two boxes.

So if you dump the **GCD pile AND the LCM pile together**, you get **every single LEGO block from BOTH Box A and Box B** — nothing missing and nothing extra! That means `Box A × Box B` ALWAYS equals `GCD × LCM`!

So whenever you know `GCD`, `LCM`, and `Box A`, finding `Box B` is just one quick division!

## 2. Connecting the Story to Real Math Terms

| In Our Real-Life Story | Real Math / Exam Term |
| --- | --- |
| Dumping GCD + LCM piles = dumping Box A + Box B | **Fundamental Identity:** $a \times b = \gcd(a, b) \times \text{lcm}(a, b)$ |
| Finding the missing box by division | $b = \frac{\gcd(a, b) \times \text{lcm}(a, b)}{a}$ |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Step-by-Step Calculation
Given:
- $\text{GCD} = 11$
- $\text{LCM} = 7700$
- First number, $a = 275$

Using the identity $a \times b = \text{GCD} \times \text{LCM}$:
$$275 \times b = 11 \times 7700$$
$$b = \frac{11 \times 7700}{275}$$

Cancel $11$ cleanly into $275$ ($275 \div 11 = 25$):
$$b = \frac{7700}{25} = 77 \times \frac{100}{25} = 77 \times 4 = \mathbf{308}$$

### Independent Verification
- Factor $275 = 11 \times 25 = 11 \times 5^2$
- Factor $308 = 11 \times 28 = 11 \times 2^2 \times 7$
- Since $\gcd(25, 28) = 1$:
  - $\gcd(275, 308) = \mathbf{11}$ (matches!)
  - $\text{lcm}(275, 308) = 11 \times 25 \times 28 = 11 \times 700 = \mathbf{7700}$ (matches!)

### Why This Works & Why Not
- **Important Caution:** The identity $a \times b = \gcd(a, b) \times \text{lcm}(a, b)$ holds strictly for **TWO** positive integers — it does **NOT** hold in general for 3 or more numbers!

## 4. Written Exam Blueprint & Common Traps

1. **State the formula**, plug in `11 × 7700 / 275`, cancel `11` first (`275 / 11 = 25`) to avoid ugly big multiplication, and box **`308`**!
2. **Fast Mental Math Trick:** Dividing by `25` is identical to dividing by `100` and multiplying by `4` -> `7700 / 25 = 77 × 4 = 308`!
