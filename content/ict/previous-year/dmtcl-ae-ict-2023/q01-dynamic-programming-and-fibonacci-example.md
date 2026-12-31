---
id: dmtcl-2023-q1
title: Dynamic Programming — Core Principles and Fibonacci Example
track: ict
trackLabel: ICT & Computer
subject: algorithms
subjectLabel: Algorithms
topic: Dynamic Programming
itemType: written
category: previous-year
examSlug: dmtcl-ae-ict-2023
examInstitute: DMTCL
examPost: Assistant Engineer (ICT)
examYear: 2023
examDate: "2023-01-27"
questionOrder: 1
hasErrata: false
inMistakeVault: false
quickSummary: "1. Dynamic Programming (DP) solves complex problems by breaking them into smaller subproblems, solving each subproblem ONLY ONCE, and storing its answer in memory to avoid redundant recomputation.\n2. DP applies whenever a problem has two properties: (a) Overlapping Subproblems (same smaller tasks repeat) and (b) Optimal Substructure (optimal big answer is built from optimal smaller answers).\n3. Example (Fibonacci): Naive recursion recomputes subproblems exponentially in O(2^n) time; Bottom-Up DP (Tabulation) fills dp[0..n] sequentially in O(n) time (and can even optimize space to O(1))."
memoryHook: "If someone asks 'What is 1+1+1+1+1+1?' and you count 6, then they add one more '+1' on the end, you instantly say 7 instead of recounting from scratch—remembering past answers in a notebook IS Dynamic Programming!"
version: 1
tags:
  - algorithms
  - dynamic-programming
  - fibonacci
  - memoization
  - tabulation
  - dmtcl
  - written
---

## Problem Statement

What is **Dynamic Programming**? Explain with a clear example.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- The Forgetful Accountant vs. The Notebook Accountant:** Imagine a teacher writes `1 + 1 + 1 + 1 + 1` on a chalkboard and asks Rahim: *"What is the sum?"* Rahim counts carefully and says **`5`**.
Now the teacher writes just **one more `+ 1`** at the end and asks: *"What is the sum now?"*
- A **forgetful student** starts all over again from the far left: *"One, two, three, four, five, six!"*
- A **smart student (Rahim)** glances at his scratchpad where he already wrote `5`, adds `1`, and shouts **`6`** in a split second!

**Scene 2 -- Why Remembering Saves Millions of Steps:** Now imagine calculating the **50th Fibonacci number**, where every number is the sum of the two numbers right before it (`0, 1, 1, 2, 3, 5, 8, ...`).
- Without a notebook, calculating `fib(50)` asks for `fib(49)` and `fib(48)`, and `fib(49)` ALSO asks for `fib(48)` again—which asks for `fib(47)` three times, and `fib(5)` millions of times! Even a fast laptop stalls for hours doing the exact same tiny additions over and over!
- With a **simple numbered table on a notebook page**, you write `0` in slot `0`, `1` in slot `1`, and fill slots `2, 3, 4, ..., 50` one by one by just adding the previous two boxes. In **50 tiny additions** (microseconds!), you are completely done!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Solving `fib(48)` and `fib(5)` over and over without a notebook | **Overlapping Subproblems** — the exact same sub-calls repeat exponentially. |
| Building `fib(n)` cleanly from solved `fib(n-1)` and `fib(n-2)` | **Optimal Substructure** — the best/exact solution for a large input builds directly from smaller subproblem solutions. |
| Writing solved answers into a numbered notebook array | **Dynamic Programming (DP)** — trading a little memory to eliminate redundant recomputation. |
| Filling the table from `0` up to `n` in a loop | **Tabulation (Bottom-Up DP)**. |
| Recursing top-down while caching answers in a lookup array | **Memoization (Top-Down DP)**. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Definition & Two Mandatory Conditions

**Dynamic Programming (DP)** is an algorithmic optimization technique that breaks a complex problem into simpler subproblems, solves each distinct subproblem **only once**, and caches the results in a table so future occurrences are looked up in $O(1)$ time instead of recomputed.

DP works when a problem exhibits **both**:
1. **Overlapping Subproblems:** The recursion tree visits the same subproblems repeatedly (unlike Merge Sort, whose subproblems are completely disjoint!).
2. **Optimal Substructure:** An optimal solution to the overall problem can be constructed from optimal solutions of its subproblems.

### Example: Fibonacci Sequence ($F(0)=0,\ F(1)=1,\ F(n)=F(n-1)+F(n-2)$)

#### Why Naive Recursion Explodes ($O(2^n)$)
```text
                  fib(5)
                /        \
            fib(4)       fib(3)   <-- fib(3) computed TWICE!
           /     \       /    \
       fib(3)  fib(2) fib(2) fib(1)  <-- fib(2) computed THREE times!
```

#### Dynamic Programming Solution — Bottom-Up Tabulation ($O(n)$ Time)

```python
def fibonacci(n):
    if n <= 1:
        return n
    table = [0] * (n + 1)
    table[1] = 1
    for i in range(2, n + 1):
        table[i] = table[i - 1] + table[i - 2]
    return table[n]
```

*(Equivalently in C: allocate `long long dp[n + 1]; dp[0] = 0; dp[1] = 1;` and loop `dp[i] = dp[i - 1] + dp[i - 2];`.)*

#### Dry-Run Table (`n = 6`)

| Index `i` | `0` | `1` | `2` | `3` | `4` | `5` | `6` |
|---|---|---|---|---|---|---|---|
| `table[i]` | `0` | `1` | `1` | `2` | `3` | `5` | **`8`** |

### Performance Comparison (Fibonacci of $n$)

| Approach | Time Complexity | Space Complexity | Work for $n = 40$ |
|---|---|---|---|
| Naive Recursion | $O(2^n)$ | $O(n)$ stack | $\approx 331$ million calls! |
| Top-Down DP (Memoization) | $O(n)$ | $O(n)$ cache + stack | $40$ subproblems |
| **Bottom-Up DP (Tabulation)** | **$O(n)$** | $O(n)$ table *(or $O(1)$ with 2 variables!)* | **$40$ additions** |

### Why This Works & Why Not

- **Why Divide-and-Conquer (like Merge Sort) is NOT Dynamic Programming:** Both break problems into subproblems, yet Divide-and-Conquer solves **independent (non-overlapping)** subproblems (left half vs. right half of an array never share elements). **DP** specifically targets **overlapping** subproblems where caching pays off massively!
- **Why DP beats Greedy on problems like 0/1 Knapsack:** A Greedy algorithm commits to the locally best choice immediately and can miss the global optimum; DP explores all overlapping choices systematically and guarantees the exact global optimum!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Define **Dynamic Programming** clearly (break into subproblems, solve each once, store results in memory).
2. State the **two key properties**: **Overlapping Subproblems** and **Optimal Substructure**.
3. Mention the **two implementation styles**: **Memoization (Top-Down)** and **Tabulation (Bottom-Up)**.
4. Show the **Fibonacci example**: small overlapping recursion tree + short DP code + `O(2^n) -> O(n)` speedup comparison!

### High-Yield Exam Traps
1. **Forgetting to Name the Two DP Properties:** Always write **Overlapping Subproblems** and **Optimal Substructure**—BUET and government-job rubrics allocate dedicated marks specifically for those two terms!
2. **Writing Only Naive Recursive Fibonacci:** Naive `return fib(n-1) + fib(n-2)` is *NOT* Dynamic Programming—you MUST store previously computed values in a `table`/`dp` array!
3. **Confusing Tabulation and Memoization:** **Memoization** = Top-Down (recursion + cache); **Tabulation** = Bottom-Up (iterative loop filling a table).
