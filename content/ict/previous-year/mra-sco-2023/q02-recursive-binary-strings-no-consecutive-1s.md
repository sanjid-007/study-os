---
id: mra-sco-2023-q2
title: Recursive C Program to Generate Binary Strings Without Consecutive 1s
track: ict
trackLabel: ICT & Computer
subject: algorithms
subjectLabel: Algorithms
topic: Recursion & Backtracking (Binary Strings)
category: previous-year
itemType: written
difficulty: medium
examSlug: mra-sco-2023
examInstitute: MRA
examPost: Senior Computer Operator
examYear: 2023
examDate: "2023-02-24"
examAuthority: IBA
questionOrder: 2
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: |-
  To generate all length-n binary strings with no two consecutive 1s recursively: at each position index, you can ALWAYS place '0' and recurse; you can place '1' ONLY if index == 0 OR current[index - 1] != '1'.
  For n = 4, there are 8 valid strings (Fibonacci F(n+2): 0000, 0001, 0010, 0100, 0101, 1000, 1001, 1010).
memoryHook: "Place '0' anytime; place '1' ONLY if the previous slot wasn't '1' — total valid strings of length n always follows Fibonacci!"
tags:
  - recursion
  - backtracking
  - c-programming
  - fibonacci
  - algorithms
---

## Problem Statement

Write a recursive C program to generate and print all binary strings of length $n$ (e.g., $n = 4$) that do **not** contain two consecutive `1`s.

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine Rahim is planting a neat row of **4 garden lamps**, where each lamp can be turned **OFF (`0`)** or **ON (`1`)** — **with one safety rule:** two ON lamps (`11`) can NEVER sit right next to each other because they overheat!

Rahim walks from Slot 0 to Slot 3 deciding one lamp at a time:
1. **Can I leave this lamp OFF (`0`)?** **ALWAYS YES!** Turning a lamp OFF never causes overheating, so he tries `'0'` and moves to the next slot.
2. **Can I turn this lamp ON (`1`)?** He glances one step to the left: if he's at the very first slot OR the previous lamp was OFF (`0`), **YES** — he turns it ON and moves forward! If the previous lamp was already ON (`1`), he **skips** trying `'1'` completely!
3. Whenever he reaches the end of all 4 slots, he writes down the complete valid row!

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
| --- | --- |
| Filling Slot 0 -> Slot 1 -> ... -> Slot `n` | **Recursive Backtracking** (`generateStrings(n, str, index)`) |
| Reaching the end of all `n` slots | **Base Case:** `if (index == n) { printf("%s\n", str); return; }` |
| Always trying `'0'` | Branch 1: `str[index] = '0'; generateStrings(..., index + 1);` |
| Trying `'1'` only if first slot or previous isn't `'1'` | **Pruning Guard:** `if (index == 0 || str[index - 1] != '1')` |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Clean, Standard C Program
```c
#include <stdio.h>

void generateStrings(int length, char *str, int index) {
    if (index == length) {
        str[length] = '\0';
        printf("%s\n", str);
        return;
    }

    // Choice 1: Always allowed to place '0'
    str[index] = '0';
    generateStrings(length, str, index + 1);

    // Choice 2: Allowed to place '1' only if previous char is NOT '1'
    if (index == 0 || str[index - 1] != '1') {
        str[index] = '1';
        generateStrings(length, str, index + 1);
    }
}

int main(void) {
    int length = 4;
    char str[5]; // length + 1 for '\0'
    generateStrings(length, str, 0);
    return 0;
}
```

### Exact Verified Output for `length = 4` (8 Strings)
```text
0000
0001
0010
0100
0101
1000
1001
1010
```

### Mathematical Count Check (Fibonacci Connection)
Let $a(n)$ be the count of valid strings of length $n$:
- Strings ending in `0`: $a(n - 1)$
- Strings ending in `1` (must end in `01`): $a(n - 2)$
- Recurrence: $a(n) = a(n-1) + a(n-2)$ with $a(1) = 2, a(2) = 3 \implies a(3) = 5, \mathbf{a(4) = 8}$!
- **Time Complexity:** $O(\phi^n)$ where $\phi \approx 1.618$ (strictly proportional to valid output count, far smaller than $2^n$); **Space:** $O(n)$ recursion stack + string buffer.

### Why This Works & Why Not
- **Why checking `index == 0` BEFORE `str[index - 1]` is essential:** Thanks to C's **short-circuit `||`**, when `index == 0`, C never evaluates `str[-1]` — avoiding an out-of-bounds memory read!

## 4. Written Exam Blueprint & Common Traps

1. **Write the base case + two recursive branches** (`'0'` always; `'1'` guarded by `index == 0 || str[index - 1] != '1'`).
2. **Don't forget `str[length] = '\0'`** so `printf("%s")` prints cleanly without garbage!
3. **Common Trap:** Generating all $2^n$ strings first and filtering afterwards wastes work — pruning invalid `'11'` branches immediately during recursion is much cleaner and faster.
