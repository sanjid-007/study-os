---
id: bb-ame-2023-q11
title: "Arithmetic: Dividing Tk. 25,000 Between Compound Profit (8%) and Simple Profit (10%)"
track: math
trackLabel: Mathematics
subject: arithmetic
subjectLabel: Arithmetic
topic: Simple & Compound Interest
itemType: written
category: previous-year
examSlug: bangladesh-bank-ame-2023
examInstitute: Bangladesh Bank
examPost: Assistant Maintenance Engineer
examYear: 2023
examDate: "2023-02-04"
examAuthority: BIBM
questionOrder: 11
hasErrata: false
inMistakeVault: false
quickSummary: "1. Let A's share = x and B's share = 25,000 - x.\n2. Over 2 years, A's 8% compound profit is x((1.08)^2 - 1) = 0.1664x, while B's 10% simple profit is (25,000 - x) x 20% = 5,000 - 0.20x.\n3. Setting B's profit - A's profit = 1,336 gives 5,000 - 0.3664x = 1,336 -> 0.3664x = 3,664 -> x = Tk. 10,000 (so A gets Tk. 10,000 and B gets Tk. 15,000)."
memoryHook: "Two years of 8% compound grows by 16.64% (8 + 8 + 0.64), while two years of 10% simple grows by 20%—together they make 36.64%, which divides into 5,000 - 1,336 = 3,664 cleanly to give Tk. 10,000!"
version: 1
tags:
  - compound-interest
  - simple-interest
  - arithmetic
  - word-problem
  - math
  - bangladesh-bank
  - bibm
  - written
---

## Problem Statement

A father has divided his property of **Taka $25{,}000$** between his two sons $A$ and $B$. $A$ invests his amount at a **compound profit of $8\%$ p.a.**, while $B$ invests his amount at **$10\%$ p.a. simple profit**. At the end of **$2$ years**, the profit received by $B$ is **Taka $1{,}336$ more** than the interest received by $A$. Find **$A$'s share** in the father's property.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Splitting a Family Gift Into Two Bank Plans:** Imagine a father splits `25,000` Taka between his two sons, $A$ and $B$. If $A$ gets $x$ Taka, then $B$ automatically gets whatever is left over: `(25,000 - x)` Taka.

**Scene 2 -- Two Very Different 2-Year Growth Rates:**
- **Son $A$ (Compound Growth at 8% for 2 years):** In Year 1, $A$ earns `8%`. In Year 2, he earns another `8%` PLUS `8%` of Year 1's `8%` (`0.64%`)! So over 2 years, $A$'s money grows by a neat total of **`16.64%`** (`0.1664x`).
- **Son $B$ (Simple Growth at 10% for 2 years):** $B$ earns a flat `10%` in Year 1 and another flat `10%` in Year 2—no interest-on-interest—giving a clean **`20%`** of his share (`0.20 x (25,000 - x) = 5,000 - 0.20x`).

**Scene 3 -- The Satisfying Snap-Together Number:** The problem says $B$'s profit minus $A$'s profit equals `1,336` Taka:
$$(5,000 - 0.20x) - 0.1664x = 1,336$$
Watch how magically clean the arithmetic becomes! Subtract `1,336` from `5,000` -> you get **`3,664`**. Combine `0.20x + 0.1664x` -> you get **`0.3664x`**! Notice the exact same digits `3664` on both sides!! Divide `3,664` by `0.3664`, and out pops **$x = 10,000$ Taka** immediately!

## 2. Connecting the Story to Real Math Terms

| In the Story | Exact Math Term & What It Does |
|---|---|
| Total property split as $x$ and $(25000 - x)$ | **Single-Variable Setup** eliminating a second unknown. |
| 2-year 8% growth = $8\% + 8\% + 0.64\% = 16.64\%$ | **Compound Interest Formula:** $CI = P\left[\left(1 + \frac{r}{100}\right)^n - 1\right]$. |
| 2-year 10% flat growth = $20\%$ | **Simple Interest Formula:** $SI = \frac{P \cdot r \cdot t}{100}$. |
| $B$'s profit minus $A$'s profit $= 1336$ | **Linear Equation in $x$:** $5000 - 0.3664x = 1336 \implies x = 10000$. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Step-by-Step Mathematical Solution

Let $A$'s share $= x$ Taka. Then $B$'s share $= (25000 - x)$ Taka.

1. **Compute $A$'s Compound Interest (CI) for $n = 2$ years at $r_A = 8\%$:**
   $$CI_A = x\left[\left(1 + \frac{8}{100}\right)^2 - 1\right] = x\left[(1.08)^2 - 1\right] = x(1.1664 - 1) = 0.1664x$$

2. **Compute $B$'s Simple Interest (SI) for $t = 2$ years at $r_B = 10\%$:**
   $$SI_B = \frac{(25000 - x) \times 10 \times 2}{100} = 0.20(25000 - x) = 5000 - 0.20x$$

3. **Apply the given condition ($SI_B - CI_A = 1336$):**
   $$(5000 - 0.20x) - 0.1664x = 1336$$
   $$5000 - 0.3664x = 1336$$
   $$0.3664x = 5000 - 1336$$
   $$0.3664x = 3664$$
   $$x = \frac{3664}{0.3664} = \frac{3664 \times 10000}{3664} = \mathbf{10{,}000}$$

Therefore, **$A$'s share is Taka $10{,}000$** (and $B$'s share is Taka $15{,}000$).

### Independent Verification

- **$A$'s share = Tk. $10{,}000$:**
  - Year 1 interest (8%) $= 800$ -> Balance $= 10{,}800$.
  - Year 2 interest (8% of $10{,}800$) $= 864$.
  - Total compound profit for $A = 800 + 864 = \mathbf{1{,}664\text{ Tk}}$.
- **$B$'s share = Tk. $15{,}000$:**
  - Simple profit for 2 years at 10% $= 15{,}000 \times 0.10 \times 2 = \mathbf{3{,}000\text{ Tk}}$.
- **Difference:** $3{,}000 - 1{,}664 = \mathbf{1{,}336\text{ Tk}}$. Exact match!

### Why This Works & Why Not

- **Why using the 2-year effective compound rate shortcut ($2r + \frac{r^2}{100}\%$) speeds up bank math:** For $r = 8\%$, $2(8) + \frac{64}{100} = 16.64\%$ instantly in your head without expanding fractions like $(27/25)^2 = 729/625$!
- **Why you MUST subtract $1$ from $(1.08)^2$:** $(1.08)^2 x = 1.1664x$ is the **total compound amount (Principal + Interest)**, NOT the profit alone! Comparing $B$'s *profit* against $A$'s *total amount* is a classic mistake.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Set $A$'s share $= x$ and $B$'s share $= 25{,}000 - x$.
2. Compute $CI_A = x[(1.08)^2 - 1] = 0.1664x$ and $SI_B = (25{,}000 - x) \times 0.10 \times 2 = 5{,}000 - 0.20x$.
3. Form the equation $SI_B - CI_A = 1336$, simplify cleanly to $0.3664x = 3664$, and state the boxed answer: **$A$'s share = Taka $10{,}000$**.

### High-Yield Exam Traps
1. **Using Compound Amount (`1.1664x`) Instead of Compound Interest (`0.1664x`):** Always subtract the principal (`- 1`) when the question compares **interest/profit**!
2. **Reversing the Subtraction Order ($CI_A - SI_B = 1336$):** Read carefully—"*profit received by $B$ is Tk. 1336 more than $A$*" means $SI_B - CI_A = 1336$.
3. **Reporting $B$'s Share (`15,000`) Instead of $A$'s Share (`10,000`):** Always re-read the final question (*"Find A's share"*) before boxing your answer!
