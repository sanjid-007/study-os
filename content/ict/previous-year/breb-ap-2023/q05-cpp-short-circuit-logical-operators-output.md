---
id: breb-2023-q5
title: C++ Output Problem — Operator Precedence (<< vs ||) and Short-Circuit Evaluation
track: ict
trackLabel: ICT & Computer
subject: programming-c
subjectLabel: C Programming
topic: Operator Precedence & Short-Circuit Evaluation
itemType: written
category: previous-year
examSlug: breb-ap-2023
examInstitute: BREB
examPost: Assistant Programmer
examYear: 2023
examDate: "2023-02-18"
questionOrder: 5
hasErrata: false
inMistakeVault: true
quickSummary: "1. In C++, the stream insertion operator << has HIGHER precedence than logical OR (||) and logical AND (&&), so 'cout << ++i || ++j && ++k;' parses as '(cout << ++i) || (++j && ++k);'!\n2. First ++i increments i from 1 to 2, and (cout << 2) prints '2' and returns the stream cout (which converts to boolean true!).\n3. Because the left side of || is true, short-circuit evaluation SKIPS '++j && ++k' completely (leaving j = 1, k = 1), so 'cout << i << j << k;' prints '211' — total output: 2211 (whereas parenthesized 'cout << (++i || ++j && ++k)' would print 1211!)."
memoryHook: "In C++, << grabs ++i BEFORE || even looks—so cout prints '2' right away, turns into 'true', and slams the short-circuit gate shut so j and k NEVER get incremented!"
version: 1
tags:
  - cpp
  - c-programming
  - short-circuit
  - operator-precedence
  - output-tracing
  - breb
  - written
---

## Problem Statement

Find the exact output of the following C++ program *(assuming standard `<iostream>` and `using namespace std;` are included)*:

```cpp
#include <iostream>
using namespace std;

int main() {
    int i = 1, j = 1, k = 1;
    cout << ++i || ++j && ++k;
    cout << i << j << k;
    return 0;
}
```

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Two Sneaky Traps at a Ticket Gate:** Imagine three turnstile counters `i`, `j`, and `k` all starting at `1`. A security guard is given a tricky instruction written **without parentheses**:
> *"Announce `++i` on the loudspeaker **OR** check `++j` AND `++k`."*

Two everyday rules decide what happens next:

**Scene 2 -- Trap 1 (Who Grabs First?):** Because "Announce on the loudspeaker" binds much tighter than the word **"OR"**, the guard reads the order as:
> `"(Announce ++i on the loudspeaker)"` **OR** `"(check ++j AND ++k)"`.

So first, counter `i` clicks up from `1` to **`2`**, and the loudspeaker immediately shouts **`2`**! Because the loudspeaker worked cleanly without breaking down, the left side counts as **"Success (True)"**!

**Scene 3 -- Trap 2 (Lazy "OR" Shortcut):** Remember how **"OR"** works in real life: if your mom says *"Bring milk OR wash the dishes"*, and you already brought the milk (True!), you NEVER even walk to the sink to wash the dishes! The guard sees the left side already succeeded, so he **skips** `++j` and `++k` completely—counters `j` and `k` stay untouched at **`1`** and **`1`**!

Finally, the guard reads all three counters (`i`, `j`, `k`): **`2`**, **`1`**, **`1`**. Put next to the **`2`** shouted earlier, the full readout is **`2211`** (digits `2`, `2`, `1`, `1`)!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Loudspeaker grabbing `++i` before `OR` can act | **C++ Operator Precedence** — `<<` (bitshift/stream insertion, higher) binds tighter than `&&`, which binds tighter than `||`. |
| Counter `i` clicking from `1` to `2` BEFORE being announced | **Pre-Increment Operator (`++i`)** — increments `i` first, then yields the new value `2`. |
| Working loudspeaker counting as "Success (True)" | **Stream-to-Bool Conversion** — `cout << ++i` returns `ostream&` (`cout`), which evaluates to `true` when the stream is in a good state. |
| Skipping `++j` and `++k` once the left side of `OR` is True | **Short-Circuit Evaluation** of `||` — right operand is NOT evaluated when left operand is `true`. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Exact C++ Operator Precedence Hierarchy (Relevant Operators)

From highest (binds tightest) to lowest:
1. Prefix `++` (unary)
2. `<<` (stream insertion / left shift)
3. `&&` (logical AND)
4. `||` (logical OR)

### Step-by-Step Compiler Parse & Execution Trace

Line 6: `cout << ++i || ++j && ++k;`

Because `<<` has **higher precedence** than `||` and `&&`, C++ parses Line 6 as:

```cpp
(cout << (++i)) || ((++j) && (++k));
```

| Step | Expression Evaluated | Side Effects on `(i, j, k)` | Value Returned | Output Buffer |
|---|---|---|---|---|
| 0 | Initial state | `(1, 1, 1)` | — | `""` |
| 1 | `++i` | `i` becomes **`2`** $\rightarrow$ `(2, 1, 1)` | `2` | `""` |
| 2 | `cout << 2` | Prints `2` | `cout` (truthy / `true`) | `"2"` |
| 3 | `true \|\| (++j && ++k)` | **Short-circuited!** Neither `++j` nor `++k` runs $\rightarrow$ `(2, 1, 1)` | `true` (discarded) | `"2"` |
| 4 | `cout << i << j << k;` | Prints `2`, `1`, `1` | `cout` | **`"2211"`** |

- **Exact Printed Output:** **`2211`** *(four values printed in sequence: `2`, then `2`, `1`, `1`; if separated by spaces in a trace, `2 2 1 1`)*!

### Crucial Comparison: What If Parentheses WERE Present?

Compare with:
```cpp
cout << (++i || ++j && ++k);
cout << i << j << k;
```
- Here `++i` becomes `2` (non-zero = `true`), `||` still **short-circuits** `++j && ++k` (so `j = 1, k = 1`), and the logical expression `(++i || ...)` returns boolean `true`, which `cout` prints as **`1`**!
- Then `cout << i << j << k;` prints `211` $\implies$ total output would be **`1211`** (Notice the `1` vs `2` in the very first digit!).

### Why This Works & Why Not

- **Why `j` and `k` stay `1` even though `&&` has higher precedence than `||`:** Even though `++j && ++k` groups together on the right side of `||`, the `||` operator ALWAYS evaluates its **left operand first** (`left-to-right` guaranteed evaluation order). Since the left side is `true`, the entire right side `(++j && ++k)` is skipped completely!
- **Why `#include <iostream>` is needed in real C++:** `cout` belongs to `<iostream>` (`std::cout`), NOT `<stdio.h>` (which is the C header for `printf`). Always mention `<iostream>` if you rewrite the code from scratch!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Explicitly rewrite the parsed expression using parentheses based on C++ precedence: `(cout << (++i)) || ((++j) && (++k));`.
2. Trace every variable (`i: 1 -> 2`, `j: 1`, `k: 1`) and explicitly name **Short-Circuit Evaluation** for why `++j` and `++k` never execute.
3. Box the exact output: **`2211`** (and add a 1-line note showing that with explicit parentheses `cout << (++i || ++j && ++k);`, the first printed value would be `1`, yielding `1211`).

### High-Yield Exam Traps
1. **Thinking `j` and `k` Increment to `2` (`222`):** Forgetting short-circuit evaluation of `||` makes students wrongly increment `j` and `k`! Remember: `true || ANYTHING` NEVER evaluates `ANYTHING`!
2. **Thinking `cout << ++i || ...` Prints `1` (`1211`) Without Parentheses:** Because `<<` has HIGHER precedence than `||`, `cout << ++i` prints **`2`** (the incremented value of `i`), NOT boolean `1`!
3. **Thinking `&&` Executes Before the Left Side of `||`:** Precedence controls *grouping* (`A || (B && C)`), NOT evaluation order! In C/C++, `||` ALWAYS evaluates `A` first before ever touching `(B && C)`.
