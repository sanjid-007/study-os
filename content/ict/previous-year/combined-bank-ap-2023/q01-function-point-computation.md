---
id: cb-ap-2023-q1
title: Function Point (FP) Computation with Average Weighting and Adjustment Factors
track: ict
trackLabel: ICT & Computer
subject: software-engineering
subjectLabel: Software Engineering
topic: Software Sizing & Effort Estimation
itemType: written
category: previous-year
difficulty: medium
examSlug: combined-bank-ap-2023
examInstitute: Combined Bank
examPost: Assistant Programmer
examYear: 2023
examDate: "2023-06-09"
examAuthority: BIBM
questionOrder: 1
version: 1
hasErrata: false
inMistakeVault: true
quickSummary: "1. Multiply each of the 5 user-facing counts by its standard Average weight (EI=4, EO=5, EQ=4, ILF=10, EIF=7): UFP = (50x4) + (40x5) + (35x4) + (6x10) + (4x7) = 628.\n2. Rate all 14 general system factors at Average (scale 3 out of 5): Sum(Fi) = 14 x 3 = 42, giving CAF = 0.65 + (0.01 x 42) = 1.07.\n3. Multiply UFP by CAF to get the final size: FP = 628 x 1.07 = 671.96 Function Points."
memoryHook: "Average weights are 4-5-4-10-7 (Input-Output-Inquiry-File-Interface), Average difficulty adds 14x3 = 42 points to 0.65 -> 1.07, so 628 x 1.07 = 671.96!"
tags:
  - function-point
  - software-engineering
  - effort-estimation
  - ufp-caf
  - combined-bank
  - bibm
  - written
---

## Problem Statement

Given the following functional counts, compute the **Function Point (FP)** when all Complexity Adjustment Factors (CAF) and weighting factors are **average**:

- User Inputs (EI) = `50`
- User Outputs (EO) = `40`
- User Inquiries (EQ) = `35`
- User Files (ILF) = `6`
- External Interfaces (EIF) = `4`

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Estimating the Cost of Building a Custom House:** Imagine Rahim hires a contractor to build a new family house. Before pouring a single bag of cement, Rahim asks: *"How big is this job, and how much will it cost?"* Measuring by "how many bricks the workers might lay" does not work before construction starts because two different teams might use totally different brick sizes or wall styles.

**Scene 2 -- Counting What the Family Actually Uses:** Instead of guessing brick counts, the smart contractor counts five things the family will directly see and use:
1. **Front doors and entry gates** where people and supplies come in (medium effort: `4` work-units each).
2. **Finished rooms and reports** the house delivers out (slightly heavier: `5` work-units each).
3. **Quick service windows** where you ask a question and get an instant answer (medium: `4` work-units each).
4. **Big internal storage rooms** built inside the house (heavy work: `10` work-units each).
5. **Shared utility pipelines** connecting to neighboring buildings (fairly heavy: `7` work-units each).

Adding up every item multiplied by its work-unit gives the **base size** of the house on a normal, flat plot of land.

**Scene 3 -- Adjusting for Site Difficulty:** Next, the contractor checks `14` environmental conditions—like soil strength, drainage, earthquake safety, electricity stability, and delivery access. Each condition is scored from `0` (super easy) to `5` (extreme difficulty). Since Rahim's plot is completely **average** across all `14` checks, every single check scores `3`, giving `14 x 3 = 42` difficulty points. The contractor plugs `42` into a standard multiplier (`0.65 + 0.01 x 42 = 1.07`), nudging the base size up by `7%` to produce the final fair estimate!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Counting doors, rooms, windows, storage, and pipelines instead of bricks | **Function Point Analysis (FPA)** — measures software size from the user's functional view rather than Lines of Code (LOC). |
| Entry gates (`4`), Finished rooms (`5`), Quick windows (`4`), Storage rooms (`10`), Shared pipelines (`7`) | The 5 **Information Domain Counts** with **Average Weights**: **EI** (`4`), **EO** (`5`), **EQ** (`4`), **ILF** (`10`), **EIF** (`7`). |
| Base house size before checking site difficulty | **Unadjusted Function Point (UFP)** — weighted sum of the 5 functional counts. |
| `14` site conditions scored `0` to `5` (average = `3`) | **14 General System Characteristics (GSCs)**, summed as $\sum F_i$ (ranging from `0` to `70`). |
| The site difficulty multiplier (`1.07`) | **Complexity Adjustment Factor (CAF)** or Value Adjustment Factor (VAF): $\text{CAF} = 0.65 + 0.01 \times \sum F_i$. |
| Final adjusted project size (`671.96`) | **Adjusted Function Point (FP)** $= \text{UFP} \times \text{CAF}$. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Standard Function Point Weighting Table

| Measurement Parameter | Simple | **Average** | Complex |
|---|---:|---:|---:|
| External Inputs (User Input / EI) | 3 | **4** | 6 |
| External Outputs (User Output / EO) | 4 | **5** | 7 |
| External Inquiries (User Inquiry / EQ) | 3 | **4** | 6 |
| Internal Logical Files (User Files / ILF) | 7 | **10** | 15 |
| External Interface Files (EIF) | 5 | **7** | 10 |

### Step-by-Step Calculation

#### Step 1: Compute Unadjusted Function Points (UFP)
Using the **Average** weighting column (`4, 5, 4, 10, 7`):

| Parameter | Count | Average Weight | Weighted Score |
|---|---:|---:|---:|
| User Input (EI) | 50 | 4 | $50 \times 4 = 200$ |
| User Output (EO) | 40 | 5 | $40 \times 5 = 200$ |
| User Inquiries (EQ) | 35 | 4 | $35 \times 4 = 140$ |
| User Files (ILF) | 6 | 10 | $6 \times 10 = 60$ |
| External Interface (EIF) | 4 | 7 | $4 \times 7 = 28$ |
| **Total UFP** | | | **$628$** |

$$\text{UFP} = 200 + 200 + 140 + 60 + 28 = 628$$

#### Step 2: Sum the 14 Complexity Adjustment Values ($\sum F_i$)
There are $14$ General System Characteristics (data communications, performance, security, reusability, ease of installation, etc.), each rated on an integer scale from $0$ (no influence) to $5$ (essential/strong influence):

- $0$ = No influence, $1$ = Incidental, $2$ = Moderate, **$3$ = Average**, $4$ = Significant, $5$ = Essential.

Since all $14$ factors are **average** ($F_i = 3$ for every $i = 1 \dots 14$):

$$\sum_{i=1}^{14} F_i = 14 \times 3 = 42$$

#### Step 3: Compute the Complexity Adjustment Factor (CAF)

$$\text{CAF} = 0.65 + \left(0.01 \times \sum_{i=1}^{14} F_i\right)$$

$$\text{CAF} = 0.65 + (0.01 \times 42) = 0.65 + 0.42 = 1.07$$

#### Step 4: Compute Final Function Point (FP)

$$\text{FP} = \text{UFP} \times \text{CAF} = 628 \times 1.07$$

Check multiplication cleanly:
- $628 \times 1 = 628$
- $628 \times 0.07 = 43.96$
- $628 + 43.96 = \mathbf{671.96}$

**Final Answer:** $\mathbf{671.96\text{ Function Points}}$ (or $\approx 672\text{ FP}$ if rounded to the nearest integer).

### Why This Works & Why Not

- **Why Function Points beat Lines of Code (LOC) early in a project:** You can count inputs, outputs, inquiries, and files directly from the Software Requirements Specification (SRS) *before* writing any code—and the score is **programming-language independent** (the same banking feature has the same FP whether built in Java, Python, or C).
- **Why CAF ranges from `0.65` to `1.35`:** At minimum difficulty ($\sum F_i = 0$), $\text{CAF} = 0.65$ (a `-35%` adjustment); at maximum difficulty ($\sum F_i = 70$), $\text{CAF} = 1.35$ (a `+35%` adjustment). Notice that "average" (`3` out of `5`, not `2.5`) lands at `1.07` rather than `1.00`.
- **Why Function Points are not ideal for pure algorithm-heavy systems:** A compact scientific engine or compiler with only 1 input and 1 output but intense internal math gets underestimated by FPA because FPA counts external data boundaries rather than internal algorithmic complexity.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Write the 5 Average weights clearly (`EI=4, EO=5, EQ=4, ILF=10, EIF=7`) in a neat table and compute $\text{UFP} = 628$.
2. State explicitly that there are $14$ complexity factors, average rating $= 3$, so $\sum F_i = 14 \times 3 = 42$.
3. Write the formula $\text{CAF} = 0.65 + 0.01 \times \sum F_i = 1.07$.
4. Multiply $\text{FP} = 628 \times 1.07 = 671.96$ and box the final answer.

### High-Yield Exam Traps
1. **Mixing Up Average Weights for `ILF` (`10`) and `EIF` (`7`):** Internal files (`ILF`) cost *more* effort to maintain than external read-only interfaces (`EIF`), so `ILF = 10` is always bigger than `EIF = 7`.
2. **Using `2.5` Instead of `3` for Average Rating:** In standard FPA exams, "Average" on the `0–5` scale is always integer **`3`** (so $14 \times 3 = 42$, giving $\text{CAF} = 1.07$).
3. **Forgetting to Multiply by `0.01`:** Always write $0.65 + 0.01 \times 42 = 1.07$, never $0.65 + 42$!
