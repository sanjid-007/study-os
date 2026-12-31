---
id: pubali-sqa-2023-q6
title: White-Box Flowchart, Condition Count, and Execution Paths for fibo(x, y)
track: ict
trackLabel: ICT & Computer
subject: software-engineering
subjectLabel: Software Engineering
topic: White-Box Testing, Control Flow & Cyclomatic Complexity
category: previous-year
itemType: written
difficulty: medium
examSlug: pubali-bank-sqa-2023
examInstitute: Pubali Bank PLC
examPost: Software Quality Assurance
examYear: 2023
examDate: "2023-03-18"
examAuthority: Pubali Bank
questionOrder: 6
version: 1
hasErrata: false
inMistakeVault: true
quickSummary: |-
  The function fibo(x, y) has 2 independent sequential if-decisions containing 3 atomic Boolean conditions (x > 0, y < 20, and x == 10).
  Its Cyclomatic Complexity is V(G) = 2 + 1 = 3 basis paths (or 4 if splitting &&), and there are 4 distinct True/False execution paths through the two ifs — crucially, x=10 & y=25 takes False on if-1 (A stays 0) and True on if-2 (returning A = 0)!
memoryHook: "Two independent sequential ifs give 2 x 2 = 4 execution paths (TT, TF, FT, FF) and 3 linearly independent basis paths — never forget the FT path (x=10, y>=20)!"
tags:
  - white-box-testing
  - flowchart
  - cyclomatic-complexity
  - path-coverage
  - sqa
---

## Problem Statement

Answer the following questions based on the code below:

```c
int fibo(int x, int y) {
    int A = 0;
    if (x > 0 && y < 20) {
        A = 1;
    }
    if (x == 10) {
        return A;
    }
    return 0;
}
```

**(i)** Draw the flowchart based on the above code.  
**(ii)** How many conditions/decisions are in this code?  
**(iii)** Find all possible execution paths through the code.

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine Rahim walks down a game-show corridor with a scorecard initially stamped **`0`**, passing through **two separate checkpoints** one after the other:

- **Checkpoint 1:** *"Is your ticket number positive AND your bag weight under 20 kg?"*
  - If **YES**, the guard upgrades Rahim's scorecard from `0` to **`1`**.
  - If **NO**, the scorecard stays **`0`**. Either way, Rahim keeps walking straight ahead to Checkpoint 2!
- **Checkpoint 2:** *"Is your ticket number equal to 10?"*
  - If **YES**, Rahim exits right away holding **whatever number is currently on his scorecard** (`1` if he passed Checkpoint 1, or `0` if he failed Checkpoint 1!).
  - If **NO**, Rahim walks to the final door and receives `0`.

Notice carefully: because Checkpoint 2 sits **outside** Checkpoint 1 (NOT nested inside it!), Rahim can reach Checkpoint 2 in **4 different Yes/No combinations**: `(Yes, Yes)`, `(Yes, No)`, `(No, Yes)`, and `(No, No)`!

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
| --- | --- |
| Map of checkpoints and hallways | **Control Flow Graph (CFG) / Flowchart** |
| Two separate checkpoints (`if` statements) | **2 Decision Nodes** (`D1: x > 0 && y < 20`, `D2: x == 10`) |
| Three individual Yes/No checks inside the rules | **3 Atomic Boolean Conditions** (`x > 0`, `y < 20`, `x == 10`) |
| The 4 Yes/No routes through both checkpoints | **4 Complete Execution Paths** (TT, TF, FT, FF) |
| Minimum basis routes needed for full branch coverage | **Cyclomatic Complexity** $V(G) = P + 1$ |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### (i) Flowchart of `fibo(x, y)`
```text
                   ( Start: fibo(x, y) )
                             |
                             v
                       [ int A = 0 ]
                             |
                             v
                 /< x > 0 && y < 20 ? >\
              Yes /                   \ No
                 v                     |
            [ A = 1 ]                  |
                 \                     |
                  +--------> o <-------+
                             |
                             v
                    /< x == 10 ? >\
                Yes /              \ No
                   v                v
            [ return A ]      [ return 0 ]
                   \                /
                    +---> ( End ) <-+
```

### (ii) Number of Decisions & Atomic Conditions
Explain **both** standard SQA counts so any grading rubric gives full marks:
- **2 Decision (Branch) Statements:**
  1. `if (x > 0 && y < 20)` *(compound decision)*
  2. `if (x == 10)` *(simple decision)*
- **3 Atomic Boolean Conditions:**
  1. `x > 0`
  2. `y < 20`
  3. `x == 10`
- **Cyclomatic Complexity:**
  - Treating each `if` as 1 predicate node: $V(G) = 2 + 1 = \mathbf{3}$ linearly independent basis paths.
  - Treating each atomic condition (`&&` short-circuit split) as a predicate: $V(G) = 3 + 1 = \mathbf{4}$.

### (iii) All 4 Possible Execution Paths (With Concrete Test Inputs!)

| Path # | Decision 1 (`x > 0 && y < 20`) | Decision 2 (`x == 10`) | Sample Input `(x, y)` | `A` Value | Return Value |
| :---: | :---: | :---: | :---: | :---: | :---: |
| **Path 1 (T -> T)** | **True** (`A = 1`) | **True** (`return A`) | `(10, 5)` | `1` | **`1`** |
| **Path 2 (T -> F)** | **True** (`A = 1`) | **False** (`return 0`) | `(5, 5)` | `1` | **`0`** |
| **Path 3 (F -> T)** | **False** (`A = 0`) | **True** (`return A`) | **`(10, 25)`** | `0` | **`0`** |
| **Path 4 (F -> F)** | **False** (`A = 0`) | **False** (`return 0`) | `(-3, 25)` | `0` | **`0`** |

*(To achieve 100% Decision/Branch coverage, you need as few as **2 test cases**: `(10, 5)` covering T-T and `(-3, 25)` covering F-F. To achieve 100% Path coverage across both sequential `if`s, you test all **4 paths** above!)*

### Why This Works & Why Not
- **Why saying "only 2 paths exist" is WRONG:** Even though the *return value* only has 2 possible numbers (`1` or `0`), the **control flow** has **4 distinct execution paths**! Specifically, `(10, 25)` skips `A = 1` yet STILL enters `if (x == 10)` and executes `return A` (returning `0`) — a completely distinct path from `return 0` at the bottom!

## 4. Written Exam Blueprint & Common Traps

1. **Draw the clean sequential diamond flowchart** (make sure the `if (x == 10)` diamond sits *after* both branches of the first `if` merge back together!).
2. **State both counts cleanly:** **2 `if` decisions** containing **3 atomic conditions**.
3. **List all 4 execution paths (TT, TF, FT, FF)** with concrete `(x, y)` test inputs — highlighting the tricky **FT path `(10, 25)`**!
