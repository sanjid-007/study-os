---
id: bnmpc-2024-q2
title: C Program to Find LCM of Two Numbers Using goto Statement
track: ict
trackLabel: ICT & Computer
subject: programming-c
subjectLabel: C Programming
topic: Control Flow & Number Theory
itemType: written
category: previous-year
examSlug: bnmpc-lecturer-ict-2024
examInstitute: BNMPC
examPost: Lecturer (ICT)
examYear: 2024
questionOrder: 2
hasErrata: false
inMistakeVault: false
quickSummary: "1. Guard against non-positive inputs (a <= 0 || b <= 0), then set step = max(a, b) and lcm = step.\n2. At label check_lcm:, test if (lcm % a == 0 && lcm % b == 0); if true, print lcm and exit, otherwise add lcm += step and jump back via goto check_lcm.\n3. Stepping by max(a, b) instead of +1 cuts wasted checks dramatically (e.g., for a=4, b=6: checks 6 -> 12 and stops in 2 steps)."
memoryHook: "Watch only the slower shuttle ferry (max): start at 6 minutes and leap by 6s back to the same pier checkpoint sign until the 4-minute ferry docks at the exact same minute (12)!"
version: 2
tags:
  - c-programming
  - lcm
  - goto
  - control-flow
  - bnmpc
  - written
---

## Problem Statement

Write a C program to find the **LCM (Least Common Multiple)** of two positive integers using the **`goto`** statement.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: Two Shuttle Ferries Leaving the Same Jetty.**
Imagine standing at a river jetty at sharp noon watching two shuttle ferries depart together. The smaller, faster ferry completes its round trip and returns to the jetty every **4 minutes**. The larger, slower ferry returns to the exact same jetty every **6 minutes**. The dockmaster wants to know the **very first minute after noon** when both ferries will touch the jetty side by side at the exact same instant.

**Scene 2: Why Checking Every Single Minute Wastes Effort.**
A rookie assistant starts checking every tick of his stopwatch: *"Minute 1? No. Minute 2? No. Minute 3? No..."* The seasoned dockmaster laughs and puts a chalk mark on the pier wall reading **`CHECKPOINT`**. He tells the assistant: *"Both ferries can NEVER meet unless the slower 6-minute ferry is actually at the dock! So don't waste time on minutes 1 through 5 — start straight at Minute 6, and whenever the faster ferry isn't here yet, skip directly forward by another 6 minutes and jump back to the `CHECKPOINT` rule!"*

**Scene 3: Two Quick Checks and a Match!**
At **Minute 6**, the slower ferry pulls in right on schedule — is the 4-minute ferry also here? No, 6 cannot be split evenly into 4-minute trips (there are 2 minutes left over). So the assistant adds another 6 minutes (moving the clock to **Minute 12**) and jumps straight back to the **`CHECKPOINT`** sign. At **Minute 12**, both ferries blow their horns side by side: three 4-minute trips equal 12, and two 6-minute trips equal 12! Answer found in just **2 hops**.

**Scene 4: Guarding Against a Broken Schedule.**
Before starting his stopwatch, the dockmaster always checks one safety rule: *"What if someone writes `0` minutes or a negative number on the timetable?"* A broken ferry that never moves cannot have a valid meeting time — checking that first stops the assistant from jumping back to the checkpoint forever.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Very first minute both ferries dock together (`12`) | **LCM (Least Common Multiple)** — smallest positive integer evenly divisible by both `a` and `b` |
| Starting at the slower ferry's cycle (`6`) | **`step = (a > b) ? a : b; lcm = step;`** — the LCM can never be smaller than $\max(a, b)$ |
| Checking whether a trip divides cleanly with zero leftovers | **Modulo Divisibility Check (`lcm % a == 0 && lcm % b == 0`)** — remainder `0` confirms exact divisibility |
| Chalk sign `CHECKPOINT` on the pier wall | **C Label (`check_lcm:`)** — named jump target marked with a trailing colon (`:`) inside the same function |
| Skipping ahead by 6 minutes and jumping back to the sign | **`lcm += step; goto check_lcm;`** — unconditional jump statement forming a loop without `for`/`while` |
| Rejecting `0` or negative ferry schedules up front | **Input Guard (`if (a <= 0 || b <= 0)`)** — prevents division-by-zero (`% 0`) runtime crash and infinite loops |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Complete Verified C Program (Using `goto`)

```c
#include <stdio.h>

int main(void) {
    int a, b, step, lcm;

    printf("Enter two positive integers: ");
    if (scanf("%d %d", &a, &b) != 2 || a <= 0 || b <= 0) {
        printf("Please enter two positive integers greater than 0.\n");
        return 1;
    }

    step = (a > b) ? a : b;   /* Start at max(a, b) */
    lcm = step;

check_lcm:
    if (lcm % a == 0 && lcm % b == 0) {
        printf("LCM of %d and %d is %d\n", a, b, lcm);
        return 0;
    }

    lcm += step;              /* Jump straight to the next multiple of max(a, b) */
    goto check_lcm;
}
```

### Concrete Dry-Run Trace (`a = 4, b = 6`)

Before entering the label:
- Guard check: `4 <= 0 || 6 <= 0` is **False** (valid positive integers).
- `step = (4 > 6) ? 4 : 6` $\rightarrow$ `step = 6`.
- `lcm = 6`.

| Pass # | Label Entered | Current `lcm` | `lcm % 4 == 0`? | `lcm % 6 == 0`? | Condition True? | Next Action |
|---|---|---|---|---|---|---|
| **1** | `check_lcm:` | `6` | `6 % 4 = 2` (False) | *(short-circuited)* | **False** | `lcm = 6 + 6 = 12`; `goto check_lcm;` |
| **2** | `check_lcm:` | `12` | `12 % 4 = 0` (True) | `12 % 6 = 0` (True) | **True** | Prints `LCM of 4 and 6 is 12`; `return 0;` |

*(Quick second check on `a = 12, b = 18`: `step = 18` -> Pass 1 checks `18` (`18 % 12 = 6`, False) -> `lcm = 36` -> Pass 2 checks `36` (`36 % 12 = 0` and `36 % 18 = 0`, True) -> Prints `36` in only 2 passes!)*

### Control-Flow Diagram of the `goto` Loop

```text
  Read a, b --> [ a <= 0 || b <= 0 ? ] --(Yes)--> Print error & return 1
                         | (No)
                         v
                step = max(a, b); lcm = step;
                         |
                         v
              +--> check_lcm:
              |          |
              |   [ lcm % a == 0 && lcm % b == 0 ? ] --(Yes)--> Print lcm & return 0
              |          | (No)
              |          v
              +---- lcm += step; goto check_lcm;
```

### Alternative Mathematical Formula (Fastest Production Approach)

When `goto` is **not** explicitly mandated by an exam question, the $O(\log(\min(a, b)))$ standard method computes $\text{GCD}(a, b)$ via Euclid's algorithm and uses:

$$\text{LCM}(a, b) = \frac{a}{\text{GCD}(a, b)} \times b$$

*(Notice: dividing **before** multiplying prevents intermediate 32-bit `int` overflow!)*

### Why This Works & Why Not

- **Why Stepping by `lcm += step` Always Finds the Exact Least Common Multiple:** Every common multiple of $a$ and $b$ MUST be a positive multiple of $\max(a, b)$ (`step, 2*step, 3*step, ...`). Because we test multiples of `step` in strictly ascending order, the very first multiple also divisible by $\min(a, b)$ is mathematically guaranteed to be the **least** common multiple — and it finishes up to `max(a, b)` times faster than incrementing by `lcm++`!
- **Why It Always Terminates for Positive Integers:** At worst, when `a` and `b` are coprime (e.g., `a = 5, b = 7`), the loop reaches $a \times b = 35$, which is divisible by both `a` and `b`, and exits cleanly after $\min(a, b)$ passes.
- **Why Not Use `goto` for General Looping in Real Software:** Although `goto` is valid C and explicitly requested here, unstructured backward/cross jumps quickly create unreadable "spaghetti code." In production C, structured `while` / `for` loops (or Euclid's GCD formula) are preferred, and `goto` is mainly reserved for clean single-point error cleanup.

## 4. Written Exam Blueprint & Common Traps

### Exam-Sheet Checklist (For Full Marks)
1. **Include `<stdio.h>` and clean `int main(void)`** with input validation (`a <= 0 || b <= 0`).
2. **Initialize `step = (a > b) ? a : b; lcm = step;`** so the examiner sees optimal stepping (`lcm += step`) instead of slow `lcm++`.
3. **Write the label with a colon (`check_lcm:`) and matching jump (`goto check_lcm;`)** — double-check the semicolon after `goto check_lcm;` and the colon after `check_lcm:`.
4. **Add a 2-row dry-run box** (`a = 4, b = 6 -> 6 -> 12`) underneath the program to prove correctness at a glance.

### High-Yield Exam Traps
1. **Missing Colon on Label Syntax:** Writing `check_lcm;` instead of `check_lcm:` is a compiler error — labels end with a **colon (`:`)**, whereas `goto check_lcm;` ends with a **semicolon (`;`)**.
2. **Zero-Input Crash (`SIGFPE`):** Skipping the `a <= 0 || b <= 0` check lets `lcm % 0` execute, causing undefined behavior / division-by-zero crash.
3. **Cross-Function `goto` Trap (MCQ Favorite):** In C, `goto` can **ONLY** jump to a label inside the **exact same function** — it can never jump from one function into another.
