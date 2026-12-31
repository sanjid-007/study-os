---
id: sj-officer-it-2023-q2
title: Recursive Fibonacci Function Output Trace -- Exact Value of F(5)
track: ict
trackLabel: ICT & Computer
subject: programming-c
subjectLabel: C Programming
topic: Recursion, Call Tree Tracing & Fibonacci Sequence
category: previous-year
itemType: written
difficulty: easy
examSlug: sonali-janata-bank-officer-it-2023
examInstitute: "Sonali & Janata Bank"
examPost: "Officer (IT)"
examYear: 2023
examDate: "2023-10-14"
examAuthority: "MIST"
questionOrder: 2
version: 1
hasErrata: false
inMistakeVault: true
quickSummary: "1. The recursive function computes the Fibonacci sequence with base cases F(0) = 0 and F(1) = 1, and recurrence F(n) = F(n-2) + F(n-1).\n2. Tracing upward: F(0)=0, F(1)=1, F(2)=1, F(3)=2, F(4)=3, so F(5) = F(3) + F(4) = 2 + 3 = 5.\n3. The full recursion tree for F(5) makes 15 total function calls; naive recursion takes exponential O(2^n) time and O(n) stack space."
memoryHook: "Fibonacci staircase: 0, 1, 1, 2, 3, 5 -> every step equals the sum of the two steps right before it, so F(5) lands right on 5!"
tags:
  - recursion
  - fibonacci
  - code-tracing
  - c-programming
  - complexity
  - sonali-janata-bank
  - written
---

## Problem Statement

Find the output of the following program:

```c
int F(n) {
    if n == 0
        return 0;
    if n == 1
        return 1;
    return F(n-2) + F(n-1);
}
int main() {
    result F(5);
}
```

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine a school principal wants to know the answer for **Desk #5**. There is a funny rule in this school:
- **Desk #0** immediately holds up a sign saying **`0`**.
- **Desk #1** immediately holds up a sign saying **`1`**.
- **Every higher desk (Desk #2, #3, #4, #5...)** does NOT know its own number directly! Instead, whenever someone asks Desk #n for its number, Desk #n taps **two earlier desks** — Desk #(n-2) and Desk #(n-1) — waits for both to shout back their answers, and **adds those two answers together**!

Watch what happens when the principal walks up to **Desk #5**:
1. **Desk #5** says: *"Wait! Let me ask Desk #3 and Desk #4, then add them."*
2. **Desk #3** asks **Desk #1** (immediately shouts `1`) and **Desk #2**.
   - **Desk #2** asks **Desk #0** (`0`) and **Desk #1** (`1`), adds `0 + 1 = 1`, and reports **`1`** back to Desk #3.
   - Now **Desk #3** adds `1 + 1 = 2` and hands **`2`** back to Desk #5!
3. Next, **Desk #4** asks **Desk #2** (which again computes `0 + 1 = 1`) and **Desk #3** (which again computes `1 + 1 = 2`).
   - **Desk #4** adds `1 + 2 = 3` and hands **`3`** back to Desk #5!
4. Finally, **Desk #5** adds Desk #3's **`2`** + Desk #4's **`3`** = **`5`** and announces **`5`** to the principal!

Notice two super-important things in that story:
- Without Desk #0 and Desk #1 holding up fixed signs, the desks would keep tapping smaller and smaller desks forever (`-1, -2, -3...`) and never stop!
- Also notice how Desk #2 and Desk #3 were asked **repeatedly** to recompute the exact same answers — which makes this simple rule fast for small numbers like `5`, yet super slow if you asked Desk #50!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| **Desk #n asking earlier desks using the same rule** | **Recursion** -- A function calling itself on smaller sub-problems. |
| **Desk #0 (`0`) and Desk #1 (`1`) stopping immediately** | **Base Cases (`if (n == 0) return 0; if (n == 1) return 1;`)** -- Termination conditions preventing infinite recursion / stack overflow. |
| **"Add Desk #(n-2) and Desk #(n-1)"** | **Recurrence Relation ($F(n) = F(n-2) + F(n-1)$)** -- Defines the classic **Fibonacci sequence**. |
| **Waiting for two desks to report back before adding** | **Call Stack & Recursion Tree** -- Each recursive call pauses on the stack until its child calls return. |
| **Asking Desk #2 and Desk #3 multiple times** | **Overlapping Subproblems** -- Causes exponential $O(2^n)$ time complexity unless memoized / solved iteratively. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Final Verified Output

$$\mathbf{F(5) = 5}$$

### Step-by-Step Bottom-Up Table Verification

| $n$ | Formula | Value |
|---|---|---|
| $F(0)$ | Base case | **`0`** |
| $F(1)$ | Base case | **`1`** |
| $F(2)$ | $F(0) + F(1) = 0 + 1$ | **`1`** |
| $F(3)$ | $F(1) + F(2) = 1 + 1$ | **`2`** |
| $F(4)$ | $F(2) + F(3) = 1 + 2$ | **`3`** |
| **$F(5)$** | **$F(3) + F(4) = 2 + 3$** | **`5`** |

### Complete Recursion Call Tree for `F(5)`

Notice that the code calls **`F(n-2)` on the left** and **`F(n-1)` on the right**:

```text
                                F(5) = 5
                           /                \
                      F(3) = 2            F(4) = 3
                     /        \          /        \
                 F(1)=1     F(2)=1    F(2)=1     F(3)=2
                            /    \    /    \     /    \
                        F(0)=0 F(1)=1 F(0)=0 F(1)=1 F(1)=1 F(2)=1
                                                           /    \
                                                       F(0)=0  F(1)=1
```

Let's verify every branch and the exact call count:
- Left subtree `F(3)`: calls `F(3)` -> `F(1)` + `F(2)` -> `F(0)` + `F(1)` = **5 calls**, returns **`2`**.
- Right subtree `F(4)`: calls `F(4)` -> `F(2)` (3 calls, returns `1`) + `F(3)` (5 calls, returns `2`) = **9 calls**, returns **`3`**.
- Root call `F(5)`: $1 + 5 + 9 = \mathbf{15\text{ total function calls}}$, returns $2 + 3 = \mathbf{5}$!
- *(Mathematical cross-check: total calls in a binary Fibonacci tree $= 2 \cdot F(n+1) - 1 = 2 \cdot F(6) - 1 = 2(8) - 1 = 15$. Exact match!)*

### Syntax Note & Runnable Standard C Equivalent

The exam prompt uses C-like **pseudocode** (`int F(n)`, `if n == 0` without parentheses, `result F(5);`). In strict ISO C, the compilable version is:

```c
#include <stdio.h>

int F(int n) {
    if (n == 0) return 0;
    if (n == 1) return 1;
    return F(n - 2) + F(n - 1);
}

int main(void) {
    int result = F(5);
    printf("%d\n", result);  // Output: 5
    return 0;
}
```

### Complexity Analysis
- **Time Complexity:** $O(2^n)$ (more tightly $\Theta(\phi^n)$ where $\phi \approx 1.618$), because every non-base call branches into two recursive calls and recomputes overlapping values (`F(3)` runs twice, `F(2)` runs 3 times!).
- **Space Complexity:** $O(n)$ (maximum call-stack depth along the rightmost path `F(5)->F(4)->F(3)->F(2)->F(1)` is $n = 5$ frames).

### Why This Works & Why Not

- **Why `F(n-2) + F(n-1)` gives the exact same value as `F(n-1) + F(n-2)`:** Integer addition is commutative ($2 + 3 = 3 + 2 = 5$), though tracing left-to-right evaluates the smaller subtree `F(n-2)` first.
- **Why NOT use naive recursion for large `n` (like `F(50)`)?** At `n = 50`, naive recursion makes tens of billions of redundant calls and hangs! Replacing it with **Dynamic Programming (Memoization)** or a simple **iterative loop** drops time complexity from $O(2^n)$ down to **$O(n)$** (50 steps!) and $O(1)$ space.

## 4. Written Exam Blueprint & Common Traps

### High-Scoring Written Exam Structure
1. **Boxed Final Output First:** Clearly state **`Output: 5`** right at the top or bottom so the grader spots the exact answer immediately.
2. **Identify the Pattern:** Note that `F(n)` computes the **Fibonacci sequence** with $F(0)=0, F(1)=1$.
3. **Draw the Recursion Tree + Stepwise Substitution:** Show `F(5) = F(3) + F(4) = 2 + 3 = 5` along with the neat 15-node recursion tree.
4. **Bonus 1-Liner:** Mention $O(2^n)$ time complexity and note that the prompt is C-style pseudocode.

### Common Exam Traps
- **Trap 1 (Off-by-One Indexing):** Counting `1, 1, 2, 3, 5` starting at $F(1)$ vs $F(0)$! Always verify the base cases in the code: here $F(0) = 0$ and $F(1) = 1$, so $F(5) = \mathbf{5}$ (if a question instead sets $F(0) = 1, F(1) = 1$, then $F(5)$ would be $8$!).
- **Trap 2 (Writing "Compilation Error" Only):** Exam questions in Bangladeshi bank tests frequently use C-style pseudocode (`if n == 0`, `result F(5)`). Always trace and state the intended output **`5`** first; you may politely add a 1-line note on strict C syntax afterward.
- **Trap 3 (Missing Negative Input Edge Case):** If someone ever called `F(-1)`, neither base case triggers and it would recurse infinitely!
