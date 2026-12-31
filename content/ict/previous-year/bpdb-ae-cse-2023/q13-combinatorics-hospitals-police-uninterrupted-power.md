---
id: bpdb-2023-q13
title: "Combinatorics: Selecting 4 Stations From 6 Hospitals & 4 Police Stations With At Least 1 Hospital"
track: math
trackLabel: Mathematics
subject: combinatorics
subjectLabel: Combinatorics & Probability
topic: Combinations & Complement Counting
itemType: written
category: previous-year
examSlug: bpdb-ae-cse-2023
examInstitute: BPDB
examPost: Assistant Engineer (CSE)
examYear: 2023
examDate: "2023-02-24"
examAuthority: BUET
questionOrder: 13
hasErrata: false
inMistakeVault: true
quickSummary: "1. Total stations available = 6 hospitals + 4 police stations = 10 stations; total ways to choose any 4 = C(10, 4) = 210.\n2. Complement (ZERO hospitals = ALL 4 chosen from the 4 police stations) = C(4, 4) = 1 way ONLY (NOT C(6, 4) = 15!).\n3. Ways with at least 1 hospital = 210 - 1 = 209 ways (verified by direct sum: 24 + 90 + 80 + 15 = 209)."
memoryHook: "Out of 6 Hospitals and 4 Police Stations, there is literally ONLY ONE WAY to dodge all 6 hospitals when picking 4 sites—you MUST pick all 4 police stations (C(4,4) = 1)! Subtract that 1 from C(10,4) = 210 to get 209!"
version: 1
tags:
  - combinatorics
  - combinations
  - complement-counting
  - math
  - bpdb
  - buet
  - written
---

## Problem Statement

Suppose we have **$6$ hospitals** and **$4$ police stations**. We need to select **$4$ stations** for an uninterrupted power supply list. In how many ways can we select them so that **at least one hospital** is included on the uninterrupted power supply list?

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Picking Four Priority Buildings During a Power Emergency:** Imagine a BPDB engineer has `10` important buildings on her whiteboard: `6` hospitals and `4` police stations. Tonight, the backup substation can guarantee uninterrupted electricity to exactly `4` buildings, and the boss gives one humane rule: **at least ONE of the `4` chosen buildings MUST be a hospital!**

**Scene 2 -- The Smart "Count the Bad Case and Subtract" Trick:** Instead of tediously adding up four separate cases (`1 hospital + 3 police`, `2 hospitals + 2 police`, `3 hospitals + 1 police`, `4 hospitals + 0 police`), flip the question upside down:
1. **How many total teams of `4` can you pick from all `10` buildings with zero rules?**
   $$\binom{10}{4} = \frac{10 \times 9 \times 8 \times 7}{4 \times 3 \times 2 \times 1} = \mathbf{210}$$
2. **How many "bad" teams break the rule by picking ZERO hospitals?**
   To pick `4` buildings with ZERO hospitals, **all `4` picks MUST come from the `4` police stations**! How many ways can you pick `4` police stations out of `4` police stations? Literally **JUST `1` WAY** (you have to take all four of them)!
3. **Subtract the `1` bad choice from all `210` choices:**
   $$210 - 1 = \mathbf{209 \text{ valid ways!}}$$

## 2. Connecting the Story to Real Math Terms

| In the Story | Exact Math Term & What It Does |
|---|---|
| Order of selected buildings does not matter | **Combinations** $\binom{n}{r} = \frac{n!}{r!(n - r)!}$. |
| Total ways to pick any `4` of the `10` buildings | **Universal Set Size** $|U| = \binom{10}{4} = 210$. |
| Picking ZERO hospitals (all `4` from `4` police stations) | **Complement Set Size** $|B| = \binom{4}{4} = 1$. |
| Total minus Bad Case (`at least 1 = Total - None`) | **Rule of Complement:** $|\text{At least } 1| = |U| - |B| = 210 - 1 = 209$. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Method 1: Complement Counting (Fastest & Cleanest)

- Total available facilities $= 6\text{ hospitals} + 4\text{ police stations} = 10$.
- **Step 1 — Total unrestricted ways to choose $4$ out of $10$ stations:**
  $$\binom{10}{4} = \frac{10 \times 9 \times 8 \times 7}{4 \times 3 \times 2 \times 1} = \frac{5040}{24} = 210$$
- **Step 2 — Ways with NO hospital (all $4$ selected strictly from the $4$ police stations):**
  $$\binom{6}{0} \times \binom{4}{4} = 1 \times 1 = 1$$
- **Step 3 — Subtract to get selections with AT LEAST ONE hospital:**
  $$\text{Valid Selections} = \binom{10}{4} - \binom{4}{4} = 210 - 1 = \mathbf{209}$$

### Method 2: Direct Case-by-Case Verification (100% Double-Check!)

Break *"at least 1 hospital"* into all four mutually exclusive cases ($k = 1, 2, 3, 4$ hospitals):

| Case | Hospitals Chosen (from 6) | Police Stations Chosen (from 4) | Number of Ways |
|---|---|---|---|
| **1 hospital, 3 police** | $\binom{6}{1} = 6$ | $\binom{4}{3} = 4$ | $6 \times 4 = 24$ |
| **2 hospitals, 2 police** | $\binom{6}{2} = 15$ | $\binom{4}{2} = 6$ | $15 \times 6 = 90$ |
| **3 hospitals, 1 police** | $\binom{6}{3} = 20$ | $\binom{4}{1} = 4$ | $20 \times 4 = 80$ |
| **4 hospitals, 0 police** | $\binom{6}{4} = 15$ | $\binom{4}{0} = 1$ | $15 \times 1 = 15$ |
| **TOTAL** | | | $24 + 90 + 80 + 15 = \mathbf{209}$ |

Both methods agree down to the exact digit: **`209` ways**!

### Why This Works & Why Not

- **Why you MUST NOT write $\binom{6}{4} = 15$ for the "no hospital" case (HUGE Trap!):** There are only **`4` police stations**, NOT `6`! Computing $\binom{6}{4} = 15$ accidentally counts choosing **all `4` hospitals** (subtracting $15$ would give $210 - 15 = 195$, which is the number of ways to include *at least one police station*, NOT at least one hospital!). Always double-check which pool (`4` police stations vs. `6` hospitals) goes into the complement!
- **Why `"pick 1 hospital first, then pick 3 from the remaining 9"` = $\binom{6}{1} \times \binom{9}{3} = 6 \times 84 = 504$ is WRONG:** That method **massively overcounts** every selection containing $2, 3,$ or $4$ hospitals multiple times (e.g., choosing `{H1, H2, P1, P2}` gets counted twice—once when `H1` is picked first and again when `H2` is picked first!). Always use either **Complement Counting** or **Disjoint Case Summation**.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. State the pool sizes clearly: `6` hospitals, `4` police stations (`10` total), choosing `4`.
2. Compute total combinations: $\binom{10}{4} = 210$.
3. Compute the complement (0 hospitals = 4 police stations from 4): $\binom{4}{4} = 1$.
4. Subtract: $210 - 1 = \mathbf{209}$ ways, and (if time permits) verify in 2 lines via $24 + 90 + 80 + 15 = 209$!

### High-Yield Exam Traps
1. **Swapping `6` and `4` in the Complement (Writing `210 - C(6,4) = 195`):** Zero hospitals means picking all `4` from the **`4` police stations** ($\binom{4}{4} = 1$), giving **`209`**, NOT `195`!
2. **Overcounting via `C(6, 1) * C(9, 3) = 504`:** Never pick "1 required item then rest from everyone else" for combinations—it duplicates multi-hospital sets!
3. **Using Permutations `P(10, 4)` Instead of Combinations `C(10, 4)`:** A power-supply priority list is an unordered **set** of 4 stations, so order does NOT matter.
