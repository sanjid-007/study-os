---
id: bcs45-cse-q23b
title: Feasible vs. Optimal Solution & Greedy Dijkstra Single-Source Shortest Path Algorithm
track: ict
trackLabel: ICT & Computer
subject: algorithms
subjectLabel: Algorithms
topic: Greedy Algorithms & Shortest Paths
itemType: written
category: previous-year
examSlug: bcs-45-written-cse-971-2024
examInstitute: 45th BCS (BPSC)
examPost: Written Technical (CSE-971)
examYear: 2024
examDate: "2024-01-31"
examAuthority: BPSC
questionOrder: 21
hasErrata: false
inMistakeVault: true
quickSummary: "1. Feasible Solution = any candidate that obeys all problem constraints; Optimal Solution = the feasible solution that maximizes or minimizes the objective function (every optimal solution MUST be feasible).\n2. Dijkstra's Algorithm is the greedy Single-Source Shortest Path (SSSP) algorithm: repeatedly pick the unvisited vertex u with smallest dist[u] and relax all outgoing edges (u, v).\n3. Complexity: O(V^2) with array or O((V + E) log V) with min-heap. Trap: requires NON-NEGATIVE edge weights (use Bellman-Ford if negative weights exist)."
memoryHook: "Feasible means 'legal route', Optimal means 'cheapest legal route'; Dijkstra greedily locks the closest unvisited city and relaxes its neighbors -- but breaks on negative road tolls."
version: 1
tags:
  - algorithms
  - greedy
  - dijkstra
  - shortest-path
  - optimization
  - bcs-45
  - bpsc
  - written
---

## Problem Statement

Define **feasible solution** and **optimal solution**. Write the **greedy algorithm** to generate the **single-source shortest path** of a graph.

## Part 1: Feasible Solution vs. Optimal Solution

### Real-Life Story Analogy (Zero Prerequisites)

Suppose you must travel from **Dhaka to Chattogram** with a budget cap of **BDT 1,500** and arrive before **6:00 PM**:

- Taking an AC bus (BDT 1,200, arrives 4:30 PM), a train (BDT 650, arrives 5:15 PM), or a non-AC bus (BDT 750, arrives 5:00 PM) are ALL **Feasible Solutions** -- every one obeys both constraints (budget $\le 1,500$ and arrival before 6:00 PM).
- Taking a flight for BDT 5,000 is **infeasible** (violates the budget constraint), even though it is fast.
- If your goal (objective function) is to **minimize travel cost**, the train at **BDT 650** is the **Optimal Solution** -- the single best candidate *among the feasible solutions*.

### Formal Definitions & Comparison

| Aspect | Feasible Solution | Optimal Solution |
|---|---|---|
| **Definition** | Any solution that satisfies **all given constraints** of an optimization problem. | A **feasible solution** that achieves the **best value** (minimum or maximum) of the objective function. |
| **Subset Relation** | Forms the entire valid search space (there may be many). | Always a **subset of feasible solutions** (an infeasible answer can NEVER be optimal). |
| **Objective Function** | Does **not** need to minimize or maximize the objective. | **Must** strictly optimize (minimize cost/distance or maximize profit) the objective. |
| **Graph Example** | Any valid path from source $s$ to destination $t$ in a weighted graph. | The valid path from $s$ to $t$ with the **minimum total edge weight**. |

## Part 2: Greedy Single-Source Shortest Path -- Dijkstra's Algorithm

### Real-Life Story Analogy (Zero Prerequisites)

Imagine pouring water onto a road map starting at your home city **$S$**, where road lengths equal travel time in minutes:

- At minute 0, water reaches $S$. It starts flowing down all roads leaving $S$ simultaneously.
- The **first** neighboring city the water reaches is guaranteed to have its true shortest travel time locked in -- because every other road has non-negative length, so no detour through another city could possibly arrive earlier!
- Each time water hits a new city $u$, we check whether going through $u$ gives a faster arrival time to its neighbors $v$ (called **edge relaxation**). If yes, we update their best known time.
- Repeating this greedy "always finalize the closest unvisited city next" rule discovers the shortest path from $S$ to **every** reachable city.

### Dijkstra's Algorithm (Pseudocode)

**Precondition:** Directed or undirected weighted graph $G = (V, E)$ with **non-negative edge weights** $w(u, v) \ge 0$ for all $(u, v) \in E$, and source vertex $s \in V$.

```text
Algorithm Dijkstra(G, w, s)
// Input : Graph G = (V, E), non-negative weight function w(u, v) >= 0, source vertex s
// Output: Shortest-path distance dist[v] and predecessor prev[v] for every v in V
begin
    for each vertex v in V do
        dist[v] = INFINITY
        prev[v] = NIL
    end for
    dist[s] = 0

    S = empty set                           // Finalized (visited) vertices
    Q = MinPriorityQueue(V, key = dist)     // Unvisited vertices ordered by dist[]

    while Q is not empty do
        u = Extract-Min(Q)                  // Greedy choice: unvisited vertex with minimum dist[u]
        S = S union {u}

        for each neighbor v of u do
            if v is not in S then
                alt = dist[u] + w(u, v)     // Candidate path through u
                if alt < dist[v] then       // Edge Relaxation
                    dist[v] = alt
                    prev[v] = u
                    Decrease-Key(Q, v, alt)
                end if
            end if
        end for
    end while

    return dist, prev
end
```

### Worked Small-Graph Dry Run

Consider a 4-vertex directed graph with source **$A$**:

```text
       (4)
   A -------> B
   |        ^ |
(1)|     (2)| |(1)
   v        | v
   C -------> D
       (5)
```

Edges: `A->B (4)`, `A->C (1)`, `C->B (2)`, `C->D (5)`, `B->D (1)`.

| Step | Picked Min `u` (`dist[u]`) | Finalized Set `S` | `dist[A]` | `dist[B]` | `dist[C]` | `dist[D]` | Relaxations Performed |
|---|---|---|---|---|---|---|---|
| Init | -- | `{}` | `0` | `inf` | `inf` | `inf` | Initialize source `A = 0` |
| 1 | `A (0)` | `{A}` | **0** | `4` | `1` | `inf` | `A->B`: 0+4=4; `A->C`: 0+1=1 |
| 2 | `C (1)` | `{A, C}` | **0** | `3` | **1** | `6` | `C->B`: 1+2=3 (<4); `C->D`: 1+5=6 |
| 3 | `B (3)` | `{A, C, B}` | **0** | **3** | **1** | `4` | `B->D`: 3+1=4 (<6) |
| 4 | `D (4)` | `{A, C, B, D}` | **0** | **3** | **1** | **4** | No outgoing edges |

- **Shortest Paths from `A`:**
  - `A -> A`: cost `0`
  - `A -> C`: cost `1`
  - `A -> C -> B`: cost `3`
  - `A -> C -> B -> D`: cost `4`

### Time & Space Complexity

| Implementation of Priority Queue `Q` | Time Complexity | Space Complexity | Best Suited For |
|---|---|---|---|
| **Simple Array / Adjacency Matrix** | $O(V^2)$ | $O(V^2)$ or $O(V + E)$ | Dense graphs ($E \approx V^2$) |
| **Binary Min-Heap + Adjacency List** | $O((V + E) \log V)$ | $O(V + E)$ | Sparse graphs (most practical uses) |
| **Fibonacci Heap + Adjacency List** | $O(E + V \log V)$ | $O(V + E)$ | Theoretical minimum |

## Written Exam Blueprint & High-Frequency MCQ Traps

- **Full-Marks Written Structure:** (1) Define Feasible vs. Optimal solution clearly and emphasize that **every optimal solution must first be feasible**, (2) state Dijkstra's precondition ($w(u,v) \ge 0$), (3) write complete pseudocode including **initialization**, **greedy extract-min**, and **edge relaxation**, and (4) show a 4-vertex trace table + complexity.
- **MCQ Trap 1 (Negative Edge Weights):** Dijkstra's greedy assumption fails if ANY edge has a **negative weight** because a finalized vertex could later find a cheaper negative-weight detour. For negative edge weights (and negative cycle detection), use **Bellman-Ford** ($O(VE)$).
- **MCQ Trap 2 (Optimal Solution Is ALWAYS Feasible):** Never write "optimal solutions may not be feasible" -- by mathematical definition in optimization theory, an optimal solution is chosen strictly *from* the feasible set.
- **MCQ Trap 3 (Dijkstra vs. Prim):** Both are greedy and look almost identical in code, but **Prim** compares single edge weight `w(u, v) < key[v]` (builds an MST), whereas **Dijkstra** compares **cumulative distance from source** `dist[u] + w(u, v) < dist[v]` (builds a shortest-path tree).
