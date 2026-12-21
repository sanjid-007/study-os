---
id: btcl-2024-q2
title: Flowchart to Print Numbers From 1 to 10
track: ict
trackLabel: ICT & Computer
subject: programming-c
subjectLabel: C Programming
topic: Flowcharts & Loops
itemType: written
category: previous-year
examSlug: btcl-jam-tech-2024
examInstitute: BTCL
examPost: Junior Assistant Manager (Technical)
examYear: 2024
examDate: "2024-04-05"
examAuthority: BUET
questionOrder: 2
hasErrata: false
inMistakeVault: false
quickSummary: "Initialize counter i = 1, test condition i <= 10 inside a diamond, print i, increment i = i + 1, and loop back until i reaches 11.\nUse exact standard shapes: Oval (Start/End), Rectangle (Process: i = 1, i = i + 1), Diamond (Decision: i <= 10?), Parallelogram (Output: Print i)."
memoryHook: "Start at 1, check the gate (i <= 10?), print the ticket, step up by 1, and exit the moment the counter hits 11."
version: 1
tags:
  - flowchart
  - loops
  - c-programming
  - btcl
  - buet
  - written
---

## Problem Statement

Draw a flowchart to display the numbers from `1` to `10`.

## Real-Life Story Analogy

Imagine a token caller at a busy bank counter whose job is to announce token numbers `1` through `10`:
1. She sets the clicker to `1` (**Initialization**).
2. Before speaking into the mic, she glances at the clicker: *"Is the number still `10` or less?"* (**Decision Gate**).
3. If **Yes**, she calls out the number on the loudspeaker (**Output**), clicks the counter forward by `+1` (**Increment**), and walks right back to check the clicker again (**Loop**).
4. The moment the clicker flips to `11`, the answer to *"Is it `<= 10`?"* becomes **No**, so she puts the mic down and stops (**End**).

Every counting loop in programming follows those exact four steps: **Initialize -> Check -> Act -> Update**.

## Standard Flowchart Symbols

| Symbol Shape | Name | Role in This Flowchart |
|---|---|---|
| Oval / Stadium | **Terminal** | `Start` and `End` |
| Rectangle | **Process** | Initialization (`i = 1`) and Increment (`i = i + 1`) |
| Diamond | **Decision** | Loop condition test (`Is i <= 10?`) with `Yes` / `No` branches |
| Parallelogram | **Input / Output** | Display current number (`Print i`) |
| Arrow | **Flowline** | Direction of control flow (including the backward loop arrow) |

## Complete Flowchart Diagram

```text
          +-----------+
          |   START   |        (Oval: Terminal)
          +-----+-----+
                |
                v
          +-----------+
          |   i = 1   |        (Rectangle: Initialization)
          +-----+-----+
                |
        +------>+
        |       v
        |     /   \
        |   /  Is   \   No
        |  < i <= 10 >-------+
        |   \   ?   /        |
        |     \   /          |
        |       | Yes        v
        |       v      +-----------+
        |  +---------+ |    END    |  (Oval: Terminal)
        |  | Print i | +-----------+
        |  +----+----+   (Parallelogram: Output)
        |       |
        |       v
        |  +-----------+
        |  | i = i + 1 |       (Rectangle: Update)
        |  +----+------+
        |       |
        +-------+
```

## Step-by-Step Trace (Dry Run)

| Iteration | Value of `i` at Check | `i <= 10`? | Printed Output | Updated `i` |
|---|---|---|---|---|
| 1 | `1` | Yes | `1` | `2` |
| 2 | `2` | Yes | `2` | `3` |
| ... | ... | Yes | ... | ... |
| 10 | `10` | Yes | `10` | `11` |
| 11 | `11` | **No** | *(Loop stops)* | -- |

**Final Printed Sequence:** `1 2 3 4 5 6 7 8 9 10` (10 numbers printed; condition evaluated 11 times).

## Equivalent C Loop (Bonus Check)

```c
#include <stdio.h>

int main(void) {
    int i = 1;
    while (i <= 10) {
        printf("%d\n", i);
        i = i + 1;
    }
    return 0;
}
```

## Written Exam Angle

- Always label BOTH exit branches of the diamond (`Yes` / `No` or `True` / `False`) -- unlabeled decision arrows lose marks in BUET written grading.
- Ensure the loop-back arrow points **above** the decision diamond (between `i = 1` and `Is i <= 10?`), never back above `i = 1` (which would cause an infinite loop resetting `i` to `1` forever!).
- **Generalization:** If an exam asks to print `1` to `100` (or `1` to `N`), keep the identical flowchart and simply change the diamond condition to `Is i <= 100?` (or read `N` in a parallelogram right after `START` and test `i <= N`).

## Exam-Ready MCQ Traps

1. **Off-by-One Condition Trap:** Writing `i < 10` stops at `9` instead of `10`; for inclusive `1` to `10`, you must use `i <= 10`.
2. **Wrong Order of Print & Increment:** Placing `i = i + 1` *before* `Print i` prints `2` through `11` instead of `1` through `10`.
3. **Final Counter Value Trap:** After the loop finishes cleanly, the value remaining inside variable `i` is `11`, not `10`.
