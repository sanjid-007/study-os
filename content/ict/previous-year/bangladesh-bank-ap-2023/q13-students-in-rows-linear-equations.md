---
id: bb-ap-2023-q13
title: "Algebra: Students Standing in Rows (System of Linear Equations)"
track: math
trackLabel: Mathematics
subject: algebra
subjectLabel: Algebra
topic: Linear Equations in Two Variables
itemType: written
category: previous-year
examSlug: bangladesh-bank-ap-2023
examInstitute: Bangladesh Bank
examPost: Assistant Programmer
examYear: 2023
examDate: "2023-02-03"
examAuthority: BIBM
questionOrder: 13
hasErrata: false
inMistakeVault: false
quickSummary: "1. Let r = number of rows and s = students per row, so total students N = r * s stays constant across every rearrangement.\n2. Condition 1: (s + 4)(r - 2) = rs gives 2r - s = 4; Condition 2: (s - 4)(r + 4) = rs gives s - r = 4.\n3. Adding the two equations gives r = 8 rows and s = 12 students per row, so total students = 8 x 12 = 96."
memoryHook: "In the School Assembly Grid, the total headcount never changes—multiplying (new rows) x (new width) cancels the r*s product right away, leaving two tiny linear equations that solve to 8 rows of 12 = 96 students!"
version: 1
tags:
  - linear-equations
  - word-problem
  - algebra
  - math
  - bangladesh-bank
  - bibm
  - written
---

## Problem Statement

Students of a class are made to stand in rows. If $4$ students are extra in each row, then there would be $2$ rows less. If $4$ students are less in each row, then there would be $4$ more rows. What is the total number of students in the class?

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Morning Assembly in the Schoolyard:** Imagine a teacher lining up her entire class in neat, equal-length rows for morning assembly. Suppose there are $r$ rows, and $s$ students standing in each row. No matter how the teacher shuffles the rows wider or narrower, **nobody leaves the schoolyard**—the total number of students ($r \times s$) stays completely unchanged!

**Scene 2 -- Making Each Row Wider:** The teacher says, *"Add `4` extra students to every row!"* Because each row is now wider, she needs `2` fewer rows. Think about where those extra students came from: the `2` vanished rows held `2s` students, and they filled `4` extra spots across each of the remaining `(r - 2)` rows! Writing `(new rows) x (new row width) = (old total)` makes the big `r x s` term vanish cleanly, leaving a neat balance: **`2r - s = 4`**.

**Scene 3 -- Making Each Row Narrower:** Next, the teacher tries the opposite: *"Take `4` students out of every row!"* Those displaced students form `4` brand-new rows at the back. Again, the total headcount hasn't changed, and the `r x s` term cancels cleanly, leaving a second neat balance: **`s - r = 4`**.

**Scene 4 -- Instant Solution:** Add the two balances together! The `-s` and `+s` knock each other out, instantly giving `r = 8` rows. Since `s - r = 4`, each row has `s = 12` students. Multiply `8 x 12`, and you know the class has **`96` students**!

## 2. Connecting the Story to Real Math Terms

| In the Story | Exact Math Term & What It Does |
|---|---|
| Number of rows ($r$) & students per row ($s$) | **Two Unknown Variables** ($r, s \in \mathbb{Z}^+$). |
| Total class headcount stays unchanged | **Invariant Quantity:** $N = rs$ appears on both sides and cancels out! |
| Wider rows / fewer rows & narrower rows / more rows | **Simultaneous Linear Equations:** $2r - s = 4$ and $-r + s = 4$. |
| Adding both balances so `-s` and `+s` cancel | **Elimination Method** for solving a 2x2 linear system. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Step-by-Step Algebraic Solution

Let:
- $r =$ original number of rows
- $s =$ original number of students in each row
- Total number of students $= r \cdot s$

**Condition 1:** If $4$ extra students stand in each row ($s + 4$), there are $2$ fewer rows ($r - 2$):
$$(r - 2)(s + 4) = rs$$
$$rs + 4r - 2s - 8 = rs$$
$$4r - 2s = 8 \implies 2r - s = 4 \quad \text{--- (Equation 1)}$$

**Condition 2:** If $4$ fewer students stand in each row ($s - 4$), there are $4$ more rows ($r + 4$):
$$(r + 4)(s - 4) = rs$$
$$rs - 4r + 4s - 16 = rs$$
$$-4r + 4s = 16 \implies -r + s = 4 \quad \text{--- (Equation 2)}$$

**Solve by Elimination (Add Equation 1 + Equation 2):**
$$(2r - s) + (-r + s) = 4 + 4$$
$$r = 8$$

Substitute $r = 8$ into Equation 2:
$$-8 + s = 4 \implies s = 12$$

**Total number of students in the class:**
$$N = r \times s = 8 \times 12 = \mathbf{96}$$

### Independent Verification Against Both Conditions

- **Original arrangement:** $8$ rows $\times$ $12$ students/row $= 96$ students.
- **Check Condition 1 (+4 students/row):** $12 + 4 = 16$ students/row -> $96 / 16 = 6$ rows ($8 - 2 = 6$, exact!).
- **Check Condition 2 (-4 students/row):** $12 - 4 = 8$ students/row -> $96 / 8 = 12$ rows ($8 + 4 = 12$, exact!).

### Why This Works & Why Not

- **Why expanding $(r - 2)(s + 4) = rs$ becomes linear instead of quadratic:** Even though it starts as a product of two variables, the bilinear term $rs$ appears identically on both sides and cancels out completely, leaving simple linear equations!
- **Why you must solve for BOTH $r$ and $s$ before answering:** The question asks for the **total number of students** ($r \times s = 96$), not just the number of rows ($8$) or students per row ($12$).
- **Why checking the final answer takes 5 seconds and guarantees 100% accuracy:** Plugging `96` back into `16 x 6 = 96` and `8 x 12 = 96` catches any sign flip instantly!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Define variables clearly: $r =$ rows, $s =$ students per row, total students $= rs$.
2. Formulate and simplify Equation 1: $(r - 2)(s + 4) = rs \implies 2r - s = 4$.
3. Formulate and simplify Equation 2: $(r + 4)(s - 4) = rs \implies s - r = 4$.
4. Add both equations to find $r = 8$, substitute to find $s = 12$, and conclude: $\text{Total students} = 8 \times 12 = \mathbf{96}$.

### High-Yield Exam Traps
1. **Swapping Rows and Students per Row:** Adding `4` students *per row* changes `s` to `(s + 4)` (not `r`!) and changes `r` to `(r - 2)`.
2. **Sign Mistakes When Expanding `(r - 2)(s + 4)`:** Watch the constant term: `(-2)(+4) = -8`, which moves to the right-hand side as `+8`.
3. **Stopping Early at `r = 8` or `s = 12`:** Always multiply $r \times s$ at the end to report the total class size (`96`).
