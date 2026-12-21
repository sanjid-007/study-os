---
id: bcs45-cse-q19c
title: C Program & Flowchart to Sum All Digits of a 5-Digit Number
track: ict
trackLabel: ICT & Computer
subject: programming-c
subjectLabel: C Programming
topic: Loops, Modulo/Integer Division & Flowchart Design
itemType: written
category: previous-year
examSlug: bcs-45-written-cse-971-2024
examInstitute: 45th BCS (BPSC)
examPost: Written Technical (CSE-971)
examYear: 2024
examDate: "2024-01-31"
examAuthority: BPSC
questionOrder: 3
hasErrata: false
inMistakeVault: false
quickSummary: "1. Validate that the input lies in [10000, 99999] so it is strictly a 5-digit positive integer.\n2. Inside a while (n > 0) loop, peel the rightmost digit with digit = n % 10, add it to sum, and chop it off with n = n / 10.\n3. Draw the flowchart using standard symbols: Oval (Start/Stop), Parallelogram (Input/Output), Diamond (Decision), and Rectangle (Process)."
memoryHook: "Peel the last digit with % 10, drop it in the piggy bank (sum += digit), and chop it off with / 10 -- repeat until the number shrinks to 0."
version: 1
tags:
  - c-programming
  - flowchart
  - loops
  - modulo
  - bcs-45
  - bpsc
  - written
---

## Problem Statement

Write a C program to sum all digits of a 5-digit number. Draw the flowchart of this program.

## Story Analogy: Peeling Coins Off a 5-Digit Counter

Imagine the number `54321` printed on a strip of five postage stamps (`5 | 4 | 3 | 2 | 1`). You want the sum of all five digits without turning the number into text:

1. **Tear off the rightmost stamp (`n % 10`):** Remainder upon dividing by `10` always hands you the last digit (`1`).
2. **Drop it into your piggy bank (`sum += digit`):** Your running total grows (`0 + 1 = 1`).
3. **Throw away that torn rightmost slot (`n /= 10`):** Integer division by `10` discards the fractional part, shifting `54321` cleanly down to `5432`.
4. **Repeat while any stamps remain (`n > 0`):** After exactly 5 loops, `n` hits `0` and `sum` holds the exact sum of all 5 digits!

## Clean Standard C Program

```c
#include <stdio.h>

int main(void) {
    int number, temp, digit, sum = 0;

    printf("Enter a 5-digit positive integer: ");
    if (scanf("%d", &number) != 1) {
        printf("Error: Invalid input.\n");
        return 1;
    }

    if (number < 10000 || number > 99999) {
        printf("Error: Input is not a 5-digit positive number.\n");
        return 1;
    }

    temp = number;
    while (temp > 0) {
        digit = temp % 10;   // Extract rightmost digit
        sum += digit;        // Accumulate into sum
        temp /= 10;          // Remove rightmost digit
    }

    printf("Sum of digits of %d = %d\n", number, sum);
    return 0;
}
```

### Step-by-Step Dry Run (`number = 54321`)

| Iteration | `temp` before | Condition `temp > 0` | `digit = temp % 10` | `sum` after | `temp = temp / 10` |
|---|---|---|---|---|---|
| Start | `54321` | -- | -- | `0` | `54321` |
| 1 | `54321` | True | `1` | `1` | `5432` |
| 2 | `5432` | True | `2` | `3` | `543` |
| 3 | `543` | True | `3` | `6` | `54` |
| 4 | `54` | True | `4` | `10` | `5` |
| 5 | `5` | True | `5` | `15` | `0` |
| End | `0` | False (Exit) | -- | **`15`** | `0` |

**Sample Output:**
```text
Enter a 5-digit positive integer: 54321
Sum of digits of 54321 = 15
```

## Flowchart of the Program

**Standard Flowchart Symbol Legend:**
- `( ... )` Oval = Start / Stop
- `/ ... /` Parallelogram = Input / Output
- `[ ... ]` Rectangle = Process / Assignment
- `< ... >` Diamond = Decision / Condition

```text
                    (   START   )
                          |
                          v
                 /  Input number  /
                          |
                          v
             < number < 10000 OR   >---- Yes ---> / Print "Error: Not  /
             < number > 99999 ?    >              /  a 5-digit number" /
                          |                                 |
                         No                                 |
                          v                                 |
               [ sum = 0, temp = number ]                   |
                          |                                 |
                          v                                 |
            +------> < temp > 0 ? >---- No ----+            |
            |             |                    |            |
            |            Yes                   v            |
            |             v             / Print sum /       |
            |   [ digit = temp % 10 ]          |            |
            |   [ sum = sum + digit ]          |            |
            |   [ temp = temp / 10  ]          |            |
            |             |                    |            |
            +-------------+                    |            |
                                               v            v
                                               (    STOP    )
```

## Written Exam Angle (How to Score Full Marks)

- **Worth 10 full marks (typically 5 for C code + 5 for Flowchart):** Never skip the `10000 <= number <= 99999` validation check — the question specifically says **5-digit number**, not arbitrary integer.
- **Keep code and flowchart 100% synchronized:** Make sure the decision condition in your flowchart matches the exact loop condition (`temp > 0`, loop on `Yes`, exit on `No`) in your C code, and preserve `number` in `temp` so you can print the original number cleanly at the end.
- **Complexity:** For any fixed $d$-digit number ($d = 5$), time complexity is $O(d) = O(\log_{10} n)$ and auxiliary space is $O(1)$.

## Exam-Ready Facts & Common MCQ Traps

- **MCQ Trap #1 (Leading Zeros Are Not 5-Digit Integers):** Entering `01234` into `scanf("%d", &number)` reads decimal `1234` (a 4-digit number), NOT `01234`. A valid 5-digit positive integer must satisfy $10000 \le n \le 99999$.
- **MCQ Trap #2 (Negative 5-Digit Inputs):** If negative 5-digit numbers like `-54321` must also be accepted, first check `if (number < 0) number = -number;` (since in C, `-54321 % 10` yields `-1`, which would produce a negative digit sum!).
- **MCQ Trap #3 (Forgetting `sum = 0`):** Leaving local variable `int sum;` uninitialized adds digits to random stack garbage!
