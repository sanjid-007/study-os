---
id: bcs45-cse-q21a
title: BFS vs. DFS Comparison & When BFS Beats DFS
track: ict
trackLabel: ICT & Computer
subject: algorithms
subjectLabel: Algorithms
topic: Graph Traversal -- Breadth-First Search & Depth-First Search
itemType: written
category: previous-year
examSlug: bcs-45-written-cse-971-2024
examInstitute: 45th BCS (BPSC)
examPost: Written Technical (CSE-971)
examYear: 2024
examDate: "2024-01-31"
examAuthority: BPSC
questionOrder: 10
hasErrata: false
inMistakeVault: false
quickSummary: "1. BFS searches level-by-level with a FIFO Queue (guarantees minimum-edge shortest paths in unweighted graphs); DFS dives deep down one branch before backtracking with a LIFO Stack or recursion.\n2. Both run in O(V + E) time on adjacency lists (neither is universally faster), while memory differs sharply: BFS holds wide frontiers O(b^d) / O(V), whereas DFS tracks only the current branch height O(h).\n3. Choose BFS over DFS for unweighted shortest paths, shallow targets in deep or infinite search spaces, k-hop nearby search, level-order traversal, bipartiteness checking, and Edmonds-Karp max flow."
memoryHook: "Maya's ring-by-ring clipboard sweep (BFS Queue) catches a lost ring near the lobby in the fewest possible steps, while Rafi's single-corridor notepad sprint (DFS Stack) saves paper on deep hallways but risks getting lost down an endless branch."
version: 2
tags:
  - algorithms
  - graph-traversal
  - bfs
  - dfs
  - data-structures
  - bcs-45
  - bpsc
  - written
---

## Problem Statement

What are the differences between Breadth-First Search (BFS) and Depth-First Search (DFS)? For what sort of problems is it better to use BFS than DFS?

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- The Lost Wedding Ring:** Suppose a guest drops a wedding ring somewhere inside a fifty-story hotel packed with branching hallways, staircases, and rooms. Two cousins search from the main lobby using completely opposite strategies.

**Scene 2 -- Maya's Ring-by-Ring Sweep:** Cousin Maya keeps a big waiting-line clipboard where rooms written down first always get inspected first. She checks every room one step from the lobby before moving a single step farther, then every room two steps away, then three -- expanding smoothly like pond ripples. On wide floors her waiting list grows huge and demands lots of clipboard space, yet the instant she spots the ring she is certain no shorter walk from the lobby exists.

**Scene 3 -- Rafi's Single-Corridor Sprint:** Cousin Rafi hates bulky lists. He carries one slim pocket notepad where he writes each turn and only crosses off his most recent turn when backing up. He charges straight up one hallway toward the fiftieth floor until hitting a locked dead end, then steps back one junction to try the next door. His tiny notepad barely takes any space, and if the ring lies deep along his chosen wing, he grabs it fast.

**Scene 4 -- When Rafi's Style Fails:** Trouble strikes when the ring sits just two steps from the lobby down the *other* hallway, or when one corridor winds onward like an endless maze. Rafi vanishes for hours down a pointless branch, while Maya's ripple spots the nearby ring quickly and measures the exact fewest steps.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Hotel rooms and connecting hallways | **Vertices ($V$) and Edges ($E$)** of a Graph or Tree |
| Maya's ring-by-ring outward sweep | **Breadth-First Search (BFS)** -- explores all vertices at distance $d$ before distance $d+1$ |
| Maya's first-written, first-checked waiting clipboard | **FIFO Queue** (`enqueue` new neighbors at rear, `dequeue` oldest frontier node from front) |
| Rafi's single-corridor sprint and stepping back at dead ends | **Depth-First Search (DFS)** with **Backtracking** -- explores one full branch before returning to try sibling branches |
| Rafi's pocket notepad crossing off only the most recent turn | **LIFO Stack** (explicit stack or implicit function call recursion stack) |
| Maya's bulky clipboard on wide floors vs. Rafi's slim notepad | **Space Complexity Trade-off** -- BFS stores an entire level frontier $O(b^d)$ / $O(V)$, while DFS stores only the active root-to-node path $O(h)$ |
| Maya guaranteeing the fewest steps from the lobby | **Unweighted Shortest-Path Optimality** -- first visit in BFS always equals minimum edge count |
| Rafi lost down an endless corridor while the ring sits two steps away | **Incompleteness of DFS on Infinite/Very Deep Spaces** vs. **Completeness of BFS** for any finite-depth goal |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Visual Traversal Contrast & Step-by-Step Dry Run

Consider the following unweighted tree rooted at `A` (assuming neighbors are visited alphabetically):

```text
          (A)
         /   \
       (B)   (C)
       / \     \
     (D) (E)   (F)

BFS Order (FIFO Queue - Level by Level):   A -> B -> C -> D -> E -> F
DFS Order (LIFO Stack - Branch by Branch): A -> B -> D -> E -> C -> F
```

**Mini Trace -- BFS (FIFO Queue) from `A`:**
1. Enqueue `A` -> Queue: `[A]`.
2. Dequeue `A` (visit `A`), enqueue children `B, C` -> Queue: `[B, C]`.
3. Dequeue `B` (visit `B`), enqueue children `D, E` -> Queue: `[C, D, E]`.
4. Dequeue `C` (visit `C`), enqueue child `F` -> Queue: `[D, E, F]`.
5. Dequeue `D`, `E`, `F` in order (leaves) -> Queue: `[]`.
- **Visited Sequence:** `A -> B -> C -> D -> E -> F` (Level 0: `A`; Level 1: `B, C`; Level 2: `D, E, F`).

**Mini Trace -- DFS (LIFO Stack, pushing right child first so left pops first) from `A`:**
1. Push `A` -> Stack (top on right): `[A]`.
2. Pop `A` (visit `A`), push `C` then `B` -> Stack: `[C, B]`.
3. Pop `B` (visit `B`), push `E` then `D` -> Stack: `[C, E, D]`.
4. Pop `D` (visit `D`, dead end -- backtrack!) -> Stack: `[C, E]`.
5. Pop `E` (visit `E`, dead end -- backtrack!) -> Stack: `[C]`.
6. Pop `C` (visit `C`), push `F` -> Stack: `[F]`.
7. Pop `F` (visit `F`) -> Stack: `[]`.
- **Visited Sequence:** `A -> B -> D -> E -> C -> F`.

### Part 1: Differences Between BFS and DFS

| Feature | Breadth-First Search (BFS) | Depth-First Search (DFS) |
|---|---|---|
| **Exploration Strategy** | Level by level: visits every vertex at distance $d$ before any vertex at distance $d + 1$. | Branch by branch: dives as deep as possible along one path before backtracking. |
| **Core Data Structure** | **Queue (FIFO)** | **Stack (LIFO)** or **Recursion** |
| **Time Complexity** | $O(V + E)$ (adjacency list) / $O(V^2)$ (adjacency matrix). | $O(V + E)$ (adjacency list) / $O(V^2)$ (adjacency matrix). |
| **Space Complexity** | High on wide graphs: $O(V)$, up to $O(b^d)$ frontier nodes (branching factor $b$, depth $d$). | Lower on wide/deep trees: $O(h)$ where $h$ is max depth (worst case $O(V)$ on a single chain). |
| **Unweighted Shortest Path** | **Guaranteed optimal** (minimum number of edges). | **Not guaranteed** -- first path found may be arbitrarily long. |
| **Completeness (Infinite Trees)** | **Complete** -- always finds a finite-depth goal. | **Incomplete** -- can loop forever down an infinite branch without finding a shallow goal. |
| **Backtracking Needed?** | No backtracking; expands monotonically outward. | Heavy backtracking whenever a dead end is reached. |
| **Target Depth Sweet Spot** | Excels when targets are **shallow** (near the source). | Excels when targets are **deep** near leaves or when exploring all configurations. |
| **Signature Applications** | Unweighted shortest path, level-order traversal, $k$-hop search, bipartiteness test, Edmonds-Karp max flow. | Topological sort (DAGs), cycle detection, strongly connected components (Tarjan/Kosaraju), maze/Sudoku backtracking. |

### Part 2: Problems Where BFS Is Better Than DFS

Choose **BFS over DFS** whenever the problem relies on **minimum hops, proximity to the source, or layer-by-layer structure**:

1. **Shortest Path in an Unweighted Graph or Grid:** Minimum steps in a grid maze, minimum knight moves on a chessboard, minimum word-ladder edits, or minimum-hop network routing. BFS discovers vertices in strictly non-decreasing distance from the source, so the first visit to the destination yields the shortest path.
2. **Shallow Solutions in Deep or Infinite Search Spaces:** Finding 1st- or 2nd-degree connections in a social network or finding a quick winning sequence in a huge/infinite state-space tree. DFS risks plunging deep into irrelevant branches, whereas BFS quickly sweeps shallow depths.
3. **Finding All Vertices Within $k$ Hops (Broadcast & Nearby Discovery):** Peer-to-peer broadcasting, web crawling up to link depth $k$, or locating nearby nodes within distance $\le k$ stops cleanly once BFS finishes Level $k$.
4. **Level-Order Traversal & Minimum Tree Depth:** Printing a binary tree row by row or computing the shortest root-to-leaf path halts at the very first leaf dequeued.
5. **Graph Bipartiteness (2-Coloring) Testing:** Alternating two colors across BFS layers (`even level = Red`, `odd level = Blue`) cleanly detects odd-length cycles whenever an edge links two nodes of the same color.
6. **Shortest Augmenting Paths in Max-Flow (Edmonds-Karp):** Replacing arbitrary DFS paths with BFS shortest-hop paths inside Ford-Fulkerson guarantees polynomial worst-case time $O(V E^2)$, independent of edge capacities.

### Why This Works & Why Not

- **Why BFS Guarantees Unweighted Shortest Paths (Queue Monotonicity Invariant):** At every step of BFS, the FIFO queue contains vertices of at most two consecutive distances: $d$ at the front and $d + 1$ at the rear. Therefore, no vertex at distance $d + 1$ is ever dequeued before all vertices at distance $d$ have been expanded. By induction on $d$, the first time any vertex $u$ is discovered, its recorded distance $\text{dist}(u)$ equals the true shortest-path distance $\delta(s, u)$.
- **Why BFS Fails on Weighted Graphs:** When edges carry different positive weights (say, one direct highway of cost `100` vs. a 2-hop shortcut of cost `2 + 3 = 5`), fewer hops no longer implies lower total cost. Weighted shortest paths require **Dijkstra's algorithm** (min-priority queue for non-negative weights) or **Bellman-Ford** (handles negative edge weights).
- **Why DFS Beats BFS Elsewhere:** On wide trees with branching factor $b = 10$ and depth $d = 10$, BFS may store $10^{10}$ frontier nodes (exhausting RAM), while DFS holds only $10$ active stack frames ($O(h)$). Moreover, DFS discovery/finish timestamps directly power topological sorting, articulation points, bridges, and strongly connected components -- tasks where level order gives no structural benefit.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Writing Checklist
1. **Open with crisp one-line definitions** naming the core data structures (**FIFO Queue** for BFS, **LIFO Stack / recursion** for DFS).
2. **Draw the 6-node tree diagram** (`A` through `F`) and write both output sequences right underneath (`A->B->C->D->E->F` vs. `A->B->D->E->C->F`) for instant visual credit.
3. **Present a structured 7-to-9-row comparison table** explicitly stating **$O(V + E)$** time for *both* algorithms and contrasting $O(b^d)$ vs. $O(h)$ space.
4. **List 5–6 numbered problem types where BFS beats DFS**, stating *why* BFS wins for each (shortest unweighted path, shallow goals in deep/infinite trees, $k$-hop search, level-order/min-depth, bipartiteness, Edmonds-Karp).

### Common Traps to Avoid
- **Trap 1 -- Claiming "DFS is faster than BFS":** Both share the exact same **$O(V + E)$** worst-case time complexity on adjacency lists! Distinguish **space** ($O(h)$ vs. $O(b^d)$) and **target depth** (shallow favors BFS; deep favors DFS) instead.
- **Trap 2 -- Calling BFS a general shortest-path algorithm:** BFS guarantees shortest paths **only in unweighted graphs** (or graphs where every edge has identical positive weight), never arbitrary weighted graphs.
- **Trap 3 -- Using plain BFS for Topological Sort or forgetting disconnected graphs:** Topological sorting uses **DFS post-order reverse** or **Kahn's in-degree queue** (not plain BFS), and a single BFS/DFS call explores only one connected component unless wrapped in a loop over all unvisited vertices.
