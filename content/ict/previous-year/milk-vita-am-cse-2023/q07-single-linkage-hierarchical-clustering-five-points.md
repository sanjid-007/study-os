---
id: milkvita-2023-q7
title: Single-Linkage Hierarchical Clustering of Five 2D Points (Exact Distance Matrix)
track: ict
trackLabel: ICT & Computer
subject: ai-ml
subjectLabel: Artificial Intelligence & ML
topic: Unsupervised Learning & Hierarchical Clustering
itemType: written
category: previous-year
examSlug: milk-vita-am-cse-2023
examInstitute: Milk Vita
examPost: Assistant Manager (CSE/MIS)
examYear: 2023
questionOrder: 7
hasErrata: false
inMistakeVault: true
quickSummary: "1. Compute the Euclidean distance d = sqrt((x2 - x1)^2 + (y2 - y1)^2) for all 10 pairs among P1(0.07, 0.83), P2(0.85, 0.14), P3(0.66, 0.89), P4(0.49, 0.64), and P5(0.80, 0.46).\n2. The smallest pairwise distance is d(P3, P4) = sqrt(0.17^2 + 0.25^2) = sqrt(0.0914) = 0.3023 (smaller than d(P2, P5) = 0.3239 and d(P4, P5) = 0.3585).\n3. Therefore, the first two points grouped together are P3 and P4, and under Single Linkage each remaining point's distance to {P3, P4} becomes min(d(P3, X), d(P4, X))."
memoryHook: "Plot the 5 dots on a 1x1 map and stretch a ruler between every pair: P3(0.66, 0.89) and P4(0.49, 0.64) sit closest at 0.3023, so merge {P3, P4} first and measure single-linkage distances using the CLOSEST (minimum) member!"
version: 1
tags:
  - ai-ml
  - clustering
  - hierarchical-clustering
  - single-linkage
  - euclidean-distance
  - milk-vita
  - written
---

## Problem Statement

Consider the following five 2D data points:
- $P_1 = (0.07,\ 0.83)$
- $P_2 = (0.85,\ 0.14)$
- $P_3 = (0.66,\ 0.89)$
- $P_4 = (0.49,\ 0.64)$
- $P_5 = (0.80,\ 0.46)$

**Group the first two points** considering the **single-linkage hierarchical clustering** technique, and show how the distance matrix updates after the first merge.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Merging Five Villages into Neighborhood Teams:** Imagine five tiny villages (`P1, P2, P3, P4, P5`) marked on a square `1 km × 1 km` map. At the start, every village stands alone in its own 1-village team. You want to merge the **two closest villages** first to form the very first 2-village team!

**Scene 2 -- Measuring Every Pair with a Straight Ruler:** You measure the straight-line distance between every pair of villages:
- `P1` sits far to the top-left `(0.07, 0.83)`—far away from `P2` at the bottom-right `(0.85, 0.14)` (`1.04 km` apart!), and still `0.59 km` from `P3` and `0.46 km` from `P4`.
- Meanwhile, `P3(0.66, 0.89)` and `P4(0.49, 0.64)` are only **`0.302 km`** apart!
- The runner-up pair `P2(0.85, 0.14)` and `P5(0.80, 0.46)` is **`0.324 km`** apart—slightly farther than `0.302 km`!

So **`P3` and `P4`** win the first merge and join hands as team **`{P3, P4}`**!

**Scene 3 -- Measuring Distance to a Multi-Village Team ("Closest-Friend Rule"):** Now suppose you want to know how far village `P5` is from the new 2-village team `{P3, P4}`. Under the **closest-friend rule (single linkage)**, you check `P5`'s distance to `P3` (`0.452`) and to `P4` (`0.358`) and simply keep the **smaller** of the two (`0.358`)!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Starting with each village alone and merging closest pairs | **Agglomerative (Bottom-Up) Hierarchical Clustering**. |
| Straight-line ruler length between two $(x, y)$ map points | **Euclidean Distance**: $d(A, B) = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$. |
| Table listing all 10 pairwise ruler lengths | **Proximity / Distance Matrix** (symmetric, `0` on the diagonal). |
| Distance to a merged group = distance to its *closest* member | **Single-Linkage Criterion (MIN Linkage)**: $d(C_1, C_2) = \min_{a \in C_1,\, b \in C_2} d(a, b)$. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Step 1: Compute All 10 Pairwise Euclidean Distances

Using $d(P_i, P_j) = \sqrt{(x_j - x_i)^2 + (y_j - y_i)^2}$:

1. $d(P_1, P_2) = \sqrt{(0.85 - 0.07)^2 + (0.14 - 0.83)^2} = \sqrt{0.78^2 + (-0.69)^2} = \sqrt{0.6084 + 0.4761} = \sqrt{1.0845} \approx \mathbf{1.0414}$
2. $d(P_1, P_3) = \sqrt{(0.66 - 0.07)^2 + (0.89 - 0.83)^2} = \sqrt{0.59^2 + 0.06^2} = \sqrt{0.3481 + 0.0036} = \sqrt{0.3517} \approx \mathbf{0.5930}$
3. $d(P_1, P_4) = \sqrt{(0.49 - 0.07)^2 + (0.64 - 0.83)^2} = \sqrt{0.42^2 + (-0.19)^2} = \sqrt{0.1764 + 0.0361} = \sqrt{0.2125} \approx \mathbf{0.4610}$
4. $d(P_1, P_5) = \sqrt{(0.80 - 0.07)^2 + (0.46 - 0.83)^2} = \sqrt{0.73^2 + (-0.37)^2} = \sqrt{0.5329 + 0.1369} = \sqrt{0.6698} \approx \mathbf{0.8184}$
5. $d(P_2, P_3) = \sqrt{(0.66 - 0.85)^2 + (0.89 - 0.14)^2} = \sqrt{(-0.19)^2 + 0.75^2} = \sqrt{0.0361 + 0.5625} = \sqrt{0.5986} \approx \mathbf{0.7737}$
6. $d(P_2, P_4) = \sqrt{(0.49 - 0.85)^2 + (0.64 - 0.14)^2} = \sqrt{(-0.36)^2 + 0.50^2} = \sqrt{0.1296 + 0.2500} = \sqrt{0.3796} \approx \mathbf{0.6161}$
7. $d(P_2, P_5) = \sqrt{(0.80 - 0.85)^2 + (0.46 - 0.14)^2} = \sqrt{(-0.05)^2 + 0.32^2} = \sqrt{0.0025 + 0.1024} = \sqrt{0.1049} \approx \mathbf{0.3239}$
8. **$d(P_3, P_4) = \sqrt{(0.49 - 0.66)^2 + (0.64 - 0.89)^2} = \sqrt{(-0.17)^2 + (-0.25)^2} = \sqrt{0.0289 + 0.0625} = \sqrt{0.0914} \approx \mathbf{0.3023}$** *(MINIMUM!)*
9. $d(P_3, P_5) = \sqrt{(0.80 - 0.66)^2 + (0.46 - 0.89)^2} = \sqrt{0.14^2 + (-0.43)^2} = \sqrt{0.0196 + 0.1849} = \sqrt{0.2045} \approx \mathbf{0.4522}$
10. $d(P_4, P_5) = \sqrt{(0.80 - 0.49)^2 + (0.46 - 0.64)^2} = \sqrt{0.31^2 + (-0.18)^2} = \sqrt{0.0961 + 0.0324} = \sqrt{0.1285} \approx \mathbf{0.3585}$

### Step 2: Initial Euclidean Distance Matrix

| | **P1** | **P2** | **P3** | **P4** | **P5** |
|---|---|---|---|---|---|
| **P1** | `0` | `1.0414` | `0.5930` | `0.4610` | `0.8184` |
| **P2** | `1.0414` | `0` | `0.7737` | `0.6161` | `0.3239` |
| **P3** | `0.5930` | `0.7737` | `0` | **`0.3023`** | `0.4522` |
| **P4** | `0.4610` | `0.6161` | **`0.3023`** | `0` | `0.3585` |
| **P5** | `0.8184` | `0.3239` | `0.4522` | `0.3585` | `0` |

### Step 3: First Merge & Updated Single-Linkage Matrix

- **Smallest non-zero distance:** $d(P_3, P_4) = \mathbf{0.3023}$.
- **First Two Points Grouped Together:** **`P3` and `P4`** $\rightarrow$ Cluster **`{P3, P4}`**.

Now update distances to `{P3, P4}` using the **Single-Linkage (`min`)** rule:
- $d(\{P_3, P_4\}, P_1) = \min\big(d(P_3, P_1),\ d(P_4, P_1)\big) = \min(0.5930,\ 0.4610) = \mathbf{0.4610}$
- $d(\{P_3, P_4\}, P_2) = \min\big(d(P_3, P_2),\ d(P_4, P_2)\big) = \min(0.7737,\ 0.6161) = \mathbf{0.6161}$
- $d(\{P_3, P_4\}, P_5) = \min\big(d(P_3, P_5),\ d(P_4, P_5)\big) = \min(0.4522,\ 0.3585) = \mathbf{0.3585}$

| | **P1** | **P2** | **{P3, P4}** | **P5** |
|---|---|---|---|---|
| **P1** | `0` | `1.0414` | `0.4610` | `0.8184` |
| **P2** | `1.0414` | `0` | `0.6161` | **`0.3239`** |
| **{P3, P4}** | `0.4610` | `0.6161` | `0` | `0.3585` |
| **P5** | `0.8184` | **`0.3239`** | `0.3585` | `0` |

*(Bonus check: If asked to continue to the 2nd merge, the next smallest distance is $d(P_2, P_5) = 0.3239$, merging `{P2, P5}`!)*

### Why This Works & Why Not

- **Why the first merge is ALWAYS identical across Single, Complete, and Average Linkage:** Before the very first merge, every cluster has only **1 point**, so `min`, `max`, and `average` distance between singletons all equal the plain Euclidean distance! The single-linkage (`min`) rule kicks in immediately **after** the first merge when computing distances from `{P3, P4}` to every remaining point.
- **Why quick coordinate sanity checks prevent arithmetic blunders:** Notice `P1(0.07, 0.83)` and `P3(0.66, 0.89)` differ by `0.59` in $x$ alone, so their distance MUST be at least `0.59`! Always check $\max(|\Delta x|, |\Delta y|) \le d \le |\Delta x| + |\Delta y|$—it catches calculator typos instantly!
- **Trade-off of Single Linkage:** Great at finding non-spherical/elongated shapes, yet vulnerable to the **chaining effect** (merging two distant clusters via a thin bridge of noisy points).

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. State the **Euclidean distance formula** $d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$ and the **Single-Linkage rule** $d(A \cup B, C) = \min(d(A, C), d(B, C))$.
2. Show the exact symmetric $5 \times 5$ **Initial Distance Matrix** (verify every entry!).
3. Clearly state the minimum distance **$d(P_3, P_4) = 0.3023$** and box the first merged cluster: **`{P3, P4}`**.
4. Show the updated $4 \times 4$ Single-Linkage Distance Matrix to demonstrate full mastery of single-linkage merging.

### High-Yield Exam Traps
1. **Arithmetic Errors in Distance Matrix:** Double-check that every distance satisfies $d \ge |\Delta x|$ and $d \ge |\Delta y|$! For example, `P1(0.07, 0.83)` to `P3(0.66, 0.89)` has $|\Delta x| = 0.59$, so $d(P_1, P_3)$ can NEVER be `0.24`—it is `0.5930`!
2. **Using `max` Instead of `min` When Updating Distances:** `max` is **Complete Linkage**; **Single Linkage** ALWAYS takes **`min`**!
3. **Forgetting to Take the Square Root:** Leaving squared distances ($0.0914$ vs $0.1049$) still identifies the closest pair `(P3, P4)`, yet written exams expect the actual Euclidean distances (`0.3023`, `0.3239`, etc.) inside the matrix!
