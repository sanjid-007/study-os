---
id: bb-ap-2023-q11
title: "Algebra: Find x - 1/x When x Is an Integer and x + 1/x = 17/4"
track: math
trackLabel: Mathematics
subject: algebra
subjectLabel: Algebra
topic: Algebraic Identities & Reciprocal Equations
itemType: written
category: previous-year
examSlug: bangladesh-bank-ap-2023
examInstitute: Bangladesh Bank
examPost: Assistant Programmer
examYear: 2023
examDate: "2023-02-03"
examAuthority: BIBM
questionOrder: 11
hasErrata: false
inMistakeVault: true
quickSummary: "1. Split 17/4 = 4 + 1/4 directly: since x is an integer, x = 4 (reject x = 1/4).\n2. Therefore x - 1/x = 4 - 1/4 = 15/4 (or 3.75).\n3. Using the identity (x - 1/x)^2 = (x + 1/x)^2 - 4 gives +/- 15/4, and the integer condition forces the positive sign +15/4!"
memoryHook: "Turn 17/4 into 4 and a quarter (4 + 1/4): the whole-number rule throws away the fraction 1/4, leaving x = 4 so 4 minus a quarter is cleanly 15/4!"
version: 1
tags:
  - algebra
  - algebraic-identities
  - quadratic-equations
  - math
  - bangladesh-bank
  - bibm
  - written
---

## Problem Statement

If $x$ is an integer and $x + \frac{1}{x} = \frac{17}{4}$, then find the value of $x - \frac{1}{x}$.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- A Baker's Measuring Cup Puzzle:** Imagine a baker has a mystery whole number of full cups of flour ($x$), plus a tiny leftover scoop equal to "$1$ divided by that same number" ($\frac{1}{x}$). Together, the full cups and tiny scoop total $\frac{17}{4}$ cups.

**Scene 2 -- Turning Improper Fractions Into Plain Cups:** How much is $\frac{17}{4}$ cups? Divide `17` by `4`: you get **4 full cups** plus **1 quarter-cup** ($4 + \frac{1}{4}$)! Look at that match:
- Could the mystery number be `4`? Yes! `4` full cups + `1/4` cup = `17/4` cups.
- Could the mystery number be `1/4`? Mathematically `1/4 + 4` also equals `17/4`, *but* the problem explicitly says the mystery number must be a **whole number (integer)**! So `1/4` is ruled out immediately, leaving ONLY `4`.

**Scene 3 -- Finding the Difference:** Now the baker asks: *"What is your whole number of cups MINUS that tiny scoop?"* That is simply $4 - \frac{1}{4} = \frac{16}{4} - \frac{1}{4} = \frac{15}{4}$ (or $3\frac{3}{4}$)!

## 2. Connecting the Story to Real Math Terms

| In the Story | Exact Math Term & What It Does |
|---|---|
| Mystery whole number of full cups | **Integer Variable** $x \in \mathbb{Z}$ (rules out fractional root $x = \frac{1}{4}$). |
| Splitting $\frac{17}{4}$ into $4 + \frac{1}{4}$ | **Mixed-Fraction Decomposition** / matching $x + \frac{1}{x}$. |
| Solving $4x^2 - 17x + 4 = 0$ | **Quadratic Equation Factorization** $(4x - 1)(x - 4) = 0$. |
| Shortcut jumping straight from sum to difference | **Algebraic Identity:** $\left(x - \frac{1}{x}\right)^2 = \left(x + \frac{1}{x}\right)^2 - 4$. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Method 1: Direct Quadratic Solution (Safest — Automatically Handles the Sign!)

Given:
$$x + \frac{1}{x} = \frac{17}{4}$$

Multiply both sides by $4x$ (since $x \neq 0$):
$$4x^2 + 4 = 17x$$
$$4x^2 - 17x + 4 = 0$$

Factor the quadratic ($4 \times 4 = 16 = (-16) \times (-1)$ and $-16 + (-1) = -17$):
$$4x^2 - 16x - x + 4 = 0$$
$$4x(x - 4) - 1(x - 4) = 0$$
$$(4x - 1)(x - 4) = 0$$

So either $x = \frac{1}{4}$ or $x = 4$.

Since $x$ is given to be an **integer**, we reject $x = \frac{1}{4}$ and take **$x = 4$**.

Now substitute $x = 4$ into $x - \frac{1}{x}$:
$$x - \frac{1}{x} = 4 - \frac{1}{4} = \frac{16 - 1}{4} = \mathbf{\frac{15}{4}} = 3\frac{3}{4} = 3.75$$

### Method 2: Algebraic Identity Check

Using the identity $(a - b)^2 = (a + b)^2 - 4ab$ with $a = x$ and $b = \frac{1}{x}$ (so $ab = 1$):

$$\left(x - \frac{1}{x}\right)^2 = \left(x + \frac{1}{x}\right)^2 - 4 = \left(\frac{17}{4}\right)^2 - 4 = \frac{289}{16} - \frac{64}{16} = \frac{225}{16}$$

Taking square roots:
$$x - \frac{1}{x} = \pm \frac{15}{4}$$

**Sign Resolution:** Because $x + \frac{1}{x} = \frac{17}{4} > 0$, $x$ must be positive. Since $x$ is a **positive integer** and $x \neq 1$ (as $1 + 1 = 2 \neq \frac{17}{4}$), we must have $x \ge 2 > 1$, so $\frac{1}{x} < 1 < x$, which guarantees $x - \frac{1}{x} > 0$. Therefore:

$$x - \frac{1}{x} = \mathbf{+\frac{15}{4}}$$

### Why This Works & Why Not

- **Why the condition "$x$ is an integer" is crucial:** Without the integer constraint, BOTH $x = 4$ (giving $4 - \frac{1}{4} = +\frac{15}{4}$) and $x = \frac{1}{4}$ (giving $\frac{1}{4} - 4 = -\frac{15}{4}$) satisfy $x + \frac{1}{x} = \frac{17}{4}$! The integer condition eliminates $x = \frac{1}{4}$ and uniquely locks the answer to $+\frac{15}{4}$.
- **Why Method 1 is slightly safer in written exams than Method 2 alone:** If you only apply $(x - 1/x)^2 = 225/16$ and leave $\pm \frac{15}{4}$ as your final line, you lose marks for failing to use the given integer constraint! Explicitly solving for $x = 4$ (or justifying why $x > 1$) guarantees full marks.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Start from $x + \frac{1}{x} = \frac{17}{4}$, multiply by $4x$, and factor cleanly into $(4x - 1)(x - 4) = 0$.
2. Explicitly write: *"Since $x$ is an integer, $x = \frac{1}{4}$ is not acceptable; hence $x = 4$."*
3. Compute $x - \frac{1}{x} = 4 - \frac{1}{4} = \frac{15}{4}$ (and optionally verify with $(17/4)^2 - 4 = 225/16 = (15/4)^2$).

### High-Yield Exam Traps
1. **Leaving $\pm \frac{15}{4}$ as the Final Answer:** That ignores *"x is an integer"*! Only $+\frac{15}{4}$ is valid.
2. **Writing $+4$ Instead of $-4$ in the Identity:** Remember $(x - \frac{1}{x})^2 = (x + \frac{1}{x})^2 - 4$ (minus $4$, NOT plus $4$!).
3. **Arithmetic Slip on $17^2$:** $17^2 = 289$ (not $279$), and $289 - 64 = 225 = 15^2$.
