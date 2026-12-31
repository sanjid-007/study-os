---
id: c2b-oit-2024-q3
title: Convert Infix Expression P = 12 / (7 - 3) + 2 to Postfix and Evaluate
track: ict
trackLabel: ICT & Computer
subject: data-structures
subjectLabel: Data Structures
topic: Stacks -- Infix to Postfix Conversion & Evaluation
itemType: written
category: previous-year
examSlug: combined-2-bank-officer-it-2024
examInstitute: Combined 2 Bank (Sonali & Janata)
examPost: Officer (IT)
examYear: 2024
examDate: "2024-10-04"
examAuthority: BIBM
questionOrder: 3
hasErrata: false
inMistakeVault: true
quickSummary: "1. Converting the arithmetic expression 12 / (7 - 3) + 2 from infix to postfix using an operator stack gives: 12 7 3 - / 2 + (or P 12 7 3 - / 2 + = if '=' is also treated as an operator).\n2. Evaluate left-to-right with a value stack: push 12, 7, 3 -> '-' pops 3 then 7 (7 - 3 = 4) -> '/' pops 4 then 12 (12 / 4 = 3) -> push 2 -> '+' pops 2 then 3 (3 + 2 = 5).\n3. Final evaluated value is P = 5; always keep multi-digit numbers like 12 as one token and compute (second-popped OP first-popped)."
memoryHook: "Waiting-room stack for math symbols: higher-priority bosses kick out lower ones; when evaluating, the FIRST number popped sits on the RIGHT side of minus and divide!"
version: 1
tags:
  - data-structures
  - stack
  - infix-to-postfix
  - expression-evaluation
  - combined-2-bank
  - bibm
  - written
---

## Problem Statement

Convert the infix expression `P = 12 / (7 - 3) + 2` to its **postfix expression** and **evaluate** it step by step.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: The Confusing Recipe vs. The No-Parentheses Recipe.** Imagine a kitchen helper named Rina who hates brackets and priority rules. If you hand her the formula `12 / (7 - 3) + 2`, she has to scan back and forth asking, "Do I divide first or subtract first? Wait, there are brackets!" Instead, she wants every instruction rewritten so that **two numbers always show up first, followed immediately by the action to do on them** -- zero brackets needed!

**Scene 2: The Narrow Waiting Tube for Action Cards (Conversion).** To rewrite the formula cleanly, Rina reads it from left to right. Every time she sees a **number** (like `12`, `7`, `3`, `2`), she writes it straight onto her clean output sheet. Every time she sees an **action card** (`+`, `-`, `*`, `/`), she drops it into a narrow vertical tube where only the top card can come out.
- If a **weaker action** (`+`) walks up and sees a **stronger action** (`/`) already sitting on top of the tube, the stronger boss `/` comes out onto the sheet first before `+` enters!
- When she sees an opening bracket `(`, she drops a plastic divider into the tube so nothing below it gets touched. When the closing bracket `)` arrives, she pops every action above the divider onto the sheet and throws both brackets in the trash!

**Scene 3: Doing the Math With a Plate Tray (Evaluation).** Now Rina holds the clean bracket-free line: `12 7 3 - / 2 +`. She reads it left to right with a fresh tray:
- See a number? Place it on top of the tray. (`12`, then `7`, then `3`).
- See `-`? Pick up the top two numbers (`3` first, then `7`). Put the **earlier number on the left** and the **top number on the right**: `7 - 3 = 4`, and place `4` back on the tray!
- See `/`? Pick up `4` and `12`, compute `12 / 4 = 3`, place `3` back.
- Place `2` on the tray, see `+`, pick up `2` and `3`, compute `3 + 2 = 5`. Done -- the lone number left on the tray is **`5`**!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Normal formula with brackets (`12 / (7 - 3) + 2`) | **Infix Notation** (operator sits *between* operands; needs parentheses and precedence) |
| Bracket-free output (`12 7 3 - / 2 +`) | **Postfix Notation / Reverse Polish Notation (RPN)** (operator sits *after* operands) |
| Narrow vertical tube holding action cards | **Operator Stack (LIFO)** used in the Shunting-Yard conversion algorithm |
| Stronger boss `/` coming out before weaker `+` | **Operator Precedence Rule** (`*`, `/` > `+`, `-`; equal left-associative pops too) |
| Fresh tray holding intermediate numbers | **Operand / Value Stack** used in single-pass $O(n)$ postfix evaluation |
| Earlier number on left, top number on right | **Non-Commutative Operand Order**: pop $B$ (right), pop $A$ (left), compute $A \text{ op } B$ |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Part A: Infix to Postfix Conversion Table

We tokenize the right-hand expression `12 / (7 - 3) + 2` keeping multi-digit `12` as a single token. Operator precedence: `/` (level 2) $>$ `+`, `-` (level 1), both left-associative.

| Step | Token Read | Action Taken | Operator Stack (Bottom $\to$ Top) | Postfix Output |
|---|---|---|---|---|
| 1 | `12` | Operand $\to$ append to output | `(empty)` | `12` |
| 2 | `/` | Stack empty $\to$ push `/` | `/` | `12` |
| 3 | `(` | Opening parenthesis $\to$ push `(` | `/ (` | `12` |
| 4 | `7` | Operand $\to$ append to output | `/ (` | `12 7` |
| 5 | `-` | Top is `(` $\to$ push `-` | `/ ( -` | `12 7` |
| 6 | `3` | Operand $\to$ append to output | `/ ( -` | `12 7 3` |
| 7 | `)` | Pop until `(` and discard both parens | `/` | `12 7 3 -` |
| 8 | `+` | `/` has higher precedence than `+` $\to$ pop `/`, then push `+` | `+` | `12 7 3 - /` |
| 9 | `2` | Operand $\to$ append to output | `+` | `12 7 3 - / 2` |
| 10 | *(End)* | Pop remaining operators from stack | `(empty)` | `12 7 3 - / 2 +` |

**Resulting Postfix Expression:**
- Treating `P =` as the expression name: **`P = 12 7 3 - / 2 +`**
- *(Note: If the assignment symbol `=` itself is also converted as a lowest-precedence operator, the full postfix string is `P 12 7 3 - / 2 + =`.)*

### Part B: Step-by-Step Postfix Evaluation

Rule for every binary operator `op`: pop **right operand $B$** first, then pop **left operand $A$**, compute $A \text{ op } B$, and push the result back.

| Step | Token Read | Action Taken | Value Stack (Bottom $\to$ Top) |
|---|---|---|---|
| 1 | `12` | Push `12` | `[12]` |
| 2 | `7` | Push `7` | `[12, 7]` |
| 3 | `3` | Push `3` | `[12, 7, 3]` |
| 4 | `-` | Pop $B = 3$, pop $A = 7$; push $7 - 3 = 4$ | `[12, 4]` |
| 5 | `/` | Pop $B = 4$, pop $A = 12$; push $12 / 4 = 3$ | `[3]` |
| 6 | `2` | Push `2` | `[3, 2]` |
| 7 | `+` | Pop $B = 2$, pop $A = 3$; push $3 + 2 = 5$ | `[5]` |

**Final Evaluated Answer:** **$P = 5$**

### Direct Sanity Check on Original Infix
$$P = \frac{12}{7 - 3} + 2 = \frac{12}{4} + 2 = 3 + 2 = 5 \quad \checkmark$$

### Why This Works & Why Not

- **Why compilers love Postfix:** A CPU or virtual machine can evaluate a postfix expression in **one single left-to-right pass** ($O(n)$ time) using just one stack, with zero backtracking, zero parentheses, and zero ambiguity about precedence.
- **Why multi-digit tokens MUST be space-separated:** Writing `1273-/2+` without spaces makes `12` and `7` indistinguishable from `1` and `27`. Always separate tokens with spaces (`12 7 3 - / 2 +`) and treat `12` as a single integer token, never two separate digits `1` and `2`.
- **Why popping order breaks `-` and `/`:** Addition and multiplication are commutative ($3 + 2 = 2 + 3$), but subtraction and division are NOT! If you mistakenly compute `first_popped - second_popped`, you get $3 - 7 = -4$ instead of $7 - 3 = 4$, ruining the entire answer.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Checklist
1. Draw a clean **4-column conversion table** (`Step | Token | Stack | Postfix Output`).
2. Keep `12` together as one operand token and use clear spaces in the final postfix string: `12 7 3 - / 2 +`.
3. Draw a clean **evaluation trace table** showing every push, the two popped values ($A$ and $B$), the exact arithmetic (`7 - 3 = 4`, `12 / 4 = 3`, `3 + 2 = 5`), and the resulting stack.
4. Box both final outputs clearly: **Postfix:** `12 7 3 - / 2 +` and **Evaluated Value:** `P = 5`.

### High-Yield Traps to Avoid
1. **Reversing Operand Order on Pop (`B - A` instead of `A - B`):** The top of the stack is always the **right-hand operand**! Pop `3` first, `7` second $\implies 7 - 3 = 4$, NOT $3 - 7 = -4$.
2. **Splitting Multi-Digit `12` into `1` and `2`:** Always tokenize numbers as complete integers (`12`), never character-by-character digits.
3. **Forgetting to Pop Higher-Precedence `/` Before Pushing `+`:** When `+` arrives while `/` is on top of the stack, you MUST pop `/` to the output first; leaving `/` below `+` would wrongly compute `12 / (4 + 2) = 2`!
