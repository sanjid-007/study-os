---
id: bapex-2023-q7
title: C Palindrome Number Program — Output Trace (2552, 6862) and While-Loop Explanation
track: ict
trackLabel: ICT & Computer
subject: programming-c
subjectLabel: C Programming
topic: Loops & Integer Manipulation
itemType: written
category: previous-year
examSlug: bapex-agm-ict-2023
examInstitute: BAPEX
examPost: Assistant General Manager (ICT)
examYear: 2023
examDate: "2023-01-20"
examAuthority: BUET
questionOrder: 7
hasErrata: false
inMistakeVault: false
quickSummary: "1. The while (n != 0) loop peels off the last digit using remainder = n % 10, shifts reversed left by multiplying by 10 and adding remainder, then chops off the last digit using n /= 10.\n2. Because the loop destroys n down to 0, saving original = n beforehand lets the if (original == reversed) check test whether the number is a palindrome.\n3. Input 2552 reverses to 2552 -> '2552 is a palindrome.'; input 6862 reverses to 2686 -> '6862 is not a palindrome.'."
memoryHook: "Peel the last digit off with % 10, glue it onto the back of the new number with * 10 + remainder, and chop off the peeled digit with / 10 until nothing is left!"
version: 1
tags:
  - c-programming
  - while-loop
  - palindrome
  - modulo
  - dry-run
  - bapex
  - buet
  - written
---

## Problem Statement

Given the C program below:

```c
#include <stdio.h>
int main() {
    int n, reversed = 0, remainder, original;
    printf("Enter an integer: ");
    scanf("%d", &n);
    original = n;
    while (n != 0) {
        remainder = n % 10;
        reversed = reversed * 10 + remainder;
        n /= 10;
    }
    if (original == reversed)
        printf("%d is a palindrome.", original);
    else
        printf("%d is not a palindrome.", original);
    return 0;
}
```

1. Write the exact **output** for the inputs **`2552`** and **`6862`**.
2. Explain how the **`while` loop** (lines 7–11) works step by step.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Reading a Number Mirror-Backwards:** Imagine you have a wooden toy train with numbered cars reading `6 - 8 - 6 - 2`, and you want to check if it reads the exact same forward and backward (like the word `MADAM` or the number `2552`).

**Scene 2 -- Saving a Photo Before Taking the Train Apart:** Before you start uncoupling cars, you snap a quick photo of the original train (`original = 6862`) because you are about to dismantle the train completely!

**Scene 3 -- Building a Mirror Train One Car at a Time:** You start with an empty mirror track (`reversed = 0`) and repeat three simple moves until zero cars remain on the old track:
1. **Uncouple the last car** (`6862` $\rightarrow$ grab `2`).
2. **Shift your mirror train one slot left and attach that car at the back** (`0` becomes `2`; next grab `6` $\rightarrow$ `2` becomes `26`; next grab `8` $\rightarrow$ `26` becomes `268`; finally grab `6` $\rightarrow$ `268` becomes `2686`).
3. **Remove the uncoupled car from the old train** (`6862` $\rightarrow$ `686` $\rightarrow$ `68` $\rightarrow$ `6` $\rightarrow$ `0`).

Now compare your finished mirror train (`2686`) against the saved photo (`6862`)! They do NOT match, so `6862` is **not** a palindrome. Try the same game with `2552`, and the mirror train builds `2552`—an exact match!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Snapping a photo of the original train before dismantling it | **`original = n;`** — preserves the input value because `n` becomes `0` after the loop. |
| Repeating until zero cars remain on the old track | **`while (n != 0)`** — continues once per decimal digit of `n`. |
| Uncoupling the very last digit | **`remainder = n % 10;`** — modulo 10 extracts the units (rightmost) digit. |
| Shifting existing mirror digits left and appending the new digit | **`reversed = reversed * 10 + remainder;`** — decimal place-value accumulation. |
| Throwing away the rightmost digit from `n` | **`n /= 10;`** — integer division by 10 drops the units digit. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Line-by-Line Explanation of the `while` Loop (Lines 7–11)

- **Line 7 — `while (n != 0) {`:** Checks whether `n` still has digits left to process. As soon as `n` reaches `0`, all digits have been reversed and the loop terminates.
- **Line 8 — `remainder = n % 10;`:** Extracts the rightmost (least significant) digit of `n`. For example, `6862 % 10 = 2`.
- **Line 9 — `reversed = reversed * 10 + remainder;`:** Multiplies the current `reversed` value by `10` (shifting all previously collected digits one place to the left) and adds the newly extracted digit into the ones place.
- **Line 10 — `n /= 10;`:** Performs integer division by `10`, discarding the rightmost digit we just processed (e.g., `6862 / 10 = 686`).
- **Line 11 — `}`:** Loops back to Line 7 to check if `n != 0`.

### Step-by-Step Dry-Run Traces

#### Case 1: Input `n = 2552` (`original = 2552`, `reversed = 0`)

| Iteration | `n` (before) | `remainder = n % 10` | `reversed = reversed * 10 + remainder` | `n /= 10` (after) |
|---|---|---|---|---|
| 1 | `2552` | `2` | `0 * 10 + 2 = 2` | `255` |
| 2 | `255` | `5` | `2 * 10 + 5 = 25` | `25` |
| 3 | `25` | `5` | `25 * 10 + 5 = 255` | `2` |
| 4 | `2` | `2` | `255 * 10 + 2 = 2552` | `0` (loop stops) |

Comparison: `original == reversed` $\implies$ `2552 == 2552` (**True**).

#### Case 2: Input `n = 6862` (`original = 6862`, `reversed = 0`)

| Iteration | `n` (before) | `remainder = n % 10` | `reversed = reversed * 10 + remainder` | `n /= 10` (after) |
|---|---|---|---|---|
| 1 | `6862` | `2` | `0 * 10 + 2 = 2` | `686` |
| 2 | `686` | `6` | `2 * 10 + 6 = 26` | `68` |
| 3 | `68` | `8` | `26 * 10 + 8 = 268` | `6` |
| 4 | `6` | `6` | `268 * 10 + 6 = 2686` | `0` (loop stops) |

Comparison: `original == reversed` $\implies$ `6862 == 2686` (**False**).

### Output Table

| Input | Output |
|---|---|
| `2552` | `2552 is a palindrome.` |
| `6862` | `6862 is not a palindrome.` |

### Why This Works & Why Not

- **Why `original = n;` is mandatory BEFORE the loop:** At the end of the `while` loop, `n` is ALWAYS `0`. If you compared `if (n == reversed)` instead of `if (original == reversed)`, every positive number would falsely print "is not a palindrome"!
- **Why `reversed` MUST be initialized to `0`:** In C, an uninitialized local `int reversed;` holds unpredictable garbage memory, so `reversed * 10 + remainder` would corrupt the result immediately.
- **Time Complexity:** $O(\log_{10} n)$ (one loop iteration per decimal digit of `n`), Space Complexity: $O(1)$.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Fill in the clean 2-row Output Table:
   - `2552` $\rightarrow$ `2552 is a palindrome.`
   - `6862` $\rightarrow$ `6862 is not a palindrome.`
2. Explain each line of the `while` loop (`n != 0`, `n % 10`, `reversed * 10 + remainder`, `n /= 10`) clearly.
3. Include a short iteration trace for `6862` (showing `reversed = 2686`) so the examiner sees you genuinely traced the loop!

### High-Yield Exam Traps
1. **Misreading `6862` as `6886`:** Always read the exact digits carefully—`6862` reversed is `2686`, NOT a palindrome!
2. **Writing `reversed += remainder` Instead of `reversed = reversed * 10 + remainder`:** Adding without `* 10` computes the **sum of digits** (`2+5+5+2 = 14`), NOT the reversed number (`2552`)!
3. **Forgetting Integer Truncation in `n /= 10`:** In C, `255 / 10` equals `25` (integer division drops `.5`), never `25.5`.
