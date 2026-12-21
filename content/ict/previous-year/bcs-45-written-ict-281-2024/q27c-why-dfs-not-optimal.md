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
quickSummary: "1. DFS is NOT optimal because its LIFO stack plunges blindly down the leftmost branch until reaching any goal, returning the FIRST goal found regardless of depth or path cost -- even if a 1-step optimal goal sits on a sibling branch.\n2. DFS is also incomplete in infinite-depth trees or cyclic graphs without visited-state tracking, with worst-case time complexity O(b^m).\n3. DFS's major strength is linear space complexity O(b*m); Iterative Deepening DFS (IDDFS) keeps that linear memory O(b*d) while restoring BFS's completeness and unit-cost optimality."
memoryHook: "Stubborn cave explorer Karim dives 4 dark chambers down the left tunnel to a back exit while ignoring the bright highway exit 1 step down the right tunnel -- saving pocket-notebook space at the cost of optimality."
version: 2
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

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- The Stubborn Tunnel Rule:** Imagine two explorers, Karim and Lubna, standing inside the entrance of a branching underground cavern searching for any way back to daylight. Karim follows one strict rule: at every fork, always take the leftmost passage and keep walking deeper without ever glancing at alternate forks until he either hits a solid stone wall or reaches daylight. Only if he hits a dead end will he backtrack one fork and try the next passage.

**Scene 2 -- The Missed One-Step Exit:** Right at the cavern entrance, the right-hand passage leads straight to a sunlit main highway exit just one chamber away. The left-hand passage, however, twists downward through four long, exhausting chambers before reaching a distant narrow back exit. Because Karim refuses to check shallow branches before committing deep, he marches straight into the left tunnel -- chamber one, chamber two, chamber three, chamber four -- spots the distant back exit, celebrates, and stops. He paid four times the journey cost while a one-step exit waited right beside the entrance.

**Scene 3 -- The Endless Tunnel & The Pocket Notebook Trade-Off:** Worse still, if the left tunnel bent in an endless loop or stretched downward forever without an exit, Karim would wander eternally and never discover the one-step exit waiting on the right. Yet Lubna notices Karim's one real advantage: he only needs a tiny pocket notebook recording the single chain of chambers behind him, whereas an explorer checking every level across the cavern must carry a giant ledger tracking thousands of open side hallways at once.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Karim diving strictly down the leftmost branch before trying siblings | **Depth-First Search (DFS)** -- expands the deepest unexpanded node first via a **LIFO Stack** (or recursion). |
| Distant 4-chamber back exit along the left tunnel | **Suboptimal Deep Goal (`G1`, depth 4, cost 4)** -- reached first due to branch expansion order. |
| Bright highway exit 1 step down the right tunnel | **Optimal Shallow Goal (`G2`, depth 1, cost 1)** -- untouched because DFS already halted at `G1`. |
| Stopping immediately upon spotting the first exit | **Non-Optimality** -- DFS ignores path cost $g(n)$ and depth, returning the first goal encountered. |
| Endless downward tunnel or looping passage | **Incompleteness** -- DFS fails to terminate in infinite-depth trees or cyclic graphs without cycle checking. |
| Tiny pocket notebook tracking only the current chain | **Linear Space Complexity $O(b \cdot m)$** -- DFS stores only the active root-to-node path and unexpanded siblings. |
| Giant cavern-wide ledger tracking every open hallway | **BFS Exponential Space Complexity $O(b^d)$** -- Breadth-First Search holds an entire frontier level in memory. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Formal Definition of Optimality
A search algorithm is **optimal** if, whenever a solution exists, it is guaranteed to return the solution with the **lowest total path cost** (or shallowest depth when all step costs are equal and positive). **DFS fails this guarantee.**

### Counterexample Tree Proof

Consider the unweighted tree below (every edge has unit cost `1`), where `S` is the start state and both `G1` and `G2` are valid goal states:

```text
          S (Start)
         / \
        A   G2  <-- Optimal Goal (Depth = 1, Path Cost = 1)
        |
        B
        |
        C
        |
        G1      <-- Suboptimal Goal (Depth = 4, Path Cost = 4)
```

### Step-by-Step LIFO Stack Trace (Left-to-Right Expansion)

To expand the left child before the right child, children are pushed onto the LIFO stack in right-to-left order (`G2` first, then `A` on top):

| Step | Popped Node | Goal Test? | Children Pushed | Stack Contents (Top on Left) |
|---|---|---|---|---|
| 0 | -- | -- | Push `S` | `[S]` |
| 1 | `S` | No | Push `G2`, then `A` | `[A, G2]` |
| 2 | `A` | No | Push `B` | `[B, G2]` |
| 3 | `B` | No | Push `C` | `[C, G2]` |
| 4 | `C` | No | Push `G1` | `[G1, G2]` |
| 5 | **`G1`** | **YES!** | Halts immediately | `[G2]` *(never popped)* |

- **Path Returned by DFS:** `S -> A -> B -> C -> G1` with **Cost = 4**.
- **True Optimal Path:** `S -> G2` with **Cost = 1**.

Because $4 > 1$, this single concrete counterexample proves mathematically that **DFS is NOT optimal** (even when every step cost is equal, and even more severely when edge weights differ).

### Four Core Reasons DFS Fails Optimality & Reliability

1. **Ignores Depth and Path Cost ($g(n)$):** Its LIFO policy commits blindly to depth without comparing candidate paths against shallower or cheaper sibling branches.
2. **Incomplete in Infinite or Cyclic Spaces:** If a left branch has infinite depth ($m = \infty$) or contains a cycle (`A -> B -> A` in tree search), DFS loops forever and never backtracks to reach `G2`.
3. **Exponential Worst-Case Time ($O(b^m)$):** Where $b$ is the branching factor and $m$ is maximum tree depth. When $m \gg d$ (shallowest goal depth), DFS wastes massive time exploring deep dead-end subtrees.
4. **Uninformed (Blind) Ordering:** DFS uses no heuristic $h(n)$ to estimate distance to the goal, so success depends purely on lucky branch ordering.

### Complexity & Property Comparison: DFS vs. BFS vs. IDDFS

| Property | DFS | BFS | IDDFS (Iterative Deepening) |
|---|---|---|---|
| **Frontier Data Structure** | Stack (LIFO) / Recursion | Queue (FIFO) | Repeated Depth-Limited Stack |
| **Complete?** | **No** (infinite/cyclic); Yes on finite trees | **Yes** (finite $b$) | **Yes** (finite $b$) |
| **Optimal (Unit Step Cost)?** | **No** | **Yes** | **Yes** |
| **Time Complexity** | $O(b^m)$ | $O(b^d)$ | $O(b^d)$ |
| **Space Complexity** | **$O(b \cdot m)$** *(Linear)* | $O(b^d)$ *(Exponential)* | **$O(b \cdot d)$** *(Linear)* |

*(Note: For graphs with arbitrary positive edge weights, even BFS is not optimal -- **Uniform-Cost Search (UCS)** or **A\*** is required.)*

### Why This Works & Why Not

- **Why DFS Is Still Widely Used:** Memory is usually the first bottleneck in huge state spaces. While BFS runs out of RAM exponentially at $O(b^d)$, DFS needs only **$O(b \cdot m)$** memory (or $O(m)$ for pure backtracking) because finished subtrees are discarded immediately upon backtracking. DFS is ideal for topological sorting, cycle detection, strongly connected components, and finding *any* feasible solution when solutions are dense and deep.
- **Why DFS Fails Shortest-Path Tasks:** Any problem asking for minimum steps, minimum hops, or lowest cost cannot trust a LIFO dive because DFS halts at the *first* goal reached rather than the *cheapest* goal.
- **Why IDDFS Fixes DFS:** Iterative Deepening DFS runs DFS repeatedly with depth limits $l = 0, 1, 2, \dots, d$. It finds the shallowest goal like BFS (complete + optimal for unit costs) while retaining DFS's tiny linear memory footprint $O(b \cdot d)$.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Writing Checklist
1. State the direct verdict in line 1: **DFS is NOT optimal** because it expands depth-first using a LIFO stack and halts at the first goal found regardless of depth or cost.
2. Draw the clean 6-node counterexample tree (`S -> A -> B -> C -> G1` vs. `S -> G2`) and trace DFS returning cost `4` instead of optimal cost `1`.
3. List the 4 supporting reasons (ignores $g(n)$ and depth, incomplete in infinite/cyclic spaces, $O(b^m)$ worst-case time, blind expansion).
4. Close with the compact **DFS vs. BFS vs. IDDFS** comparison table highlighting DFS's linear space $O(b \cdot m)$ advantage.

### High-Yield Exam Traps
- **Trap 1 -- Confusing Completeness with Optimality:** On a *finite* tree, DFS **is complete** (it will eventually find *some* goal), yet it is still **NOT optimal**! Never claim DFS is incomplete on finite trees.
- **Trap 2 -- Forgetting Space Complexity:** In MCQs, the #1 reason DFS beats BFS is **Space Complexity**: $O(b \cdot m)$ (linear) vs. $O(b^d)$ (exponential).
- **Trap 3 -- Assuming BFS Is Always Optimal:** BFS is optimal **only when all edge costs are equal (or a non-decreasing function of depth)**; for varying positive weights, use **UCS** or **A\***.
