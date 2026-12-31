---
id: bpsc-ap-cse-2023-q5b
title: Does a Greedy Algorithm Always Achieve an Optimal Solution? Conditions for Optimality
track: ict
trackLabel: ICT & Computer
subject: algorithms
subjectLabel: Algorithms
topic: Greedy Algorithms, Counterexamples & Optimality Conditions
itemType: written
category: previous-year
difficulty: medium
examSlug: bpsc-ap-cse-2023
examInstitute: "BPSC (Multiple Ministry)"
examPost: "Assistant Programmer (CSE)"
examYear: 2023
examDate: "2023-07-19"
examAuthority: "BPSC"
questionOrder: 10
hasErrata: false
inMistakeVault: false
quickSummary: "1. No — a greedy algorithm does NOT always achieve a globally optimal solution because making the best immediate local choice without backtracking can trap you in a worse overall outcome (e.g., Coin Change with {1, 3, 4} for target 6 gives 4+1+1 = 3 coins instead of optimal 3+3 = 2 coins).\n2. A greedy algorithm guarantees a globally optimal solution when the problem satisfies TWO properties: (1) the Greedy-Choice Property and (2) Optimal Substructure.\n3. Classic problems where Greedy IS guaranteed optimal include Huffman Coding, Activity/Interval Scheduling, Prim's and Kruskal's MST, Fractional Knapsack, and Dijkstra's Shortest Path (non-negative weights)."
memoryHook: "Climbing a foggy mountain by always stepping straight uphill (Greedy) gets you stuck on a small foothill instead of Mount Everest — unless the landscape has only one smooth peak (Greedy-Choice Property + Optimal Substructure)!"
version: 1
tags:
  - greedy-algorithm
  - greedy-choice-property
  - optimal-substructure
  - counterexample
  - algorithms
  - bpsc-ap-cse
  - bpsc
  - written
---

## Problem Statement

Does a **greedy algorithm always achieve an optimal solution**? If not, **when does the greedy approach achieve an optimal solution**? *(5 marks)*

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 — The Shopkeeper's Short-Sighted Coin Trick:** Imagine a tiny island whose only coins are **1-taka**, **3-taka**, and **4-taka** coins. A customer needs exactly **6 taka** in change using the *fewest possible coins*. A hasty shopkeeper uses a simple "grab the biggest coin right now" rule:
- First, he grabs the biggest coin that fits: a **4-taka** coin (leaving 2 taka).
- Next, 4 and 3 are too big for 2 taka, so he grabs a **1-taka** coin, and then another **1-taka** coin.
- Total handed out: `4 + 1 + 1` = **3 coins**!
Yet a calmer clerk pauses and hands out just `3 + 3` = **2 coins**! Grabbing the biggest-looking coin immediately locked the hasty shopkeeper out of the truly best answer.

**Scene 2 — When the Quick Rule DOES Win Every Time:** Now imagine a completely different game: filling a travel suitcase with loose spices (saffron, cinnamon, pepper) that you are allowed to scoop in *any fraction* by the gram. Here, scooping as much of the highest-value-per-gram spice first (saffron) until the jar runs out, then moving to the second-highest (cinnamon), **can NEVER hurt you later** — and whatever empty space remains in the suitcase is just a smaller version of the exact same spice-packing puzzle! In that kind of problem, the best local choice *is* guaranteed to build the best final answer.

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
|---|---|
| Grabbing the biggest coin immediately without rethinking | **Greedy Algorithm** — makes the locally optimal choice at each step, never backtracks. |
| Coins `{1, 3, 4}` failing on target `6` (`4+1+1` vs. `3+3`) | **Counterexample** proving Greedy does **NOT** always yield a globally optimal solution. |
| Scooping highest-value-per-gram spice first can never hurt future steps | **Greedy-Choice Property** — a locally optimal choice is guaranteed to be part of a globally optimal solution. |
| Remaining suitcase space is a smaller identical puzzle | **Optimal Substructure** — optimal solution to the whole problem contains optimal solutions to its remaining subproblems. |
| Loose spices (splittable) vs. sealed whole gold bars (unsplittable) | **Fractional Knapsack** (Greedy = Optimal!) vs. **0/1 Knapsack** (Greedy FAILS $\implies$ needs Dynamic Programming!). |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Part 1: Does a Greedy Algorithm Always Achieve an Optimal Solution?

**No.** A greedy algorithm builds a solution step by step, always selecting the option that looks best **locally at the current step** without considering future consequences or reconsidering past choices. While this makes greedy algorithms fast and simple, a locally optimal choice can block a globally optimal solution.

#### Concrete Counterexample 1: Coin Change Problem
- **Coin denominations:** $\{1, 3, 4\}$, **Target amount:** $6$ (minimize number of coins).
- **Greedy solution:** Picks largest coin $\le 6$ (`4`), then `1`, then `1` $\implies 4 + 1 + 1 = 6$ (**3 coins**).
- **True optimal solution:** $3 + 3 = 6$ (**2 coins**). $\implies$ **Greedy FAILS!**

#### Concrete Counterexample 2: 0/1 Knapsack Problem
- **Capacity:** $W = 50$. Items:
  - Item 1: weight $10$, value $60$ (ratio $= 6.0$)
  - Item 2: weight $20$, value $100$ (ratio $= 5.0$)
  - Item 3: weight $30$, value $120$ (ratio $= 4.0$)
- **Greedy (highest value/weight ratio first):** Takes Item 1 ($w=10$) + Item 2 ($w=20$), leaving capacity $20$ (Item 3 won't fit!) $\implies$ Total Value = **$160$**.
- **True optimal solution:** Takes Item 2 ($w=20$) + Item 3 ($w=30$) = weight $50$ $\implies$ Total Value = **$220$**. $\implies$ **Greedy FAILS!**

### Part 2: When Does the Greedy Approach Guarantee an Optimal Solution?

A greedy algorithm is **guaranteed** to produce a globally optimal solution when the problem satisfies **two mathematical properties**:

1. **Greedy-Choice Property:**
   - A globally optimal solution can be reached by making a **locally optimal (greedy) choice** at the current step without needing to solve subproblems first or ever undo that choice later.
   - *(This is what separates Greedy from Dynamic Programming: DP must examine all subproblem choices before deciding, whereas Greedy decides immediately.)*

2. **Optimal Substructure Property:**
   - An optimal solution to the overall problem contains within it **optimal solutions to its subproblems**.
   - After making the greedy choice, combining that choice with an optimal solution to the remaining reduced subproblem produces an optimal solution to the original problem.

### Classic Problems Where Greedy Achieves Guaranteed Optimality

| Problem | Greedy Rule at Each Step | Time Complexity |
|---|---|---|
| **Fractional Knapsack** | Pick item with highest $\text{value}/\text{weight}$ ratio (take fraction if needed) | $O(n \log n)$ |
| **Activity / Interval Scheduling** | Pick compatible activity with the **earliest finish time** | $O(n \log n)$ |
| **Huffman Coding** | Repeatedly merge the two symbols with the **lowest frequencies** | $O(n \log n)$ |
| **Minimum Spanning Tree (Kruskal's / Prim's)** | Always add the **minimum-weight safe edge** that avoids forming a cycle | $O(E \log V)$ |
| **Dijkstra's Shortest Path** *(weights $\ge 0$)* | Repeatedly finalize the unvisited vertex with the **smallest tentative distance** | $O((V + E) \log V)$ |

### Why This Works & Why Not

- **Why Fractional Knapsack works while 0/1 Knapsack fails:** When items can be divided continuously (Fractional), you never waste leftover suitcase space — replacing any gram of lower-ratio item with a gram of higher-ratio item strictly improves value (exchange argument proof!). When items are indivisible (0/1), picking a small high-ratio item can leave awkward dead space that blocks a better whole-item combination.
- **Why greedy algorithms are still used even when suboptimal:** For NP-hard problems (like Traveling Salesperson or Set Cover), greedy heuristics run in polynomial time and provide fast, good-enough **approximation solutions** when exact optimization would take centuries.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Answer the first question bluntly in Line 1: **"No, a greedy algorithm does not always achieve a globally optimal solution."**
2. Give **one crisp numerical counterexample** (Coin Change `{1, 3, 4}` for target `6`, or 0/1 Knapsack) proving why Greedy fails.
3. State and clearly define the **two required optimality properties**: **(1) Greedy-Choice Property** and **(2) Optimal Substructure Property**.
4. List **4 classic optimal greedy examples** (Huffman Coding, Activity/Interval Selection, Prim's/Kruskal's MST, Fractional Knapsack).

### High-Yield Exam Traps
- **Trap 1 — Listing ONLY Optimal Substructure:** Optimal Substructure alone is NOT enough! Both Dynamic Programming and Greedy need Optimal Substructure — what uniquely makes Greedy optimal is the **Greedy-Choice Property**!
- **Trap 2 — Listing "0/1 Knapsack" or "Dijkstra with negative edges" as optimal Greedy problems:** Greedy is optimal for **Fractional Knapsack** (NOT 0/1 Knapsack) and for **Dijkstra only when edge weights are non-negative**!
