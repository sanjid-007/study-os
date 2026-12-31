---
id: baera-2023-q1
title: Output Analysis of C Program Using fork() and wait() in a Loop
track: ict
trackLabel: ICT & Computer
subject: operating-systems
subjectLabel: Operating Systems
topic: Unix Process Creation (fork & wait)
category: previous-year
itemType: written
difficulty: medium
examSlug: baera-ae-cse-2023
examInstitute: BAERA
examPost: Assistant Engineer (CSE)
examYear: 2023
examAuthority: BUET
questionOrder: 1
version: 1
hasErrata: false
inMistakeVault: true
quickSummary: |-
  Because every child immediately calls exit(0) after printf("%d\n", i), ONLY the single parent executes the 4-iteration loop — spawning exactly 4 children that print 0, 1, 2, and 3 once each.
  CRITICAL OS insight: Because all 4 children run concurrently before the parent waits, the output is a permutation of {0, 1, 2, 3} in OS-scheduled (non-deterministic) order — typically 0, 1, 2, 3, though orders like 0, 2, 1, 3 are also valid!
memoryHook: "Parent hires 4 workers and sends each straight home after shouting their badge number (exit(0)) -> 4 numbers (0, 1, 2, 3), NOT 15 — and they can shout in any race order!"
tags:
  - fork
  - wait
  - operating-systems
  - c-programming
  - concurrency
---

## Problem Statement

What is the output of the following C program? Explain carefully.

```c
#include <stdio.h>
#include <stdlib.h>
#include <sys/types.h>
#include <sys/wait.h>
#include <unistd.h>

int main(int argc, char *argv[]) {
    int i;
    for (i = 0; i < 4; i++) {
        int pid = fork();
        if (pid == 0) {
            printf("%d\n", i);
            exit(0);
        }
    }
    for (i = 0; i < 4; i++) {
        wait(NULL);
    }
    return 0;
}
```

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine Rahim is a project manager standing in an office hallway. Four times in a row (for badge numbers `0`, `1`, `2`, and `3`), Rahim snaps his fingers and creates an **instant clone helper** carrying that exact badge number.

Here is the super important rule for every clone helper:
- The moment a clone wakes up, it shouts its own badge number (`0`, `1`, `2`, or `3`) **and immediately goes home**! It NEVER creates clones of its own!
- Only the **original Rahim** stays in the hallway to finish creating all 4 helpers (`0`, `1`, `2`, `3`).
- After creating all 4 helpers, Rahim stands by the door and waits until **all 4 helpers have checked out** before locking up the office.

How many numbers get shouted? **Exactly 4** (`0`, `1`, `2`, `3`)! And here's the sneaky twist: because all 4 helpers are running down the hall **at the exact same time** while Rahim is still looping, helper `2` might reach the microphone a split-second before helper `1`! So you ALWAYS see the four numbers `0, 1, 2, 3` — usually in order, **but possibly in any shuffled order** depending on who reaches the microphone first!

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
| --- | --- |
| Snapping fingers to create an identical clone helper | **`fork()` System Call** (returns `0` to Child, Child's PID to Parent) |
| Helper checking "Am I the clone?" | **`if (pid == 0)`** |
| Clone shouting its badge number and immediately going home | **`printf("%d\n", i); exit(0);`** (stops child from looping!) |
| Original manager waiting until all 4 helpers check out | **`for (i = 0; i < 4; i++) wait(NULL);`** (reaps all 4 zombies) |
| Helpers racing to the microphone simultaneously | **Concurrent OS Process Scheduling** (non-deterministic output order) |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Process Tree & Step-by-Step Trace
```text
                  [ Parent Process ]
                 /    |        |    \
               i=0   i=1      i=2   i=3
               /      |        |      \
         [Child 0] [Child 1] [Child 2] [Child 3]
         prints 0  prints 1  prints 2  prints 3
         exit(0)   exit(0)   exit(0)   exit(0)
```

1. **`i = 0`:** Parent calls `fork()`. Child 0 receives `pid == 0`, prints `0`, and terminates immediately via `exit(0)`. Parent receives `pid > 0` and continues the loop.
2. **`i = 1`:** Parent forks Child 1 -> Child 1 prints `1` and calls `exit(0)`.
3. **`i = 2`:** Parent forks Child 2 -> Child 2 prints `2` and calls `exit(0)`.
4. **`i = 3`:** Parent forks Child 3 -> Child 3 prints `3` and calls `exit(0)`.
5. **Second Loop (`wait(NULL)` 4 times):** Parent blocks until all 4 child processes finish and are reaped (preventing zombie processes), then returns `0`.

### Exact Output
One typical output is:
```text
0
1
2
3
```
**Crucial OS Note:** Because the parent spawns all 4 children *before* calling `wait(NULL)`, all 4 children run **concurrently**. Therefore, the OS scheduler may print **any permutation of `{0, 1, 2, 3}`** (each on its own line, e.g., `0, 2, 1, 3`).

### Why This Works & Why Not
- **Why it spawns 4 children (NOT $2^4 - 1 = 15$):** Without `exit(0)`, every child would ALSO continue the `for` loop and fork grandchildren, creating $2^4 = 16$ total processes! The `exit(0)` inside `if (pid == 0)` cuts off every child after 1 `printf`.
- **How to guarantee strict `0, 1, 2, 3` order:** Put `wait(NULL);` inside an `else` branch right inside the first loop so the parent waits for Child `i` to finish before forking Child `i + 1`!

## 4. Written Exam Blueprint & Common Traps

1. **Show the clean output (`0`, `1`, `2`, `3` on separate lines)** AND add the 1-line BUET gold note: *"Any permutation of 0, 1, 2, 3 is possible because the 4 children execute concurrently before the parent calls `wait(NULL)`."*
2. **Draw the 1-parent-4-children star process tree.**
3. **Classic Trap:** Answering $2^4 = 16$ processes — always check for `exit(0)` or `break` inside `if (pid == 0)`!
