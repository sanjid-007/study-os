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
quickSummary: "Reverse any integer in O(d) time (d = number of digits) using a 3-line while loop: peel off the last digit via num % 10, shift the reversed accumulator left by one decimal place and append it via rev = rev * 10 + digit, then chop off the last digit via num /= 10.\nDry run for 6789: 0 -> 9 -> 98 -> 987 -> 9876 (use long long for the reversed result to avoid 32-bit int overflow)."
memoryHook: "Peel right with (% 10), push left with (* 10 + digit), shrink with (/ 10) -- repeat until num hits 0!"
version: 1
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

## Real-Life Story Analogy (Zero Prerequisites)

Imagine you have a stack of four numbered blocks spelling **`6-7-8-9`** from left to right, and an empty tray beside it (`rev = 0`).

On every move:
1. **Snatch the rightmost block** (`num % 10`): first `9`, then `8`, then `7`, then `6`.
2. **Slide existing blocks on the new tray one spot left and drop the new block at the end** (`rev = rev * 10 + digit`): `0 -> 9 -> 98 -> 987 -> 9876`.
3. **Discard the snatched block from the original stack** (`num = num / 10`): `6789 -> 678 -> 67 -> 6 -> 0`.

When the original stack reaches `0`, your new tray holds the exact mirror image **`9876`**!

## Clean C Solution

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

## Step-by-Step Dry Run (`input = 6789`)

| Iteration | Condition (`num != 0`) | `digit = num % 10` | `reversed = reversed * 10 + digit` | `num = num / 10` |
|---|---|---|---|---|
| Initial | — | — | `0` | `6789` |
| **1** | `6789 != 0` (True) | `9` | `0 * 10 + 9 = 9` | `678` |
| **2** | `678 != 0` (True) | `8` | `9 * 10 + 8 = 98` | `67` |
| **3** | `67 != 0` (True) | `7` | `98 * 10 + 7 = 987` | `6` |
| **4** | `6 != 0` (True) | `6` | `987 * 10 + 6 = 9876` | `0` |
| **Stop** | `0 != 0` (False) | Loop exits | Returns **`9876`** | `0` |

### Complexity
- **Time Complexity:** $O(\log_{10} |n|)$ — proportional to the number of decimal digits $d$.
- **Space Complexity:** $O(1)$ auxiliary memory.

## Edge Cases & Exam Traps

- **Negative Numbers (`-6789`):** Using `while (num != 0)` (instead of `while (num > 0)`) handles negative numbers cleanly in C99/C11+ because `-6789 % 10 == -9` and `-6789 / 10 == -678`, producing **`-9876`** automatically!
- **Trailing Zeros (`1200`):** As an **integer**, `reverseInteger(1200)` evaluates to `21` (leading zeros disappear in numeric types). If an exam explicitly asks to *preserve* leading zeros (`1200 -> 0021`), read the input as a **string (`char s[]`)** and print characters backward!
- **Integer Overflow Trap:** Reversing a valid 32-bit `int` like `1,999,999,999` produces `9,999,999,991`, which overflows 32-bit signed `int` (`INT_MAX = 2,147,483,647`). Using `long long` protects against overflow cleanly.
