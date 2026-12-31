---
id: titas-2024-q6
title: Validating Balanced Parentheses Using a Stack (C Program & Dry-Run Trace)
track: ict
trackLabel: ICT & Computer
subject: data-structures
subjectLabel: Data Structures
topic: Stack Applications (Balanced Parentheses)
itemType: written
category: previous-year
examSlug: titas-gas-ae-cse-2024
examInstitute: Titas Gas
examPost: Assistant Engineer (CSE)
examYear: 2024
examDate: "2024-05-24"
examAuthority: BUET
questionOrder: 8
hasErrata: false
inMistakeVault: false
quickSummary: "1. Use a LIFO Stack to scan the string left-to-right: PUSH every opening bracket ('(', '{', '['); when a closing bracket (')', '}', ']') appears, check that the stack is non-empty AND its TOP matches the exact opening pair, then POP.\n2. After scanning all characters, print 'Matched' if and only if NO mismatch occurred AND the stack is completely EMPTY at the end; otherwise print 'Unmatched'.\n3. Runs in optimal O(n) time and O(n) auxiliary space -- handling crossing traps like '([)]' that a simple counter completely fails on!"
memoryHook: "Nesting gift boxes of 3 shapes (Round, Curly, Square): every time you open a box, stack its lid on TOP of your pile -- you MUST close the MOST RECENTLY opened lid first, and at the end zero lids can be left over!"
version: 1
tags:
  - balanced-parentheses
  - stack
  - lifo
  - c-programming
  - data-structures
  - titas-gas
  - buet
  - written
---

## Problem Statement

Write a **C program** (and explain the algorithm) to check whether the parentheses/brackets (`()`, `{}`, `[]`) in an input expression are properly balanced. Print **`Matched`** if valid, and **`Unmatched`** otherwise.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: Nesting Three Shapes of Russian Gift Boxes.**
Imagine you are packing three kinds of gift boxes inside one another: **Round `()`**, **Curly `{}`**, and **Square `[]`**. Every time you open a box, you toss its open bottom lid onto a single vertical **Lid Pile** right beside you.

**Scene 2: Three Ironclad Packing Rules.**
Whenever you pick up a **closing lid** (`)`, `}`, `]`):
1. **Rule 1 (Empty Pile Fail):** If your Lid Pile is *already empty*, someone handed you an extra closing lid for a box that was NEVER opened -> **`Unmatched`**!
2. **Rule 2 (Wrong Shape / Crossing Fail):** The lid you close MUST match the **very topmost lid** sitting on your pile (the box you opened *most recently*!). If you opened a Round box `(` and then a Square box `[`, you **cannot** snap the Round lid `)` shut while the Square box is still sitting wide open inside it (`"([)]"`) -> **`Unmatched`**!
3. **Rule 3 (Leftover Lid Fail):** When you reach the end of the expression, check your Lid Pile! If any opening lid is still sitting there unclosed (`"((a+b)"`) -> **`Unmatched`**! Only if every lid paired cleanly AND the pile is **100% empty** at the end do you shout **`Matched`**!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact Data Structures Term & What It Does |
|---|---|
| Vertical Lid Pile (most recently opened box closes first) | **Stack (`LIFO` -- Last-In, First-Out):** Character array `stack[]` + `int top = -1` |
| Placing an opening lid onto the pile | **`Push` (`stack[++top] = ch`):** Stores opening brackets `'('`, `'{'`, `'['` |
| Checking & removing the matching top lid | **`Peek` + `Pop` (`stack[top--]`):** Verifies exact pair match (`()`, `{}`, `[]`) in $O(1)$ time |
| Rule 1: Closing lid when pile is empty | **Stack Underflow / Empty Check (`top == -1`):** Catches excess closing brackets like `")()"` |
| Rule 3: Checking pile is totally empty at the end | **Final Empty Check (`top == -1`):** Catches unclosed opening brackets like `"(()"` |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Step-by-Step Stack Algorithm
1. Initialize an empty character stack (`top = -1`).
2. Scan every character `ch` in the input expression from left to right:
   - If `ch` is an opening bracket (`'('`, `'{'`, or `'['`), **push** `ch` onto the stack.
   - Else if `ch` is a closing bracket (`')'`, `'}'`, or `']'`):
     - If the stack is **empty** (`top == -1`), return **Unmatched** immediately.
     - **Pop** `open = stack[top--]`.
     - If `(open, ch)` is NOT a valid pair (`()`, `{}`, `[]`), return **Unmatched** immediately.
   - *(Any other non-bracket characters like letters, digits, `+`, `*` are safely ignored!)*
3. After the loop finishes, if the stack is **empty** (`top == -1`), print **`Matched`**; otherwise print **`Unmatched`**.

---

### Complete Working C Program

```c
#include <stdio.h>
#include <string.h>

#define MAX 1000

int isMatchingPair(char open, char close) {
    return (open == '(' && close == ')') ||
           (open == '{' && close == '}') ||
           (open == '[' && close == ']');
}

int isBalanced(const char *expr) {
    char stack[MAX];
    int top = -1;

    for (int i = 0; expr[i] != '\0'; i++) {
        char ch = expr[i];

        if (ch == '(' || ch == '{' || ch == '[') {
            if (top == MAX - 1) return 0;   // Stack overflow guard
            stack[++top] = ch;
        } else if (ch == ')' || ch == '}' || ch == ']') {
            if (top == -1) return 0;        // Closing bracket with no opening
            char open = stack[top--];
            if (!isMatchingPair(open, ch)) {
                return 0;                   // Mismatched bracket type
            }
        }
    }

    return (top == -1);                     // True ONLY if zero unclosed brackets remain
}

int main(void) {
    char expr[MAX];
    printf("Enter expression: ");
    scanf("%999s", expr);

    if (isBalanced(expr)) {
        printf("Matched\n");
    } else {
        printf("Unmatched\n");
    }
    return 0;
}
```

---

### Concrete Stack Dry-Run Traces

#### Trace 1: Valid Expression `"{[()]}"`
| Step | Char `ch` | Action | Stack (Bottom -> Top) |
|---|---|---|---|
| 1 | `'{'` | Push `'{'` | `[ { ]` |
| 2 | `'['` | Push `'['` | `[ {, [ ]` |
| 3 | `'('` | Push `'('` | `[ {, [, ( ]` |
| 4 | `')'` | Pop `'('` -- matches `')'`! | `[ {, [ ]` |
| 5 | `']'` | Pop `'['` -- matches `']'`! | `[ { ]` |
| 6 | `'}'` | Pop `'{'` -- matches `'}'`! | `[ ]` (Empty!) |
| End | `'\0'` | `top == -1` (Empty) -> **Returns `1`** | **Output: `Matched`** |

#### Trace 2: Invalid Crossing Expression `"([)]"`
| Step | Char `ch` | Action | Stack (Bottom -> Top) |
|---|---|---|---|
| 1 | `'('` | Push `'('` | `[ ( ]` |
| 2 | `'['` | Push `'['` | `[ (, [ ]` |
| 3 | `')'` | Pop `'['` -- does `'['` match `')'`? **NO!** | **Returns `0` -> `Unmatched`!** |

#### Trace 3: Unclosed Opening `"(()"`
- Push `'('`, Push `'('`, Pop `'('` on `')'` -> loop ends with stack `[ ( ]` (`top == 0 != -1`) -> **Output: `Unmatched`!**

### Complexity Analysis
- **Time Complexity:** **$O(n)$** — each of the $n$ characters is pushed at most once and popped at most once!
- **Space Complexity:** **$O(n)$** worst-case (e.g., `"((((("` pushes all $n$ characters).

### Why This Works & Why Not

- **Why a simple integer counter (`count++` on open, `count--` on close) FAILS for multiple bracket types:** A simple counter works ONLY when there is a single bracket type like `()`. With multiple types (`()`, `{}`, `[]`), `"([)]"` gives `+1 +1 -1 -1 = 0`, fooling a counter into falsely saying `Matched`! Only a **LIFO Stack** enforces strict **Last-Opened, First-Closed** nesting order!
- **Why even for single-type `()` you must check `count < 0` (or `top == -1`) mid-scan:** Look at `")("` — it has one `'('` and one `')'` (net sum = `0`), yet it is completely **Unmatched**! Checking `if (top == -1) return 0;` catches closing-before-opening immediately on index `0`!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Checklist
1. **State the core data structure choice immediately:** **Stack (LIFO)** in $O(n)$ time and $O(n)$ space.
2. **Write the clean C program** with `isMatchingPair()`, `Push` on `'('`, `'{'`, `'['`, empty-check + `Pop` + pair-check on `')'`, `'}'`, `']'`, and final **`return (top == -1)`** printing **`Matched`** or **`Unmatched`**.
3. **Show two tiny 4-line stack traces** — one valid (`"{[()]}" -> Matched`) and one invalid trap (`"([)]" -> Unmatched`) — to prove edge cases work!

### High-Yield Exam Traps
1. **Forgetting the Final `top == -1` Check:** If you just `return 1;` after the `for` loop without checking `top == -1`, inputs like `"((("` or `"(()"` falsely print **`Matched`**!
2. **Popping Without Checking `top == -1` First:** On inputs like `")"` or `"())"`, accessing `stack[top--]` when `top == -1` reads out-of-bounds `stack[-1]` (Undefined Behavior!). Always check `if (top == -1) return 0;` *before* popping!
3. **Using a Counter Instead of a Stack:** A counter fails on `"([)]"` — ALWAYS use a **Stack** for general parentheses matching!
