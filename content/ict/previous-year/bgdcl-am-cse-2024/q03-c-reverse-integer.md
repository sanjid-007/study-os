---
id: bgdcl-2024-q3
title: C Program to Reverse an Integer (Input 6789 -> Output 9876)
track: ict
trackLabel: ICT & Computer
subject: programming-c
subjectLabel: C Programming
topic: Loops, Modulo Arithmetic & Digit Extraction
itemType: written
category: previous-year
examSlug: bgdcl-am-cse-2024
examInstitute: BGDCL
examPost: Assistant Manager (CSE)
examYear: 2024
examDate: "2024-03-15"
examAuthority: BUET
questionOrder: 3
hasErrata: false
inMistakeVault: false
quickSummary: "1. Reverse an integer in O(d) time (d = digits) using a 3-step loop: peel the last digit (num % 10), shift the reversed total left and append (rev = rev * 10 + digit), then drop the last digit (num /= 10).\n2. Dry run for 6789: rev goes 0 -> 9 -> 98 -> 987 -> 9876 while num shrinks 6789 -> 678 -> 67 -> 6 -> 0.\n3. Use while (num != 0) to support negative numbers (-6789 -> -9876) and long long to prevent 32-bit int overflow."
memoryHook: "Stand at the post-office counter: peel the rightmost tile off the board (% 10), slide the receipt tray one place left and drop it in (* 10 + digit), chop that tile off (/ 10), and stop the moment the board hits zero!"
version: 2
tags:
  - c-programming
  - loops
  - reverse-integer
  - modulo
  - bgdcl
  - buet
  - written
---

## Problem Statement

Write a **C program** that takes an integer as input and outputs the **reversed integer**.

**Sample Run:**
- **Input:** `6789`
- **Output:** `9876`

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: Two Magnetic Boards at a Parcel Counter.** Picture a postal clerk holding a magnetic display board showing the parcel number `6789`, and an empty receipt board right beside it starting at `0`. Her supervisor asks her to build the **exact mirror number** (`9876`) on the receipt board as a real number that can later be added or compared -- not merely read the digits aloud backward.

**Scene 2: The Three-Beat Rhythm.** The clerk uses a calm, repeatable three-beat routine on every turn:
1. **Peel off the rightmost digit** from the parcel board (first `9`).
2. **Slide everything already on the receipt board one place to the left** (multiplying by ten) and **drop the peeled digit into the empty ones spot** (`0` becomes `9`).
3. **Erase that rightmost digit from the parcel board** (`6789` shrinks to `678`).

She repeats the exact same three beats: grab `8` so the receipt slides from `9` to `98` (parcel shrinks to `67`); grab `7` so the receipt becomes `987` (parcel shrinks to `6`); grab `6` so the receipt becomes `9876` (parcel hits `0`).

**Scene 3: Knowing When to Stop -- and Two Surprises.** The very instant the original parcel board hits `0`, no digits remain, so she stops and hands over `9876`. Notice two honest real-world quirks: first, if the original parcel number ended in zeros like `1200`, dropping `0` onto an empty receipt leaves `0`, and sliding `0` left still leaves `0`, so the final numeric value becomes `21` (a plain calculator never shows leading zeros like `0021`). Second, if a huge ten-digit parcel code like `1999999999` gets flipped into `9999999991`, a tiny narrow receipt board runs out of room -- so a wise clerk always grabs an extra-wide display board before starting!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Magnetic parcel board (`6789`) | **Input Variable (`num`)** shrunk step-by-step until it reaches `0` |
| Empty receipt board starting at `0` | **Accumulator Variable (`reversed = 0`)** building the output number |
| Peeling off the rightmost digit | **Modulo Operator (`digit = num % 10`)** extracting the least-significant base-10 digit |
| Sliding receipt left by one place and dropping the digit | **Base-10 Positional Shift (`reversed = reversed * 10 + digit`)** |
| Erasing the rightmost digit from the parcel board | **Integer Division (`num = num / 10`)** truncating toward zero |
| Stopping the instant the parcel board hits `0` | **Loop Termination Condition (`while (num != 0)`)** (works for negative numbers too!) |
| Grabbing an extra-wide display board | **Using `long long` (`%lld`)** to avoid 32-bit signed `int` overflow |
| Dropping leading zeros on `1200 -> 21` | **Numeric Integer Semantics** (vs. `char[]` string reversal if leading zeros must stay) |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Mathematical Principle

Any base-10 integer $n$ can be decomposed from right to left using Euclidean division by $10$:
- **Least-significant digit:** $d = n \bmod 10$
- **Remaining prefix:** $n' = \text{trunc}(n / 10)$

If an accumulator $r$ currently holds the reversed digits processed so far, appending a new digit $d$ to its right shifts every previous digit up by one power of $10$:

$$r_{\text{new}} = 10 \cdot r_{\text{old}} + d$$

### Complete Runnable C Program

```c
#include <stdio.h>

long long reverseInteger(long long num) {
    long long reversed = 0;

    while (num != 0) {
        long long digit = num % 10;          /* Extract rightmost digit */
        reversed = reversed * 10 + digit;    /* Shift left & append digit */
        num /= 10;                           /* Remove rightmost digit */
    }

    return reversed;
}

int main(void) {
    long long input, output;

    printf("Enter an integer: ");
    if (scanf("%lld", &input) != 1) {
        printf("Invalid input.\n");
        return 1;
    }

    output = reverseInteger(input);

    printf("Input : %lld\n", input);
    printf("Output: %lld\n", output);
    return 0;
}
```

### Concrete Step-by-Step Dry-Run Traces

#### Trace 1: Sample Input `input = 6789`

| Iteration | Condition (`num != 0`) | `digit = num % 10` | `reversed = reversed * 10 + digit` | `num = num / 10` |
|---|---|---|---|---|
| Initial | -- | -- | `0` | `6789` |
| **1** | `6789 != 0` (True) | `9` | `0 * 10 + 9 = 9` | `678` |
| **2** | `678 != 0` (True) | `8` | `9 * 10 + 8 = 98` | `67` |
| **3** | `67 != 0` (True) | `7` | `98 * 10 + 7 = 987` | `6` |
| **4** | `6 != 0` (True) | `6` | `987 * 10 + 6 = 9876` | `0` |
| **Exit** | `0 != 0` (False) | Loop terminates | Returns **`9876`** | `0` |

#### Trace 2: Small Check `1234 -> 4321` and Edge Cases

| Input | Iteration Sequence of `reversed` | Final Output | Why |
|---|---|---|---|
| `1234` | `0 -> 4 -> 43 -> 432 -> 4321` | `4321` | Standard 4-digit positive integer |
| `-6789` | `0 -> -9 -> -98 -> -987 -> -9876` | `-9876` | In C99+, truncation toward zero gives `-6789 % 10 == -9` and `-6789 / 10 == -678` |
| `1200` | `0 -> 0 -> 0 -> 2 -> 21` | `21` | Leading zeros disappear in numeric integer representation |
| `0` | Loop body runs `0` times | `0` | Initial `reversed = 0` is returned immediately |

### Complexity Analysis
- **Time Complexity:** $O(\log_{10} |n|) = O(d)$, where $d$ is the number of decimal digits (each iteration divides `num` by `10`).
- **Space Complexity:** $O(1)$ auxiliary memory (only a constant number of scalar variables).

### Why This Works & Why Not

- **Why arithmetic reversal beats printing digits inside the loop:** Simply doing `printf("%lld", num % 10)` inside the loop prints characters onto the screen, but never produces a usable integer value (and breaks on negative numbers by printing `-9-8-7-6`!). Building `reversed = reversed * 10 + digit` computes a genuine integer you can return, store, or test (e.g., palindrome check `input == output`).
- **Why `while (num != 0)` beats `while (num > 0)`:** With `while (num > 0)`, any negative input like `-6789` immediately fails the loop guard and wrongly outputs `0`! Using `num != 0` handles positive, negative, and zero cleanly in C99/C11/C17.
- **Why `long long` prevents silent overflow:** The largest 32-bit signed `int` is $\text{INT\_MAX} = 2{,}147{,}483{,}647$. Reversing a valid 32-bit `int` like `1,999,999,999` produces `9,999,999,991`, which triggers **undefined behavior (signed integer overflow)** if `reversed` is only a 32-bit `int`. Storing the result in a 64-bit `long long` easily holds every reversed 32-bit `int`.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Checklist
1. Include `#include <stdio.h>`, declare variables cleanly (`long long` or `int`), and **explicitly initialize `reversed = 0`**.
2. Write the exact 3-line loop core (`digit = num % 10; reversed = reversed * 10 + digit; num /= 10;`) inside `while (num != 0)`.
3. Show a compact 4-row dry-run trace table for the given sample (`6789 -> 9876`) right below your code to prove correctness immediately to the examiner.
4. State Time Complexity $O(\log_{10} n)$ and Space Complexity $O(1)$.

### High-Yield Traps to Avoid
1. **Uninitialized `reversed` Variable:** Writing `long long reversed;` without `= 0` starts with garbage stack memory, corrupting `reversed * 10 + digit` on the very first iteration!
2. **Wrong Format Specifier:** Using `%d` with `long long` causes undefined behavior; always match `long long` with `%lld` (or `int` with `%d`).
3. **Preserving Leading Zeros Trap:** If a modified question asks for `1200 -> 0021`, arithmetic reversal cannot keep leading zeros -- you must read the input as a string (`char s[100]`) and reverse/print characters from `strlen(s) - 1` down to `0`.
