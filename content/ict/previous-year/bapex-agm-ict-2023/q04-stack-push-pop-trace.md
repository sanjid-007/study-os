---
id: bapex-2023-q4
title: Stack Operations Trace — Push(200), Push(500), Push(100), S = Pop()
track: ict
trackLabel: ICT & Computer
subject: data-structures
subjectLabel: Data Structures
topic: Stack Operations (LIFO)
itemType: written
category: previous-year
examSlug: bapex-agm-ict-2023
examInstitute: BAPEX
examPost: Assistant General Manager (ICT)
examYear: 2023
examDate: "2023-01-20"
examAuthority: BUET
questionOrder: 4
hasErrata: false
inMistakeVault: false
quickSummary: "1. A stack follows LIFO (Last In, First Out): every Push places the new item on top, and Pop always removes and returns the topmost item.\n2. After Push(200), Push(500), Push(100), the stack from bottom to top is [200, 500, 100] with 100 at the top.\n3. S = Pop() removes 100 and assigns S = 100, leaving [200, 500] in the stack."
memoryHook: "A stack of dinner plates: put plate 200 down, then 500 on top, then 100 on top—the very first plate your hand grabs off the top is 100!"
version: 1
tags:
  - data-structures
  - stack
  - lifo
  - push-pop
  - bapex
  - buet
  - written
---

## Problem Statement

Execute the following stack operations in order:

```text
Push(200)
Push(500)
Push(100)
S = Pop()
```

What is the value of **`S`** after the operation?

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Stacking Numbered Plates on a Cafeteria Counter:** Imagine a spring-loaded vertical plate holder in a cafeteria. You can only place a new plate on the **very top**, and you can only pick up a plate from the **very top**.

**Scene 2 -- Four Quick Moves:**
1. First, you drop plate **`200`** into the empty holder. It sits at the bottom (and is also currently the top).
2. Next, you place plate **`500`** right on top of `200`.
3. Next, you place plate **`100`** right on top of `500`. Now `100` is sitting at the very top of the pile!
4. Finally, a guest reaches down and grabs one plate off the top (`S = Pop()`). Which plate comes off in their hand? Plate **`100`**—the **last** plate you put in is the **first** plate to come out! Plates `500` (new top) and `200` (bottom) remain in the holder.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Vertical spring-loaded plate holder | **Stack Data Structure** — linear data structure obeying **LIFO (Last In, First Out)**. |
| Dropping a plate onto the top of the pile | **`Push(x)`** — inserts element `x` at `top` in $O(1)$ time. |
| Grabbing the top plate into variable `S` | **`Pop()`** — removes and returns the element at `top` in $O(1)$ time. |
| Position of the uppermost plate | **`top` Pointer/Index** — increments on `Push`, decrements on `Pop`. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Step-by-Step Stack State Diagram

```text
Initial      Step 1:         Step 2:         Step 3:         Step 4:
(Empty)      Push(200)       Push(500)       Push(100)       S = Pop() -> S = 100

|     |      |     |         |     |         | 100 | <-top   |     |
|     |      |     |         | 500 | <-top   | 500 |         | 500 | <-top
|_____|      | 200 | <-top   | 200 |         | 200 |         | 200 |
top=-1       top=0           top=1           top=2           top=1
```

### Trace Table

| Step | Operation | Stack Content (Bottom $\rightarrow$ Top) | `top` Index | Returned Value |
|---|---|---|---|---|
| 0 | Start | `[]` (Empty) | `-1` | — |
| 1 | `Push(200)` | `[200]` | `0` | — |
| 2 | `Push(500)` | `[200, 500]` | `1` | — |
| 3 | `Push(100)` | `[200, 500, 100]` | `2` | — |
| 4 | `S = Pop()` | `[200, 500]` | `1` | **`S = 100`** |

**Final Answer:** **`S = 100`** (and the remaining stack contains `500` at the top and `200` at the bottom).

### Why This Works & Why Not

- **Why `S` is `100` and NOT `200`:** `200` would only be removed first in a **Queue (FIFO — First In, First Out)**. A Stack is strictly **LIFO (Last In, First Out)**, so `100` (pushed last) is popped first.
- **Why `S` is NOT `500` (the maximum value):** A standard stack does NOT sort numbers or act like a Max-Heap—it cares only about insertion order, never numerical magnitude!
- **Time Complexity:** Every `Push` and `Pop` touches only the `top` element, taking **$O(1)$** constant time.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. State the **LIFO (Last In, First Out)** principle of a stack.
2. Draw the vertical stack boxes after each of the 4 steps (`Push(200)`, `Push(500)`, `Push(100)`, `S = Pop()`).
3. Clearly box the final answer: **`S = 100`** (and show the remaining stack `[500, 200]`).

### High-Yield Exam Traps
1. **Confusing Stack (LIFO) with Queue (FIFO):** Writing `S = 200` happens when you accidentally remove from the bottom (FIFO) instead of the top (LIFO).
2. **Picking the Largest Number (`500`):** A stack is NOT a priority queue—never pop the maximum value instead of the most recently pushed value!
3. **Forgetting to Remove the Popped Element:** Unlike `Peek()`/`Top()`, `Pop()` both returns `100` AND removes it from the stack.
