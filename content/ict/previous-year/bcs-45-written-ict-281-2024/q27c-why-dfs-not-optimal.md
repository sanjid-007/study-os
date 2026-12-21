---
id: bcs45-ict281-q27c
title: Why Depth-First Search (DFS) Is Not Optimal (With Counterexample Tree)
track: ict
trackLabel: ICT & Computer
subject: ai-ml
subjectLabel: AI & Machine Learning
topic: Graph & Tree Search Properties
itemType: written
category: previous-year
examSlug: bcs-45-written-ict-281-2024
examInstitute: 45th BCS (BPSC)
examPost: Written Technical Cadre (ICT-281)
examYear: 2024
examDate: "2024-01-31"
examAuthority: BPSC
questionOrder: 13
hasErrata: false
inMistakeVault: false
quickSummary: "DFS is NOT optimal because it commits headfirst down the leftmost branch until hitting a leaf or goal, returning the FIRST goal it encounters regardless of depth or path cost -- even when a much shorter goal sits one step away on a sibling branch.\nDFS also fails completeness in infinite-depth trees or cyclic graphs without cycle checking, though its key advantage is low linear space complexity O(b*m)."
memoryHook: "DFS is a stubborn cave explorer who crawls 10 km down the left tunnel to find a hidden exit while ignoring the bright exit door sitting 1 step down the right tunnel!"
version: 1
tags:
  - ai-ml
  - data-structures
  - dfs
  - optimality
  - search-algorithms
  - bcs-45
  - bpsc
  - written
---

## Problem Statement

Explain **why Depth-First Search (DFS) is not optimal**, illustrating your answer with a counterexample tree.

## Real-Life Story Analogy (Zero Prerequisites)

Imagine entering a cave fork where:
- The **left tunnel** twists down 4 dark levels before reaching a tiny side exit (`G1`, cost = 4).
- The **right tunnel** reaches the main highway exit after just **1 step** (`G2`, cost = 1).

**Depth-First Search (DFS)** is a stubborn explorer who follows one rule: *"Always plunge as deep as possible down the first branch before ever peeking at another branch."* So DFS marches all the way down the 4-step left tunnel, discovers `G1`, celebrates, and stops — completely unaware that a 1-step optimal solution `G2` was waiting right at the entrance!

## Counterexample Tree Proof

Consider the unweighted search tree below (every edge has cost `1`), where `S` is the start state and both `G1` and `G2` are valid goal states:

```text
          S (Start)
         / \
        A   G2  <-- Optimal Goal (Depth = 1, Cost = 1)
        |
        B
        |
        C
        |
        G1      <-- Suboptimal Goal (Depth = 4, Cost = 4)
```

### Step-by-Step DFS Trace (Left-to-Right Expansion)
1. Push `S` onto the LIFO stack; pop `S`, push children `G2`, then `A` (so `A` is popped first).
2. Pop `A` $\to$ expand `B`.
3. Pop `B` $\to$ expand `C`.
4. Pop `C` $\to$ expand **`G1`**.
5. **Goal test succeeds!** DFS halts and returns the path **`S -> A -> B -> C -> G1` (Cost = 4)**.

Meanwhile, **`S -> G2` (Cost = 1)** is the true optimal solution. Because DFS ignores path length and edge weights and simply stops at the *first* goal reached along its deepest dive, **DFS is NOT optimal**.

## Four Core Reasons DFS Fails Optimality & Reliability

1. **Ignores Depth & Path Cost (Non-Optimal):** DFS uses a LIFO stack (`last-in, first-out`), diving blindly down one branch without comparing path costs ($g(n)$) or depths against shallower sibling branches.
2. **Not Complete in Infinite Spaces or Cyclic Graphs:** If the leftmost branch is infinitely deep (or loops `A -> B -> A` without visited-state tracking), DFS gets trapped forever and **never** finds a goal waiting on the right branch.
3. **Exponential Worst-Case Time ($O(b^m)$):** When maximum tree depth $m$ is much larger than the shallowest goal depth $d$, DFS can explore millions of dead-end nodes in deep branches before backtracking.
4. **Blind / Uninformed Expansion:** DFS has no heuristic $h(n)$ to steer away from unproductive paths.

## Quick Comparison: DFS vs. BFS vs. IDDFS

| Property | DFS | BFS | IDDFS (Iterative Deepening) |
|---|---|---|---|
| **Data Structure** | Stack (LIFO) / Recursion | Queue (FIFO) | Depth-Limited DFS Stack |
| **Complete?** | No (infinite/cyclic); Yes (finite DAG/tree) | Yes (finite $b$) | Yes (finite $b$) |
| **Optimal (Unit Step Cost)?** | **No** | **Yes** | **Yes** |
| **Time Complexity** | $O(b^m)$ | $O(b^d)$ | $O(b^d)$ |
| **Space Complexity** | **$O(b \cdot m)$** *(Linear — DFS's big win!)* | $O(b^d)$ *(Exponential)* | **$O(b \cdot d)$** *(Linear!)* |

## Written Exam Angle & MCQ Traps

- **Full-Marks Blueprint:** Always draw the concrete 6-node counterexample tree (`S -> A -> B -> C -> G1` vs. `S -> G2`), trace DFS returning cost `4` instead of `1`, and summarize the 4 properties (Non-optimal, Incomplete in infinite/cyclic graphs, $O(b^m)$ time, $O(bm)$ space).
- **Classic MCQ Trap:** Even though DFS is **not optimal**, its **space complexity** is only **$O(b \cdot m)$** (or $O(m)$ with backtracking), which is drastically smaller than BFS's exponential $O(b^d)$ memory footprint! That is why **IDDFS** combines DFS's linear memory with BFS's completeness and optimality.
