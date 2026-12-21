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
quickSummary: "1. Dijkstra's greedy algorithm sets dist[A]=0 and all others to infinity, repeatedly locks the unvisited vertex with minimum tentative distance, and relaxes its unvisited neighbors (works only with non-negative weights).\n2. On edges A-B:4, A-C:4, B-C:2, C-D:3, C-E:1, C-F:6, D-F:2, E-F:3 starting at A, lock order is A(0) -> B(4) -> C(4) -> E(5) -> D(7) -> F(8).\n3. Final distances from A: A=0, B=4, C=4, E=5 (A-C-E), D=7 (A-C-D), F=8 (A-C-E-F; updated twice: inf -> 10 -> 8)."
memoryHook: "In the Six-Town Water-Pulse Race starting at A, water hits E at minute 5 before D at minute 7—rushing out of E to wipe F's signboard from 10 down to 8 along A -> C -> E -> F!"
version: 2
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

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Opening the Master Valve:** Picture six mountain villages (`A` through `F`) linked by straight water pipes with exact travel minutes: `A-B` (`4`), `A-C` (`4`), `B-C` (`2`), `C-D` (`3`), `C-E` (`1`), `C-F` (`6`), `D-F` (`2`), and `E-F` (`3`). Each village posts a chalk signboard showing the earliest minute water is expected—all blank except village **`A` (`0` min)** where you twist open the master valve.

**Scene 2 -- Locking Each Earliest Wet Village:** Whenever water reaches the next closest dry village, it locks its signboard permanently and sends water down outgoing pipes to lower any slower dry-neighbor estimates:
- At minute `4`, water reaches **`B`** and **`C`**. Sending water from `B` to `C` takes `4 + 2 = 6` minutes—slower than `4`, so `C` keeps `4`!
- From **`C` (`4` min)**, water heads toward **`E`** (`4 + 1 = 5`), **`D`** (`4 + 3 = 7`), and **`F`** (`4 + 6 = 10`).
- Because **`E` (`5` min)** turns wet *before* `D` (`7`), water rushes out of `E` along its `3`-minute pipe and reaches **`F`** at minute **`8`** (`5 + 3 = 8`)—erasing `10` on `F`'s board!
- Later, **`D` (`7` min)** sends water arriving at `F` at minute `9`—too late to beat `8`, locking `F` forever at **`8` minutes** along `A -> C -> E -> F`.

**Scene 3 -- Why Negative-Time Pipes Break the Race:** Locking the earliest dry village works *only* because every pipe adds positive travel time. If a "time-machine pipe" subtracted minutes, a later detour could sneak back and beat an already-locked signboard!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Six mountain villages (`A..F`) | **Vertices / Nodes ($V$, $|V| = 6$)** — discrete locations in the graph. |
| Water pipes with travel minutes | **Undirected Weighted Edges ($E$, $|E| = 8$)** with non-negative weights $w(u, v) \ge 0$. |
| Village chalk signboard (starting blank) | **Tentative Distance Array (`dist[v]`)** — initialized to `dist[A] = 0` and `dist[v] =` $\infty$ for all $v \ne A$. |
| Picking the next closest dry village | **Greedy Minimum Selection** — extract unvisited vertex $u$ with smallest `dist[u]` (via Min-Heap / Priority Queue). |
| Stamping a village permanently wet | **Settled / Visited Set ($S$)** — once popped, `dist[u]` is provably optimal and never changes. |
| Erasing a slower arrival time (`10 -> 8` at `F`) | **Edge Relaxation** — if $\text{dist}[u] + w(u, v) < \text{dist}[v]$, update $\text{dist}[v]$ and set $\text{prev}[v] = u$. |
| Bizarre "time-machine pipe" subtracting minutes | **Negative Edge Weight** — violates Dijkstra's greedy invariant (requires **Bellman-Ford** instead). |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Formal Algorithm & Relaxation Equation

1. **Initialize:** Set $\text{dist}[s] = 0$, $\text{dist}[v] = \infty$ for all $v \ne s$, $\text{prev}[v] = \text{NULL}$, and visited set $S = \emptyset$.
2. **Repeat $|V|$ times:**
   - Select unvisited vertex $u \notin S$ minimizing $\text{dist}[u]$.
   - Add $u$ to $S$ (lock $\text{dist}[u]$ permanently).
   - For every unvisited neighbor $v \notin S$ of $u$, perform **relaxation**:
     $$\text{if } \text{dist}[u] + w(u, v) < \text{dist}[v], \quad \text{then } \text{dist}[v] \leftarrow \text{dist}[u] + w(u, v),\; \text{prev}[v] \leftarrow u$$

### Step-by-Step Dijkstra Trace Table (Source = `A`)

| Step | Locked Min Node (`u`) | `dist[A]` | `dist[B]` | `dist[C]` | `dist[D]` | `dist[E]` | `dist[F]` | Relaxations & Predecessor (`prev`) Updates |
|---|---|---|---|---|---|---|---|---|
| **Init** | -- | **`0`** | $\infty$ | $\infty$ | $\infty$ | $\infty$ | $\infty$ | Start at `A`: `dist[A] = 0`, all others = $\infty$ |
| **1** | **`A` (`0`)** | `0` *(lock)* | **`4`** `(A)` | **`4`** `(A)` | $\infty$ | $\infty$ | $\infty$ | `B`: $\min(\infty, 0+4)=4$; `C`: $\min(\infty, 0+4)=4$ |
| **2** | **`B` (`4`)** | `0` | `4` *(lock)* | `4` `(A)` | $\infty$ | $\infty$ | $\infty$ | Edge `B-C`: $4 + 2 = 6 \not< 4$ (no update!) |
| **3** | **`C` (`4`)** | `0` | `4` | `4` *(lock)* | **`7`** `(C)` | **`5`** `(C)` | **`10`** `(C)` | `D`: $4+3=7$; `E`: $4+1=5$; `F`: $4+6=10$ *(1st update of `F`)* |
| **4** | **`E` (`5`)** | `0` | `4` | `4` | `7` `(C)` | `5` *(lock)* | **`8`** `(E)` | Pick `E (5)` before `D (7)`! `F`: $\min(10, 5+3) = \mathbf{8}$ *(2nd update of `F`)* |
| **5** | **`D` (`7`)** | `0` | `4` | `4` | `7` *(lock)* | `5` | `8` `(E)` | Edge `D-F`: $7 + 2 = 9 \not< 8$ (`F` stays `8`!) |
| **6** | **`F` (`8`)** | `0` | `4` | `4` | `7` | `5` | `8` *(lock)* | All `6` vertices locked! |

### Final Shortest Distances & Reconstructed Paths From `A`

| Destination | Shortest Distance | Reconstructed Shortest Path (Backtrack `prev`) | Cost Verification |
|---|---|---|---|
| `A` | **`0`** | `A` | `0` |
| `B` | **`4`** | `A -> B` | `4` |
| `C` | **`4`** | `A -> C` | `4` |
| `E` | **`5`** | `A -> C -> E` | `4 + 1 = 5` |
| `D` | **`7`** | `A -> C -> D` | `4 + 3 = 7` |
| `F` | **`8`** | `A -> C -> E -> F` | `4 + 1 + 3 = 8` (beats `A-C-D-F = 9` & `A-C-F = 10`) |

### Time Complexity Comparison

| Priority Queue / Graph Structure | Extract-Min Cost | Decrease-Key / Relax Cost | Overall Time Complexity |
|---|---|---|---|
| Unsorted Array + Adjacency Matrix | $O(V)$ | $O(1)$ | $O(V^2)$ (good for dense graphs) |
| **Binary Min-Heap + Adjacency List** | $O(\log V)$ | $O(\log V)$ | **$O((V + E)\log V)$** (standard practical choice) |
| Fibonacci Heap + Adjacency List | $O(\log V)$ amortized | $O(1)$ amortized | $O(E + V \log V)$ (best asymptotic bound) |

### Why This Works & Why Not

- **Why the greedy choice is provably optimal when $w(u, v) \ge 0$:** Suppose $u$ is the unvisited vertex with the smallest tentative distance `dist[u]`. Any alternative path from `A` to `u` must leave the settled set $S$ through some other unvisited frontier vertex $x$ with $\text{dist}[x] \ge \text{dist}[u]$. Because every remaining edge has weight $\ge 0$, extending from $x$ to $u$ yields total cost $\ge \text{dist}[x] \ge \text{dist}[u]$—so no future detour can ever beat `dist[u]`!
- **Why Dijkstra FAILS on negative edge weights (Concrete Counterexample):** Consider directed edges `A -> B (weight 2)`, `A -> C (weight 5)`, and `C -> B (weight -10)`. Dijkstra immediately locks **`B` at `2`** (since `2 < 5`), then visits `C (5)` and **never re-opens `B`**—missing the true shortest path `A -> C -> B` of cost $5 + (-10) = -5$! For graphs with negative edges, use **Bellman-Ford** ($O(VE)$), which relaxes every edge $V - 1$ times and also detects negative-weight cycles.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Label all vertices clearly (`A` through `F`) and write down the exact edge list so the examiner can follow your labels effortlessly.
2. Draw the complete **iteration-by-iteration trace table** (`Init` + Steps 1–6), marking every locked vertex and showing the predecessor `prev[v]` at each relaxation.
3. Explicitly call out the two signature moments: `B -> C` (`6 > 4`) is rejected, and `E (5)` settles before `D (7)` to relax `F` from `10` down to **`8`**.
4. Conclude with a clean final table listing every vertex's **Shortest Distance** and **Shortest Path** from `A`.

### High-Yield Exam Traps
1. **Updating `F` Only Once (`dist[F] = 10` or `9`):** Students who rush alphabetically (`A -> B -> C -> D -> E -> F`) pick `D (7)` before `E (5)`! Always select the **globally smallest unvisited distance** (`E = 5` beats `D = 7`), giving `dist[F] = 8` via `A -> C -> E -> F`.
2. **Tie-Breaking Worry (`B = 4` vs `C = 4`):** Whether you lock `B` first or `C` first at Step 2 makes zero difference to the final shortest distances (`0, 4, 4, 7, 5, 8`).
3. **Greedy vs. Dynamic Programming Trap:** Dijkstra is a **Greedy** algorithm (requires non-negative weights); **Bellman-Ford** and **Floyd-Warshall** are **Dynamic Programming** algorithms (handle negative edge weights without negative cycles).
