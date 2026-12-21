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
quickSummary: "1. Adversarial Search solves competitive multi-agent environments (two-player, turn-taking, zero-sum games like Chess, Checkers, Tic-Tac-Toe) where an intelligent opponent actively minimizes your score while you try to maximize it.\n2. Minimax explores the game tree using DFS and propagates terminal utility values bottom-up: MAX chooses max(children) and MIN chooses min(children) -- time O(b^m), space O(bm).\n3. Alpha-Beta Pruning cuts off remaining children whenever beta <= alpha without EVER changing the final Minimax move, shrinking best-case time from O(b^m) to O(b^(m/2)) and doubling searchable depth."
memoryHook: "Against her sharp rival Kamal, Sadia skips the tempting 14-coin trap behind Door 3 (where Kamal would force her to 2) and picks Door 1 to guarantee 3 -- then stops inspecting Door 2 the instant its first curtain drops to 2 (beta <= alpha)."
version: 2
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

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Why Ordinary Trip Planning Fails Against a Clever Rival:** Imagine Sadia planning a solo drive to a lakeside resort. The highways never conspire to block her favorite bridge, so picking the shortest road works effortlessly. Now contrast that with Sadia playing a tabletop coin duel against her sharp cousin Kamal, where every gold coin Sadia wins comes straight from Kamal's pocket. Here, wishful thinking fails badly. Suppose Door 3 hides a glittering 14-coin pile behind one curtain alongside a 2-coin trap behind another. If Sadia greedily chooses Door 3 hoping Kamal lets her grab 14, Kamal -- determined to keep her winnings as small as possible -- will instantly force her into the 2-coin trap!

**Scene 2 -- Locking In the Best Guaranteed Outcome:** Rather than gambling on Kamal blundering, Sadia works backward from every ending. Behind Door 1 sit curtains with 3, 12, and 8 coins -- so Kamal will hold her down to 3. Behind Door 2 sit 2, 4, and 6 coins -- so Kamal will hold her to 2. Behind Door 3 sit 14, 5, and 2 coins -- so Kamal again holds her to 2. Comparing the three guaranteed floors (3, 2, and 2), Sadia wisely picks Door 1 to guarantee 3 coins!

**Scene 3 -- Skipping Pointless Checks Without Changing the Decision:** Better still, after Door 1 already guarantees her 3 coins, Sadia checks Door 2's very first curtain and sees just 2 coins. She immediately walks away without peeking behind Door 2's remaining curtains! Because Kamal can already drag Door 2 down to 2 (or lower), no hidden fortune behind the next curtain could ever beat Door 1's guaranteed 3.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Sadia's quiet solo drive on cooperative roads | **Single-Agent Search** (e.g., BFS, Dijkstra, $A^*$) -- no opposing agent fighting back |
| Every coin Sadia wins comes straight from Kamal | **Zero-Sum Game** -- one player's gain ($+u$) equals the opponent's loss ($-u$) |
| Sadia picking the door with the highest guaranteed payout | **`MAX` Player** -- our AI trying to maximize the backed-up score |
| Clever cousin Kamal pulling the curtain to the lowest payout | **`MIN` Player** -- rational opponent trying to minimize `MAX`'s score |
| Reasoning backward from final coin totals behind curtains | **Minimax Algorithm** -- bottom-up propagation of **Terminal Utility** values via DFS |
| Door 1 -> 3, Door 2 -> 2, Door 3 -> 2, choosing Door 1 | **Minimax Optimal Move** -- $\max(3, 2, 2) = 3$ (rejecting greedy trap `14` at Door 3) |
| Sadia's guaranteed floor of 3 coins from Door 1 | **Alpha ($\alpha = 3$)** -- best (highest) guaranteed value for `MAX` so far |
| Door 2's ceiling dropping to 2 on its very first curtain | **Beta ($\beta = 2$)** -- best (lowest) guaranteed value for `MIN` along the path |
| Walking away from Door 2's unseen curtains because $2 \le 3$ | **Alpha-Beta Pruning Cutoff ($\beta \le \alpha$)** -- skips irrelevant subtrees identically |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Formal Definition & Game Formulation

**Adversarial Search** is a class of AI search methods designed for **competitive multi-agent environments** -- classically two-player, turn-taking, deterministic, perfect-information, **zero-sum games** (such as **Chess, Checkers, Go, and Tic-Tac-Toe**) where one agent's gain equals the opponent's exact loss.

A game is formally defined by **five components**:
1. **Initial State ($S_0$):** Starting board configuration and which player moves first.
2. **`ACTIONS(s)`:** Legal moves available in state $s$.
3. **`RESULT(s, a)`:** Transition model giving the new state after move $a$ in state $s$.
4. **`TERMINAL-TEST(s)`:** True when the game ends (Win, Loss, or Draw).
5. **`UTILITY(s, p)`:** Final numerical payoff for player $p$ at a terminal state $s$ (e.g., `+1` Win for `MAX`, `0` Draw, `-1` Loss for `MAX`).

### Core Algorithm: Minimax Search

The game tree alternates **MAX** levels (our AI) and **MIN** levels (opponent). Minimax performs a **Depth-First Search (DFS)** to terminal states and backs values up recursively:

$$\text{Minimax}(s) = \begin{cases} \text{Utility}(s) & \text{if Terminal-Test}(s) \\ \max_{a \in \text{Actions}(s)} \text{Minimax}(\text{Result}(s, a)) & \text{if Player}(s) = \text{MAX} \\ \min_{a \in \text{Actions}(s)} \text{Minimax}(\text{Result}(s, a)) & \text{if Player}(s) = \text{MIN} \end{cases}$$

### Worked Walkthrough 1: 2-Ply Numeric Game Tree Dry-Run

Suppose **MAX** chooses among moves `a1`, `a2`, `a3`, and opponent **MIN** replies with 3 counter-moves reaching terminal utility leaves:

```text
Level 0 (MAX)                    [ A ]  ==> max(3, 2, 2) = 3   (Optimal Move: a1)
                           /       |       \
                        a1/       a2|       \a3
                         /          |          \
Level 1 (MIN)        [ B ]        [ C ]        [ D ]
                  min(3,12,8)  min(2,4,6)   min(14,5,2)
                     = 3          = 2          = 2
                   /  |  \      /  |  \      /  |  \
Level 2 (Leaves)  3  12   8    2   4   6   14   5   2
```

**Step-by-Step Trace:**
1. **Node B (MIN):** Evaluates `{3, 12, 8}` and selects $\min(3, 12, 8) = \mathbf{3}$.
2. **Node C (MIN):** Evaluates `{2, 4, 6}` and selects $\min(2, 4, 6) = \mathbf{2}$.
3. **Node D (MIN):** Evaluates `{14, 5, 2}` and selects $\min(14, 5, 2) = \mathbf{2}$.
4. **Root A (MAX):** Evaluates `{3, 2, 2}` and selects $\max(3, 2, 2) = \mathbf{3} \implies$ **Play move `a1`!**

### Worked Walkthrough 2: Classic Games (Tic-Tac-Toe & Chess)
- **Tic-Tac-Toe:** With at most $9! = 362{,}880$ terminal leaf paths, exact Minimax explores the full tree to terminal outcomes (`+1`, `0`, `-1`) and proves optimal play by both players always produces a **Draw (`0`)**.
- **Chess:** With average branching factor $b \approx 35$ and game length $m \approx 80$ ($\approx 10^{123}$ positions), full terminal search is computationally impossible. Practical engines run **depth-limited Minimax + Alpha-Beta Pruning + a Heuristic Evaluation Function `Eval(s)`** (scoring material balance, piece mobility, king safety, and center control) at a fixed cutoff ply.

### Key Optimization: Alpha-Beta Pruning

**Alpha-Beta Pruning** tracks two bounds along the active DFS path:
- **$\alpha$ (Alpha):** Best (highest) score **MAX** can already guarantee (initialized to $-\infty$).
- **$\beta$ (Beta):** Best (lowest) score **MIN** can already guarantee (initialized to $+\infty$).
- **Cutoff Rule:** Prune remaining unexplored children of the current node whenever **$\beta \le \alpha$**.

**Dry-Run on Node C Above:**
1. After finishing Node B, Root A updates **$\alpha = 3$**.
2. Entering Node C (MIN) with $\alpha = 3, \beta = +\infty$, its first leaf is **`2`**, tightening **$\beta = \min(+\infty, 2) = 2$**.
3. Now **$\beta (2) \le \alpha (3)$** holds! Because Node C's final value can only be $\le 2$, MAX will never prefer Node C over Node B (`3`), so leaves **`4` and `6` are pruned immediately** without visiting them.

### Complexity Comparison Table

| Algorithm | Time Complexity | Space Complexity | Same Optimal Move as Minimax? |
|---|---|---|---|
| **Standard Minimax (DFS)** | $O(b^m)$ | $O(b \cdot m)$ | Baseline (optimal vs. optimal MIN) |
| **Alpha-Beta (Worst Move Ordering)** | $O(b^m)$ | $O(b \cdot m)$ | **Yes** (exact same move & value) |
| **Alpha-Beta (Best Move Ordering)** | **$O(b^{m/2})$** | $O(b \cdot m)$ | **Yes** -- **doubles searchable depth!** |

*(Here $b$ = branching factor and $m$ = maximum tree depth.)*

### Why This Works & Why Not

- **Why greedy single-agent search fails in games:** Picking move `a3` because leaf `14` is the global maximum assumes the opponent cooperates. Against a rational adversary, maximizing the *best-case* outcome leads straight into forced traps (`2`).
- **Why Alpha-Beta Pruning is mathematically lossless:** At a MIN node, inspecting more children can only *lower* or keep $\beta$ unchanged; once $\beta \le \alpha$, no unexplored sibling can ever raise the MIN node above MAX's already-guaranteed floor $\alpha$. Thus pruning never alters the root decision.
- **Why pure Minimax fails on deep games without cutoff + heuristics:** Time grows exponentially as $O(b^m)$. Even with best-case Alpha-Beta reducing $b$ to $\sqrt{b}$, searching full Chess ($m \approx 80$) remains infeasible without depth cutoff, heuristic evaluation `Eval(s)`, and strong move ordering.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Writing Checklist
1. **Definition & Game Formulation (2 marks):** Define Adversarial Search and Zero-Sum Games, then list all 5 formal components (`S0`, `ACTIONS`, `RESULT`, `TERMINAL-TEST`, `UTILITY`).
2. **Minimax Formula & Concrete Game-Tree Dry-Run (3 marks):** Write the recursive `Minimax(s)` equation, draw the **2-ply ASCII tree (`[3,12,8]`, `[2,4,6]`, `[14,5,2]`)** proving why MAX picks `a1` (`3`) over the `14`-trap at `a3`, and cite **Tic-Tac-Toe / Chess**.
3. **Alpha-Beta Pruning Bonus (2 marks):** Define $\alpha$, $\beta$, and the pruning condition **$\beta \le \alpha$**, show leaves `4` and `6` getting pruned at Node C, and quote the complexity leap from $O(b^m)$ to **$O(b^{m/2})$**.

### High-Yield Exam Traps
- **Trap 1 -- "Alpha-Beta Gives an Approximate Answer":** **FALSE!** Alpha-Beta Pruning is 100% exact -- it ALWAYS returns the **exact same optimal move and root value** as full Minimax.
- **Trap 2 -- Minimax Uses DFS, NOT BFS:** Minimax expands the game tree using **Depth-First Search (DFS)**, keeping space complexity linear in depth at **$O(bm)$** instead of BFS's memory-exploding $O(b^m)$.
- **Trap 3 -- Best-Case Effective Branching Factor:** Under ideal move ordering (checking best moves first), Alpha-Beta reduces effective branching factor from $b$ to **$\sqrt{b}$**, giving time complexity **$O(b^{m/2})$** -- allowing the AI to search **twice as deep** in the same time budget.
