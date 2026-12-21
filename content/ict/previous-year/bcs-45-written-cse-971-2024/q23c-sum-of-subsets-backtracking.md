---
id: bcs45-cse-q23c
title: Sum of Subsets Backtracking (n=4, w={11,13,24,6}, m=30) & Solution Space Tree
track: ict
trackLabel: ICT & Computer
subject: algorithms
subjectLabel: Algorithms
topic: Backtracking & State-Space Trees
itemType: written
category: previous-year
examSlug: bcs-45-written-cse-971-2024
examInstitute: 45th BCS (BPSC)
examPost: Written Technical (CSE-971)
examYear: 2024
examDate: "2024-01-31"
examAuthority: BPSC
questionOrder: 22
hasErrata: false
inMistakeVault: true
quickSummary: "1. Given w = (11, 13, 24, 6) and target m = 30, ONLY TWO subsets sum to 30: {11, 13, 6} -> x = (1, 1, 0, 1) and {24, 6} -> x = (0, 0, 1, 1).\n2. Backtracking explores a binary state-space tree (left = include w_i, right = exclude w_i) and prunes dead branches using two bounds: (a) current sum s > m, or (b) s + remaining_sum < m.\n3. Worst-case time complexity is O(2^n) with O(n) recursion stack depth; pruning drastically cuts explored nodes."
memoryHook: "Left branch packs the item (1), right branch skips it (0); stop early whenever the bag overflows (s > 30) or even all leftover items can't reach 30 (s + rem < 30) -- leaving exactly {11, 13, 6} and {24, 6}."
version: 1
tags:
  - algorithms
  - backtracking
  - sum-of-subsets
  - state-space-tree
  - bcs-45
  - bpsc
  - written
---

## Problem Statement

Consider a **Sum of Subsets** problem with $n = 4$, $w = (w_1, w_2, w_3, w_4) = (11, 13, 24, 6)$, and target sum $m = 30$.

1. Find **all possible subsets** of $w$ that sum to $m$.
2. Draw the **possible solution space tree** of this problem and **indicate the answer nodes**.

## Real-Life Story Analogy (Zero Prerequisites)

Imagine you are packing a suitcase with an **exact airline weight voucher of 30 kg**, and you have 4 distinct boxes weighing **11 kg, 13 kg, 24 kg, and 6 kg**.

- For each box in order, you make a simple **Yes (1) / No (0)** choice: pack it or skip it.
- Instead of blindly trying all $2^4 = 16$ combinations, you use two smart **backtracking shortcuts (bounding rules)**:
  1. **Overflow Rule:** The instant your suitcase exceeds 30 kg (e.g., packing 11 + 13 + 24 = 48 kg), you **immediately back out** -- no future box can make it lighter!
  2. **Too-Light Rule:** If your current weight PLUS every remaining box combined still cannot reach 30 kg (e.g., after picking only 11 kg and skipping 13 and 24, only 6 kg remains: $11 + 6 = 17 < 30$), you **immediately back out** -- it is mathematically impossible to hit 30 kg down that path!

## Step 1: Independent Exhaustive Verification of All Subsets

Given $w = (w_1, w_2, w_3, w_4) = (11, 13, 24, 6)$, total weight $R = 11 + 13 + 24 + 6 = 54$, target $m = 30$:

- Checking valid combinations of $\{11, 13, 24, 6\}$:
  - $11 + 13 + 6 = 30$ $\implies$ **Solution 1:** $\{11, 13, 6\}$, fixed-tuple vector $x = (1, 1, 0, 1)$.
  - $24 + 6 = 30$ $\implies$ **Solution 2:** $\{24, 6\}$, fixed-tuple vector $x = (0, 0, 1, 1)$.
- All other $14$ subsets sum to $\{0, 6, 11, 13, 17, 19, 24, 24, 35, 37, 41, 43, 48, 54\} \neq 30$.

Therefore, there are **exactly 2 solution subsets**:
1. **$\{11, 13, 6\}$** $\rightarrow$ Solution Vector **$x = (1, 1, 0, 1)$**
2. **$\{24, 6\}$** $\rightarrow$ Solution Vector **$x = (0, 0, 1, 1)$**

## Step 2: Bounding Functions (Pruning Rules)

At any node at level $k$ with current accumulated sum $s$ and remaining unconsidered weight $r = \sum_{j=k}^{n} w_j$:

1. **Upper Bound (Exceeding Target):** Prune if $s > m$ (specifically, do not take the left branch if $s + w_k > m$).
2. **Lower Bound (Insufficient Remaining Weight):** Prune if $s + r < m$ (even taking *all* remaining items cannot reach $m$).
3. **Answer Node Condition:** If $s = m$, record the current subset as an **Answer Node** and backtrack.

## Step 3: Complete Backtracking Solution Space Tree

**Conventions:**
- Each node shows `(s, r)` where `s` = current sum so far, `r` = sum of remaining items not yet decided.
- **Left edge (`1`)** = include $w_k$; **Right edge (`0`)** = exclude $w_k$.
- **`[X]`** = Pruned/killed node (bounding condition fails); **`[ANS]`** = Answer node ($s = 30$).

```text
Level 0 (Start)                        (s=0, r=54)
                                      /           \
Level 1 (w1=11)               +11 (1)               skip (0)
                            (s=11, r=43)          (s=0, r=43)
                            /          \          /         \
Level 2 (w2=13)       +13 (1)        skip (0)  +13 (1)    skip (0)
                    (s=24, r=30)  (s=11, r=30) (s=13,r=30) (s=0, r=30)
                     /       \      /      \     /     \     /      \
Level 3 (w3=24)  +24(1)   skip(0)+24(1) skip(0)+24(1)skip(0)+24(1) skip(0)
                 (s=48)   (24,6) (s=35) (11,6) (s=37)(13,6)(24,6)  (0,6)
                [X >30]    /  \  [X >30][X <30][X>30][X<30] /  \  [X <30]
                          /    \                           /    \
Level 4 (w4=6)        +6(1)  skip(0)                   +6(1)  skip(0)
                     (s=30)  (s=24)                   (s=30)  (s=24)
                   [ANS #1] [X dead]                 [ANS #2] [X dead]
                  {11,13,6}                          {24, 6}
                  (1,1,0,1)                          (0,0,1,1)
```

### Node-by-Node Pruning Explanation

| Branch Path (`x1,x2,x3,x4`) | Subset | Sum `s` | Remaining `r` | Status & Reason |
|---|---|---|---|---|
| `(1, 1, 1, -)` | `{11, 13, 24}` | `48` | `6` | **Pruned** ($48 > 30$) |
| **`(1, 1, 0, 1)`** | **`{11, 13, 6}`** | **`30`** | **`0`** | **ANSWER NODE #1** ($s = m = 30$) |
| `(1, 1, 0, 0)` | `{11, 13}` | `24` | `0` | Dead end ($24 \neq 30$, no items left) |
| `(1, 0, 1, -)` | `{11, 24}` | `35` | `6` | **Pruned** ($35 > 30$) |
| `(1, 0, 0, -)` | `{11}` | `11` | `6` | **Pruned** ($s + r = 17 < 30$) |
| `(0, 1, 1, -)` | `{13, 24}` | `37` | `6` | **Pruned** ($37 > 30$) |
| `(0, 1, 0, -)` | `{13}` | `13` | `6` | **Pruned** ($s + r = 19 < 30$) |
| **`(0, 0, 1, 1)`** | **`{24, 6}`** | **`30`** | **`0`** | **ANSWER NODE #2** ($s = m = 30$) |
| `(0, 0, 1, 0)` | `{24}` | `24` | `0` | Dead end ($24 \neq 30$, no items left) |
| `(0, 0, 0, -)` | `{}` | `0` | `6` | **Pruned** ($s + r = 6 < 30$) |

*(Note on sorting order: If weights are first sorted in ascending order $w' = (6, 11, 13, 24)$, the exact same two subsets $\{6, 11, 13\}$ and $\{6, 24\}$ are found, and the classic sorted left-branch check $s + w_{k+1} \le m$ prunes even earlier. Keeping the problem's exact index order $(11, 13, 24, 6)$ directly maps each level to $w_1, w_2, w_3, w_4$.)*

## Clean Backtracking Implementation (Python)

```python
def sum_of_subsets(weights, target):
    results = []
    total_rem = sum(weights)

    def backtrack(idx, current_sum, remaining, chosen):
        if current_sum == target:
            results.append(list(chosen))
            return
        if idx == len(weights):
            return
        # Bound: cannot exceed target or fall short even with all remaining items
        if current_sum > target or current_sum + remaining < target:
            return

        w = weights[idx]
        # Left branch: include weights[idx]
        if current_sum + w <= target:
            chosen.append(w)
            backtrack(idx + 1, current_sum + w, remaining - w, chosen)
            chosen.pop()

        # Right branch: exclude weights[idx]
        if current_sum + (remaining - w) >= target:
            backtrack(idx + 1, current_sum, remaining - w, chosen)

    backtrack(0, 0, total_rem, [])
    return results

print(sum_of_subsets([11, 13, 24, 6], 30))
# Output: [[11, 13, 6], [24, 6]]
```

## Written Exam Blueprint & High-Frequency MCQ Traps

- **Full-Marks Written Structure:** (1) List given $n, w, m$ and total weight $r = 54$, (2) state the two bounding functions ($s + w_k \le m$ and $s + r \ge m$), (3) draw the labeled binary tree marking `1`/`0` edges, `(s, r)` values, pruned `[X]` branches, and boxed **Answer Nodes**, and (4) clearly state the final answer subsets `{11, 13, 6}` and `{24, 6}` with their binary tuples `(1, 1, 0, 1)` and `(0, 0, 1, 1)`.
- **MCQ Trap 1 (Forgetting to Verify Sums):** Always mentally add every candidate answer subset before writing it down -- `11 + 13 + 6 = 30` and `24 + 6 = 30`. Never include `{13, 24, 6}` (sums to 43!).
- **MCQ Trap 2 (Complexity Class):** Sum of Subsets is **NP-Complete** (as a decision problem); backtracking runs in $O(2^n)$ worst-case time, while pseudo-polynomial Dynamic Programming solves it in $O(n \cdot m)$ time.
- **MCQ Trap 3 (Fixed-Tuple vs. Variable-Tuple Tree):** A binary include/exclude tree is called a **Fixed-Tuple Size** state-space tree (each solution is an $n$-bit vector $x \in \{0,1\}^n$), which has at most $2^{n+1} - 1$ nodes total.
