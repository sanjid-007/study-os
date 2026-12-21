---
id: bcs45-ict281-q27b
title: Blind (Uninformed) Search vs. Intelligent (Informed) Search & Heuristic Function
track: ict
trackLabel: ICT & Computer
subject: ai-ml
subjectLabel: AI & Machine Learning
topic: State-Space Search & Heuristics
itemType: written
category: previous-year
examSlug: bcs-45-written-ict-281-2024
examInstitute: 45th BCS (BPSC)
examPost: Written Technical Cadre (ICT-281)
examYear: 2024
examDate: "2024-01-31"
examAuthority: BPSC
questionOrder: 12
hasErrata: false
inMistakeVault: false
quickSummary: "Blind (uninformed) search explores states systematically using only the problem definition and zero clues about goal direction (BFS, DFS, UCS), whereas Intelligent (informed) search uses domain knowledge to expand promising paths first (Greedy Best-First, A*).\nA Heuristic Function h(n) estimates the remaining cost from node n to the goal (h(goal) = 0); when h(n) is admissible (never overestimates true cost), A* search using f(n) = g(n) + h(n) is guaranteed to find the optimal path."
memoryHook: "Blind search wanders a dark mall checking every shop room-by-room; Intelligent search smells the bakery and follows the compass h(n) straight toward the goal!"
version: 1
tags:
  - ai-ml
  - search-algorithms
  - heuristic
  - a-star
  - bfs-dfs
  - bcs-45
  - bpsc
  - written
---

## Problem Statement

Compare **Blind (Uninformed) Search** and **Intelligent (Informed) Search**. What is a **heuristic function**?

## Real-Life Story Analogy (Zero Prerequisites)

Suppose you are lost in a huge unfamiliar city trying to reach the central railway station:

- **Blind (Uninformed) Search:** You have **no map, no GPS, and no street signs**. All you can do is systematically try every intersection one block out, then two blocks out (`BFS`), or walk straight down one road until a dead end and backtrack (`DFS`). You only recognize the station when you literally bump into its front gate.
- **Intelligent (Informed) Search:** You pull out a compass that tells you *"the station is roughly 1.2 km northeast."* At every crossroads, you immediately prioritize roads heading northeast (`A*` or `Greedy Best-First`), ignoring dead-end alleys pointing southwest.

That compass reading — your smart educated guess of *"how far am I from the goal right now?"* — is the **Heuristic Function $h(n)$**.

## Part 1: Blind Search vs. Intelligent Search

| Criterion | Blind (Uninformed) Search | Intelligent (Informed / Heuristic) Search |
|---|---|---|
| **Domain Knowledge** | **None** — uses only initial state, actions, transition model, and goal test. | **Uses domain knowledge** via a heuristic function $h(n)$ estimating goal proximity. |
| **Expansion Strategy** | Rigid/mechanical order (by depth, queue FIFO, or path cost $g(n)$ only). | Guided order — prioritizes nodes that look closest to the goal. |
| **Search Space & Speed** | Explores many irrelevant branches; often exponential time and high memory. | Prunes unpromising directions; reaches goals far faster with fewer expanded nodes. |
| **Implementation Effort** | General-purpose; easy to reuse across any problem without tuning. | Requires designing a good domain-specific heuristic $h(n)$. |
| **Optimality** | Guaranteed only for specific variants (e.g., BFS for equal costs, UCS for positive costs). | **A\*** is optimal when $h(n)$ is **admissible** (trees) or **consistent** (graphs); Greedy Best-First is *not* optimal. |
| **Classic Algorithms** | **BFS**, **DFS**, **Uniform-Cost Search (UCS)**, **IDDFS** | **A\* Search**, **Greedy Best-First Search**, **IDA\***, **Beam Search** |

## Part 2: What Is a Heuristic Function?

A **heuristic function**, denoted $h(n)$, is a problem-specific estimator that calculates the **estimated cheapest path cost** from any state $n$ to a goal state:

$$h(n) \ge 0, \quad \text{and} \quad h(\text{goal}) = 0$$

### Concrete Example: Navigating a City Grid from `(0, 0)` to `(3, 4)`
- **Manhattan Distance (4-way grid movement):** $h(n) = |x_1 - x_2| + |y_1 - y_2| = |0 - 3| + |0 - 4| = 7$ blocks.
- **Euclidean (Straight-Line) Distance:** $h(n) = \sqrt{(x_1 - x_2)^2 + (y_1 - y_2)^2} = \sqrt{3^2 + 4^2} = 5$ units.

### How A* Uses $h(n)$
A* evaluates every candidate node using:

$$f(n) = g(n) + h(n)$$

- $g(n)$ = **exact cost spent so far** from start to $n$.
- $h(n)$ = **estimated remaining cost** from $n$ to goal.
- $f(n)$ = **estimated total cost** of the cheapest path passing through $n$.

### Two Golden Properties of Heuristics
1. **Admissible (Optimistic):** $0 \le h(n) \le h^*(n)$ for every node $n$ (never overestimates the true remaining cost $h^*(n)$). Guarantees **A\* tree search is optimal**.
2. **Consistent (Monotonic):** $h(n) \le c(n, a, n') + h(n')$ (triangle inequality). Every consistent heuristic is admissible, and guarantees **A\* graph search is optimal**.

## Written Exam Angle & MCQ Traps

- **Full-Marks Blueprint:** Present a clean 5–6 row comparison table (knowledge, strategy, efficiency, examples), formally define $h(n)$ with $h(\text{goal}) = 0$, show the A* equation $f(n) = g(n) + h(n)$, and mention **admissibility**.
- **Classic MCQ Trap #1:** **Greedy Best-First Search** uses ONLY $f(n) = h(n)$ (ignoring cost already spent $g(n)$) — so it is **neither complete (in graphs with loops) nor optimal**!
- **Classic MCQ Trap #2:** Setting $h(n) = 0$ everywhere turns A* ($f(n) = g(n) + 0$) directly into **Uniform-Cost Search (Dijkstra's algorithm)**!
