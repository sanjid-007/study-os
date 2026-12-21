---
id: bcs45-cse-q26b
title: Adversarial Search in AI With Game-Playing Example (Minimax & Alpha-Beta Pruning)
track: ict
trackLabel: ICT & Computer
subject: ai-ml
subjectLabel: Artificial Intelligence & ML
topic: Adversarial Search & Game Playing
itemType: written
category: previous-year
examSlug: bcs-45-written-cse-971-2024
examInstitute: 45th BCS (BPSC)
examPost: Written Technical (CSE-971)
examYear: 2024
examDate: "2024-01-31"
examAuthority: BPSC
questionOrder: 33
hasErrata: false
inMistakeVault: false
quickSummary: "1. Adversarial Search solves multi-agent competitive environments (games like Chess, Tic-Tac-Toe, Checkers) where an intelligent opponent actively minimizes your score while you try to maximize it (zero-sum games).\n2. Minimax Algorithm explores the game tree via DFS, backing up terminal utility values bottom-up: MAX nodes pick max(children) and MIN nodes pick min(children) -- time O(b^m), space O(bm).\n3. Alpha-Beta Pruning cuts branches whenever beta <= alpha without EVER changing the final Minimax decision, shrinking effective complexity from O(b^m) to O(b^(m/2)) under optimal move ordering."
memoryHook: "Google Maps roads don't fight back, but Chess opponents do: MAX picks the highest guaranteed score assuming MIN will always pick the lowest -- and Alpha-Beta skips any branch that can't beat what's already guaranteed (beta <= alpha)."
version: 1
tags:
  - ai-ml
  - adversarial-search
  - minimax
  - alpha-beta-pruning
  - game-theory
  - bcs-45
  - bpsc
  - written
---

## Problem Statement

Discuss **adversarial search** in Artificial Intelligence with an **example**.

## Real-Life Story Analogy (Zero Prerequisites)

Compare two completely different search problems:

- **Ordinary Search (Google Maps):** You plan a route from Motijheel to Uttara. The roads don't wake up and intentionally block your favorite flyover just to ruin your trip!
- **Adversarial Search (Chess or Tic-Tac-Toe):** You sit across from a clever rival (**MIN**). Every move you (**MAX**) make triggers an opponent move specifically engineered to **hurt your position**. You cannot just assume the opponent will blunder -- you must ask: *"If I play Move A, what is the **worst possible counter-move** my opponent can play, and which opening gives me the **best guaranteed outcome** against optimal defense?"*

That "maximize my minimum guaranteed score" thinking is the heart of **Adversarial Search** and the **Minimax Algorithm**!

## What Is Adversarial Search?

**Adversarial Search** is a class of AI search algorithms designed for **competitive multi-agent environments** (most commonly two-player, turn-taking, deterministic, perfect-information, **zero-sum games** like **Chess, Checkers, Go, and Tic-Tac-Toe**), where one player's gain ($+1$) equals the opponent's loss ($-1$).

### Formal Game Formulation (5 Components)
1. **Initial State ($S_0$):** Starting board configuration and whose turn it is (`MAX` moves first).
2. **`ACTIONS(s)`:** Set of all legal moves available in state $s$.
3. **`RESULT(s, a)`:** Transition model returning the board state after applying move $a$ in state $s$.
4. **`TERMINAL-TEST(s)`:** Returns `True` when the game is over (Win, Loss, or Draw).
5. **`UTILITY(s, p)`:** Final numeric payoff for player $p$ at terminal state $s$ (e.g., for Tic-Tac-Toe/Chess: `+1` Win for MAX, `0` Draw, `-1` Loss for MAX).

## Core Algorithm: Minimax Search

In **Minimax**, two players alternate levels of the game tree:
- **MAX (Our AI):** Chooses the move with the **maximum** backed-up value.
- **MIN (Opponent):** Assumed to play optimally, choosing the move with the **minimum** backed-up value.

$$\text{Minimax}(s) = \begin{cases} \text{Utility}(s) & \text{if Terminal-Test}(s) \\ \max_{a \in \text{Actions}(s)} \text{Minimax}(\text{Result}(s, a)) & \text{if Player}(s) = \text{MAX} \\ \min_{a \in \text{Actions}(s)} \text{Minimax}(\text{Result}(s, a)) & \text{if Player}(s) = \text{MIN} \end{cases}$$

### Worked Example 1: 2-Ply Numeric Game Tree Trace

Suppose **MAX** chooses among 3 moves (`a1`, `a2`, `a3`), and then opponent **MIN** replies with 3 counter-moves leading to terminal scores:

```text
Level 0 (MAX)                    [ A ]  ==> max(3, 2, 2) = 3  (Pick move a1!)
                           /       |       \
                        a1/       a2|       \a3
                         /          |          \
Level 1 (MIN)        [ B ]        [ C ]        [ D ]
                  min(3,12,8)  min(2,4,6)   min(14,5,2)
                     = 3          = 2          = 2
                   /  |  \      /  |  \      /  |  \
Level 2 (Leaves)  3  12   8    2   4   6   14   5   2
```

**Step-by-Step Verification:**
1. At **Node B (MIN):** Opponent compares leaves `{3, 12, 8}` and picks **`min = 3`**.
2. At **Node C (MIN):** Opponent compares leaves `{2, 4, 6}` and picks **`min = 2`**.
3. At **Node D (MIN):** Opponent compares leaves `{14, 5, 2}` and picks **`min = 2`**.
4. At **Root A (MAX):** MAX compares `{3, 2, 2}` and picks **`max = 3`** $\implies$ **Optimal Move is `a1`!**
   *(Notice why MAX rejects `a3` even though `14` is the biggest leaf on the board: if MAX greedily plays `a3`, a smart MIN opponent will instantly force `2` instead of `14`!)*

### Worked Example 2: Classic Game Example (Tic-Tac-Toe / Chess)
- In **Tic-Tac-Toe** (complete game tree $\le 9! = 362{,}880$ states), Minimax searches all the way to terminal leaves (`+1` X wins, `0` Draw, `-1` O wins), proving optimal play by both sides always ends in a **Draw (`0`)**.
- In **Chess** (branching factor $b \approx 35$, average game depth $m \approx 80$, giving $35^{80} \approx 10^{123}$ states), full terminal search is impossible -- real chess engines run **depth-limited Minimax + Alpha-Beta Pruning + a Heuristic Evaluation Function** `Eval(s)` (scoring material balance, king safety, center control) at the cutoff depth.

## Key Optimization: Alpha-Beta Pruning

**Alpha-Beta Pruning** eliminates subtrees that **cannot possibly influence** the final Minimax choice:
- **$\alpha$ (Alpha):** Best (highest) value **MAX** has guaranteed so far along the path to the root (starts at $-\infty$).
- **$\beta$ (Beta):** Best (lowest) value **MIN** has guaranteed so far along the path to the root (starts at $+\infty$).
- **Pruning Rule:** Cut off remaining children whenever **$\beta \le \alpha$**!

*Look back at Node C in our tree above!*
- After evaluating Node B, MAX already guarantees **$\alpha = 3$**.
- Entering Node C (MIN), the very first leaf is **`2`** $\implies$ Node C's value is at most $\beta = 2$.
- Since **$\beta (2) \le \alpha (3)$**, MAX will **NEVER** pick Node C regardless of whether C's other children are `4` and `6` (or `1000`!) -- so leaves `4` and `6` are **pruned immediately**!

### Complexity Comparison

| Algorithm | Time Complexity | Space Complexity | Optimal Solution? |
|---|---|---|---|
| **Minimax (DFS)** | $O(b^m)$ | $O(b \cdot m)$ | Yes (against optimal opponent) |
| **Alpha-Beta Pruning (Worst Ordering)** | $O(b^m)$ | $O(b \cdot m)$ | Yes (identical result to Minimax) |
| **Alpha-Beta Pruning (Best Ordering)** | **$O(b^{m/2})$** | $O(b \cdot m)$ | Yes -- **doubles searchable depth!** |

*(Here $b$ = branching factor, $m$ = maximum depth of the game tree.)*

## Written Exam Blueprint & High-Frequency MCQ Traps

- **Full-Marks Written Structure:** (1) Define Adversarial Search & Zero-Sum Games, (2) list the 5 formal game components, (3) explain **Minimax** with the **2-ply ASCII game tree (`[3,12,8]`, `[2,4,6]`, `[14,5,2]`)** + mention Chess/Tic-Tac-Toe, and (4) add a short section on **Alpha-Beta Pruning** ($\beta \le \alpha$, reduces $O(b^m) \to O(b^{m/2})$) to stand out for full marks!
- **MCQ Trap 1 (Does Alpha-Beta Change the Minimax Answer?):** **NO!** Alpha-Beta Pruning returns the **exact same move and root value** as full Minimax -- it only skips provably irrelevant branches.
- **MCQ Trap 2 (Minimax Search Strategy):** Minimax uses **Depth-First Search (DFS)** (space complexity $O(bm)$), NOT Breadth-First Search (which would explode memory to $O(b^m)$).
- **MCQ Trap 3 (Best-Case Alpha-Beta Complexity):** Effective branching factor drops from $b$ to $\sqrt{b}$, giving **$O(b^{m/2})$** -- meaning an AI can search **twice as deep** in the same time budget!
