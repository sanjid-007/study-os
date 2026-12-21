---
id: bpdb-2024-q9
title: Weighted Graph Shortest Path Walkthrough Using Dijkstra's Algorithm
track: ict
trackLabel: ICT & Computer
subject: algorithms
subjectLabel: Algorithms
topic: Shortest Path Algorithms (Dijkstra)
itemType: written
category: previous-year
examSlug: bpdb-ae-cse-2024
examInstitute: BPDB
examPost: Assistant Engineer (CSE)
examYear: 2024
examDate: "2024-05-10"
examAuthority: BUET
questionOrder: 9
hasErrata: false
inMistakeVault: true
quickSummary: "Apply Dijkstra's greedy algorithm on the 6-vertex weighted graph (edges A-B:4, A-C:4, B-C:2, C-D:3, C-E:1, C-F:6, D-F:2, E-F:3) starting from A: initialize dist[A]=0 and all others to infinity, always pick the unvisited vertex with minimum distance, and relax its unvisited neighbors.\nVisit order: A(0) -> B(4) -> C(4) -> E(5) -> D(7) -> F(8). Notice vertex F gets relaxed TWICE (infinity -> 10 via C -> 8 via E), giving shortest path A -> C -> E -> F with cost 8!"
memoryHook: "Dijkstra greedily locks the cheapest unvisited node each round and relaxes neighbors -- here E (cost 5) beats D (cost 7) and drops F's route from 10 down to 8 (A-C-E-F)!"
version: 1
tags:
  - dijkstra
  - shortest-path
  - graph-algorithms
  - algorithms
  - bpdb
  - buet
  - written
---

## Problem Statement

Find the **shortest paths** from the starting vertex **`A`** (top-left node) to all other vertices in the following undirected weighted graph using **Dijkstra's Algorithm**, showing every step and distance update clearly:

```text
          (4)             (3)
    [A]---------[C]-------------[D]
     |         / | \             |
   (4)     (2)/  |(6)\(1)        |(2)
     |       /   |     \         |
    [B]-----+    +-------[F]-----+
                  \     /
                   \   /(3)
                    [E]
```

**Edge List (Undirected, 6 vertices, 8 edges):**
`A-B = 4`, `A-C = 4`, `B-C = 2`, `C-D = 3`, `C-E = 1`, `C-F = 6`, `D-F = 2`, `E-F = 3`.

## Real-Life Story Analogy

Imagine pouring colored water into a pipe network starting at city **`A`** where each pipe's weight is the number of minutes water takes to travel through it:
- At minute `0`, water stands at **`A`**. Every other city has arrival time $\infty$ (dry).
- At minute `4`, water reaches both **`B`** (`0+4=4`) and **`C`** (`0+4=4`). A route from `B` to `C` would take `4+2=6` minutes, which is slower than `4`, so `C` keeps `4`!
- From `C` (`4` min), water surges down three pipes simultaneously: reaching **`E`** at minute `5` (`4+1`), **`D`** at minute `7` (`4+3`), and provisionally **`F`** at minute `10` (`4+6`).
- Because **`E` (`5`)** fills BEFORE **`D` (`7`)**, water leaves `E` through the `3`-minute pipe and reaches **`F`** at minute **`8`** (`5+3 = 8 < 10`) -- beating both the direct `C-F` pipe (`10`) and the `D-F` pipe (`7+2 = 9`)!

That is **Dijkstra's Algorithm**: the first wave to permanently freeze a node is guaranteed to be its shortest path (as long as all edge weights are non-negative!).

## Step-by-Step Dijkstra Trace Table

| Iteration | Selected Min Unvisited Node | `dist[A]` | `dist[B]` | `dist[C]` | `dist[D]` | `dist[E]` | `dist[F]` | Key Relaxations & Decisions |
|---|---|---|---|---|---|---|---|---|
| **Init** | -- | **`0`** | $\infty$ | $\infty$ | $\infty$ | $\infty$ | $\infty$ | Set start `dist[A] = 0`, all others = $\infty$ |
| **Step 1** | **`A` (`0`)** | `0` *(done)* | **`4`** | **`4`** | $\infty$ | $\infty$ | $\infty$ | `B`: $\min(\infty, 0+4)=4$; `C`: $\min(\infty, 0+4)=4$ |
| **Step 2** | **`B` (`4`)** | `0` | `4` *(done)* | `4` | $\infty$ | $\infty$ | $\infty$ | Neighbor `C`: $4 + 2 = 6 \not< 4$ (do NOT update!) |
| **Step 3** | **`C` (`4`)** | `0` | `4` | `4` *(done)* | **`7`** | **`5`** | **`10`** | `D`: $4+3=7$; `E`: $4+1=5$; `F`: $4+6=10$ (1st update of `F`!) |
| **Step 4** | **`E` (`5`)** | `0` | `4` | `4` | `7` | `5` *(done)* | **`8`** | Pick `E (5)` BEFORE `D (7)`! `F`: $\min(10, 5+3) = \mathbf{8}$ (2nd update of `F`!) |
| **Step 5** | **`D` (`7`)** | `0` | `4` | `4` | `7` *(done)* | `5` | `8` | Neighbor `F`: $7 + 2 = 9 \not< 8$ (`F` stays `8`!) |
| **Step 6** | **`F` (`8`)** | `0` | `4` | `4` | `7` | `5` | `8` *(done)* | All vertices permanently visited! |

## Final Shortest Paths From Source `A`

| Destination Vertex | Shortest Distance | Shortest Path |
|---|---|---|
| `A` | **`0`** | `A` |
| `B` | **`4`** | `A -> B` |
| `C` | **`4`** | `A -> C` |
| `E` | **`5`** | `A -> C -> E` (`4 + 1`) |
| `D` | **`7`** | `A -> C -> D` (`4 + 3`) |
| `F` | **`8`** | `A -> C -> E -> F` (`4 + 1 + 3`) |

*(Notice how vertex `F`'s distance was updated **twice**: $\infty \to 10 \to 8$, illustrating why Dijkstra never locks a vertex until it becomes the minimum unvisited vertex!)*

## Complexity Analysis

- Using a **Binary Min-Heap (Priority Queue)** + Adjacency List: **$O((V + E) \log V)$**.
- Using a simple **Unsorted Array** / Adjacency Matrix: **$O(V^2)$**.

## Written Exam Angle

- Always label the vertices clearly (e.g., `A..F`) if the printed graph has unlabeled circles, then show the **iteration-by-iteration distance table** circling each permanently settled vertex.
- Explicitly point out the **two key moments**: (1) `B -> C` (`4+2=6 > 4`) does NOT overwrite `4`, and (2) `E (5)` is selected BEFORE `D (7)`, updating `F` from `10` down to **`8`**.

## Exam-Ready MCQ Traps

1. **Negative Edge Weight Trap:** Dijkstra's algorithm **FAILS** on graphs with **negative edge weights** (because once a vertex is marked visited, it is never revisited even if a negative edge later lowers its cost). Use **Bellman-Ford** ($O(VE)$) when negative weights exist!
2. **Tie-Breaking Order (`B=4` vs `C=4`):** Picking `C` before `B` gives the exact same final shortest distances (`0, 4, 4, 7, 5, 8`).
3. **Greedy vs. DP:** Dijkstra is a **Greedy** algorithm (always commits to the globally smallest unvisited tentative distance), whereas Bellman-Ford and Floyd-Warshall use **Dynamic Programming**.
