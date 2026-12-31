---
id: ntrca18-lec-2024-q5b
title: Differences Between Greedy Method and Dynamic Programming (DP)
track: ict
trackLabel: ICT & Computer
subject: algorithms
subjectLabel: Algorithms
topic: Greedy vs. Dynamic Programming
itemType: written
category: previous-year
examSlug: ntrca-18-lecturer-ict-2024
examInstitute: 18th NTRCA
examPost: College Lecturer (ICT)
examYear: 2024
examDate: "2024-07-13"
questionOrder: 10
hasErrata: false
inMistakeVault: true
quickSummary: "1. Both Greedy Method and Dynamic Programming (DP) solve optimization problems with Optimal Substructure, but they make choices completely differently.\n2. Greedy makes ONE locally best choice at each step (top-down, never reconsiders/backtracks, faster & less memory), so it only guarantees a global optimum when the Greedy-Choice Property holds (e.g., Fractional Knapsack, Huffman Coding, Kruskal/Prim MST, Dijkstra).\n3. Dynamic Programming solves ALL overlapping subproblems, stores results in a table (memoization/tabulation), and combines them to GUARANTEE a global optimal solution (e.g., 0/1 Knapsack, LCS, Matrix Chain Multiplication, Floyd-Warshall)."
memoryHook: "Greedy is a hungry hiker who always takes the steepest downhill step right in front of his nose without looking ahead (super fast, sometimes traps you in a small valley); Dynamic Programming maps out every trail junction in a notebook first to guarantee the true lowest valley!"
version: 1
tags:
  - greedy-algorithm
  - dynamic-programming
  - optimization
  - knapsack
  - algorithms
  - ntrca
  - written
---

## Problem Statement

Write the key **differences between the Greedy Method and Dynamic Programming (DP)** with a concrete counterexample showing where Greedy fails and Dynamic Programming succeeds.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: Making `6 Taka` Change Using Weird Coins `{1, 3, 4}`.**
Imagine you are a shopkeeper who needs to hand a customer **exactly `6 Taka`** using the **fewest possible coins**, and your cash register only has three coin types: **`1 Taka`**, **`3 Taka`**, and **`4 Taka`**.

**Scene 2: The Impatient Cashier (`Greedy`) vs. The Careful Planner (`Dynamic Programming`).**
- **Cashier 1 (Grab the Biggest Right Now):** Sees `6 Taka` and immediately grabs the biggest coin that fits — the **`4 Taka`** coin! That leaves `2 Taka`, which forces him to grab **`1` + `1`**. Final count: **`4 + 1 + 1` = 3 coins**. He worked super fast, never looked back, *and completely missed a better answer!*
- **Cashier 2 (Smart Notebook Planner):** Quickly writes down the best coin count for every smaller amount (`1 -> 1 coin`, `2 -> 2`, `3 -> 1`, `4 -> 1`, `5 -> 2`) and tests every possible first coin for `6`:
  - Try taking `4`: `1 + best(2) = 1 + 2 = 3 coins`.
  - Try taking `3`: `1 + best(3) = 1 + 1 = 2 coins` (**`3 + 3`**)!
  - Try taking `1`: `1 + best(5) = 1 + 2 = 3 coins`.
  Cashier 2 picks the minimum and hands out **`3 + 3` = ONLY 2 coins**!

**Scene 3: Speed vs. Guaranteed Perfection.**
Cashier 1 (**Greedy**) is blazing fast and uses almost no scratch paper — and on regular currency (`1, 2, 5, 10`) it actually works perfectly! Cashier 2 (**Dynamic Programming**) takes a bit more time and a notebook table, **but guarantees the true best answer every single time** even on tricky problems!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact Algorithm Term & What It Does |
|---|---|
| Grabbing the biggest coin right now without reconsidering | **Greedy Method (Greedy-Choice Property):** Picks the locally optimal choice at each step, top-down, never revising past decisions |
| Notebook listing best answers for `1, 2, 3, 4, 5` to solve `6` | **Dynamic Programming (Memoization / Tabulation):** Solves overlapping subproblems once, caches them in a DP table, and evaluates all choices |
| Both cashiers breaking `6` into smaller optimal sub-amounts | **Optimal Substructure:** Shared requirement of BOTH Greedy and DP (global optimum contains optimal solutions to subproblems) |
| Why `4 + 1 + 1` (3 coins) lost to `3 + 3` (2 coins) | **Failure of Greedy-Choice Property:** Local best step does NOT always lead to the global optimum |
| Cutting a gold bar into fractions vs. taking whole diamonds | **Fractional Knapsack (Greedy optimal)** vs. **0/1 Knapsack (DP required)** |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Complete Side-by-Side Comparison Table

| Feature | Greedy Method | Dynamic Programming (DP) |
|---|---|---|
| **Core Strategy** | Makes the **locally optimal choice** at each step hoping it leads to a global optimum. | Explores **all possible choices** for every subproblem and chooses the mathematically best combination. |
| **Decision Timing & Direction** | **Top-Down:** Makes a decision *first*, then solves the single remaining subproblem. | **Bottom-Up** (Tabulation) or **Top-Down with Cache** (Memoization): Solves subproblems *first*, then uses their results to make the best decision. |
| **Reconsidering / Revisiting Choices** | **Never** reconsiders or backtracks once a choice is committed. | Evaluates multiple branches and compares cached subproblem results before picking the optimum. |
| **Required Problem Properties** | Optimal Substructure **+ Greedy-Choice Property**. | Optimal Substructure **+ Overlapping Subproblems**. |
| **Optimality Guarantee** | **NOT always guaranteed** (only optimal if Greedy-Choice Property holds). | **Always guaranteed** to find the globally optimal solution (Principle of Optimality). |
| **Time & Space Efficiency** | **Faster & low memory** (typically $O(n \log n)$ time, $O(1)$–$O(n)$ space; no giant DP table). | **Slower & higher memory** (typically $O(n^2)$ or $O(nW)$ time and table space). |
| **Classic Knapsack Example** | **Fractional Knapsack** (items can be split -> sort by value/weight). | **0/1 Knapsack** (each item must be taken whole or skipped). |
| **Other Classic Algorithms** | Huffman Coding, Kruskal's & Prim's MST, Dijkstra's Shortest Path (non-negative weights), Activity Selection. | Longest Common Subsequence (LCS), Matrix Chain Multiplication, Bellman-Ford, Floyd-Warshall, Edit Distance. |

### Concrete Verification: 0/1 Knapsack (Why Greedy Fails & DP Wins)

Suppose Knapsack capacity $W = 50\text{ kg}$ with 3 indivisible items:
- **Item A:** Weight = `10 kg`, Value = `60` (ratio = `6.0 / kg`)
- **Item B:** Weight = `20 kg`, Value = `100` (ratio = `5.0 / kg`)
- **Item C:** Weight = `30 kg`, Value = `120` (ratio = `4.0 / kg`)

1. **Greedy by Value/Weight Ratio (0/1 rule -- cannot split items!):**
   - Picks **Item A** (`10 kg`, val `60`, remaining = `40 kg`).
   - Picks **Item B** (`20 kg`, val `100`, remaining = `20 kg`).
   - Item C (`30 kg`) no longer fits!
   - **Greedy Total Value:** $60 + 100 = \mathbf{160}$ (wastes `20 kg` of empty space!).
2. **Dynamic Programming (0/1 Knapsack):**
   - Compares taking `{A, B}` (`30 kg`, val `160`), `{A, C}` (`40 kg`, val `180`), and `{B, C}` (`50 kg`, val `220`).
   - **DP Optimal Value:** Picks **`{B, C}`** -> $100 + 120 = \mathbf{220}$!

*(By contrast, in **Fractional Knapsack**, Greedy takes A (`60`) + B (`100`) + $\frac{2}{3}$ of C (`80`) = **`240`**, which IS globally optimal!)*

### Why This Works & Why Not

- **Why Greedy isn't "useless" even though DP is always optimal:** Whenever a problem satisfies the **Greedy-Choice Property** (like finding a Minimum Spanning Tree with Prim/Kruskal or compressing text with Huffman Coding), Greedy produces the **exact same global optimum as DP** in a fraction of the time and memory!
- **Why DP does NOT work on problems without Optimal Substructure:** For example, the **Longest Simple Path** in an unweighted cyclic graph does NOT have independent optimal subproblems (combining two longest simple paths can collide on a shared vertex!), so plain DP fails there!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Checklist
1. **Present a clean 7-row comparison table** highlighting: Strategy, Optimality Guarantee, Decision Order, Required Properties (`Greedy-Choice` vs. `Overlapping Subproblems`), Speed/Space Efficiency, and Signature Examples (**Fractional Knapsack** vs. **0/1 Knapsack**).
2. **Add the crisp 3-line Coin Change (`{1,3,4}` for `6`) or 0/1 Knapsack counterexample** to prove *why* Greedy fails where DP succeeds — instant top marks!

### High-Yield Exam Traps
1. **Writing "Greedy Never Gives Optimal Solutions":** **False!** Greedy gives **100% mathematically optimal** answers on problems with the Greedy-Choice Property (Fractional Knapsack, MST, Huffman, Dijkstra on non-negative graphs) — it simply isn't *universally* guaranteed for all optimization problems!
2. **Swapping Fractional Knapsack and 0/1 Knapsack:**
   - **Fractional Knapsack** -> **Greedy Method**
   - **0/1 Knapsack** -> **Dynamic Programming**
3. **Forgetting What Both Share:** Both Greedy and DP solve **Optimization Problems** and require **Optimal Substructure** — mentioning this similarity before contrasting them shows deep algorithm mastery!
