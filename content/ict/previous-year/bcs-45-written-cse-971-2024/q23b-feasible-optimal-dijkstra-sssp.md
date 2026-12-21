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
quickSummary: "1. Feasible Solution = any candidate satisfying ALL problem constraints; Optimal Solution = the feasible solution achieving the best (min or max) objective value (every optimal solution MUST be feasible).\n2. Dijkstra's Algorithm is the greedy Single-Source Shortest Path (SSSP) algorithm: repeatedly lock the unvisited vertex u with minimum dist[u] and relax all outgoing edges (u, v).\n3. Complexity: O(V^2) with array or O((V + E) log V) with binary min-heap. Requires NON-NEGATIVE edge weights w(u, v) >= 0 (use Bellman-Ford if negative weights exist)."
memoryHook: "Feasible means a travel plan obeys your budget and deadline, Optimal means the cheapest legal plan; Dijkstra spreads like flowing water locking the closest unvisited town first and checking shortcuts -- until a negative-weight time-rewind road breaks it."
version: 2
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

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Legal Choices vs. The Single Best Legal Choice (Planning a Trip):**
Suppose you must travel from **Dhaka to Chattogram** tomorrow under two strict household rules: you cannot spend more than **1,500 Taka**, and you must reach Chattogram **before 6:00 PM**. You check four options:
- A domestic flight costs **5,000 Taka** and lands at 11:00 AM. It is super fast, yet it breaks your budget rule -- so it is immediately **disqualified (not even allowed)**.
- An AC highway bus costs **1,200 Taka** (arrives 4:30 PM), a non-AC bus costs **750 Taka** (arrives 5:00 PM), and an intercity train costs **650 Taka** (arrives 5:15 PM). Every one of these three obeys **both** rules! They are all **valid, rule-obeying choices**.
- Now ask: among those valid choices, which one wins your real goal of **spending as little money as possible**? The **650 Taka train**! Notice a rock-solid law of life here: a disqualified option (like an illegal shortcut or over-budget flight) can **never** win the prize -- the champion must *first* obey every rule, and *then* beat every other legal option on your goal.

**Scene 2 -- Spreading Water Across a Road Map (Finding Every Fastest Route From Home):**
Now imagine you manage an emergency courier hub at **Town A**, and you need the **shortest travel time from Town A to EVERY other town** in the district. Every road between two towns has a posted travel time in minutes (always zero or positive -- driving down a road never turns the clock backward!).

Picture pouring a huge tank of colored water into the road map at **Town A** at minute `0`, where water flows at 1 kilometer per minute along the roads:
- Before opening the tap, you write `0 minutes` beside Town A in your notebook and `"Unknown / Forever"` beside every other town because you haven't found any path to them yet.
- As water pours out of Town A along its outgoing roads, it reaches nearby towns at different minutes. Which town does the water reach **very first**? Say Town C, just **1 minute** away!
- Pause and think carefully: could some roundabout detour through Town B (4 minutes away!) possibly reach Town C *earlier* than 1 minute? **Impossible!** Because every road adds zero or more minutes -- never subtracting time -- any detour starting at minute 4 can only arrive at minute 4 or later!
- That means the moment you pick the **unvisited town with the smallest current arrival time**, its shortest time is **100% permanently locked in**! You circle Town C as "Done", then look along every road leaving Town C: *"Wait -- Town A to Town B directly took 4 minutes, but going Town A -> Town C (1 min) -> Town B (2 min) takes only **3 minutes**! Scratch out 4 and write 3 in my notebook!"*
- You repeat that exact calm habit -- always pick the unvisited town with the smallest number in your notebook, lock it forever, and check if going through it creates faster shortcuts to its neighbors -- until every reachable town is locked!

**Scene 3 -- Why One Weird Road Breaks the Magic:**
What if someone secretly built a magical **"time-rewind road"** that *subtracts* 10 minutes from your clock? Suppose you already locked Town C at `1 minute` and moved on forever, never reconsidering Town C. Later you discover a road from Town B (4 minutes) to Town C that *subtracts 10 minutes*, making Town A -> B -> C take `-6 minutes`! Because you already permanently closed Town C's file based on the "pick the closest now and never look back" promise, your answer becomes **wrong**! When every road takes non-negative time, locking the closest town is airtight; when negative roads exist, you need a slower, more cautious strategy that keeps re-checking every road repeatedly.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Any trip obeying BOTH budget and deadline rules | **Feasible Solution** -- any candidate satisfying all explicit problem constraints |
| The 5,000 Taka flight breaking the budget rule | **Infeasible Solution** -- violates at least one constraint; cannot ever be optimal |
| The 650 Taka train (cheapest among legal trips) | **Optimal Solution** -- a feasible solution that strictly minimizes/maximizes the objective function |
| Courier hub at Town A and roads with minute labels | **Weighted Graph $G = (V, E)$ with Source $s$ and Weights $w(u, v) \ge 0$** |
| Writing `"Forever"` beside unreached towns at minute 0 | **Distance Initialization (`dist[s] = 0`, `dist[v] = INFINITY`)** |
| Picking the unvisited town with the smallest notebook time | **Greedy Choice (`u = Extract-Min(Q)`)** -- finalizes the globally closest remaining vertex |
| Circling a town as permanently "Done" | **Finalized Set $S$** -- vertices whose true shortest path distance is provably locked |
| Scratching out `4` and writing `3` via `A -> C -> B` | **Edge Relaxation (`if dist[u] + w(u, v) < dist[v]`)** -- tightens upper-bound distance estimates |
| Magical "time-rewind road" breaking the lock-in shortcut | **Negative Edge Weight Violation** -- breaks Dijkstra's greedy invariant (requires **Bellman-Ford**) |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Part A: Feasible Solution vs. Optimal Solution

Let an optimization problem specify a set of **constraints** $C$ and an **objective function** $f(x)$ to be minimized or maximized:

1. **Feasible Solution:** Any candidate solution $x$ that satisfies **all explicit and implicit constraints** of the problem. The collection of all feasible solutions is called the **feasible region** (search space). A problem may have zero, one, or many feasible solutions.
2. **Optimal Solution:** A **feasible solution** $x^*$ that achieves the **best possible value** (global minimum or global maximum) of the objective function $f(x)$ across the entire feasible region:
   - Minimization: $f(x^*) \le f(x)$ for all feasible $x$.
   - Maximization: $f(x^*) \ge f(x)$ for all feasible $x$.

| Dimension | Feasible Solution | Optimal Solution |
|---|---|---|
| **Constraint Satisfaction** | Must satisfy **all** problem constraints | Must satisfy **all** problem constraints (must first be feasible!) |
| **Objective Function** | Does **not** need to minimize/maximize $f(x)$ | Strictly achieves the global min or max of $f(x)$ |
| **Set Relationship** | Full valid candidate set $\mathcal{F}$ | Strictly a subset of $\mathcal{F}$ ($\mathcal{O} \subseteq \mathcal{F}$) |
| **Shortest-Path Example** | Any valid simple path from source $s$ to vertex $t$ | The valid path from $s$ to $t$ having **minimum total edge weight** |

### Part B: Greedy Single-Source Shortest Path -- Dijkstra's Algorithm

**Precondition:** Directed or undirected weighted graph $G = (V, E)$ with **non-negative edge weights** $w(u, v) \ge 0$ for every $(u, v) \in E$, and source vertex $s \in V$.

**Core Greedy Strategy:** Maintain a finalized set $S$ of vertices whose shortest distances from $s$ are known, and a min-priority queue $Q$ of unvisited vertices ordered by their current shortest-distance estimate `dist[v]`. Repeatedly extract the vertex $u \in Q$ with minimum `dist[u]`, add $u$ to $S$, and **relax** all outgoing edges $(u, v)$.

```text
Algorithm Dijkstra(G, w, s)
// Input : Weighted graph G = (V, E) with w(u, v) >= 0 for all edges, source s
// Output: Shortest distance dist[v] and predecessor prev[v] for all v in V
begin
    for each vertex v in V do
        dist[v] = INFINITY
        prev[v] = NIL
    end for
    dist[s] = 0

    S = empty set                           // Finalized vertices
    Q = MinPriorityQueue(V, key = dist)     // Unvisited vertices keyed by dist[]

    while Q is not empty do
        u = Extract-Min(Q)                  // Greedy choice: smallest unvisited dist[u]
        S = S union {u}

        for each outgoing neighbor v of u do
            if v is not in S then
                alt = dist[u] + w(u, v)     // Candidate path distance via u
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

### Step-by-Step Concrete Graph Dry Run

Consider this 4-vertex directed weighted graph with source **$s = A$**:

```text
       (4)
   A -------> B
   |        ^ |
(1)|     (2)| |(1)
   v        | v
   C -------> D
       (5)
```

Edges: `A -> B (4)`, `A -> C (1)`, `C -> B (2)`, `C -> D (5)`, `B -> D (1)`.

| Iteration | Extracted Min `u` | Finalized `S` | `dist[A]` | `dist[B]` (`prev`) | `dist[C]` (`prev`) | `dist[D]` (`prev`) | Relaxations Checked |
|---|---|---|---|---|---|---|---|
| Init | -- | `{}` | `0` | `inf` (`-`) | `inf` (`-`) | `inf` (`-`) | Set `dist[A] = 0`, all others `inf` |
| 1 | **`A` (`0`)** | `{A}` | **0** | `4` (`A`) | `1` (`A`) | `inf` (`-`) | `A->B`: `0+4 < inf` -> `4`; `A->C`: `0+1 < inf` -> `1` |
| 2 | **`C` (`1`)** | `{A, C}` | **0** | `3` (`C`) | **1** (`A`) | `6` (`C`) | `C->B`: `1+2=3 < 4` -> update `B=3`; `C->D`: `1+5=6 < inf` -> `6` |
| 3 | **`B` (`3`)** | `{A, C, B}` | **0** | **3** (`C`) | **1** (`A`) | `4` (`B`) | `B->D`: `3+1=4 < 6` -> update `D=4` |
| 4 | **`D` (`4`)** | `{A, C, B, D}` | **0** | **3** (`C`) | **1** (`A`) | **4** (`B`) | No outgoing edges |

**Reconstructed Shortest Paths From `A` (following `prev[]` backward):**
- `A -> A`: cost **`0`**
- `A -> C`: cost **`1`**
- `A -> C -> B`: cost **`3`** (beat direct `A -> B` of cost 4!)
- `A -> C -> B -> D`: cost **`4`** (beat `A -> C -> D` of cost 6!)

### Short Proof of Correctness (Greedy Choice Invariant)

**Claim:** Whenever a vertex $u$ is extracted from $Q$, `dist[u]` equals the true shortest-path distance $\delta(s, u)$.
**Proof Sketch (by contradiction):** Suppose $u$ is the *first* vertex extracted with $\text{dist}[u] > \delta(s, u)$. Consider a true shortest path $p$ from $s$ to $u$. Since $s \in S$ and $u \notin S$, path $p$ must cross out of $S$ at some first edge $(x, y)$ where $x \in S$ and $y \notin S$. Because $x$ was finalized earlier, $\text{dist}[x] = \delta(s, x)$ and edge $(x, y)$ was already relaxed, so $\text{dist}[y] \le \delta(s, x) + w(x, y) = \delta(s, y)$. Because **all edge weights are non-negative**, the remainder of path $p$ from $y$ to $u$ has length $\ge 0$, so:
$$\text{dist}[y] \le \delta(s, y) \le \delta(s, u) < \text{dist}[u]$$
This contradicts `Extract-Min` choosing $u$ over $y$! Therefore $\text{dist}[u] = \delta(s, u)$ always holds.

### Time & Space Complexity Analysis

| Priority Queue Implementation | `Extract-Min` (x $V$) | `Decrease-Key` (x $E$) | Total Time Complexity | Best For |
|---|---|---|---|---|
| **Unsorted Array / Adj. Matrix** | $O(V^2)$ | $O(1)$ per edge ($O(E)$) | **$O(V^2)$** | Dense graphs ($E \approx V^2$) |
| **Binary Min-Heap + Adj. List** | $O(V \log V)$ | $O(E \log V)$ | **$O((V + E) \log V)$** | Sparse graphs (standard practice) |
| **Fibonacci Heap + Adj. List** | $O(V \log V)$ | $O(1)$ amortized ($O(E)$) | **$O(E + V \log V)$** | Theoretical optimum |

**Space Complexity:** $O(V + E)$ with adjacency lists ($O(V^2)$ with an adjacency matrix).

### Why This Works & Why Not Other Approaches

- **Why Dijkstra Over Bellman-Ford When Weights Are Non-Negative:** Bellman-Ford relaxes *every* edge $(V - 1)$ times, taking $O(VE)$ time (up to $O(V^3)$ on dense graphs). Dijkstra exploits $w(u, v) \ge 0$ to finalize each vertex **once**, running in $O((V+E)\log V)$ -- dramatically faster for GPS maps and Internet OSPF routing!
- **Why NOT Dijkstra on Negative Weights (Counterexample):** Given `A -> B (4)`, `A -> C (5)`, `C -> B (-3)`: Dijkstra extracts `B (4)` first and locks `dist[B] = 4`, completely missing the shorter path `A -> C -> B` of total weight `5 + (-3) = 2`! Use **Bellman-Ford** ($O(VE)$) when negative edge weights or negative-weight cycle detection are required.
- **Why NOT BFS:** Simple Breadth-First Search ($O(V+E)$) only finds shortest paths when **all edges have equal weight (unweighted graphs)**, because hop count does not equal weighted cost.
- **Why NOT Floyd-Warshall for Single Source:** Floyd-Warshall solves *All-Pairs* Shortest Paths in $O(V^3)$ time -- massive overkill when you only need paths from one source $s$.

## 4. Written Exam Blueprint & Common Traps

- **Full-Marks Written Structure:**
  1. Define **Feasible Solution** and **Optimal Solution** in two crisp paragraphs plus a 3-row comparison table, explicitly stating that **every optimal solution must first be feasible**.
  2. Name **Dijkstra's Algorithm** as the greedy SSSP algorithm and state its mandatory precondition **$w(u, v) \ge 0$**.
  3. Write clean pseudocode highlighting the three core steps: **Initialization**, **Greedy `Extract-Min`**, and **Edge Relaxation**.
  4. Include the 4-vertex dry-run table (`A, B, C, D`) and state both complexities: **$O(V^2)$** (array) and **$O((V + E) \log V)$** (min-heap).
- **Common Trap 1 (Calling an Infeasible Answer "Optimal"):** Never write "an optimal solution might violate a constraint" -- by definition, optimal solutions are drawn strictly from the feasible set.
- **Common Trap 2 (Forgetting the Non-Negative Weight Precondition):** Examiners love docking marks if you omit $w(u, v) \ge 0$ or fail to note that negative edges break Dijkstra's greedy lock-in.
- **Common Trap 3 (Confusing Dijkstra With Prim's MST Algorithm):** Both are greedy and almost identical in structure, but **Prim** checks single edge weight `w(u, v) < key[v]` to minimize total tree weight, whereas **Dijkstra** checks **cumulative distance from source** `dist[u] + w(u, v) < dist[v]` to minimize root-to-node path cost.
