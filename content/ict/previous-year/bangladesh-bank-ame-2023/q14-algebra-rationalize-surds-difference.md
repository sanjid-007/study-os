---
id: bb-ame-2023-q14
title: "Algebra: Simplifying Rationalized Surds 4(sqrt(6)+sqrt(2))/(sqrt(6)-sqrt(2)) - (2+sqrt(3))/(2-sqrt(3))"
track: math
trackLabel: Mathematics
subject: algebra
subjectLabel: Algebra
topic: Surds & Rationalizing Denominators
itemType: written
category: previous-year
examSlug: bangladesh-bank-ame-2023
examInstitute: Bangladesh Bank
examPost: Assistant Maintenance Engineer
examYear: 2023
examDate: "2023-02-04"
examAuthority: BIBM
questionOrder: 14
hasErrata: false
inMistakeVault: false
quickSummary: "1. Rationalize the first fraction by multiplying top and bottom by (sqrt(6) + sqrt(2)): 4(sqrt(6)+sqrt(2))^2 / (6 - 2) = 4(8 + 4*sqrt(3)) / 4 = 8 + 4*sqrt(3).\n2. Rationalize the second fraction by multiplying top and bottom by (2 + sqrt(3)): (2 + sqrt(3))^2 / (4 - 3) = 7 + 4*sqrt(3).\n3. Subtract the two simplified terms: (8 + 4*sqrt(3)) - (7 + 4*sqrt(3)) = 1."
memoryHook: "Multiply each ugly square-root bottom by its plus-sign twin: the first fraction cleans up to 8 + 4*sqrt(3), the second cleans up to 7 + 4*sqrt(3), and the two 4*sqrt(3) tails wipe each other out leaving pure 1!"
version: 1
tags:
  - surds
  - rationalization
  - algebra
  - math
  - bangladesh-bank
  - bibm
  - written
---

## Problem Statement

Find the value of:

$$\frac{4(\sqrt{6} + \sqrt{2})}{\sqrt{6} - \sqrt{2}} - \frac{2 + \sqrt{3}}{2 - \sqrt{3}}$$

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Clearing Messy Roots Out of the Bottom of Two Fractions:** Imagine you have two messy-looking fractions with square roots stuck in their denominators. Trying to find a giant common denominator directly looks painful—*but* there is a famous "mirror-twin" trick in algebra!

Whenever you see $(a - b)$ in the bottom of a fraction, multiply both the top and bottom by its opposite-sign twin $(a + b)$. Why? Because $(a - b)(a + b) = a^2 - b^2$ squares *both* terms, instantly deleting every square root in the denominator!

**Scene 2 -- Watching Both Fractions Melt Down Cleanly:**
- **First Fraction:** Multiply top and bottom by $(\sqrt{6} + \sqrt{2})$.
  - Bottom becomes $6 - 2 = 4$, which immediately **cancels the outer `4`** in the numerator!
  - Top becomes $(\sqrt{6} + \sqrt{2})^2 = 6 + 2\sqrt{12} + 2 = 8 + 4\sqrt{3}$ (since $\sqrt{12} = 2\sqrt{3}$).
- **Second Fraction:** Multiply top and bottom by $(2 + \sqrt{3})$.
  - Bottom becomes $2^2 - 3 = 4 - 3 = 1$ (it completely disappears!).
  - Top becomes $(2 + \sqrt{3})^2 = 4 + 4\sqrt{3} + 3 = 7 + 4\sqrt{3}$.

**Scene 3 -- The Grand Cancellation:** Now subtract the second cleaned-up piece from the first:
$$(8 + 4\sqrt{3}) - (7 + 4\sqrt{3}) = 8 - 7 + 4\sqrt{3} - 4\sqrt{3} = \mathbf{1}$$
All the square roots vanish into thin air!

## 2. Connecting the Story to Real Math Terms

| In the Story | Exact Math Term & What It Does |
|---|---|
| Opposite-sign twin $(a + b)$ of $(a - b)$ | **Conjugate Surd** — clears irrational roots from denominators. |
| $(a - b)(a + b) = a^2 - b^2$ | **Difference of Squares Identity**. |
| Simplifying $2\sqrt{12} = 2(2\sqrt{3}) = 4\sqrt{3}$ | **Radical Simplification** (pulling out perfect square factor $4$). |
| Distributing minus over $(7 + 4\sqrt{3})$ | **Parentheses Sign Distribution:** $-(7 + 4\sqrt{3}) = -7 - 4\sqrt{3}$. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Step-by-Step Algebraic Simplification

Let $E = \frac{4(\sqrt{6} + \sqrt{2})}{\sqrt{6} - \sqrt{2}} - \frac{2 + \sqrt{3}}{2 - \sqrt{3}}$.

#### Step 1: Simplify the First Term
Multiply numerator and denominator by the conjugate $(\sqrt{6} + \sqrt{2})$:

$$\frac{4(\sqrt{6} + \sqrt{2})}{\sqrt{6} - \sqrt{2}} \times \frac{\sqrt{6} + \sqrt{2}}{\sqrt{6} + \sqrt{2}} = \frac{4(\sqrt{6} + \sqrt{2})^2}{(\sqrt{6})^2 - (\sqrt{2})^2}$$

$$= \frac{4\left(6 + 2\sqrt{12} + 2\right)}{6 - 2} = \frac{4(8 + 2 \cdot 2\sqrt{3})}{4} = 8 + 4\sqrt{3}$$

*(Alternative fast trick on Term 1: divide numerator & denominator inside the fraction by $\sqrt{2}$ first! $\frac{\sqrt{6} + \sqrt{2}}{\sqrt{6} - \sqrt{2}} = \frac{\sqrt{3} + 1}{\sqrt{3} - 1}$, then rationalize: $\frac{(\sqrt{3}+1)^2}{3 - 1} = \frac{4 + 2\sqrt{3}}{2} = 2 + \sqrt{3}$, and multiply by $4$ -> $4(2 + \sqrt{3}) = 8 + 4\sqrt{3}$!)*

#### Step 2: Simplify the Second Term
Multiply numerator and denominator by the conjugate $(2 + \sqrt{3})$:

$$\frac{2 + \sqrt{3}}{2 - \sqrt{3}} \times \frac{2 + \sqrt{3}}{2 + \sqrt{3}} = \frac{(2 + \sqrt{3})^2}{2^2 - (\sqrt{3})^2}$$

$$= \frac{4 + 4\sqrt{3} + 3}{4 - 3} = \frac{7 + 4\sqrt{3}}{1} = 7 + 4\sqrt{3}$$

#### Step 3: Subtract Term 2 from Term 1

$$E = (8 + 4\sqrt{3}) - (7 + 4\sqrt{3}) = 8 + 4\sqrt{3} - 7 - 4\sqrt{3} = \mathbf{1}$$

### Independent Numerical Sanity Check

Using $\sqrt{6} \approx 2.4495$, $\sqrt{2} \approx 1.4142$, $\sqrt{3} \approx 1.7321$:
- Term 1 $\approx \frac{4(3.8637)}{1.0353} \approx 14.9282$ ($= 8 + 4 \times 1.73205$).
- Term 2 $\approx \frac{3.7321}{0.2679} \approx 13.9282$ ($= 7 + 4 \times 1.73205$).
- Difference $= 14.9282 - 13.9282 = \mathbf{1.0000}$. Exact!

### Why This Works & Why Not

- **Why rationalizing each term separately beats taking a common denominator $(\sqrt{6}-\sqrt{2})(2-\sqrt{3})$:** Taking a cross-multiplied common denominator creates a messy 4-term irrational expression; rationalizing each fraction first produces tiny integer denominators (`4` and `1`) immediately!
- **Why you MUST wrap the second term in parentheses before subtracting:** Writing `8 + 4*sqrt(3) - 7 + 4*sqrt(3)` without parentheses forgets to flip the `+` sign on `4*sqrt(3)` to `-`, wrongly yielding `1 + 8*sqrt(3)` instead of `1`!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Simplify Term 1 explicitly using its conjugate $(\sqrt{6} + \sqrt{2})$, showing $\sqrt{12} = 2\sqrt{3}$ and cancellation of `4 / 4`, arriving at $8 + 4\sqrt{3}$.
2. Simplify Term 2 explicitly using its conjugate $(2 + \sqrt{3})$, arriving at $7 + 4\sqrt{3}$.
3. Subtract with clear parentheses: $(8 + 4\sqrt{3}) - (7 + 4\sqrt{3}) = \mathbf{1}$.

### High-Yield Exam Traps
1. **Forgetting to Distribute the Minus Sign:** Always write `-(7 + 4*sqrt(3)) = -7 - 4*sqrt(3)` so the `+4*sqrt(3)` and `-4*sqrt(3)` cancel cleanly!
2. **Leaving $\sqrt{12}$ Unsimplified:** Always simplify $\sqrt{12} = \sqrt{4 \times 3} = 2\sqrt{3}$ so you spot that $2\sqrt{12} = 4\sqrt{3}$ matches the second term!
3. **Expanding $(a + b)^2$ as $a^2 + b^2$:** Never drop the middle term `$+2ab$`!
