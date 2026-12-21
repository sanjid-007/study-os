---
id: bcs45-cse-q23d
title: Backtracking, NP, NP-Hard & NP-Complete Problems With Examples
track: ict
trackLabel: ICT & Computer
subject: algorithms
subjectLabel: Algorithms
topic: Complexity Classes & Backtracking
itemType: written
category: previous-year
examSlug: bcs-45-written-cse-971-2024
examInstitute: 45th BCS (BPSC)
examPost: Written Technical (CSE-971)
examYear: 2024
examDate: "2024-01-31"
examAuthority: BPSC
questionOrder: 23
hasErrata: false
inMistakeVault: true
quickSummary: "1. Backtracking builds solutions incrementally via DFS and immediately undoes ('backtracks') any choice that violates a constraint (e.g., N-Queens, Sudoku, Sum of Subsets).\n2. NP = decision problems whose 'Yes' answer can be VERIFIED in polynomial time (NOT 'Non-Polynomial'!).\n3. NP-Hard = at least as hard as every NP problem (may NOT be in NP, e.g., Halting Problem, TSP Optimization); NP-Complete = BOTH in NP AND NP-Hard (e.g., SAT, 3-SAT, Vertex Cover, TSP Decision)."
memoryHook: "NP means 'Easy to Check' (Nondeterministic Polynomial, NOT Non-Polynomial): Jigsaw puzzles are in NP, NP-Hard is at least as tough as all of NP (even uncheckable ones like Halting), and NP-Complete is the VIP overlap (both in NP and NP-Hard, crowned by SAT)."
version: 1
tags:
  - algorithms
  - backtracking
  - complexity-classes
  - np-complete
  - np-hard
  - bcs-45
  - bpsc
  - written
---

## Problem Statement

Define the following terms with examples:
1. **Backtracking**
2. **NP Problem**
3. **NP-Hard Problem**
4. **NP-Complete Problem**

## Real-Life Story Analogy (Zero Prerequisites)

Imagine solving a massive **9x9 Sudoku puzzle** and comparing how hard it is to *solve* vs. *check*:

- **Backtracking = Solving a Maze With Breadcrumbs:** You walk down a corridor; the instant you hit a dead-end wall, you retrace your steps back to the last junction and try the next doorway instead of walking blindly forever.
- **P (Polynomial Time) = Easy to Solve AND Easy to Check:** Sorting 50 exam papers or finding the shortest road map -- fast to do and fast to verify.
- **NP (Nondeterministic Polynomial) = Hard to Solve, Easy to Check:** Solving a giant Sudoku or jigsaw puzzle might take hours, yet if a friend hands you a completed Sudoku grid, you can **verify** every row, column, and 3x3 box in seconds!
- **NP-Hard = At Least As Tough As Every Puzzle in NP:** Like the *"Master Boss Challenge"* -- if you had a magic machine to solve this problem fast, you could instantly crack every puzzle in NP. Some NP-Hard problems are so monstrous you can't even quickly verify their answer (like the **Halting Problem**).
- **NP-Complete = The Hardest Checkable Puzzles (Overlap of NP & NP-Hard):** They sit right at the intersection: **easy to verify** (inside NP) AND **at least as hard as everything in NP** (NP-Hard). Crack just ONE NP-Complete problem in polynomial time, and the entire NP domino chain collapses ($P = NP$)!

## Complexity Class Hierarchy (Assuming $P \neq NP$)

```text
                      +-----------------------------------+
                      |             NP-Hard               |
                      |   (e.g., Halting Problem,         |
                      |    TSP Optimization, Chess-NxN)   |
                      |                                   |
          +-----------+-------------------+               |
          |           |   NP-Complete     |               |
          |    NP     | (NP intersect     |               |
          |           |  NP-Hard)         |               |
          | +-------+ |  SAT, 3-SAT,      |               |
          | |   P   | |  Vertex Cover,    |               |
          | | Sort, | |  Clique,          |               |
          | | BFS,  | |  Subset Sum,      |               |
          | | MST   | |  TSP Decision     |               |
          | +-------+ +-------------------+---------------+
          |  (e.g., Integer Factorization)|
          +-------------------------------+
```

*Key inclusion law:* $P \subseteq NP$, and $\text{NP-Complete} = NP \cap \text{NP-Hard}$.

## Detailed Definitions & Classic Examples

### 1. Backtracking

- **Definition:** A systematic algorithmic technique for solving constraint-satisfaction and combinatorial problems by building a solution **incrementally one piece at a time** (depth-first search over a state-space tree) and **abandoning ("backtracking" from) a partial candidate** the moment it violates any constraint or bounding condition.
- **Why Better Than Brute Force:** Prunes entire invalid subtrees early rather than generating every invalid combination.
- **Examples:**
  - **N-Queens Problem:** Place $N$ queens on an $N \times N$ chessboard so no two attack each other; if a row has no safe column, backtrack to move the previous queen.
  - **Sum of Subsets, Graph Coloring, Hamiltonian Cycle, Sudoku Solver.**

### 2. NP (Nondeterministic Polynomial Time)

- **Definition:** The class of **decision problems** (Yes/No output) for which a candidate "Yes" solution (called a **certificate** or **witness**) can be **verified in polynomial time** by a deterministic Turing machine (equivalently, *solved* in polynomial time by a hypothetical *nondeterministic* Turing machine).
- **Important Note:** $P \subseteq NP$ (every problem solvable in polynomial time is also verifiable in polynomial time).
- **Example -- Vertex Cover (Decision Version):**
  - Given an undirected graph $G = (V, E)$ and integer $k$, does there exist a subset $V' \subseteq V$ of size $\le k$ such that every edge in $E$ has at least one endpoint in $V'$?
  - *Why in NP:* Given a proposed subset $V'$, we simply check $|V'| \le k$ and loop over all edges $(u, v) \in E$ to verify $u \in V'$ or $v \in V'$ -- this takes $O(|V| + |E|)$ polynomial time!
  - *(Other examples: Boolean SAT, Subset Sum, Integer Factorization.)*

### 3. NP-Hard (Nondeterministic Polynomial-Time Hard)

- **Definition:** A problem $H$ is **NP-Hard** if **every problem $L \in NP$ can be polynomial-time reduced to $H$** ($L \le_p H$). Informally, $H$ is *at least as hard as the hardest problems in NP*.
- **Crucial Distinction:** An NP-Hard problem **does NOT have to be in NP** -- it does not even have to be a decision problem or decidable!
- **Examples:**
  - **Traveling Salesperson Problem -- Optimization Version (TSP Optimization):** *"Find the shortest tour visiting every city once and returning to start."* Given a candidate tour, you cannot verify in polynomial time that no *shorter* tour exists without checking others, so TSP Optimization is **NP-Hard** (not strictly a decision problem in NP).
  - **The Halting Problem:** *"Does an arbitrary program $P$ halt on input $I$?"* Proven **undecidable** by Alan Turing -- therefore it is **NP-Hard** and strictly **NOT in NP**.

### 4. NP-Complete (NPC)

- **Definition:** A decision problem $C$ is **NP-Complete** if and only if **both** conditions hold:
  1. $C \in NP$ (any "Yes" certificate is verifiable in polynomial time), **AND**
  2. $C \in \text{NP-Hard}$ (every problem in NP reduces to $C$ in polynomial time).
- **Significance:** If a polynomial-time algorithm is ever discovered for even *one* NP-Complete problem, then **every** problem in NP can be solved in polynomial time ($P = NP$).
- **Example -- Boolean Satisfiability Problem (SAT):**
  - Given a Boolean formula (e.g., $(x_1 \lor \neg x_2) \land (\neg x_1 \lor x_3)$), does there exist a True/False truth assignment that makes the entire formula evaluate to `True`?
  - *Why NP-Complete:* By the **Cook-Levin Theorem (1971)**, SAT was the **first** problem proven NP-Complete -- plugging in a truth assignment verifies it in linear time ($O(n)$, so $\in NP$), and any nondeterministic polynomial-time computation can be encoded as a SAT formula ($\in \text{NP-Hard}$).
  - *(Other examples: 3-SAT, Clique, Vertex Cover, Graph 3-Coloring, Hamiltonian Cycle, TSP Decision.)*

## Side-by-Side Comparison Table

| Complexity Class | Decision Problem Only? | Verifiable in Poly-Time? | At Least As Hard As All NP? | Classic Examples |
|---|---|---|---|---|
| **P** | Yes | Yes (and *solvable* in poly-time) | Only if $P = NP$ | Sorting, Binary Search, BFS/DFS, Dijkstra, MST |
| **NP** | Yes | **Yes** | Not necessarily | All of P, Integer Factorization, Vertex Cover, SAT |
| **NP-Hard** | **No** (can be optimization / undecidable) | **Not required** | **Yes** | Halting Problem, TSP Optimization, Knapsack Optimization |
| **NP-Complete** | **Yes** | **Yes** | **Yes** | SAT (first), 3-SAT, Vertex Cover, Clique, Subset Sum, TSP Decision |

## Written Exam Blueprint & High-Frequency MCQ Traps

- **Full-Marks Written Structure:** (1) Define each of the 4 terms precisely with 1 clear example per term, (2) explicitly write the two conditions of NP-Complete ($C \in NP$ and $C \in \text{NP-Hard}$), and (3) sketch the $P \subseteq NP$ / NP-Complete / NP-Hard Venn diagram.
- **MCQ Trap 1 ("NP = Non-Polynomial"):** **WRONG!** NP stands for **Nondeterministic Polynomial time** -- NOT "Non-Polynomial". In fact, all polynomial-time problems ($P$) are *inside* NP ($P \subseteq NP$).
- **MCQ Trap 2 (First NP-Complete Problem):** **SAT (Boolean Satisfiability)**, proven by **Stephen Cook** (and independently Leonid Levin) via the **Cook-Levin Theorem**.
- **MCQ Trap 3 (Reduction Direction):** To prove a new problem $Y$ is NP-Hard, you reduce a **known NP-Complete problem $X$ TO $Y$** ($X \le_p Y$), NEVER $Y \le_p X$!
- **MCQ Trap 4 (TSP Decision vs. Optimization):** "Does a tour of length $\le k$ exist?" is **NP-Complete**; "Find the shortest tour" is **NP-Hard**.
