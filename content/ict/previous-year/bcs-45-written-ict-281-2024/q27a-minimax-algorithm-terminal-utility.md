---
id: bcs45-ict281-q27a
title: Minimax Algorithm in Game Playing -- Terminal, Utility & Limitations
track: ict
trackLabel: ICT & Computer
subject: ai-ml
subjectLabel: AI & Machine Learning
topic: Adversarial Search & Game Playing
itemType: written
category: previous-year
examSlug: bcs-45-written-ict-281-2024
examInstitute: 45th BCS (BPSC)
examPost: Written Technical Cadre (ICT-281)
examYear: 2024
examDate: "2024-01-31"
examAuthority: BPSC
questionOrder: 11
hasErrata: false
inMistakeVault: true
quickSummary: "Minimax is a recursive adversarial search algorithm for two-player, zero-sum, perfect-information games where MAX chooses the move maximizing the worst-case payoff assuming MIN always plays optimally to minimize MAX's score.\nTerminal states are game-over leaf nodes where no legal moves remain, Utility assigns each terminal state a numeric score (e.g., +1 win, 0 draw, -1 loss), and its main limitation is exponential O(b^m) time complexity (solved in practice via Alpha-Beta Pruning and depth-limited evaluation functions)."
memoryHook: "MAX wants the highest floor; MIN wants the lowest ceiling -- back up min at MIN levels and max at MAX levels from Terminal leaf Utilities to the root."
version: 1
tags:
  - ai-ml
  - minimax
  - adversarial-search
  - game-playing
  - alpha-beta-pruning
  - bcs-45
  - bpsc
  - written
---

## Problem Statement

What is the **Minimax algorithm** in AI game playing? Define **`Terminal`** and **`Utility`** in a game tree, and explain the **limitations** of the Minimax algorithm.

## Real-Life Story Analogy (Zero Prerequisites)

Imagine playing a board game with a razor-sharp rival where **your gain is strictly their loss** (a zero-sum game like Tic-Tac-Toe or Chess). Before picking Door A or Door B, you think one step ahead:

- Behind **Door A**, your rival gets to pick between giving you **+10 points** or **-5 points**. Since your rival wants you to lose, they will obviously hand you **`-5`**.
- Behind **Door B**, your rival gets to pick between giving you **+4 points** or **+2 points**. Your rival will pick the smaller number: **`+2`**.

Even though Door A dangled a tempting `+10`, **you choose Door B** — because `+2` is the **maximum of your worst-case outcomes** (`max(-5, +2) = +2`). That "maximize my minimum guaranteed score" strategy is literally **Minimax**!

## Part 1: What Is the Minimax Algorithm?

**Minimax** is a recursive decision-making algorithm for **two-player, turn-based, deterministic, zero-sum, perfect-information** games (e.g., Tic-Tac-Toe, Checkers, Chess).

- Two players alternate moves: **MAX** (our AI agent, trying to maximize the score) and **MIN** (the opponent, trying to minimize the score).
- Minimax performs a depth-first traversal down to **terminal leaves**, computes each leaf's **utility**, and propagates values upward:
  $$\text{Minimax}(s) = \begin{cases} \text{Utility}(s) & \text{if } \text{Terminal}(s) \\ \max_{a \in \text{Actions}(s)} \text{Minimax}(\text{Result}(s, a)) & \text{if } \text{Player}(s) = \text{MAX} \\ \min_{a \in \text{Actions}(s)} \text{Minimax}(\text{Result}(s, a)) & \text{if } \text{Player}(s) = \text{MIN} \end{cases}$$

### Worked Game-Tree Trace

```text
                    [ MAX ]  --> chooses max(3, 2, 2) = 3  (Move Left!)
                  /    |    \
                 /     |     \
        [ MIN = 3 ] [ MIN = 2 ] [ MIN = 2 ]
         /   |   \    /   |   \   /   |   \
        3   12    8  2    4    6 14   5    2   <-- Terminal Leaves (Utilities)
```

1. Left MIN node picks $\min(3, 12, 8) = \mathbf{3}$.
2. Middle MIN node picks $\min(2, 4, 6) = \mathbf{2}$.
3. Right MIN node picks $\min(14, 5, 2) = \mathbf{2}$.
4. Root MAX node picks $\max(3, 2, 2) = \mathbf{3}$ (even though the right branch contained a `14`, MIN would never let MAX reach it!).

## Part 2: Definitions of `Terminal` and `Utility`

- **Terminal State (Terminal Test):** A game state where the game has **ended** and no further legal moves exist — for example, checkmate, stalemate, three-in-a-row, or a full board in Tic-Tac-Toe. In a game tree, terminal states are the **leaf nodes**.
- **Utility (Payoff Function):** A numeric function $\text{Utility}(s, p)$ that assigns a concrete desirability score to every terminal state $s$ from player $p$'s perspective. For instance, in Tic-Tac-Toe or Chess: **`+1`** = Win, **`0`** = Draw, **`-1`** = Loss.

## Part 3: Limitations of the Minimax Algorithm

| Limitation | Why It Happens | Practical Remedy |
|---|---|---|
| **Exponential Time Complexity ($O(b^m)$)** | Searches every branch to full depth $m$ with branching factor $b$ (Chess has $b \approx 35, m \approx 100 \implies 35^{100}$ states!). | **Alpha-Beta Pruning** (cuts complexity down to $O(b^{m/2})$ in best ordering) + **Depth Cutoff** with heuristic evaluation function. |
| **Assumes an Optimal Opponent** | Always plays defensively assuming MIN never blunders; may miss higher-expected-reward traps against weaker human opponents. | Opponent modeling / Monte Carlo Tree Search (MCTS). |
| **Deterministic & Perfect-Information Only** | Breaks down when games involve dice/randomness (Backgammon) or hidden information (Poker). | **Expectiminimax** (adds chance nodes) or Imperfect-Information Game Solvers (CFR). |
| **Zero-Sum Restriction** | Assumes one player's gain equals the other's exact loss; cannot model cooperative or multi-agent negotiations. | Nash Equilibrium / Multi-agent game theory. |
| **Horizon Effect (Under Depth Cutoff)** | When truncated at fixed depth $d$, an inevitable catastrophe sitting at depth $d+1$ stays invisible. | Quiescence search (extend volatile capture sequences). |

## Complexity Summary
- **Time Complexity:** $O(b^m)$ (where $b$ = legal moves per turn, $m$ = maximum depth of the game tree).
- **Space Complexity:** $O(b \cdot m)$ if all successors are generated at once, or $O(m)$ if generated one at a time via DFS.

## Written Exam Angle & MCQ Traps

- **Full-Marks Blueprint:** Define Minimax + draw a small 2-ply game tree with backed-up values + clearly define **Terminal** and **Utility** + list 4–5 concrete algorithmic limitations (highlighting $O(b^m)$ and Alpha-Beta Pruning).
- **Classic MCQ Trap:** **Alpha-Beta Pruning** NEVER changes the final move chosen by Minimax — it produces the **exact same optimal decision** as full Minimax while skipping branches guaranteed not to affect the outcome!
