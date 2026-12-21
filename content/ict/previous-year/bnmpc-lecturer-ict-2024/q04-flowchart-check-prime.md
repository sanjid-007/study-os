---
id: bnmpc-2024-q4
title: Flowchart to Check Whether a Number Is Prime
track: ict
trackLabel: ICT & Computer
subject: programming-c
subjectLabel: C Programming
topic: Flowcharts & Primality Testing
itemType: written
category: previous-year
examSlug: bnmpc-lecturer-ict-2024
examInstitute: BNMPC
examPost: Lecturer (ICT)
examYear: 2024
questionOrder: 4
hasErrata: false
inMistakeVault: true
quickSummary: "1. First check if N <= 1 -> immediately print 'Not Prime' (1, 0, and negatives are NOT prime).\n2. Otherwise set flag = 1, i = 2, and loop while i * i <= N (same as i <= sqrt(N)).\n3. If N % i == 0 at any step, set flag = 0 and exit the loop immediately; after the loop, flag == 1 prints 'Prime', else 'Not Prime'."
memoryHook: "Reject trays of 1 biscuit or fewer first, pin on a green ribbon (flag = 1), test groups from 2 up to i*i <= N, and the instant one group splits evenly (N % i == 0) switch to red (flag = 0) and stop!"
version: 2
tags:
  - flowchart
  - prime-number
  - algorithms
  - c-programming
  - bnmpc
  - written
---

## Problem Statement

Draw a flowchart to check whether a given integer $N$ is a **prime number** or **not prime**.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: The Biscuit-Tray Packing Test.**
Imagine a quality inspector at a village bakery checking trays of freshly baked biscuits. He wants to know whether a tray of $N$ biscuits is **truly unbreakable** — meaning it can ONLY be served either as one intact tray or one biscuit per person — or whether it splits cleanly into equal smaller rows with zero crumbs left over.

**Scene 2: Rejecting Tiny Trays Before Testing.**
First, the inspector enforces a strict doorstep rule: if a tray contains **1 biscuit or fewer** (zero or a miscounted negative slip), he immediately stamps it **"Not Unbreakable"** and sends it away, because you need at least two biscuits before you even have a real sharing test.

**Scene 3: The Green Ribbon and the Smart Stopping Rule.**
For any tray of 2 or more biscuits, the inspector pins a **green "Unbreakable" ribbon** on the tray and starts testing equal group sizes beginning at `2`, then `3`, then `4`, and so on. He knows a clever mathematical shortcut: he stops as soon as the **group size multiplied by itself becomes larger than the total biscuits on the tray**! Why? Because every clean split pairs a smaller row count with a larger row count — for instance, if a tray can be packed in `3` rows of `3` (total `9`), you catch it at `3`. Any larger factor would already have been caught by its smaller partner earlier!

**Scene 4: Trying 7 Biscuits vs. 9 Biscuits — and Why Stopping Immediately Matters.**
- On a tray of **7 biscuits**: trying groups of `2` leaves 1 leftover biscuit. Next group size is `3`, and `3 x 3 = 9` is already bigger than `7`, so the inspector stops! The green ribbon is still pinned on -> **Unbreakable!**
- On a tray of **9 biscuits**: groups of `2` leave 1 leftover, so he steps to `3` (`3 x 3 = 9`, still allowed). Groups of `3` split `9` cleanly with **zero leftovers**! The inspector immediately swaps the ribbon to **red** and **stops testing right then and there** — because if he kept testing `4` (`9` divided by `4` leaves a leftover!) and carelessly pinned the green ribbon back on, he would ruin the entire verdict!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Truly unbreakable tray of biscuits ($N > 1$) | **Prime Number** — an integer $> 1$ with **exactly two** distinct positive divisors (`1` and $N$) |
| Rejecting trays of `1` biscuit or fewer at the door | **Base-Case Decision Diamond (`Is N <= 1?`)** — handles `1`, `0`, and negative integers immediately as `"Not Prime"` |
| Green ribbon pinned on before the loop (`Unbreakable`) | **Boolean Sentinel Flag (`flag = 1`, assumed Prime)** — stays `1` unless a proper divisor is found |
| Testing group sizes `2, 3, 4...` up to `size * size <= N` | **Loop Counter `i = 2` with Condition `i * i <= N`** — tests up to $\sqrt{N}$ in $O(\sqrt{N})$ time using pure integer math |
| Checking for zero leftover biscuits | **Modulo Divisibility Test (`N % i == 0`)** — confirms `i` divides `N` evenly |
| Swapping to red ribbon and walking out of the loop | **`flag = 0` followed by Loop Exit (`break`)** — locks in `"Not Prime"` immediately and prevents unnecessary work |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Complete Verified Flowchart Diagram

*(Standard Flowchart Shapes: Rounded/Box = Start/End, Parallelogram = Input/Output, Rectangle = Process, Diamond = Decision.)*

```text
                +---------------+
                |     START     |
                +-------+-------+
                        |
                        v
                /   Read N     /
                        |
                        v
                  /           \
                /   Is N <= 1   \   Yes
               <        ?        >-------------------------+
                \               /                          |
                  \           /                            |
                        | No                               |
                        v                                  |
                +---------------+                          |
                |   flag = 1    |                          |
                |    i = 2      |                          |
                +-------+-------+                          |
                        |                                  |
           +----------->+                                  |
           |            v                                  |
           |      /            \                           |
           |    / Is i * i <= N  \   No                    |
           |   <        ?         >------------+           |
           |    \                /             |           |
           |            | Yes                  |           |
           |            v                      |           |
           |      /            \               |           |
           |    / Is N % i == 0  \   Yes       |           |
           |   <        ?         >----+       |           |
           |    \                /     |       |           |
           |            | No           v       |           |
           |            |        +----------+  |           |
           |            v        | flag = 0 |  |           |
           |    +-------------+  +----+-----+  |           |
           |    |  i = i + 1  |       |        |           |
           |    +------+------+       +--------+           |
           |           |                       |           |
           +-----------+                       v           |
                                        /            \     |
                                      / Is flag == 1  \    |
                                     <        ?        >   |
                                      \               /    |
                                       | Yes      | No     |
                                       v          v        |
                             / Print "Prime" /  / Print "Not Prime" /<--+
                                    |                  |
                                    +--------+---------+
                                             |
                                             v
                                      +---------------+
                                      |      END      |
                                      +---------------+
```

### Concrete Dry-Run Traces (`N = 7`, `N = 9`, and Edge Cases `N = 1`, `N = 2`)

#### Trace 1: `N = 7` (Prime)
1. `N <= 1`? (`7 <= 1`) $\rightarrow$ **No**.
2. Set `flag = 1`, `i = 2`.
3. Loop check `i * i <= N`: `2 * 2 = 4 <= 7` $\rightarrow$ **Yes**.
   - `7 % 2 == 0`? (`1 == 0`) $\rightarrow$ **No**.
   - Increment `i = 3`.
4. Loop check `i * i <= N`: `3 * 3 = 9 <= 7` $\rightarrow$ **No** (exit loop!).
5. Final decision `flag == 1`? (`1 == 1`) $\rightarrow$ **Yes** $\rightarrow$ Prints **`Prime`**.

#### Trace 2: `N = 9` (Not Prime)
1. `N <= 1`? (`9 <= 1`) $\rightarrow$ **No**.
2. Set `flag = 1`, `i = 2`.
3. Loop check `2 * 2 = 4 <= 9` $\rightarrow$ **Yes**.
   - `9 % 2 == 0`? (`1 == 0`) $\rightarrow$ **No**.
   - Increment `i = 3`.
4. Loop check `3 * 3 = 9 <= 9` $\rightarrow$ **Yes**.
   - `9 % 3 == 0`? (`0 == 0`) $\rightarrow$ **Yes!**
   - Set `flag = 0` and break out of loop immediately.
5. Final decision `flag == 1`? (`0 == 1`) $\rightarrow$ **No** $\rightarrow$ Prints **`Not Prime`**.

#### Summary Trace Table (Including Edge Cases)

| Input $N$ | `N <= 1`? | Divisors Tested (`i * i <= N`) | Final `flag` | Printed Output |
|---|---|---|---|---|
| `1` | **Yes** | Skipped | -- | **`Not Prime`** |
| `2` | No | `i = 2`: `4 <= 2` is False (0 iterations) | `1` | **`Prime`** |
| `7` | No | `i = 2` (`7 % 2 = 1`); `i = 3` (`9 > 7`, stop) | `1` | **`Prime`** |
| `9` | No | `i = 2` (`9 % 2 = 1`), `i = 3` (`9 % 3 = 0` -> `flag = 0`, break) | `0` | **`Not Prime`** |

### Mathematical Proof of the $\sqrt{N}$ Stopping Bound

Suppose $N$ is composite, so $N = a \times b$ with $1 < a \le b < N$.
If both factors exceeded $\sqrt{N}$ (i.e., $a > \sqrt{N}$ and $b > \sqrt{N}$), then:

$$a \times b > \sqrt{N} \times \sqrt{N} = N$$

This contradicts $a \times b = N$. Therefore, **at least one factor $a$ MUST satisfy $2 \le a \le \sqrt{N}$** (equivalently, $a^2 \le N$). Checking up to $i \times i \le N$ is guaranteed to catch every composite number in $O(\sqrt{N})$ time without ever needing floating-point `sqrt()`.

### Why This Works & Why Not

- **Why `i * i <= N` Beats `i <= sqrt(N)` and `i < N`:** Compared to `i < N` ($O(N)$), `i * i <= N` runs in $O(\sqrt{N})$ (e.g., for $N = 1{,}000{,}000$, at most `1,000` checks instead of `999,998`!). Compared to `i <= sqrt(N)`, it avoids floating-point rounding inaccuracy and `<math.h>` library calls.
- **Why Not Skip the `N <= 1` Check:** Without the upfront `N <= 1` decision diamond, entering `N = 1` sets `flag = 1`, skips the loop (`2 * 2 <= 1` is False), and wrongly prints **`Prime`**!
- **Why Not Write `else flag = 1` Inside the Loop:** If you test `N = 9` without breaking and put `else flag = 1`, then `i = 3` sets `flag = 0`, and a later iteration (`i = 4`, where `9 % 4 != 0`) overwrites `flag` back to `1`, falsely calling `9` prime!

## 4. Written Exam Blueprint & Common Traps

### Exam-Sheet Checklist (For Full Marks)
1. **Use exact standard flowchart symbols** (Oval = Start/End, Parallelogram = Read/Print, Rectangle = `flag = 1, i = 2` / `i = i + 1`, Diamond = every decision with clear `Yes` and `No` arrows).
2. **Always include the upfront `Is N <= 1?` diamond** routing directly to `Print "Not Prime"`.
3. **Break out of the loop as soon as `N % i == 0` sets `flag = 0`**, and make every arrow head point unambiguously in flow direction.
4. **Add a 2-case dry run (`N = 7` and `N = 9`)** beside the flowchart to demonstrate complete mastery.

### High-Yield Exam Traps
1. **Is `1` Prime? Trap:** **NO!** A prime number has **exactly two** distinct positive divisors (`1` and itself); `1` has only one divisor (`1`).
2. **Only Even Prime Trap:** **`2`** is the smallest prime and the **only even prime** — notice how our flowchart handles `N = 2` cleanly (`2 * 2 <= 2` is False -> `flag` stays `1` -> `"Prime"`).
3. **Missing `Yes`/`No` Labels on Diamonds:** Leaving decision branches unlabeled is one of the fastest ways to lose flowchart rubric marks in written exams.
