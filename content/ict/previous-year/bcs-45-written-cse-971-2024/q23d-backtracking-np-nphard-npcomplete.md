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
quickSummary: "1. Backtracking builds candidate solutions step-by-step via DFS and immediately undoes ('backtracks') any choice violating a constraint (e.g., N-Queens, Sudoku, Sum of Subsets).\n2. NP = decision problems whose 'Yes' answer can be VERIFIED in polynomial time (Nondeterministic Polynomial, NOT 'Non-Polynomial'; note P is a subset of NP).\n3. NP-Hard = at least as hard as every NP problem (need NOT be in NP, e.g., Halting Problem, TSP Optimization); NP-Complete = BOTH in NP AND NP-Hard (e.g., SAT, 3-SAT, Vertex Cover, TSP Decision)."
memoryHook: "Maze-solving with chalk marks is Backtracking; giant Sudoku is hard to solve yet takes 10 seconds to check (NP, NOT Non-Polynomial); Master Riddles are at least as hard as all of NP even when uncheckable (NP-Hard); and the VIP Crown Jewels sit right in the overlap (NP-Complete)."
version: 2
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

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine spending an afternoon at a **Grand Puzzle Fair** featuring four famous tents. Each tent teaches a completely different secret about how hard puzzles really are!

**Scene 1 -- Walking a Hedge Maze With White Chalk (Building & Stepping Back):**
In the first tent, you step into a towering garden hedge maze looking for the exit gate. Instead of wildly memorizing every possible walk from start to finish, you carry a piece of chalk and walk forward one corridor at a time. At every fork, you mark your choice and try the left path first. The instant you hit a solid brick wall, you do **not** keep hammering at the wall -- you **retrace your footsteps backward** to the last open fork, erase that failed attempt, and try the next doorway! Whenever you discover a rule is already broken halfway through a puzzle (like putting two identical numbers in the same Sudoku row), you undo that single move immediately instead of wasting hours filling the rest of the board.

**Scene 2 -- Easy to Solve vs. Hard to Solve Yet Easy to Check:**
Next, walk into the Speed-Checking Hall and compare two tables:
- On Table A sits a stack of 100 numbered raffle tickets to sort in order. Both **doing** the task and **checking** someone's finished work take just a minute or two.
- On Table B sits a gigantic **100-by-100 Sudoku board**. Solving it from scratch might trap you for days of trial and error! **HOWEVER**, imagine a friend walks over and says, *"Hey, I solved it -- here is the finished sheet!"* How long does it take you to **verify** whether your friend is telling the truth? Barely **ten seconds!** You simply scan each row, column, and small square to check that no digit repeats. Notice the golden twist: even when a Yes/No puzzle feels brutally hard to *solve*, it still belongs to the "Quick-to-Check Club" if a claimed `"Yes"` proof can be verified quickly! (And of course, every easy-to-solve task from Table A is also quick to check!)

**Scene 3 -- The Master Riddle Vault (Including Uncheckable Monsters):**
Now step into the third tent: the **Master Riddle Vault**. Every challenge inside this vault carries a fierce guarantee -- **"at least as tough as EVERY puzzle in the Quick-to-Check Club!"** Why? Because clever puzzle designers discovered neat translation recipes: if a genie handed you a fast magic machine that cracked one Master Riddle, you could translate *any* puzzle from the Quick-to-Check Club into that Master Riddle and crack it fast too! Here is the twist many visitors miss: the Master Vault also holds challenges so monstrous that you **cannot even quickly verify** a claimed answer! For instance, imagine asking: *"Find the single absolute shortest round-trip route through 100 cities"* -- if someone hands you a 4,200 km route, how could you check in ten seconds that no hidden 4,199 km route exists? Even wilder, imagine asking: *"Will this mysterious winding clockwork contraption ever stop ticking, or will it tick forever?"* No finite stopwatch can prove it runs forever! So a Master Riddle does **not** have to be quickly checkable at all.

**Scene 4 -- The Crown Jewel Overlap (One Domino Knocks Down Everything):**
Finally, look at the glowing glass case right where the **Quick-to-Check Club** and the **Master Riddle Vault** overlap! Every puzzle inside this special overlap satisfies **BOTH** promises at once:
1. If someone hands you a winning answer, you can **verify it in seconds**.
2. Yet it is **at least as hard as every single puzzle** in the entire Quick-to-Check Club!

Because all of these Crown Jewel puzzles can be translated smoothly into one another, they stand lined up like a ring of dominoes: **if any human on Earth ever discovers a fast, guaranteed shortcut to solve JUST ONE Crown Jewel puzzle, every single puzzle in the entire Quick-to-Check Club instantly becomes fast to solve overnight!** Nobody has found such a shortcut yet -- and proving whether one exists or not is the most famous unsolved million-dollar mystery in mathematics!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Walking the hedge maze one fork at a time and retracing steps at walls | **Backtracking** -- incremental Depth-First Search over a state-space tree with immediate undo & pruning on constraint violations |
| Sorting 100 raffle tickets (fast to solve AND fast to check) | **Class P (Deterministic Polynomial Time)** -- decision problems solvable in $O(n^k)$ time ($P \subseteq NP$) |
| Giant Sudoku (hard to solve, yet a claimed answer checks in 10 seconds) | **Class NP (Nondeterministic Polynomial Time)** -- decision problems whose `"Yes"` certificate is verifiable in polynomial time |
| Translating any club puzzle into a Master Riddle quickly | **Polynomial-Time Reduction ($L \le_p H$)** -- converts instances of $L$ into instances of $H$ in polynomial time |
| Master Riddle Vault (at least as hard as all of NP, including uncheckable ones) | **NP-Hard** -- every problem in NP reduces to $H$ in polynomial time; $H$ need NOT be in NP or even decidable |
| Clockwork contraption that might tick forever | **The Halting Problem** -- proven undecidable, therefore **NP-Hard** and strictly **NOT in NP** |
| "Find the absolute shortest tour across 100 cities" | **TSP Optimization** -- optimization (not Yes/No decision) problem; **NP-Hard** |
| Crown Jewel Overlap (both quickly checkable AND Master-Hard) | **NP-Complete ($NPC = NP \cap \text{NP-Hard}$)** -- hardest decision problems inside NP (e.g., SAT, 3-SAT, Vertex Cover) |
| One domino knocking down the entire Quick-to-Check Club | **The $P$ vs. $NP$ Problem** -- if any single NP-Complete problem is in $P$, then $P = NP$ |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Complexity Class Hierarchy Diagram (Assuming $P \neq NP$)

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

Key set relations: **$P \subseteq NP$**, and **$\text{NP-Complete} = NP \cap \text{NP-Hard}$**.

### 1. Backtracking

- **Formal Definition:** An algorithmic design paradigm that systematically searches for solutions to constraint-satisfaction or combinatorial problems by constructing a candidate solution vector $(x_1, x_2, \dots, x_n)$ **incrementally one component at a time** (via Depth-First Search over a state-space tree) and **abandoning ("backtracking" from) a partial candidate** the instant it fails an explicit constraint or bounding function.
- **Generic Structure:**
  ```text
  Algorithm Backtrack(k)
  begin
      for each candidate value v for x[k] do
          if Promising(x[1..k-1], v) then
              x[k] = v
              if k == n then Output(x[1..n])
              else Backtrack(k + 1)
          end if
      end for
  end
  ```
- **Classic Examples:**
  - **N-Queens Problem:** Place $N$ queens on an $N \times N$ chessboard so no two share a row, column, or diagonal; if row $k$ has no safe column, backtrack to row $k - 1$ and shift the previous queen.
  - **Sum of Subsets, Graph $m$-Coloring, Hamiltonian Cycle, Sudoku Solver.**

### 2. NP Problem (Nondeterministic Polynomial Time)

- **Formal Definition:** The class of **decision problems** (strictly Yes/No output) for which any `"Yes"` instance possesses a polynomial-size proof (called a **certificate** or **witness**) that can be **verified in polynomial time** by a deterministic Turing machine. Equivalently, a problem is in **NP** if a hypothetical *nondeterministic* Turing machine can guess and check a solution in polynomial time.
- **Note:** Every problem in $P$ is automatically in $NP$ ($P \subseteq NP$) because a verifier can simply solve the instance from scratch in polynomial time and ignore the certificate!
- **Worked Verification Example -- Vertex Cover (Decision Version):**
  - *Question:* Given an undirected graph $G = (V, E)$ and integer $k$, does there exist a vertex subset $V' \subseteq V$ of size $|V'| \le k$ such that every edge $(u, v) \in E$ has $u \in V'$ or $v \in V'$?
  - *Polynomial-Time Verification Proof:* Given a candidate certificate $V'$, check (1) $|V'| \le k$ in $O(|V|)$ time, and (2) loop over every edge $(u, v) \in E$ confirming $u \in V'$ or $v \in V'$ in $O(|V| + |E|)$ time. Because verification runs in polynomial time, **Vertex Cover $\in NP$**!
  - *(Other examples: Boolean SAT, Subset Sum, Graph Coloring, Integer Factorization, all problems in $P$.)*

### 3. NP-Hard Problem

- **Formal Definition:** A problem $H$ is **NP-Hard** if **every problem $L \in NP$ is polynomial-time reducible to $H$** (written $L \le_p H$). That means any instance of $L$ can be transformed in polynomial time into an instance of $H$ with the same answer, so $H$ is *at least as hard as the hardest problems in NP*.
- **Critical Property:** An NP-Hard problem **does NOT need to belong to NP** -- it can be an optimization problem, a counting problem, or even **undecidable**!
- **Classic Examples:**
  - **Traveling Salesperson Problem -- Optimization Version (TSP Optimization):** *"Find the shortest Hamiltonian tour visiting every city once."* Not a Yes/No decision problem; given a tour of length 420, there is no known polynomial-time way to verify that no 419-length tour exists. Hence **NP-Hard** (outside NP).
  - **The Halting Problem:** *"Does arbitrary program $P$ eventually halt on input $I$?"* Proven **undecidable** (no algorithm can solve it in *any* finite time), yet any NP problem can be reduced to it -- strictly **NP-Hard and NOT in NP**.

### 4. NP-Complete Problem (NPC)

- **Formal Definition:** A decision problem $C$ is **NP-Complete** if and only if **both** conditions hold simultaneously:
  1. **$C \in NP$** (a `"Yes"` certificate can be verified in polynomial time), **AND**
  2. **$C \in \text{NP-Hard}$** (for every $L \in NP$, $L \le_p C$).
- **How We Prove a New Problem $Y$ Is NP-Complete (2-Step Recipe):**
  1. Show **$Y \in NP$** by giving a polynomial-time verification algorithm for a certificate.
  2. Pick a **known NP-Complete problem $X$** (like 3-SAT) and construct a polynomial-time reduction **$X \le_p Y$** (proving $Y$ is at least as hard as $X$, hence $\in \text{NP-Hard}$).
- **Classic Example -- Boolean Satisfiability (SAT):**
  - *Question:* Given a Boolean formula such as $(x_1 \lor \neg x_2) \land (\neg x_1 \lor x_3)$, does there exist a True/False truth assignment to $(x_1, x_2, x_3)$ making the whole formula evaluate to `True`?
  - *Why NP-Complete:* By the **Cook-Levin Theorem (1971)**, **SAT** was the **first** problem proven NP-Complete! Given a candidate assignment (e.g., $x_1 = T, x_2 = T, x_3 = T$), evaluating the formula takes linear $O(n)$ time (so $\text{SAT} \in NP$), and any nondeterministic polynomial-time Turing machine computation can be encoded as a SAT formula ($\text{SAT} \in \text{NP-Hard}$).
  - *(Other examples: 3-SAT, Clique, Vertex Cover, Hamiltonian Cycle, Subset Sum, TSP Decision.)*

### Side-by-Side Comparison Matrix

| Complexity Class | Decision Problem Only? | Verifiable in Poly-Time? | At Least As Hard As All NP? | Classic Examples |
|---|---|---|---|---|
| **P** | Yes | Yes (and *solvable* in poly-time) | Only if $P = NP$ | Sorting, Binary Search, BFS/DFS, Dijkstra, MST |
| **NP** | Yes | **Yes** | Not necessarily | All of $P$, Integer Factorization, Vertex Cover, SAT |
| **NP-Hard** | **No** (optimization / undecidable allowed) | **Not required** | **Yes** | Halting Problem, TSP Optimization, Knapsack Optimization |
| **NP-Complete** | **Yes** | **Yes** | **Yes** | SAT (first), 3-SAT, Clique, Vertex Cover, Subset Sum, TSP Decision |

### Why This Works & Why Not Other Approaches

- **Why Complexity Theory Distinguishes NP-Complete From P:** When an engineer encounters a scheduling, routing, or packing problem at work and proves it **NP-Complete**, they stop wasting months searching for an exact polynomial-time algorithm (assuming $P \neq NP$) and immediately pivot to practical strategies:
  1. **Backtracking / Branch-and-Bound** (exact answers for modest $n$ by pruning dead subtrees).
  2. **Approximation Algorithms** (polynomial time with proven near-optimal ratio, e.g., 2-approximation for Vertex Cover or Metric TSP).
  3. **Heuristics / Metaheuristics** (Simulated Annealing, Genetic Algorithms, SAT Solvers) for large real-world instances.
- **Why NOT Brute Force Instead of Backtracking:** Brute force blindly enumerates every complete tuple before testing constraints (for 8-Queens, $8^8 = 16{,}777{,}216$ board layouts); Backtracking rejects conflicting queens at row 2 immediately, inspecting only ~2,000 nodes -- thousands of times faster!

## 4. Written Exam Blueprint & Common Traps

- **Full-Marks Written Structure:**
  1. Write clean, numbered definitions for all **4 terms** (`Backtracking`, `NP`, `NP-Hard`, `NP-Complete`), explicitly highlighting **1 concrete example** for every term.
  2. State the exact two-part mathematical test for **NP-Complete**: (a) $C \in NP$ AND (b) $C \in \text{NP-Hard}$.
  3. Draw the **$P \subseteq NP$ / NP-Complete / NP-Hard Venn diagram** and include the compact 4-row comparison table.
- **Common Trap 1 ("NP Means Non-Polynomial"):** **FALSE!** This is the #1 exam blunder in algorithms! **NP** stands for **Nondeterministic Polynomial time** -- NOT "Non-Polynomial". Every polynomial-time problem ($P$) lives *inside* NP ($P \subseteq NP$).
- **Common Trap 2 (Backwards Reduction Arrow):** To prove a new problem $Y$ is NP-Hard, you reduce a **known NP-Complete problem $X$ TO $Y$** ($X \le_p Y$), **NEVER** $Y \le_p X$! Reducing $Y \to X$ only proves $Y$ is *no harder* than $X$ (even sorting reduces to SAT!).
- **Common Trap 3 (Confusing TSP Decision vs. TSP Optimization):** *"Does a tour of total length $\le k$ exist?"* is a Yes/No problem $\implies$ **NP-Complete**. *"Find the shortest possible tour"* is an optimization problem $\implies$ **NP-Hard**.
- **Common Trap 4 (First NP-Complete Problem):** Always remember **SAT (Boolean Satisfiability)**, proven via the **Cook-Levin Theorem (1971)**.
