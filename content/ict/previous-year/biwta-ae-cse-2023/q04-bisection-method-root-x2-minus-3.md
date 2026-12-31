---
id: biwta-2023-q4
title: Finding the Root of x^2 - 3 = 0 on [1, 2] Using the Bisection Method
track: math
trackLabel: Mathematics
subject: calculus
subjectLabel: Calculus
topic: Numerical Methods & Bisection Method
itemType: written
category: previous-year
examSlug: biwta-ae-cse-2023
examInstitute: BIWTA
examPost: Assistant Engineer (CSE)
examYear: 2023
examDate: "2023-02-24"
examAuthority: BUET
questionOrder: 4
hasErrata: false
inMistakeVault: true
quickSummary: "1. Let f(x) = x^2 - 3. At the endpoints, f(1) = -2 (negative) and f(2) = +1 (positive), so a root exists in [1, 2].\n2. In each step, take midpoint c = (a + b) / 2 and KEEP the half where f(a) and f(b) still have OPPOSITE signs: f(1.5) = -0.75 < 0 moves the left bound to [1.5, 2], then f(1.75) = +0.0625 > 0 moves the right bound to [1.5, 1.75].\n3. Continuing halves the bracket cleanly toward the exact root sqrt(3) = 1.73205 (after 9 iterations, c = 1.7324, accurate to ~0.0004)."
memoryHook: "Playing Hot-and-Cold on a number line: always trap the hidden zero between one NEGATIVE fence post and one POSITIVE fence post—never let both fence posts have the same sign!"
version: 1
tags:
  - numerical-methods
  - bisection-method
  - root-finding
  - calculus
  - math
  - biwta
  - buet
  - written
---

## Problem Statement

Determine the root of the given equation:

$$x^2 - 3 = 0 \quad \text{for } x \in [1, 2]$$

using the **Bisection Method**.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Finding the Exact Freezing Point Along a Mountain Trail:** Imagine you are hiking up a snowy mountain path between Milepost `1` and Milepost `2`. At Milepost `1`, your thermometer reads **$-2^\circ\text{C}$** (below zero). At Milepost `2`, it reads **$+1^\circ\text{C}$** (above zero). Because the temperature rises smoothly without teleporting, there MUST be an exact spot somewhere between Milepost `1` and Milepost `2` where the thermometer hits **$0^\circ\text{C}$**!

**Scene 2 -- Cutting the Trail in Half Every Time:** You walk straight to the exact halfway mark—Milepost `1.5`—and check the thermometer: it reads **$-0.75^\circ\text{C}$** (still negative!). Now think carefully:
- Between `1` (negative) and `1.5` (also negative), the temperature never crossed zero.
- Between `1.5` (negative) and `2` (positive), the temperature **did** cross zero!
So you throw away the left half and keep the interval `[1.5, 2]`.

**Scene 3 -- Narrowing In Like a Searchlight:** Next, you walk to the midpoint of `[1.5, 2]`, which is `1.75`. Here the thermometer reads **$+0.0625^\circ\text{C}$** (positive!). Now `1.5` is negative and `1.75` is positive, so the freezing spot MUST lie in `[1.5, 1.75]`. Every single step cuts your search zone in half while keeping one negative marker on the left and one positive marker on the right, squeezing tightly onto the exact answer `1.73205...`!

## 2. Connecting the Story to Real Math Terms

| In the Story | Exact Math Term & What It Does |
|---|---|
| Temperature at milepost $x$ | **Continuous Function** $f(x) = x^2 - 3$. |
| Exact spot where thermometer reads $0^\circ\text{C}$ | **Root (Zero)** of the equation ($f(x) = 0$, here $x = \sqrt{3} \approx 1.73205$). |
| One milepost negative ($-2$) and the other positive ($+1$) | **Intermediate Value Theorem** condition: $f(a) \cdot f(b) < 0$ guarantees at least one root in $(a, b)$. |
| Walking to the exact halfway milepost | **Midpoint Formula**: $c = \dfrac{a + b}{2}$. |
| Keeping the half with opposite signs | **Bracketing Update Rule**: if $f(a)\cdot f(c) < 0$ set $b = c$; else set $a = c$. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Step 0: Verify the Initial Bracket $[1, 2]$

Let $f(x) = x^2 - 3$. Since $f(x)$ is a polynomial, it is continuous everywhere on $[1, 2]$:
- $f(1) = 1^2 - 3 = -2 < 0$
- $f(2) = 2^2 - 3 = +1 > 0$

Because $f(1) \cdot f(2) = (-2)(+1) = -2 < 0$, by the Intermediate Value Theorem, there is a root in $(1, 2)$.

### Bisection Algorithm Rule

At every iteration on $[a, b]$ where $f(a) < 0$ and $f(b) > 0$:
1. Compute midpoint $c = \dfrac{a + b}{2}$.
2. Evaluate $f(c) = c^2 - 3$.
3. If $f(c) = 0$, then $c$ is the exact root.
4. If $f(c) < 0$, then $f(c)$ has the **same sign** as $f(a)$ and **opposite sign** to $f(b)$, so replace **$a = c$** (new interval $[c, b]$).
5. If $f(c) > 0$, then $f(c)$ has the **opposite sign** to $f(a)$, so replace **$b = c$** (new interval $[a, c]$).

### Step-by-Step Iteration Table

| Iteration | $a$ ($f(a)<0$) | $b$ ($f(b)>0$) | Midpoint $c = \frac{a+b}{2}$ | $f(c) = c^2 - 3$ | Sign of $f(c)$ | Next Interval |
|---|---|---|---|---|---|---|
| 1 | `1.000000` | `2.000000` | `1.500000` | `-0.750000` | Negative (`-`) | `[1.5, 2.0]` |
| 2 | `1.500000` | `2.000000` | `1.750000` | `+0.062500` | Positive (`+`) | `[1.5, 1.75]` |
| 3 | `1.500000` | `1.750000` | `1.625000` | `-0.359375` | Negative (`-`) | `[1.625, 1.75]` |
| 4 | `1.625000` | `1.750000` | `1.687500` | `-0.152344` | Negative (`-`) | `[1.6875, 1.75]` |
| 5 | `1.687500` | `1.750000` | `1.718750` | `-0.045898` | Negative (`-`) | `[1.71875, 1.75]` |
| 6 | `1.718750` | `1.750000` | `1.734375` | `+0.008057` | Positive (`+`) | `[1.71875, 1.734375]` |
| 7 | `1.718750` | `1.734375` | `1.726563` | `-0.018982` | Negative (`-`) | `[1.726563, 1.734375]` |
| 8 | `1.726563` | `1.734375` | `1.730469` | `-0.005478` | Negative (`-`) | `[1.730469, 1.734375]` |
| 9 | `1.730469` | `1.734375` | `1.732422` | `+0.001286` | Positive (`+`) | `[1.730469, 1.732422]` |
| 10 | `1.730469` | `1.732422` | `1.731445` | `-0.002098` | Negative (`-`) | `[1.731445, 1.732422]` |

### Final Root & Error Bound

- After $n$ iterations, the maximum error is guaranteed to satisfy:
  $$|x_{\text{true}} - c_n| \le \frac{b_0 - a_0}{2^n} = \frac{2 - 1}{2^n} = \frac{1}{2^n}$$
- At Iteration 9, $c_9 \approx 1.7324$ with interval width $1/2^9 \approx 0.00195$.
- Exact analytical root: $x = \sqrt{3} \approx \mathbf{1.73205}$ (or **$1.732$** to 3 decimal places).

### Why This Works & Why Not

- **Why Bisection is guaranteed to converge:** Every single step halves the bracket length while preserving $f(a) \cdot f(b) < 0$. Even if $f(x)$ has wild slopes, the bracket shrinks strictly to zero at rate $1/2^n$.
- **Why keeping the SAME-sign side completely breaks the answer:** In Iteration 1, $f(1) = -2$ and $f(1.5) = -0.75$ are **both negative**. If you mistakenly kept `[1, 1.5]`, every subsequent midpoint would also be negative, dragging the interval uselessly down to `1.0` where $f(1) = -2 \ne 0$!
- **Why Bisection is slower than Newton-Raphson:** Bisection converges linearly (about 1 decimal digit every 3.3 steps), whereas Newton-Raphson converges quadratically—but Bisection never diverges and needs no derivative $f'(x)$.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Define $f(x) = x^2 - 3$ and check the endpoints: $f(1) = -2 < 0$ and $f(2) = +1 > 0$, proving $f(1)\cdot f(2) < 0$.
2. State the midpoint formula $c = (a + b)/2$ and the opposite-sign replacement rule.
3. Show a clean 6-to-10-row iteration table with columns $a$, $b$, $c$, $f(c)$, and updated interval.
4. State the final approximate root ($x \approx 1.732$, matching $\sqrt{3} \approx 1.73205$).

### High-Yield Exam Traps
1. **Updating the Wrong Endpoint (Fatal Trap!):** Always check the *actual signs* of $f(a)$, $f(b)$, and $f(c)$! Here $f(1) = -2$ and $f(1.5) = -0.75$ have the **same** sign, so $c = 1.5$ replaces $a = 1$, NOT $b = 2$.
2. **Sanity-Checking Your Final Answer:** Always square your final root! Here $1.732^2 = 2.9998 \approx 3$. If your answer squares to `1.0` or `2.0`, you flipped a sign rule in Step 1!
3. **Forgetting to State Stopping Criterion:** In written exams without a given tolerance, run 6–10 iterations (or until 2–3 decimal digits stabilize) and clearly state your approximation and exact check $\sqrt{3} \approx 1.732$.
