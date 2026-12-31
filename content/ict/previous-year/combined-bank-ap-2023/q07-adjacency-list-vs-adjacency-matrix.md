---
id: cb-ap-2023-q7
title: Problems Better Suited for Adjacency List vs. Adjacency Matrix
track: ict
trackLabel: ICT & Computer
subject: data-structures
subjectLabel: Data Structures
topic: Graph Representations
itemType: written
category: previous-year
difficulty: medium
examSlug: combined-bank-ap-2023
examInstitute: Combined Bank
examPost: Assistant Programmer
examYear: 2023
examDate: "2023-06-09"
examAuthority: BIBM
questionOrder: 7
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: "1. Adjacency List uses O(V + E) space and wins on sparse graphs and neighbor-traversal algorithms: BFS/DFS in O(V + E), Dijkstra/Prim with heaps in O((V + E) log V), Topological Sort, and social/road networks.\n2. Adjacency Matrix uses O(V^2) space and wins on dense graphs and instant edge lookups: checking or updating edge (u, v) in O(1), Floyd-Warshall all-pairs shortest path, and matrix-power path counting (A^k).\n3. Rule of thumb: sparse graphs or scanning neighbors -> Adjacency List; dense graphs or frequent 'does edge (u, v) exist?' queries -> Adjacency Matrix."
memoryHook: "List = personal contact sheet (tiny, great for calling all your friends in BFS/DFS); Matrix = giant city-to-city mileage chart (huge, but answers 'is there a flight from A to B?' in one instant glance!)"
tags:
  - graphs
  - adjacency-list
  - adjacency-matrix
  - data-structures
  - time-complexity
  - combined-bank
  - bibm
  - written
---

## Problem Statement

Identify graph problems that are solved **more efficiently using an Adjacency List** than an Adjacency Matrix, and graph problems that are solved **more efficiently using an Adjacency Matrix** than an Adjacency List. Compare both representations clearly.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Two Ways to Track Friendships in a Giant City:** Imagine a city with `1,000,000` residents, where each person has around `50` close friends. How should we write down who knows whom?

**Scene 2 -- Method 1: Personal Contact Cards (One Short List per Person):** Give every resident a small index card listing ONLY their `50` actual friends.
- **Superpower:** If you want to invite all of Rahim's friends to dinner—or trace how news spreads friend-to-friend across the whole city—you just read Rahim's `50` names and move on! You never waste time checking the `999,950` strangers Rahim doesn't know. Plus, all `1,000,000` cards fit neatly in one cabinet.
- **Weakness:** If someone asks *"Does Rahim know Karim?"*, you have to scan through Rahim's `50` names one by one.

**Scene 3 -- Method 2: A Giant Grid Chart (Every Person vs. Every Person):** Draw a massive square grid with every person along the rows and every person along the columns, putting a `1` if two people are friends and `0` if not.
- **Superpower:** Need to answer *"Are Person 42 and Person 87 friends?"* or *"Disconnect Person 42 and Person 87"*? Jump straight to Row 42, Column 87—**instant 1-step answer!** And if almost everyone in a small 20-person club knows everyone else, the grid is compact and super fast for table-based calculations.
- **Weakness:** For a million people, a million-by-million grid has **one trillion cells**—almost all useless zeros! Checking Rahim's `50` friends forces you to scan across `1,000,000` columns of zeros!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| `1,000,000` residents and their friendship links | **Graph $G = (V, E)$** with $|V|$ vertices and $|E|$ edges. |
| City where each person only knows `50` of `1,000,000` people | **Sparse Graph** ($|E| \ll |V|^2$). |
| Small club where almost everyone knows everyone | **Dense Graph** ($|E| \approx |V|^2$). |
| Personal index card listing only actual friends | **Adjacency List** — array of $V$ linked lists/vectors, taking **$O(V + E)$** space. |
| Giant `V x V` row-and-column grid of `0`s and `1`s | **Adjacency Matrix** — 2D array `M[V][V]`, taking **$O(V^2)$** space. |
| Jumping straight to Row 42, Column 87 | **$O(1)$ Edge Existence Query** (`M[u][v] != 0`). |
| Scanning only actual friends to spread news | **$O(\deg(u))$ Neighbor Iteration**, giving **$O(V + E)$** BFS/DFS. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Side-by-Side Complexity Comparison ($V$ vertices, $E$ edges)

| Operation / Metric | Adjacency List | Adjacency Matrix | Winner |
|---|---|---|---|
| **Memory Space** | $O(V + E)$ | $O(V^2)$ | List (sparse), Matrix (very dense / bitset) |
| **Check if edge $(u, v)$ exists** | $O(\deg(u))$ | **$O(1)$** | **Matrix** |
| **Add edge $(u, v)$** | **$O(1)$** (prepend) | **$O(1)$** | Tie |
| **Remove edge $(u, v)$** | $O(\deg(u))$ | **$O(1)$** | **Matrix** |
| **Iterate all neighbors of $u$** | **$O(\deg(u))$** | $O(V)$ | **List** |
| **Iterate all edges in graph** | **$O(V + E)$** | $O(V^2)$ | **List** |

### Problems Solved More Efficiently with an Adjacency List

1. **Breadth-First Search (BFS) & Depth-First Search (DFS) on Sparse Graphs:**
   - Adjacency List: **$O(V + E)$** (visits only real edges).
   - Adjacency Matrix: $O(V^2)$ (scans entire row of $V$ entries for every vertex).
2. **Shortest Path in Sparse Weighted Graphs (Dijkstra's with Min-Heap):**
   - Adjacency List: **$O((V + E) \log V)$**.
   - Adjacency Matrix: $O(V^2)$ — huge slowdown on sparse road/internet graphs where $V = 10^6$ and $E \approx 3V$.
3. **Topological Sorting & Connected Components / SCC (Tarjan's, Kosaraju's):**
   - Adjacency List: **$O(V + E)$** vs $O(V^2)$ in a matrix.
4. **Prim's MST on Sparse Graphs (with Priority Queue):**
   - Adjacency List: **$O((V + E) \log V)$** vs $O(V^2)$ in a matrix.
5. **Large Real-World Networks (Social Graphs, Web Graphs, Road Maps):**
   - Storing $V = 10^6$ nodes in a matrix requires $10^{12}$ entries (~1 TB!), which won't even fit in RAM, whereas an adjacency list takes only tens of megabytes!

### Problems Solved More Efficiently with an Adjacency Matrix

1. **Frequent Edge Existence & Edge Weight Queries (`hasEdge(u, v)` / `getWeight(u, v)`):**
   - Adjacency Matrix: **$O(1)$** direct array lookup `adj[u][v]`.
   - Adjacency List: $O(\deg(u))$ linear scan through $u$'s neighbor list.
2. **Frequent Edge Deletions & Weight Updates:**
   - Adjacency Matrix: **$O(1)$** (`adj[u][v] = 0`).
   - Adjacency List: $O(\deg(u))$ to locate and unlink `v` from `u`'s list.
3. **Floyd-Warshall All-Pairs Shortest Path (APSP):**
   - Naturally operates in-place on the $V \times V$ distance matrix (`dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j])`) in $O(V^3)$ with excellent CPU cache locality.
4. **Counting Walks of Length $k$ & Algebraic Graph Algorithms:**
   - Computing the $k$-th matrix power $A^k$ gives the exact number of walks of length $k$ between every pair $(u, v)$; spectral graph algorithms and transitive closure (Warshall's algorithm with bitsets) operate directly on matrices.
5. **Dense Graph Algorithms (Dense Prim's / Dense Dijkstra's without Heap):**
   - When $E = \Theta(V^2)$, $O(V^2)$ matrix implementation beats $O(V^2 \log V)$ binary-heap adjacency list and avoids pointer overhead!

### Concrete Visual Example (4-Vertex Undirected Graph)

```text
Graph: 0 -- 1 -- 2
       |
       3

Adjacency List:                  Adjacency Matrix:
0 -> [1, 3]                          0  1  2  3
1 -> [0, 2]                      0 [ 0, 1, 0, 1 ]
2 -> [1]                         1 [ 1, 0, 1, 0 ]
3 -> [0]                         2 [ 0, 1, 0, 0 ]
                                 3 [ 1, 0, 0, 0 ]
```

### Why This Works & Why Not

- **Why sparsity decides the winner:** When $E = O(V)$ (like trees, planar road maps, or web graphs), $V + E$ is linearly tiny compared to $V^2$. When $E = \Theta(V^2)$ (nearly complete graphs), a matrix actually uses *less* memory than a linked-list adjacency list because a bit-matrix needs only `1 bit` per potential edge whereas linked lists store pointers (`8 bytes`) + node IDs per edge!
- **Why neither representation is universally superior:** Choosing an adjacency matrix for a social network runs out of RAM immediately; choosing an adjacency list for millions of random `isConnected(u, v)` checks wastes time scanning lists. Always match the data structure to **graph density** and **dominant operations**.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Present a clean **Complexity Comparison Table** ($O(V + E)$ vs $O(V^2)$ space, $O(1)$ vs $O(\deg(u))$ lookup, $O(\deg(u))$ vs $O(V)$ neighbor scan).
2. Explicitly list **3–4 problems where Adjacency List wins** (BFS/DFS on sparse graphs, Dijkstra with heap, Topological Sort, social/road networks).
3. Explicitly list **3–4 problems where Adjacency Matrix wins** ($O(1)$ edge existence/deletion, Floyd-Warshall, matrix powers $A^k$, dense graphs).
4. Draw a tiny 4-node graph showing both representations side by side.

### High-Yield Exam Traps
1. **Saying "Adjacency List Is Always Smaller":** False for very **dense** graphs ($E \approx V^2$)! Linked-list pointers per edge can make an adjacency list take *more* bytes than a compact boolean/bit adjacency matrix.
2. **Writing $O(V)$ Instead of $O(\deg(u))$ for List Lookup:** Searching `u`'s list takes $O(\deg(u))$ time, which is only $O(V)$ in the worst case when `u` connects to every other vertex.
3. **Forgetting to Mention Concrete Problems:** The question specifically asks for *problems* solved more efficiently in each representation—don't just list pros and cons without naming concrete algorithms like BFS/DFS vs. Floyd-Warshall / edge-existence queries!
