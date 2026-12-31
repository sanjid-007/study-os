---
id: rupali-ane-2023-q16
title: "C++ Fibonacci Series Program Output Trace, Time Complexity & Space Complexity"
track: ict
trackLabel: ICT & Computer
subject: programming
subjectLabel: Programming & Algorithms
topic: C++ Code Tracing & Complexity Analysis
category: previous-year
itemType: written
difficulty: medium
examSlug: rupali-bank-ane-2023
examInstitute: "Rupali Bank PLC"
examPost: "Assistant Network Engineer"
examYear: 2023
examDate: "2023-11-04"
examAuthority: "MIST"
questionOrder: 16
version: 1
hasErrata: false
inMistakeVault: true
quickSummary: "1. This iterative C++ program prints the first n Fibonacci numbers starting from 0 and 1 using two sliding variables (first and second) updated inside a single for-loop from i = 2 to n - 1.\n2. Exact literal output watch-out: line `std::cout << second;` omits a comma before `1`, so for n = 10 the exact code prints `Fibonacci Series:01,1,2,3,5,8,13,21,34` (whereas adding `\",\" <<` yields `0,1,1,2,3,5,8,13,21,34`).\n3. Time Complexity is O(n) (loop runs n - 2 times with O(1) work per step) and Space Complexity is O(1) (only a constant number of scalar variables: n, first, second, i, next)."
memoryHook: "Only two sticky notes (first and second) slide forward n - 2 times -- so time grows linearly O(n) while desk space stays tiny and constant O(1) -- and always check every `cout` for a missing comma!"
tags:
  - cpp
  - fibonacci
  - code-tracing
  - time-complexity
  - space-complexity
  - programming
  - rupali-bank
  - mist
  - written
---

## Problem Statement

Find the **output** of the following C++ program (for sample input `n = 10`), including its **time complexity** and **space complexity**:

```cpp
#include <iostream>
int main() {
    int n;
    std::cout << "Enter the number of terms for the fiboncci series: ";
    std::cin >> n;
    int first = 0, second = 1;
    if (n >= 1) {
        std::cout << "Fibonacci Series:" << first;
        if (n >= 2) {
            std::cout << second;
        }
        for (int i = 2; i < n; i++) {
            int next = first + second;
            std::cout << "," << next;
            first = second;
            second = next;
        }
    }
    std::cout << std::endl;
    return 0;
}
```

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- The Two-Sticky-Note Counting Trick:** Imagine a clerk asked to announce the first `10` numbers of a special pattern where every new number is simply the sum of the **previous two numbers**, starting with `0` and `1`. Does the clerk need a giant 100-page notebook to remember every number ever spoken? **No!** All the clerk needs is **two tiny sticky notes** on the desk:
- Sticky Note A holds `0` (the older number).
- Sticky Note B holds `1` (the latest number).

**Scene 2 -- Sliding the Two Notes Step by Step:**
- First, the clerk reads Note A aloud (`0`).
- Second, the clerk reads Note B aloud (`1`) -- accidentally forgetting to pause with a comma between `0` and `1`!
- From the 3rd term up to the 10th term, the clerk repeats one quick motion: add Note A + Note B on a scratch slip (`next`), read it aloud with a comma in front, slide Note B's number onto Note A, and slide the new number onto Note B!
- Notice two wonderful facts:
  1. If you ask for `10` terms, the clerk makes about `10` quick steps; if you ask for `1,000` terms, it takes about `1,000` steps (work grows straight in line with the requested count).
  2. Whether you ask for `10` terms or `10,000,000` terms, the clerk STILL uses the exact same **two sticky notes** and one scratch slip -- zero extra desk space needed!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Two sticky notes (`A` and `B`) + one scratch slip | **Scalar Integer Variables** (`first`, `second`, `next`) occupying fixed memory. |
| Repeating add-print-slide from step `2` to `n - 1` | **`for (int i = 2; i < n; i++)` Loop** executing $n - 2$ iterations. |
| Steps growing directly in proportion to `n` | **Linear Time Complexity $O(n)$**. |
| Same tiny set of variables no matter how huge `n` gets | **Constant Auxiliary Space Complexity $O(1)$**. |
| Forgetting to speak a comma before the 2nd number | **Missing `"," <<` before `second`** in `std::cout << second;`. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Step-by-Step Dry Run for Input `n = 10`

1. Prompt prints: `Enter the number of terms for the fiboncci series: ` -> user enters `10`.
2. Initialize `first = 0`, `second = 1`.
3. `if (n >= 1)` is true (`10 >= 1`): prints `Fibonacci Series:0`.
4. `if (n >= 2)` is true (`10 >= 2`): executes `std::cout << second;` -> prints `1` **without a leading comma**, so output so far is `Fibonacci Series:01`.
5. Loop `for (int i = 2; i < 10; i++)` executes `8` iterations (`i = 2, 3, 4, 5, 6, 7, 8, 9`):

| Iteration (`i`) | `first` (before) | `second` (before) | `next = first + second` | Printed | `first` (after) | `second` (after) |
|---:|---:|---:|---:|---|---:|---:|
| `2` | `0` | `1` | `1` | `,1` | `1` | `1` |
| `3` | `1` | `1` | `2` | `,2` | `1` | `2` |
| `4` | `1` | `2` | `3` | `,3` | `2` | `3` |
| `5` | `2` | `3` | `5` | `,5` | `3` | `5` |
| `6` | `3` | `5` | `8` | `,8` | `5` | `8` |
| `7` | `5` | `8` | `13` | `,13` | `8` | `13` |
| `8` | `8` | `13` | `21` | `,21` | `13` | `21` |
| `9` | `13` | `21` | `34` | `,34` | `21` | `34` |

6. Loop ends when `i == 10`. Prints newline (`std::endl`) and returns `0`.

### Exact Program Output (for `n = 10`)

- **Exact literal compiler output of the given code:**
  ```text
  Enter the number of terms for the fiboncci series: 10
  Fibonacci Series:01,1,2,3,5,8,13,21,34
  ```
- **Formatting note:** Because `std::cout << second;` omits `"," <<`, `0` and `1` appear concatenated as `01`. If that line is written as `std::cout << "," << second;`, the formatted 10-term Fibonacci sequence prints cleanly as:
  ```text
  Fibonacci Series:0,1,1,2,3,5,8,13,21,34
  ```
- **Edge cases:**
  - `n <= 0`: `if (n >= 1)` is skipped; prints only a blank newline.
  - `n == 1`: prints `Fibonacci Series:0`.

### Time & Space Complexity Proof
- **Time Complexity: $O(n)$**
  - Initialization and the two `if` checks take constant time $O(1)$.
  - The `for` loop executes $\max(0, n - 2)$ times. Inside each iteration, addition, printing, and two assignments all run in $O(1)$ time.
  - Total time: $T(n) = c_1 + c_2(n - 2) = \mathbf{O(n)}$.
- **Space Complexity: $O(1)$**
  - Only five fixed-size integer variables (`n`, `first`, `second`, `i`, `next`) are allocated on the stack. No array, vector, or recursive call stack grows with `n`.
  - Total space: $S(n) = \mathbf{O(1)}$.

### Why This Works & Why Not
- **Why iterative Fibonacci beats naive recursive Fibonacci dramatically:** Naive recursion `fib(n) = fib(n-1) + fib(n-2)` recomputes subproblems exponentially, costing **$O(2^n)$ time** and **$O(n)$ stack space**! This simple iterative loop computes the exact same sequence in **$O(n)$ time** and **$O(1)$ space**.
- **Why checking the exact `cout` statement matters in written exams:** Blindly assuming the output has a comma between `0` and `1` misses the subtle literal print behavior of `std::cout << second;`. Writing the exact literal output AND noting the missing-comma formatting nuance earns full credit from every examiner!

## 4. Written Exam Blueprint & Common Traps

### Full-Mark Answer Structure
1. **Show a clean dry-run table** for `n = 10` (`i = 2..9`, `first`, `second`, `next`).
2. **Write the exact output** (`Fibonacci Series:01,1,2,3,5,8,13,21,34`) and add a 1-line note pointing out the missing comma in `std::cout << second;` (intended sequence: `0, 1, 1, 2, 3, 5, 8, 13, 21, 34`).
3. **State and justify both complexities clearly:** Time = **$O(n)$** ($n - 2$ loop iterations), Space = **$O(1)$** (fixed constant variables).

### Common Exam Traps
- **Confusing Space Complexity with output size:** Printing $n$ numbers to stdout does NOT allocate $O(n)$ memory in RAM -- auxiliary space complexity is **$O(1)$**!
- **Forgetting integer overflow for large `n`:** A standard 32-bit signed `int` overflows after the 47th Fibonacci term (`47`th term $> 2^{31} - 1$); `long long` extends range up to the 93rd term.
