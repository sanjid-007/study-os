---
id: titas-2024-q5
title: Rewriting a Triply-Nested for-Loop Program Using Recursion in C
track: ict
trackLabel: ICT & Computer
subject: programming-c
subjectLabel: C Programming
topic: Converting Nested Loops to Recursion
itemType: written
category: previous-year
examSlug: titas-gas-ae-cse-2024
examInstitute: Titas Gas
examPost: Assistant Engineer (CSE)
examYear: 2024
examDate: "2024-05-24"
examAuthority: BUET
questionOrder: 7
hasErrata: false
inMistakeVault: true
quickSummary: "1. Given the triply-nested loop: for (i = 1; i < n; i++) for (j = 0; j < i; j++) for (k = 0; k < i; k++) X = X + 1;, each value of i increments X by i * i = i^2 times, so total X = sum_{i=1}^{n-1} i^2 = (n - 1) * n * (2n - 1) / 6 (e.g., n = 4 -> 1 + 4 + 9 = 14; n = 10 -> 285).\n2. Any for (init; cond; step) { body; } converts cleanly into a recursive function: if (!cond) return; body; recurse(next_step);.\n3. Replace the 3 nested loops with 3 clean recursive functions: outerLoop(i, n, &X) calls middleLoop(i, 0, &X), which calls innerLoop(i, 0, &X), incrementing (*X)++ identically in O(n^3) calls!"
memoryHook: "Three Russian nesting dolls passing a click-counter pointer (&X) down: the big doll counts i = 1..n-1, hands the counter to the medium doll counting j = 0..i-1, which hands it to the tiny doll clicking (*X)++ for k = 0..i-1!"
version: 1
tags:
  - recursion
  - nested-loops
  - c-programming
  - pointers
  - titas-gas
  - buet
  - written
---

## Problem Statement

Rewrite the following triply-nested `for`-loop program in a **recursive way** in C (without using any `for`, `while`, or `do-while` loops):

```c
for (int i = 1; i < n; i++)
    for (int j = 0; j < i; j++)
        for (int k = 0; k < i; k++)
            X = X + 1;
```

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: Three Team Captains Counting Stairs Without Using a Repeat Loop.**
Imagine a school sports day where the Principal gives you a simple rule for `n = 4` floors:
- For **Floor `i = 1`**, do **`1` round** of **`1` push-up** (`1` push-up).
- For **Floor `i = 2`**, do **`2` rounds** of **`2` push-ups** (`4` push-ups).
- For **Floor `i = 3`**, do **`3` rounds** of **`3` push-ups** (`9` push-ups).
Total push-ups clicked on the shared tally clicker (`X`) = `1 + 4 + 9 = 14`!

**Scene 2: Replacing Every Loop With a Relay Runner Calling a Clone of Herself.**
Now suppose the coach bans loops (`for`/`while`) and says: *"Every worker may only do **ONE single step** and then tap a fresh helper on the shoulder to do the **next** number — stopping immediately when the limit is reached!"*
We set up **three relay teams**, passing ONE shared tally clicker (`&X`):
1. **Outer Captain (`outerLoop`):** Checks *"Have we reached Floor `n` yet?"* If yes, stop! Otherwise, calls the Middle Captain for Floor `i` starting at Round `j = 0`, and once finished, taps a clone of herself for Floor `i + 1`!
2. **Middle Captain (`middleLoop`):** Checks *"Have we finished all `i` rounds (`j >= i`)?"* If yes, stop! Otherwise, calls the Inner Runner starting at Push-up `k = 0`, and once finished, taps a clone for Round `j + 1`!
3. **Inner Runner (`innerLoop`):** Checks *"Have we finished all `i` push-ups (`k >= i`)?"* If yes, stop! Otherwise, clicks the shared clicker once (`(*X)++`) and taps a clone for Push-up `k + 1`!

Every single click happens in the **exact same sequence** as the original 3 nested loops — with zero loop keywords!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact C Programming Term & What It Does |
|---|---|
| Checking *"Have we reached the limit yet?"* and stopping | **Base Case (`if (i >= n) return;`, `if (j >= i) return;`, `if (k >= i) return;`):** Prevents infinite recursion / stack overflow |
| Tapping a fresh clone to handle the next index (`+ 1`) | **Recursive Step (`outerLoop(i + 1, ...)`, `middleLoop(..., j + 1, ...)`, `innerLoop(..., k + 1, ...)`):** Advances the loop counter cleanly |
| Passing ONE shared tally clicker down to every runner | **Pass-by-Reference Pointer (`int *X`):** Allows `(*X)++` inside `innerLoop` to update `main()`'s actual variable `X` |
| Direct 1-to-1 structural correspondence | **Loop-to-Recursion Equivalence:** Every `for (init; cond; step) { body; }` maps identically to a tail-recursive function |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Mathematical Verification of What the Original Code Computes

Starting with `X = 0`:
- Outer loop runs for $i = 1, 2, \dots, n - 1$.
- For each fixed $i$, middle loop runs `j = 0` to `i - 1` ($i$ iterations).
- For each `(i, j)`, inner loop runs `k = 0` to `i - 1` ($i$ iterations), incrementing `X` by `1`.
- Therefore, for each $i$, `X` increases by $i \times i = i^2$, and the final value of `X` is:

$$X = \sum_{i=1}^{n-1} i^2 = \frac{(n - 1) \cdot n \cdot (2n - 1)}{6}$$

- Check `n = 1`: loop doesn't run -> $X = 0$.
- Check `n = 3`: $1^2 + 2^2 = 1 + 4 = \mathbf{5}$.
- Check `n = 4`: $1^2 + 2^2 + 3^2 = 1 + 4 + 9 = \mathbf{14}$.
- Check `n = 10`: $\frac{9 \times 10 \times 19}{6} = \mathbf{285}$.

---

### Complete Recursive C Program (Clean 3-Function 1-to-1 Translation)

```c
#include <stdio.h>

// Replaces: for (int k = 0; k < i; k++) X = X + 1;
void innerLoop(int i, int k, int *X) {
    if (k >= i) return;          // Base case
    (*X)++;                      // Original body: X = X + 1
    innerLoop(i, k + 1, X);      // Next iteration: k++
}

// Replaces: for (int j = 0; j < i; j++) { innerLoop... }
void middleLoop(int i, int j, int *X) {
    if (j >= i) return;          // Base case
    innerLoop(i, 0, X);          // Run inner loop from k = 0
    middleLoop(i, j + 1, X);     // Next iteration: j++
}

// Replaces: for (int i = 1; i < n; i++) { middleLoop... }
void outerLoop(int i, int n, int *X) {
    if (i >= n) return;          // Base case
    middleLoop(i, 0, X);         // Run middle loop from j = 0
    outerLoop(i + 1, n, X);      // Next iteration: i++
}

int main(void) {
    int X = 0;
    int n = 4;                   // Try n = 4 (expected X = 14) or n = 10 (X = 285)
    outerLoop(1, n, &X);         // Start outer loop at i = 1
    printf("X = %d\n", X);
    return 0;
}
```

### Concrete Dry-Run Trace (`n = 4`, Initial `X = 0`)

| `outerLoop(i, 4)` | `middleLoop(i, j)` | `innerLoop(i, k)` Calls | Increments Done | Running `X` |
|---|---|---|---|---|
| `i = 1` (`1 < 4`) | `j = 0` | `k = 0` -> `(*X)++`; `k = 1` returns | `+1` | `1` |
| `i = 2` (`2 < 4`) | `j = 0` | `k = 0, 1` -> `(*X)++` twice | `+2` | `3` |
| `i = 2` (`2 < 4`) | `j = 1` | `k = 0, 1` -> `(*X)++` twice | `+2` | `5` |
| `i = 3` (`3 < 4`) | `j = 0` | `k = 0, 1, 2` -> `(*X)++` 3 times | `+3` | `8` |
| `i = 3` (`3 < 4`) | `j = 1` | `k = 0, 1, 2` -> `(*X)++` 3 times | `+3` | `11` |
| `i = 3` (`3 < 4`) | `j = 2` | `k = 0, 1, 2` -> `(*X)++` 3 times | `+3` | **`14`** |
| `i = 4` (`4 >= 4`) | Base case -> returns! | -- | Done! | **Prints `X = 14`** |

Matches $1^2 + 2^2 + 3^2 = 14$ **100% identically!**

### Alternative Compact Single-Function Recursive Version (Bonus)

You can also simulate all three loop counters `(i, j, k)` in **one single recursive function** without pointers:
```c
int runLoops(int i, int j, int k, int n, int X) {
    if (i >= n) return X;                          // Outer loop finished
    if (j >= i) return runLoops(i + 1, 0, 0, n, X);// Middle done -> i++, reset j,k
    if (k >= i) return runLoops(i, j + 1, 0, n, X);// Inner done  -> j++, reset k
    return runLoops(i, j, k + 1, n, X + 1);        // Body: X++, k++
}
// Initial call: X = runLoops(1, 0, 0, n, 0);
```

### Complexity Comparison

- **Time Complexity:** Both the original nested loops and the 3-function recursion execute $\sum_{i=1}^{n-1} i^2 = \Theta(n^3)$ increments.
- **Stack Space Complexity:**
  - Original loops: **$O(1)$** space.
  - 3-function recursion: max simultaneous call stack depth is $(n - 1) + (n - 1) + (n - 1) = \mathbf{O(n)}$ frames! *(Note: The single-function version without tail-call optimization would push $\Theta(n^3)$ stack frames and risk stack overflow for large `n`, so the **3-function version** is much safer in C!)*

### Why This Works & Why Not

- **Why `int *X` (pointer) is mandatory in the `void` 3-function solution:** C passes arguments **by value**! If you wrote `void innerLoop(int i, int k, int X)` and did `X++`, you would only increment a local temporary copy that vanishes upon `return`, leaving `main()`'s `X` stuck at `0`! Passing `&X` and incrementing **`(*X)++`** updates `main()`'s real variable!
- **Why `(*X)++` MUST have parentheses around `*X`:** In C operator precedence, postfix `++` binds **tighter** than dereference `*`! Writing `*X++` increments the **pointer address** `X` (corrupting memory!) instead of the integer value pointed to by `X`! Always write **`(*X)++`** (or `*X = *X + 1`)!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Checklist
1. **Map each loop cleanly 1-to-1** to `outerLoop`, `middleLoop`, and `innerLoop` — preserving the exact starting indices (`i = 1`, `j = 0`, `k = 0`) and exact exit conditions (`i >= n`, `j >= i`, `k >= i`)!
2. **Pass `X` by pointer (`int *X`)** and write **`(*X)++`** (or `*X = *X + 1`).
3. **Include a clean `main()` driver** calling `outerLoop(1, n, &X)` plus a quick 2-line trace (`n = 4 -> X = 14`, formula $\sum_{i=1}^{n-1} i^2$).

### High-Yield Exam Traps
1. **Writing `*X++` Instead of `(*X)++`:** Fatal C precedence bug! `*X++` moves the pointer to garbage memory instead of adding `1` to `X`. Use **`(*X)++`** or **`*X += 1`**!
2. **Starting `outerLoop` at `i = 0` Instead of `i = 1`:** Notice the question explicitly wrote `for (int i = 1; i < n; i++)` — always call `outerLoop(1, n, &X)`! (Even though `i = 0` runs `0` inner iterations here, matching the prompt's exact starting value `1` prevents careless bugs!)
3. **Forgetting to Reset `j = 0` and `k = 0` on Each New Outer/Middle Step:** `outerLoop` MUST call `middleLoop(i, 0, X)` and `middleLoop` MUST call `innerLoop(i, 0, X)` — never pass the old `j` or `k`!
