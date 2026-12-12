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
sourcePage: Compact IT p.292-293
hasErrata: true
errataNote: "The printed solution on p.293 contains garbled copy-paste formulas (e.g., B=50B=50 lac, CE=$40CE=$40 lac, EC=PE*CE+PH*CHEC) and never plugs in the numbers or states the final choice. Evaluating the expected costs gives Buy = 50 lac, Build = 47 lac, and Open Source Modification = 46 lac -- making Open Source Modification the lowest-cost decision."
inMistakeVault: true
memoryHook: "Compute Expected Cost E[C] = sum(p_i * C_i) for every alternative and pick the minimum: Open Source (46 lac) beats Build (47 lac) and Buy (50 lac)."
version: 1
tags:
  - software-engineering
  - expected-value
  - decision-analysis
  - nwpgcl
  - buet
  - written
---

## Problem Statement

As CEO of a software company, you need to acquire an ERP system using one of three options:
- **(a) Buy:** Fixed purchase cost of `50` lac.
- **(b) Build:** `40` lac for an easy process (`30%` probability) or `50` lac for a hard process (`70%` probability).
- **(c) Open Source & Modification:** `30` lac for small modifications (`20%` probability) or `50` lac for large modifications (`80%` probability).

Which option should you choose and why? Explain with calculation.

## Expected Cost Calculations

Using Expected Value $E[C] = \sum p_i C_i$:

1. **Option (a) -- Buy:**
   $$E[\text{Buy}] = 1.00 \times 50 = 50\text{ lac}$$

2. **Option (b) -- Build In-House:**
   $$E[\text{Build}] = (0.30 \times 40) + (0.70 \times 50) = 12 + 35 = 47\text{ lac}$$

3. **Option (c) -- Open Source & Modification:**
   $$E[\text{Open Source}] = (0.20 \times 30) + (0.80 \times 50) = 6 + 40 = 46\text{ lac}$$

## Comparison Table

| Option | Scenario 1 (Prob, Cost) | Scenario 2 (Prob, Cost) | Expected Cost $E[C]$ | Rank |
|---|---|---|---|---|
| **Buy** | Certain ($100\%$, `50` lac) | -- | **50 lac** | 3rd |
| **Build** | Easy ($30\%$, `40` lac) | Hard ($70\%$, `50` lac) | **47 lac** | 2nd |
| **Open Source + Mod** | Small ($20\%$, `30` lac) | Large ($80\%$, `50` lac) | **46 lac** | **1st (Best)** |

## Decision & Justification

Choose **Option (c): Open Source & Modification**. It yields the lowest expected cost at **46 lac** (saving `1` lac compared to building in-house and `4` lac compared to buying outright), while capping worst-case expenditure at `50` lac -- identical to the worst-case cost of the other two options.
