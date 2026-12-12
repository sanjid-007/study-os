---
id: nwpgcl-2024-q4
title: ERP Make vs. Buy vs. Open Source Expected Cost Decision Analysis
track: bb-ad-ict
trackLabel: Bangladesh Bank AD (ICT)
subject: software-engineering
subjectLabel: Software Engineering
topic: Expected Monetary Value & Build-vs-Buy Analysis
itemType: written
category: previous-year
examSlug: nwpgcl-am-ict-2024
examInstitute: NWPGCL
examPost: Assistant Manager (ICT)
examYear: 2024
examDate: "2024-01-12"
examAuthority: BUET
questionOrder: 4
hasErrata: false
inMistakeVault: false
memoryHook: "Compute Expected Cost E[C] = sum(probability * cost) for every choice and pick the lowest: Open Source (46 lac) beats Build (47 lac) and Buy (50 lac)."
version: 2
tags:
  - software-engineering
  - expected-value
  - decision-analysis
  - nwpgcl
  - buet
  - written
---

## Problem Statement

As CEO of a software company, you need an ERP system and have three options:
- **(a) Buy:** Fixed purchase cost of `50` lac.
- **(b) Build In-House:** `40` lac for an easy process (`30%` probability) or `50` lac for a hard process (`70%` probability).
- **(c) Open Source & Modification:** `30` lac for small modifications (`20%` probability) or `50` lac for large modifications (`80%` probability).

Which option should you choose and why? Explain with calculation.

## Plain-English Intuition

When costs are uncertain, compare options using their **weighted average cost** (Expected Monetary Value). Multiply each possible outcome's cost by how likely it is to happen, then add them up. The option with the lowest expected cost gives the best financial decision on average -- especially here, where all three options share the exact same worst-case ceiling of `50` lac.

## Step-by-Step Verified Solution

Using $E[C] = \sum p_i C_i$:

1. **Option (a) -- Buy:**
   $$E[\text{Buy}] = 1.00 \times 50 = 50\text{ lac}$$

2. **Option (b) -- Build In-House:**
   - Since easy probability is $30\%$, hard probability is $100\% - 30\% = 70\%$.
   $$E[\text{Build}] = (0.30 \times 40) + (0.70 \times 50) = 12 + 35 = 47\text{ lac}$$

3. **Option (c) -- Open Source & Modification:**
   - Since large modification probability is $80\%$, small modification probability is $100\% - 80\% = 20\%$.
   $$E[\text{Open Source}] = (0.20 \times 30) + (0.80 \times 50) = 6 + 40 = 46\text{ lac}$$

## Comparison Table

| Option | Scenario 1 | Scenario 2 | Expected Cost $E[C]$ | Worst-Case Cost | Rank |
|---|---|---|---|---|---|
| **Buy** | Certain (`100%`, `50` lac) | -- | **50 lac** | `50` lac | 3rd |
| **Build** | Easy (`30%`, `40` lac) | Hard (`70%`, `50` lac) | **47 lac** | `50` lac | 2nd |
| **Open Source + Mod** | Small (`20%`, `30` lac) | Large (`80%`, `50` lac) | **46 lac** | `50` lac | **1st (Optimal)** |

## Final Decision

Choose **Option (c): Open Source & Modification**. It achieves the lowest expected cost (**46 lac**, saving `1` lac over Build and `4` lac over Buy) while carrying zero extra downside risk because its worst-case cost (`50` lac) is no higher than the other options.

## Exam Tips & Common Traps

1. **Complementary Probabilities:** When a question gives only one branch's percentage (e.g., `80%` for large modifications), immediately compute its complement (`100% - 80% = 20%`) and verify every option's probabilities sum to `1.0`.
2. **Always Conclude Explicitly:** Never stop after writing formulas -- plug in the numbers, state all three final values, and write a clear 1-sentence recommendation naming the winning option.
