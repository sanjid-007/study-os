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
quickSummary: "1. Use exact standard shapes: Oval (Start/End), Rectangle (Process: i = 1 and i = i + 1), Diamond (Decision: i <= 10? with Yes/No labels), and Parallelogram (Output: Print i).\n2. Flow order: Start -> i = 1 -> check (i <= 10?) -> if Yes, Print i -> i = i + 1 -> loop back ABOVE the diamond; if No (when i reaches 11), jump to End.\n3. Prints 10 numbers (1..10), evaluates the condition 11 times, and leaves final counter i = 11 upon exit."
memoryHook: "Follow Rina at the bank token counter: dial the clicker to 1, stop at the diamond gate (<= 10?), speak into the mic, click forward by 1, loop right back to the gate, and put the mic down the instant the clicker hits 11!"
version: 2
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

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: Opening the Token Desk.** Imagine a bank clerk named Rina whose morning job is to call out customer token numbers `1` through `10` over a loudspeaker. To ensure any substitute clerk can run the exact same routine without a single slip, the branch manager hangs a shape-coded poster on the wall. At the very top sits a smooth oval card saying "Begin Shift," followed straight below by a rectangular action card telling Rina: *"Set your hand clicker to `1`."*

**Scene 2: The Gatekeeper Diamond and Repeating Rhythm.** Before ever pressing the microphone button, Rina steps up to a diamond-shaped checkpoint question: *"Is the hand clicker showing `10` or less?"* Whenever the answer is **Yes**, she follows the Yes lane straight to a slanted announcement card (*"Speak the current number over the loudspeaker"*), then steps down to a rectangular card (*"Click the counter forward by `+1`"*). From there, a bold return arrow leads her **right back to the diamond checkpoint** to check the clicker again!

**Scene 3: Two Classic Trainee Mistakes.** One day, a new trainee accidentally drew the return arrow all the way back **above** the *"Set clicker to 1"* card -- and ended up resetting the counter to `1` over and over, yelling *"Token 1!"* forever! Another trainee swapped the two cards and clicked `+1` *before* speaking into the microphone -- accidentally announcing tokens `2` through `11` instead of `1` through `10`!

**Scene 4: Stopping Cleanly on Eleven.** Following the real poster carefully, Rina calls out `1, 2, 3, ..., 10`. Right after announcing `10`, she clicks her counter forward one last time to `11`, walks back to the diamond gate, and checks *"Is `11` less than or equal to `10`?"* This time the answer is **No**! She follows the **No** exit lane straight to the bottom oval card ("End Shift") and turns off the microphone.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Shape-coded step-by-step wall poster | **Flowchart** (visual diagram of algorithm control flow using ANSI/ISO standard shapes) |
| Smooth top/bottom oval cards ("Begin Shift" / "End Shift") | **Terminal Symbol (Oval / Stadium)** marking `START` and `END` |
| Rectangular card: *"Set hand clicker to 1"* | **Process Symbol (Rectangle) -- Loop Initialization (`i = 1`)** |
| Diamond checkpoint: *"Is clicker <= 10?"* | **Decision Symbol (Diamond) -- Loop Condition (`i <= 10?`)** with `Yes`/`No` branches |
| Slanted announcement card: *"Speak the number"* | **Input/Output Symbol (Parallelogram) -- Output (`Print i`)** |
| Rectangular card: *"Click counter forward by +1"* | **Process Symbol (Rectangle) -- Loop Update (`i = i + 1`)** |
| Return arrow pointing just above the diamond | **Loop Back-Edge** creating an entry-controlled (`while`) loop |
| Trainee resetting clicker to `1` every turn | **Infinite Loop Bug** caused by pointing the back-edge above initialization |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Standard Flowchart Symbols Reference

| Symbol Shape | Formal Name | Role in Printing `1` to `10` |
|---|---|---|
| Oval / Stadium | **Terminal** | Entry (`START`) and exit (`END`) points |
| Rectangle | **Process** | Assignment / arithmetic operations (`i = 1`, `i = i + 1`) |
| Diamond | **Decision** | Boolean test (`Is i <= 10?`) with labeled `Yes` (True) and `No` (False) exits |
| Parallelogram | **Input / Output** | Display statement (`Print i`) |
| Arrow | **Flowline** | Shows exact sequential and cyclic direction of execution |

### Complete ASCII Flowchart Diagram

```text
            +-----------+
            |   START   |          (Oval: Terminal)
            +-----+-----+
                  |
                  v
            +-----------+
            |   i = 1   |          (Rectangle: Initialization)
            +-----+-----+
                  |
        +-------->+                <-- Loop back-edge joins HERE (below i = 1!)
        |         v
        |       /   \
        |     /  Is   \    No
        |    < i <= 10 >---------+
        |     \   ?   /          |
        |       \   /            |
        |         | Yes          v
        |         v        +-----------+
        |   +-----------+  |    END    |  (Oval: Terminal)
        |   |  Print i  |  +-----------+
        |   +-----+-----+    (Parallelogram: Output)
        |         |
        |         v
        |   +-----------+
        |   | i = i + 1 |          (Rectangle: Update / Increment)
        |   +-----+-----+
        |         |
        +---------+
```

### Step-by-Step Dry-Run Trace Table

| Iteration | Value of `i` at Diamond | Condition `i <= 10`? | Printed Output | Updated `i` (`i = i + 1`) |
|---|---|---|---|---|
| **1** | `1` | **Yes** (True) | `1` | `2` |
| **2** | `2` | **Yes** (True) | `2` | `3` |
| **3** | `3` | **Yes** (True) | `3` | `4` |
| ... | ... | **Yes** (True) | ... | ... |
| **9** | `9` | **Yes** (True) | `9` | `10` |
| **10** | `10` | **Yes** (True) | `10` | `11` |
| **11** | `11` | **No** (False) | *(Loop exits to `END`)* | *(Remains `11`)* |

- **Output Produced:** `1 2 3 4 5 6 7 8 9 10` (exact count = `10` outputs).
- **Condition Evaluations:** `11` times (`10` True + `1` final False check).
- **Final Value of `i` After Loop:** `11`.

### Equivalent Runnable C Program (Verification)

```c
#include <stdio.h>

int main(void) {
    int i = 1;               /* Initialization */

    while (i <= 10) {        /* Entry-controlled decision */
        printf("%d\n", i);   /* Output */
        i = i + 1;           /* Update */
    }

    return 0;
}
```

### Generalization to `1..N`
To print from `1` to any user-supplied limit `N`, add one **Parallelogram (`Read N`)** right after `START` and change the diamond condition from `Is i <= 10?` to `Is i <= N?`.

### Why This Works & Why Not

- **Why entry-controlled (`while`) layout is preferred over post-test (`do-while`) for general counting flowcharts:** Checking `i <= 10` *before* printing cleanly scales to `1..N` even when `N = 0` (printing zero numbers safely). A post-test loop always executes `Print i` at least once before checking!
- **Why the loop arrow MUST enter between `i = 1` and the diamond:** Entering above `i = 1` resets `i` back to `1` on every cycle, causing an **infinite loop** (`1, 1, 1, ...`).
- **Why `Print i` MUST precede `i = i + 1`:** Swapping them prints `2, 3, ..., 11` because `i` gets incremented before its starting value `1` is ever displayed.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Checklist
1. Use distinct, recognizable **ANSI/ISO flowchart shapes** -- Oval for `START`/`END`, Rectangle for `i = 1` and `i = i + 1`, Diamond for `Is i <= 10?`, and Parallelogram for `Print i`.
2. Explicitly label **both exits** of the diamond (`Yes` and `No`, or `True` and `False`) and put clear arrowheads on every connecting line.
3. Attach the backward loop arrow cleanly **below `i = 1` and above the diamond**.
4. Add a tiny 3-line summary (`Output: 1..10`, `Checks: 11`, `Final i = 11`) beside the diagram for instant clarity.

### High-Yield Traps to Avoid
1. **Using `<` Instead of `<=`:** Writing `i < 10` stops at `9` (off-by-one error). Inclusive `1` to `10` strictly requires `i <= 10` (or `i < 11`).
2. **Wrong Shape for `Print i`:** Putting `Print i` inside a plain rectangle instead of a **parallelogram** costs easy formatting marks in technical exams.
3. **Final Counter Value MCQ Trap:** After `for (i = 1; i <= 10; i++)` or the matching flowchart terminates, `i` equals **`11`**, NOT `10`!
