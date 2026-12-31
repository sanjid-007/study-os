---
id: bpsc-ap-cse-2023-q5a
title: How Dynamic Programming Relates to Divide and Conquer Approach
track: ict
trackLabel: ICT & Computer
subject: algorithms
subjectLabel: Algorithms
topic: Dynamic Programming vs. Divide and Conquer
itemType: written
category: previous-year
difficulty: medium
examSlug: bpsc-ap-cse-2023
examInstitute: "BPSC (Multiple Ministry)"
examPost: "Assistant Programmer (CSE)"
examYear: 2023
examDate: "2023-07-19"
examAuthority: "BPSC"
questionOrder: 9
hasErrata: false
inMistakeVault: false
quickSummary: "1. Both Dynamic Programming (DP) and Divide & Conquer (D&C) break a big problem into smaller subproblems of the same structure and combine subproblem results to solve the original problem.\n2. The decisive difference is whether subproblems overlap: D&C solves INDEPENDENT (non-overlapping) subproblems recursively (like Merge Sort & Binary Search), whereas DP solves OVERLAPPING subproblems by saving each answer once in a table (Memoization or Tabulation).\n3. Using DP on overlapping subproblems like Fibonacci prevents exponential duplicate work, slashing complexity from O(2^n) down to O(n)."
memoryHook: "Divide & Conquer is like mowing a lawn split into separate non-overlapping halves (each half is mowed once), while Dynamic Programming is like calculating a family tree's shared ancestors — write each person's answer in a notebook once so you never recount the same grandparent a thousand times!"
version: 1
tags:
  - dynamic-programming
  - divide-and-conquer
  - overlapping-subproblems
  - memoization
  - algorithms
  - bpsc-ap-cse
  - bpsc
  - written
---

## Problem Statement

How does **dynamic programming** relate with **divide and conquer** approach? *(5 marks)*

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 — Two Ways to Solve a Huge Puzzle:** Suppose your boss gives you two different weekend tasks, and for *both* tasks you use the same smart golden rule: **never tackle a giant problem in one gulp — break it into smaller pieces, solve the smaller pieces, and stitch their answers together.**

**Scene 2 — Task A: Counting Bricks in Two Separate Rooms:** In the first task, you must count all the bricks in an apartment with a Left Wing and a Right Wing. You split the job cleanly down the middle: Helper 1 counts the Left Wing, Helper 2 counts the Right Wing, and you simply add their two totals together. Notice that **zero bricks belong to both wings** — the Left Wing and Right Wing never share a single piece of work, so neither helper ever needs to ask the other what they already counted!

**Scene 3 — Task B: Finding the Cheapest Bus Route Through Shared Junctions:** In the second task, you must find the cheapest bus route from City A to City Z across a dense highway web. Almost every route from City A passes through the exact same busy central junction, City M! If you blindly send helpers down every possible path without keeping a shared whiteboard, fifty different helpers will re-calculate *"cheapest path from City M to City Z"* fifty separate times! Instead, the very first helper who solves City M writes `City M -> Z = 120 BDT` on a whiteboard. Every helper who reaches City M afterward simply glances at the whiteboard in one second and reuses the answer immediately!

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
|---|---|
| Breaking a big task into smaller versions of itself & combining answers | **Shared Core Principle** of both **Divide & Conquer** and **Dynamic Programming** (**Optimal Substructure**). |
| Left Wing and Right Wing sharing zero bricks | **Independent (Non-Overlapping) Subproblems** $\implies$ **Divide & Conquer** (Merge Sort, Quick Sort, Binary Search). |
| Fifty bus routes all passing through the exact same City M | **Overlapping Subproblems** $\implies$ **Dynamic Programming** (Fibonacci, 0/1 Knapsack, LCS, Floyd-Warshall). |
| Writing `City M -> Z = 120 BDT` on a shared whiteboard so nobody recalculates | **Memoization (Top-Down Caching)** or **Tabulation (Bottom-Up Table Filling)**. |
| Recalculating City M fifty times without a whiteboard | **Exponential Redundant Recursion** (e.g., naive recursive Fibonacci $O(2^n)$ vs. DP $O(n)$). |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### How Dynamic Programming Relates to Divide and Conquer

**Dynamic Programming (DP)** can be thought of as an **extension / optimization of Divide and Conquer** specifically designed for problems whose subproblems **repeat (overlap)**!

#### 1. Similarities (What Connects Them)
- **Problem Decomposition:** Both break a complex problem of size $n$ into smaller instances of the same problem.
- **Combination:** Both combine solutions of subproblems to construct the solution to the original problem.
- **Optimal Substructure:** In optimization settings, both rely on the property that an optimal global solution is built from optimal subproblem solutions.

#### 2. Key Differences (Where They Diverge)

| Dimension | Divide and Conquer (D&C) | Dynamic Programming (DP) |
|---|---|---|
| **Subproblem Nature** | **Independent / Disjoint** (no subproblem is solved twice) | **Overlapping** (same subproblems recur repeatedly) |
| **Storing Subproblem Answers** | Not stored; solved freshly on every recursive call | **Stored in a table/cache** so each unique subproblem is computed **exactly once** |
| **Typical Approach** | Strictly **Top-Down** (recursion) | **Top-Down with Memoization** OR **Bottom-Up Tabulation** (iterative) |
| **Primary Goal** | Structural decomposition / faster sorting & searching | Avoiding exponential recomputation in optimization & counting problems |
| **Memory Overhead** | Recursion call stack (often $O(\log n)$) | Extra DP table space (often $O(n)$ or $O(n^2)$) |
| **Classic Examples** | Merge Sort, Quick Sort, Binary Search, Strassen's Matrix Multiplication | Fibonacci, 0/1 Knapsack, Longest Common Subsequence (LCS), Matrix Chain Multiplication, Floyd-Warshall |

### Concrete Visual Proof: Fibonacci `fib(5)` Under D&C vs. DP

```text
Naive Divide & Conquer Recursion Tree for fib(5):
                    fib(5)
                  /        \
             fib(4)         fib(3)          <-- fib(3) computed TWICE!
            /      \       /      \
        fib(3)    fib(2) fib(2)  fib(1)     <-- fib(2) computed THREE times!
       /     \
    fib(2)  fib(1)

  Naive D&C: T(n) = T(n-1) + T(n-2) + O(1)  =>  O(2^n)  (Exponential!)
  DP Table:  dp[0]=0, dp[1]=1, dp[i]=dp[i-1]+dp[i-2]  =>  O(n)  (Linear!)
```

- Under **Divide & Conquer**, `fib(2)` is computed 3 times for `n = 5` (and millions of times for `n = 40`).
- Under **Dynamic Programming**, each `dp[0..n]` entry is computed **once** and reused in $O(1)$ time!

### Why This Works & Why Not

- **Why you should NOT use DP on Merge Sort:** In Merge Sort, sorting indices `[0..3]` and `[4..7]` never shares a single subarray — caching subarray results in a DP table would waste memory and lookup overhead with **zero** cache hits!
- **Why you MUST upgrade D&C to DP when subproblems overlap:** Whenever the recursion tree contains repeated nodes (overlapping subproblems), plain D&C blows up to exponential time $O(2^n)$, whereas adding a memo table or bottom-up DP array collapses it to polynomial time ($O(n)$ or $O(n^2)$).

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Explicitly address the *"how they relate"* wording first: state their **shared foundation** (breaking into subproblems + combining solutions).
2. State the **core separating criterion**: **independent (non-overlapping) subproblems** (D&C) vs. **overlapping subproblems + optimal substructure** (DP).
3. Explain DP's two implementation styles (**Memoization** top-down and **Tabulation** bottom-up) and D&C's 3 steps (**Divide, Conquer, Combine**).
4. Include a crisp **comparison table** + the tiny **`fib(5)` overlap diagram** showing $O(2^n) \to O(n)$ and 3 classic examples of each.

### High-Yield Exam Traps
- **Trap 1 — Saying "DP is always iterative and D&C is always recursive":** Not true! **Top-down DP (Memoization)** IS recursive — what makes it DP is **caching overlapping subproblem results**, not whether you wrote a loop or recursion.
- **Trap 2 — Only listing differences without explaining the relationship:** The prompt asks *"How does DP relate with D&C?"* — always explain both their **common root** and their **exact divergence**!
