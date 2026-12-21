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
quickSummary: "First reject N <= 1 immediately as 'Not Prime' (1 is NOT prime!). Otherwise set flag = 1, i = 2, and loop while i <= sqrt(N) (or i * i <= N).\nIf N % i == 0 at any step, set flag = 0 and break out immediately; after the loop, flag == 1 prints 'Prime', else 'Not Prime'."
memoryHook: "Kick out N <= 1 first, then test divisors from 2 up to sqrt(N): one clean hit (N % i == 0) immediately proves Not Prime, zero hits proves Prime!"
version: 1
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

## Real-Life Story Analogy

Suppose you want to know if a chocolate bar of `N` squares can ONLY be shared as one intact bar or individual single squares (a **Prime** bar, like `7` or `13` squares), or if it splits evenly into equal rows (a **Composite** bar, like `12 = 3 x 4`):
1. If you have `1` square (or `0` / negative), it doesn't qualify -- reject immediately (**Not Prime**).
2. Assume the bar is **innocent (Prime)** (`flag = 1`), and test sharing it among `i = 2, 3, 4...` people.
3. **Smart shortcut:** You never need to test beyond $\sqrt{N}$! Why? Because if $N = a \times b$, at least one factor MUST be $\le \sqrt{N}$ (for `36`, once you pass `6`, every bigger factor like `9` or `12` was already caught by its smaller partner `4` or `3`!).
4. The instant ANY divisor leaves **zero remainder** (`N % i == 0`), mark it guilty (`flag = 0`) and stop searching immediately! If you finish all tests with zero hits (`flag == 1`), declare it **Prime**!

## Complete Verified Flowchart Diagram

```text
                +-------------+
                |    START    |
                +------+------+
                       |
                       v
                +-------------+
                |   Read N    |
                +------+------+
                       |
                       v
                  /         \
                /  Is N <= 1  \   Yes
               <       ?       >------------------------+
                \             /                         |
                  \         /                           |
                       | No                             |
                       v                                |
                +-------------+                         |
                |  flag = 1   |                         |
                |   i = 2     |                         |
                +------+------+                         |
                       |                                |
           +---------->+                                |
           |           v                                |
           |      /          \                          |
           |    / Is i*i <= N  \  No                    |
           |   <       ?        >-----------+           |
           |    \              /            |           |
           |           | Yes                |           |
           |           v                    |           |
           |     /            \             |           |
           |   / Is N % i == 0 \   Yes      |           |
           |  <        ?        >----+      |           |
           |   \              /      |      |           |
           |           | No          v      |           |
           |           |       +----------+ |           |
           |           v       | flag = 0 | |           |
           |    +-----------+  +----+-----+ |           |
           |    | i = i + 1 |       |       |           |
           |    +-----+-----+       +-------+           |
           |          |                     |           |
           +----------+                     v           |
                                      /          \      |
                                    / Is flag == 1 \    |
                                   <       ?        >   |
                                    \              /    |
                                      | Yes    | No     |
                                      v        v        |
                             +-------------+ +----------------+<--+
                             |Print "Prime"| |Print "Not Prime"|
                             +------+------+ +--------+-------+
                                    |                 |
                                    +--------+--------+
                                             |
                                             v
                                      +-------------+
                                      |     END     |
                                      +-------------+
```

## Step-by-Step Verification Trace

| Test Input $N$ | `N <= 1`? | Loop Checks (`i * i <= N`) | Final `flag` | Output |
|---|---|---|---|---|
| `1` | **Yes** | Skipped | -- | **Not Prime** |
| `2` | No | `i = 2`: `4 <= 2` is False (0 iterations) | `1` | **Prime** |
| `9` | No | `i = 2`: `9%2=1`; `i = 3`: `9%3=0` -> `flag=0`, break! | `0` | **Not Prime** |
| `13` | No | `i = 2` (`13%2=1`), `i = 3` (`13%3=1`), `i = 4` (`16>13` stop) | `1` | **Prime** |

## Written Exam Angle

- Always check **`N <= 1`** up front -- forgetting this causes `N = 1` or `N = 0` to falsely print `"Prime"`.
- Testing `i * i <= N` (equivalent to `i <= sqrt(N)` without floating-point math!) runs in $O(\sqrt{N})$ time instead of $O(N)$ (`i <= N/2` or `i < N` is also logically correct, just slower).
- Breaking out immediately when `N % i == 0` ensures `flag` stays `0` and never gets overwritten back to `1` by a later non-divisor!

## Exam-Ready MCQ Traps

1. **The "Overwriting Flag" Bug:** Never put `else flag = 1` inside the loop! If you check `N = 9`, `i = 3` sets `flag = 0`, and if you don't break and have `else flag = 1`, `i = 4` would overwrite `flag` back to `1` and wrongly call `9` prime!
2. **Is `1` Prime?** **NO!** By definition, a prime number has **exactly two** distinct positive divisors (`1` and itself); `1` has only one divisor.
3. **Only Even Prime:** `2` is the smallest and the **only even** prime number.
