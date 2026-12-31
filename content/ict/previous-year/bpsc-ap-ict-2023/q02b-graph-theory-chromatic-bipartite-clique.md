---
id: bpsc-ap-ict-2023-q2b
title: Graph Theory Definitions — Chromatic Number, Bipartite Graph, and Clique
track: ict
trackLabel: ICT & Computer
subject: discrete-math
subjectLabel: Discrete Mathematics
topic: Graph Coloring, Bipartite Graphs & Cliques
itemType: written
category: previous-year
difficulty: medium
examSlug: bpsc-ap-ict-2023
examInstitute: "BPSC (Multiple Ministry)"
examPost: "Assistant Programmer (ICT)"
examYear: 2023
examDate: "2023-07-19"
examAuthority: "BPSC"
questionOrder: 4
hasErrata: false
inMistakeVault: false
quickSummary: "1. Chromatic Number chi(G) is the minimum number of colors required to properly color every vertex of graph G so that no two adjacent vertices share the same color (e.g., bipartite graph = 2, odd cycle = 3, complete graph K_n = n).\n2. A Bipartite Graph is a graph whose vertices can be split into two disjoint sets U and W such that every edge connects a vertex in U to one in W (no edges within U or within W; equivalently, it has no odd-length cycles).\n3. A Clique is a subset of vertices in an undirected graph where EVERY pair of distinct vertices is directly connected by an edge (forming a complete subgraph K_k)."
memoryHook: "Scheduling university exams: Chromatic Number is the fewest time slots so conflicting exams never clash, Bipartite Graph is a Boys-vs-Girls dance where partners only come from opposite sides, and a Clique is a tight friend group where EVERYBODY knows EVERYBODY else!"
version: 1
tags:
  - graph-theory
  - chromatic-number
  - bipartite-graph
  - clique
  - discrete-math
  - bpsc-ap-ict
  - bpsc
  - written
---

## Problem Statement

Define the following terms:
**(i) Chromatic number**
**(ii) Bipartite Graph**
**(iii) Clique**

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 — Scheduling Clash-Free University Exams (Minimum Slots):** Imagine a college department scheduling final exams for 6 courses. Draw a line between any two courses that share at least one student — those two exams **cannot** be held in the same time slot! If each time slot is painted a different color (Morning = Red, Afternoon = Blue, Next Day = Green), the **smallest number of time slots** needed so that no two connected courses ever share the same slot is our first concept.

**Scene 2 — The Two-Team Job Fair (No Same-Side Handshakes):** Now picture a campus job fair with **Students** standing along the left wall and **Recruiting Companies** standing along the right wall. Every interview handshake connects one Student on the left to one Company on the right — students never interview other students, and companies never interview other companies! Whenever every single connection strictly crosses between two completely separate teams, that clean two-sided map is our second concept.

**Scene 3 — The Tight Inner Circle of Friends (Everyone Knows Everyone):** Finally, look inside a big social network of 500 students and zoom into a tight 4-person study group `{Amina, Bilal, Chaya, Dipu}` where **every single person in that group is directly friends with every other person in that group** (all 6 friendships exist!). That all-connected inner circle is our third concept.

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
|---|---|
| Minimum exam time slots (colors) so conflicting courses never clash | **(i) Chromatic Number $\chi(G)$** |
| Two-team job fair where all links strictly cross between Left & Right | **(ii) Bipartite Graph** ($V = U \cup W$, $U \cap W = \emptyset$, edges only between $U$ and $W$) |
| Tight friend circle where every pair is directly connected | **(iii) Clique** (induced complete subgraph $K_k$) |
| Largest tight friend circle forces at least that many distinct exam slots | Fundamental Graph Inequality: **$\chi(G) \ge \omega(G)$** (chromatic number $\ge$ clique number) |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### (i) Chromatic Number — $\chi(G)$

- **Formal Definition:** The **chromatic number** of a graph $G$, denoted $\chi(G)$, is the **minimum number of colors** required to assign a color to every vertex of $G$ (a *proper vertex coloring*) such that **no two adjacent vertices share the same color**.
- **Key Standard Values & Examples:**
  - Empty graph (no edges): $\chi(G) = 1$
  - Any non-empty tree or bipartite graph (e.g., even cycle $C_4, C_6$): $\chi(G) = 2$
  - Any odd cycle ($C_3, C_5, C_7$): $\chi(G) = 3$
  - Complete graph $K_n$ (every vertex linked to every other): $\chi(K_n) = n$
  - Any planar graph (e.g., world map): $\chi(G) \le 4$ (*Four Color Theorem*)
- **Real-World CS Applications:** Compiler register allocation, exam/timetable scheduling, mobile frequency (channel) assignment.

```text
Example: Triangle C3 (needs 3 colors -> chi(C3) = 3)
          (1: Red)
           /    \
   (2: Blue)----(3: Green)
```

### (ii) Bipartite Graph

- **Formal Definition:** A graph $G = (V, E)$ is called a **bipartite graph** if its vertex set $V$ can be partitioned into **two disjoint independent sets $U$ and $W$** ($V = U \cup W$ and $U \cap W = \emptyset$) such that **every edge in $E$ connects a vertex in $U$ to a vertex in $W$** (there are **zero edges** between two vertices inside $U$, and **zero edges** between two vertices inside $W$).
- **Fundamental Characterization Theorem:** A graph is bipartite **if and only if** it contains **no odd-length cycles** (equivalently, it is **2-colorable**, meaning $\chi(G) \le 2$!).
- **Complete Bipartite Graph ($K_{m,n}$):** Every vertex in $U$ ($|U|=m$) connects to every vertex in $W$ ($|W|=n$), giving $m \times n$ edges.

```text
Bipartite Graph Example (U = {u1, u2, u3}, W = {w1, w2}):
   Set U          Set W
   (u1)-----------(w1)
       \         /
   (u2)---------/-(w2)
       \       / /
   (u3)---------/
   Every edge crosses between U and W; zero edges within U or within W!
```

- **Real-World CS Applications:** Job-to-applicant matching, recommender systems (Users $\leftrightarrow$ Movies), stable marriage & network flow matching.

### (iii) Clique

- **Formal Definition:** A **clique** in an undirected graph $G = (V, E)$ is a subset of vertices $C \subseteq V$ such that **every two distinct vertices in $C$ are adjacent** (connected by an edge in $E$). Equivalently, the subgraph induced by $C$ is a **complete graph $K_{|C|}$**.
- **Related Terms:**
  - **Maximal Clique:** A clique that cannot be extended by adding any other adjacent vertex.
  - **Maximum Clique:** A clique with the largest possible number of vertices in $G$; its size is the **clique number $\omega(G)$**. *(Finding the maximum clique in an arbitrary graph is a famous **NP-complete** problem!)*

```text
Clique Example: Vertices {A, B, C, D} form a 4-clique (K4), while E is outside:
   (A)-------(B)
    |\     / |
    |  \ /   |        {A, B, C, D} is a Clique of size 4 (all 6 edges present!)
    |  / \   |        {D, E} is only a 2-clique.
   (C)-------(D)-----(E)
```

- **Real-World CS Applications:** Social network community detection, bioinformatics (protein interaction complexes), wireless interference modeling.

### Why This Works & Why Not

- **Why all three concepts connect mathematically:**
  1. Because every vertex inside a clique of size $k$ connects to every other vertex in that clique, they MUST all receive distinct colors — proving the lower bound **$\chi(G) \ge \omega(G)$**.
  2. A triangle $K_3$ is both a **3-clique** and an **odd cycle of length 3** — so any graph containing a 3-clique immediately has $\chi(G) \ge 3$ and can **never** be bipartite!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Dedicate a clear labeled section to each sub-part **(i) Chromatic number**, **(ii) Bipartite Graph**, and **(iii) Clique**.
2. Under **each** term, provide: (a) a crisp formal mathematical definition, (b) a tiny 3-line labeled graph diagram, and (c) 1 key property or real-world CS application.
3. Explicitly note that a graph is bipartite iff it has **no odd cycles** ($\chi(G) \le 2$), and that a clique induces a **complete subgraph $K_k$**.

### High-Yield Exam Traps
- **Trap 1 — Confusing "2-colorable" with "any graph split into two halves":** You can split any graph's vertices into two halves, but it is **bipartite** ONLY if **zero edges** exist inside Set $U$ and **zero edges** exist inside Set $W$!
- **Trap 2 — Confusing a Clique with a Connected Component:** In a connected component, vertices only need a *path* between them; in a **clique**, EVERY pair of vertices must have a **direct single edge** between them!
