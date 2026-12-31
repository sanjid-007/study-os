---
id: bcc-ap-2023-q5
title: "Infix to Prefix Conversion: A + B * C + D -> ++A*BCD"
track: ict
trackLabel: ICT & Computer
subject: data-structures
subjectLabel: Data Structures & Algorithms
topic: Expression Conversion (Infix, Prefix, Postfix)
category: previous-year
itemType: written
difficulty: medium
examSlug: bcc-ap-2023
examInstitute: "BCC"
examPost: "Assistant Programmer"
examYear: 2023
examDate: "2023-11-11"
examAuthority: "BCC"
questionOrder: 5
version: 1
hasErrata: false
inMistakeVault: true
quickSummary: "1. Applying operator precedence (* before +) and left-to-right associativity of + parenthesizes `A + B * C + D` as `((A + (B * C)) + D)`.\n2. Moving each operator directly in front of its two operands step by step gives: `(B * C) -> *BC`, `(A + *BC) -> +A*BC`, and `(+A*BC + D) -> ++A*BCD`.\n3. Final Prefix expression: `++A*BCD` (and for quick comparison, Postfix is `ABC*+D+`)."
memoryHook: "Parenthesize with exact precedence & left-associativity first: `((A + (B * C)) + D)`, then pull every sign to the front of its pair -- `*BC` -> `+A*BC` -> `++A*BCD`!"
tags:
  - prefix-expression
  - infix-to-prefix
  - polish-notation
  - stack
  - data-structures
  - bcc
  - written
---

## Problem Statement

Convert the infix expression **`A + B * C + D`** into its **Prefix** expression.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Giving Recipes With the Action Word First:** Normally, when we write math on paper (`3 + 4`), we place the action word (`+`) *between* the two numbers. Imagine a robotic calculator that hates guessing what to do first and hates reading parentheses -- instead, it demands every instruction start with the **action word first**, followed immediately by its two ingredients: `"add 3 and 4"` (`+ 3 4`).

**Scene 2 -- Packing Boxes in Exact Priority Order:** Look at `A + B * C + D`. Which pair must be combined first?
1. Multiplication (`*`) always beats addition (`+`), so pack `B` and `C` into a box labeled **`*BC`**. Now you have `A + [*BC] + D`.
2. Next, two additions remain -- we always work **left to right**, so combine `A` with `[*BC]` into a bigger box labeled **`+A*BC`**. Now you have `[+A*BC] + D`.
3. Finally, combine `[+A*BC]` with `D` by putting `+` right at the front: **`++A*BCD`**! No parentheses needed at all!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Action word placed *between* two ingredients (`A + B`) | **Infix Notation** (requires precedence rules & parentheses). |
| Action word placed *before* its two ingredients (`+AB`) | **Prefix Notation (Polish Notation)** (parenthesis-free, evaluated right-to-left). |
| Multiplication beats addition; `+` goes left-to-right | **Operator Precedence (`* > +`)** and **Left-to-Right Associativity**. |
| Packing inner boxes outward | **Parse Tree / Full Parenthesization Method** for expression conversion. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Method 1: Full Parenthesization (Fastest & Least Error-Prone for Exams)
Given Infix expression: `A + B * C + D`

1. **Apply precedence (`*` higher than `+`):**
   $$A + (B * C) + D$$
2. **Apply left-to-right associativity for `+`:**
   $$((A + (B * C)) + D)$$
3. **Move every operator to the immediate left of its pair (inside-out):**
   - Step 1: $(B * C) \longrightarrow \mathbf{*BC}$
   - Step 2: $(A + [*BC]) \longrightarrow \mathbf{+A*BC}$
   - Step 3: $([+A*BC] + D) \longrightarrow \mathbf{++A*BCD}$

**Final Prefix Expression:** **`++A*BCD`**

### Method 2: Stack Algorithm Verification (Reverse -> Postfix -> Reverse)
1. **Reverse the infix string:** `D + C * B + A`
2. **Convert reversed string to postfix** *(pop strictly higher precedence only, NOT equal precedence, because left-associative `+` becomes right-associative when reversed!)*:
   - Read `D` -> Output: `D` | Stack: `[]`
   - Read `+` -> Output: `D` | Stack: `[+]`
   - Read `C` -> Output: `DC` | Stack: `[+]`
   - Read `*` (`* > +`, push) -> Output: `DC` | Stack: `[+, *]`
   - Read `B` -> Output: `DCB` | Stack: `[+, *]`
   - Read `+` (`+ < *` pop `*`; `+ == +` keep `+` on stack, push `+`) -> Output: `DCB*` | Stack: `[+, +]`
   - Read `A` -> Output: `DCB*A` | Stack: `[+, +]`
   - End -> Pop remaining stack (`+`, `+`) -> `DCB*A++`
3. **Reverse the result:** `DCB*A++` reversed = **`++A*BCD`**! Exact match!

### Bonus Comparison Table (Common Exam Variations)

| Infix Expression | Prefix Expression | Postfix Expression |
|---|---|---|
| **`A + B * C + D`** | **`++A*BCD`** | `ABC*+D+` |
| `(A + B) * (C + D)` | `*+AB+CD` | `AB+CD+*` |
| `A * B + C * D` | `+*AB*CD` | `AB*CD*+` |
| `A + B + C + D` | `+++ABCD` | `AB+C+D+` |

### Why This Works & Why Not
- **Why `+A+*BCD` is WRONG here:** `+A+*BCD` corresponds to `(A + ((B * C) + D))`, which treats `+` as right-associative! Standard arithmetic `+` is **left-associative**, meaning `((A + (B * C)) + D)` -> **`++A*BCD`**.
- **Numeric sanity check (`A=1, B=2, C=3, D=4`):**
  - Infix: `1 + 2 * 3 + 4 = 1 + 6 + 4 = 11`.
  - Prefix `++1*234` (evaluate right-to-left): `*23 = 6` -> `+16 = 7` -> `+74 = 11`. Exact!

## 4. Written Exam Blueprint & Common Traps

### Full-Mark Answer Structure
1. Write the fully parenthesized expression: `((A + (B * C)) + D)`.
2. Show the 3 inside-out replacement steps (`*BC` -> `+A*BC` -> `++A*BCD`).
3. Box the final answer: **`++A*BCD`**.

### Common Exam Traps
- **Popping equal-precedence operators during the Reverse-Stack method:** When converting the *reversed* string to postfix, left-associative operators (`+`, `-`, `*`, `/`) must NOT pop equal-precedence operators -- otherwise you accidentally get `+A+*BCD` instead of `++A*BCD`!
- **Forgetting to reverse the final output at the end of Method 2:** Always double-check that operators sit at the **front** for Prefix (`++A*BCD`) and at the **back** for Postfix (`ABC*+D+`).
