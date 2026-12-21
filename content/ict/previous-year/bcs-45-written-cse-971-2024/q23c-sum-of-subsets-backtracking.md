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
quickSummary: "1. Given w = (11, 13, 24, 6) and target m = 30, ONLY TWO subsets sum to 30: {11, 13, 6} -> x = (1, 1, 0, 1) and {24, 6} -> x = (0, 0, 1, 1).\n2. Backtracking explores a binary state-space tree (left = include w_i, right = exclude w_i) and prunes dead branches using two bounds: (a) current sum s > m, or (b) s + remaining_sum < m.\n3. Worst-case time complexity is O(2^n) with O(n) recursion stack depth; pruning cuts useless subtrees early."
memoryHook: "Packing a 30 kg exact-voucher trunk with boxes (11, 13, 24, 6): step back the instant your trunk overflows 30 kg or even all leftover boxes can't reach 30 kg -- leaving exactly {11, 13, 6} and {24, 6}."
version: 2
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

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine you won a special airline shipping voucher that ships one sealed trunk **completely free** -- with one quirky catch: the trunk must weigh **EXACTLY 30 kilograms** (not 29 kg, not 31 kg!). Sitting on your bedroom floor are **four sealed gift boxes** weighing **11 kg**, **13 kg**, **24 kg**, and **6 kg** (54 kg total). You are not allowed to cut a box in half; for each box, you either **pack it (`Yes`)** or **leave it on the floor (`No`)**.

**Scene 1 -- Why Blind Guesswork Wastes Effort:**
You could blindly pack and weigh all 16 possible combinations of those four boxes one by one. For 4 boxes that is merely annoying, yet for 30 boxes there would be over a **billion** combinations! Even worse, why on earth would you finish packing the 4th box when your scale already screams **48 kg** after box 3?

**Scene 2 -- Walking Forward and Stepping Back With Two Smart Stop-Signs:**
Instead of blind guesswork, you work box-by-box in order (`11`, then `13`, then `24`, then `6`), keeping two running numbers on a notepad: **how heavy your trunk is right now**, and **how much weight is still sitting undecided on the floor**. Before wasting a single second going deeper, you obey two common-sense stop-signs:
1. **The Overflow Stop-Sign:** The instant adding a box pushes your trunk **over 30 kg**, STOP and put that box right back down! Since every remaining box weighs more than zero, future boxes can only make an overweight trunk heavier -- never lighter.
2. **The Too-Light Stop-Sign:** The instant your current trunk weight **plus EVERY remaining box on the floor** still adds up to **less than 30 kg**, STOP and step backward! Even if you dumped every leftover box inside, you still could not reach 30 kg.

**Scene 3 -- Watching Our Exact Four Boxes Play Out:**
Let's watch you pack!
- Start empty (`0 kg`, with `54 kg` on the floor).
- First try **packing 11 kg** -> trunk is `11 kg`, `43 kg` left.
  - Next try **packing 13 kg** -> trunk is `24 kg`, `30 kg` left (`24` and `6`).
    - Try packing **24 kg** -> `24 + 24 = 48 kg > 30 kg`! **Overflow Stop-Sign!** Put 24 kg back immediately without even glancing at the 6 kg box.
    - Step back and **skip 24 kg** -> trunk stays `24 kg`, only `6 kg` left.
      - Try packing **6 kg** -> `24 + 6 = 30 kg`! **JACKPOT #1: `{11, 13, 6}`!** Record it, then step back to hunt for any other winning combinations.
      - Skipping 6 kg leaves `24 kg` with nothing left -> dead end.
  - Step back to `11 kg` and **skip 13 kg** -> trunk is `11 kg`, `30 kg` left (`24` and `6`).
    - Packing **24 kg** gives `35 kg > 30 kg` (**Overflow Stop-Sign!**).
    - Skipping **24 kg** leaves `11 kg` with only `6 kg` on the floor (`11 + 6 = 17 < 30` -- **Too-Light Stop-Sign!**). Step back!
- Now step all the way back to the empty trunk and **skip 11 kg** -> trunk is `0 kg`, `43 kg` left.
  - Try **packing 13 kg** -> trunk is `13 kg`, `30 kg` left: packing `24` overflows (`37 > 30`), while skipping `24` leaves `13 + 6 = 19 < 30` (too light!). Both die right away.
  - Step back and **skip 13 kg** -> trunk is `0 kg`, `30 kg` left (`24` and `6`):
    - Try **packing 24 kg** -> trunk is `24 kg`, `6 kg` left.
      - Try **packing 6 kg** -> `24 + 6 = 30 kg`! **JACKPOT #2: `{24, 6}`!**
      - Skipping 6 kg leaves `24 kg` -> dead end.
    - Skipping **24 kg** leaves `0 kg` with only `6 kg` left (`0 + 6 = 6 < 30` -- **Too-Light Stop-Sign!**).

Every dead branch was chopped off early, and you are **100% mathematically sure** there are **only two** winning combinations: **`{11, 13, 6}`** and **`{24, 6}`**!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Making a Yes/No packing choice for each box in order | **Fixed-Tuple Binary State-Space Tree** -- each level $k$ branches on $x_k \in \{1, 0\}$ (include vs. exclude $w_k$) |
| Notepad pair `(current weight, undecided floor weight)` | **State Parameters `(s, r)`** -- accumulated sum $s$ and remaining sum $r = \sum_{j=k}^n w_j$ |
| Walking forward one box at a time, then stepping back on dead ends | **Backtracking (Depth-First Search with Undo)** -- explores DFS and restores state on failure |
| Overflow Stop-Sign (trunk exceeds 30 kg) | **Upper Bounding Function ($s + w_k > m$)** -- prunes any left branch that overshoots target $m$ |
| Too-Light Stop-Sign (current + all remaining < 30 kg) | **Lower Bounding Function ($s + r < m$)** -- prunes any branch that cannot reach $m$ even taking everything left |
| Chopping off hopeless sub-choices early | **Pruning (Killing Non-Promising Nodes)** -- eliminates entire subtrees without visiting their leaves |
| Hitting exact 30 kg (`{11, 13, 6}` and `{24, 6}`) | **Answer Nodes / Solution Vectors** -- $x = (1, 1, 0, 1)$ and $x = (0, 0, 1, 1)$ |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Step 1: Exhaustive Verification of All Subsets

Given $n = 4$, $w = (w_1, w_2, w_3, w_4) = (11, 13, 24, 6)$, total sum $R = 11 + 13 + 24 + 6 = 54$, and target sum $m = 30$:

Checking all $2^4 = 16$ subsets confirms:
- **$11 + 13 + 6 = 30$** $\implies$ **Subset 1:** $\{11, 13, 6\}$, fixed-tuple solution vector **$x = (1, 1, 0, 1)$**.
- **$24 + 6 = 30$** $\implies$ **Subset 2:** $\{24, 6\}$, fixed-tuple solution vector **$x = (0, 0, 1, 1)$**.
- Every other subset sums to one of $\{0, 6, 11, 13, 17, 19, 24, 24, 35, 37, 41, 43, 48, 54\} \neq 30$.

**Verified Answer to Part 1:** There are **exactly 2 possible subsets** summing to $m = 30$:
1. **$\{11, 13, 6\}$** $\rightarrow$ $x = (1, 1, 0, 1)$
2. **$\{24, 6\}$** $\rightarrow$ $x = (0, 0, 1, 1)$

### Step 2: Formal Bounding Functions (Pruning Conditions)

At level $k$ ($1 \le k \le n$), with current partial sum $s = \sum_{j=1}^{k-1} w_j x_j$ and remaining sum $r = \sum_{j=k}^{n} w_j$:

1. **Answer Node Condition:** If $s = m$, output the current vector $x$ (marking remaining $x_j = 0$) and backtrack.
2. **Left Branch (`x_k = 1`, include $w_k$) Feasibility:** Generate the left child only if:
   $$s + w_k \le m$$
   *(If $s + w_k > m$, prune immediately -- Upper Bound violation.)*
3. **Right Branch (`x_k = 0`, exclude $w_k$) Feasibility:** Generate the right child only if:
   $$s + (r - w_k) \ge m$$
   *(If $s + (r - w_k) < m$, prune immediately -- Lower Bound violation.)*

### Step 3: Complete Backtracking Solution Space Tree (With Answer Nodes Indicated)

**Tree Legend:**
- Each node displays `(s, r)` where `s` = current sum so far and `r` = sum of remaining undecided items.
- **Left edge (`1`)** = include $w_k$; **Right edge (`0`)** = exclude $w_k$.
- **`[X]`** = Pruned (killed) node; **`[ANS]`** = **Answer Node** ($s = 30$).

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

### Node-by-Node Pruning Trace Table

| Path `(x1, x2, x3, x4)` | Chosen Subset | Current Sum `s` | Remaining `r` | Decision & Exact Bound Checked |
|---|---|---|---|---|
| `(1, 1, 1, -)` | `{11, 13, 24}` | `48` | `6` | **Pruned `[X]`** -- Upper Bound fails ($48 > 30$) |
| **`(1, 1, 0, 1)`** | **`{11, 13, 6}`** | **`30`** | **`0`** | **ANSWER NODE #1** ($s = m = 30$) |
| `(1, 1, 0, 0)` | `{11, 13}` | `24` | `0` | Dead leaf ($s + r = 24 < 30$) |
| `(1, 0, 1, -)` | `{11, 24}` | `35` | `6` | **Pruned `[X]`** -- Upper Bound fails ($35 > 30$) |
| `(1, 0, 0, -)` | `{11}` | `11` | `6` | **Pruned `[X]`** -- Lower Bound fails ($11 + 6 = 17 < 30$) |
| `(0, 1, 1, -)` | `{13, 24}` | `37` | `6` | **Pruned `[X]`** -- Upper Bound fails ($37 > 30$) |
| `(0, 1, 0, -)` | `{13}` | `13` | `6` | **Pruned `[X]`** -- Lower Bound fails ($13 + 6 = 19 < 30$) |
| **`(0, 0, 1, 1)`** | **`{24, 6}`** | **`30`** | **`0`** | **ANSWER NODE #2** ($s = m = 30$) |
| `(0, 0, 1, 0)` | `{24}` | `24` | `0` | Dead leaf ($s + r = 24 < 30$) |
| `(0, 0, 0, -)` | `{}` | `0` | `6` | **Pruned `[X]`** -- Lower Bound fails ($0 + 6 = 6 < 30$) |

*(Note on ordering: Keeping the exam prompt's exact order $(11, 13, 24, 6)$ maps Levels 1-4 cleanly to $w_1, w_2, w_3, w_4$. If sorted ascending as $(6, 11, 13, 24)$ first, the exact same two subsets $\{6, 11, 13\}$ and $\{6, 24\}$ appear, and ascending order enables the even tighter lookahead prune $s + w_{k+1} > m$ earlier in the tree.)*

### Clean Backtracking Reference Implementation (Python)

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

### Complexity Analysis & Why This Works / Why Not Other Approaches

- **Time & Space Complexity:** Worst-case time is $O(2^n)$ (when almost no branches prune), with $O(n)$ recursion stack depth. In practice, pruning skips huge portions of the tree.
- **Why Backtracking Over Brute Force:** Brute force always inspects all $2^n$ subsets even when the first two elements already overshoot $m$; backtracking cuts entire subtrees the instant $s + w_k > m$ or $s + r < m$, and still finds **every** valid subset cleanly.
- **Why NOT Greedy Algorithms:** A greedy strategy (e.g., always grabbing the largest item that fits) **fails completely** on Sum of Subsets! Example: given $w = \{24, 13, 11, 6\}$ and $m = 30$, greedy finds `{24, 6}`, **missing** `{11, 13, 6}`; even worse, on $w = \{20, 15, 15\}$ and $m = 30$, greedy picks `20` first and gets stuck failing to find `{15, 15}` at all!
- **When Dynamic Programming Beats Backtracking:** If the question only asks *"Does ANY subset sum to $m$?"* (Yes/No decision) and $m$ is modest, Dynamic Programming runs in **pseudo-polynomial $O(n \cdot m)$** time using a boolean DP table. However, when $m$ is gigantic (e.g., $m = 10^9$) or we must **enumerate all subsets**, Backtracking with pruning (or Meet-in-the-Middle in $O(2^{n/2})$) is preferred.

## 4. Written Exam Blueprint & Common Traps

- **Full-Marks Written Structure:**
  1. Write out the given values ($n = 4, w = (11, 13, 24, 6), m = 30, R = 54$) and state the **two exact solution subsets** (`{11, 13, 6}` and `{24, 6}`) along with their binary solution vectors `(1, 1, 0, 1)` and `(0, 0, 1, 1)`.
  2. Explicitly state the **two bounding functions** ($s + w_k \le m$ and $s + r \ge m$).
  3. Draw a neat, spacious **4-level binary state-space tree** with `1`/`0` edge labels, `(s, r)` node pairs, `[X]` pruning reasons (`>30` / `<30`), and clearly boxed **`[ANS #1]`** and **`[ANS #2]`** nodes.
  4. Close with a 1-line complexity note: worst-case $O(2^n)$ time, $O(n)$ stack space, NP-Complete decision class.
- **Common Trap 1 (Arithmetic Slip on Candidate Subsets):** Always double-check every claimed answer node by adding it up! (`11 + 13 + 6 = 30`, `24 + 6 = 30`; do NOT accidentally write `{13, 24, 6}`, which equals 43!).
- **Common Trap 2 (Forgetting to Stop/Prune Dead Branches):** Drawing all 16 leaves without showing where `s > 30` or `s + r < 30` prunes the tree turns a Backtracking diagram into plain Brute Force and loses marks.
- **Common Trap 3 (Fixed-Tuple vs. Variable-Tuple Formulation):** The binary include/exclude tree drawn here is the **Fixed-Tuple Size** state-space tree (every path is an $n$-bit vector $x \in \{0, 1\}^n$ with at most $2^{n+1} - 1$ nodes).
