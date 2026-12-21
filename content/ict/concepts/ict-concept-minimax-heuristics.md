---
id: ict-concept-minimax-heuristics
title: Minimax Adversarial Search vs. Heuristic Functions h(n)
track: ict
trackLabel: ICT & Computer
subject: concepts
subjectLabel: Concepts
topic: AI & Machine Learning
itemType: concept
category: concept-note
hasErrata: false
inMistakeVault: true
quickSummary: "Minimax assumes a ruthless zero-sum rival: MAX chooses the door with the highest WORST-CASE guaranteed payoff (backing up min at MIN turns and max at MAX turns from Terminal leaf Utilities), while Alpha-Beta Pruning skips useless branches without ever changing the exact Minimax move.\nIn pathfinding, a Heuristic Function h(n) is a smart compass estimating remaining distance to the goal (h(goal) = 0); when h(n) is admissible (never overestimates true cost), A* search using f(n) = g(n) + h(n) guarantees the optimal shortest path!"
memoryHook: "Minimax = 'maximize my minimum guaranteed score' against a genius rival; Admissible Heuristic = an optimistic compass that NEVER exaggerates remaining distance, keeping A* 100% optimal."
version: 1
tags:
  - concepts
  - ai-ml
  - minimax
  - alpha-beta-pruning
  - heuristics
  - a-star
---

## The Real-Life Story

Two everyday analogies lock down the two biggest pillars of AI search:

1. **Minimax (The Rival Behind Two Doors):** Behind Door A, your rival can hand you `+10` or `-5`; behind Door B, your rival can hand you `+4` or `+2`. Because your rival wants you to lose, Door A guarantees only `-5` while Door B guarantees `+2`. You pick Door B (`max(-5, +2) = +2`). **Terminal** states are where the game ends, **Utility** is the final score (`+1 / 0 / -1`), and **Alpha-Beta Pruning** is realizing mid-check that Door C already lets your rival give you `-10`, so you stop inspecting Door C's remaining rooms immediately!
2. **Heuristic Function $h(n)$ (The Optimistic GPS Compass):** Walking through city streets toward a train station, **straight-line (Euclidean) distance** is always $\le$ actual road distance because no road is shorter than a straight line! Because it **never overestimates**, it is **admissible** — guiding **A\*** ($f(n) = g(n) + h(n)$) straight to the exact shortest route without missing a shortcut.

## Quick Cheat-Sheet Contrast

| Algorithm | Evaluation Rule | Complete? | Optimal? | Key Catch |
|---|---|---|---|---|
| **DFS** | Deepest node first (LIFO) | No (infinite/cyclic) | **No** | Tiny linear space $O(bm)$, misses shallow goals |
| **BFS** | Shallowest first (FIFO) | Yes | Yes (unit cost) | Huge exponential memory $O(b^d)$ |
| **Greedy Best-First** | $f(n) = h(n)$ | No (loops) | **No** | Ignores cost already paid $g(n)$ |
| **A\* Search** | $f(n) = g(n) + h(n)$ | Yes | **Yes** (admissible/consistent $h$) | $h(n)=0$ reduces A\* to Dijkstra/UCS |
| **Minimax** | Alternate `max` / `min` | Yes (finite tree) | Yes (vs. optimal MIN) | $O(b^m)$ time -> speed up via **Alpha-Beta** |

## Classic Exam Traps

- **Alpha-Beta Accuracy Trap:** Alpha-Beta Pruning **never** sacrifices accuracy for speed — it returns the **100% identical move** as full Minimax!
- **Admissibility Trap:** A heuristic that **overestimates** (pessimistic) can trick A\* into skipping the true shortest path; **underestimating** (optimistic, $0 \le h(n) \le h^*(n)$) keeps A\* optimal.
