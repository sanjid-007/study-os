---
id: c2b-oit-2024-q5
title: Probability That the Sum of Two Unbiased Dice Is 7
track: math
trackLabel: Mathematics
subject: probability
subjectLabel: Combinatorics & Probability
topic: Classical Probability -- Two Dice Sum
itemType: written
category: previous-year
examSlug: combined-2-bank-officer-it-2024
examInstitute: Combined 2 Bank (Sonali & Janata)
examPost: Officer (IT)
examYear: 2024
examDate: "2024-10-04"
examAuthority: BIBM
questionOrder: 5
hasErrata: false
inMistakeVault: false
quickSummary: "1. Two fair 6-sided dice have 6 x 6 = 36 equally likely ordered outcomes (d1, d2).\n2. Exactly 6 ordered pairs sum to 7: (1,6), (2,5), (3,4), (4,3), (5,2), and (6,1) -- one winning partner for every possible face on Die 1.\n3. Probability = 6 / 36 = 1/6 (about 16.67%), making 7 the single most likely sum of two dice."
memoryHook: "Paint Die 1 red and Die 2 blue: no matter what number lands on the red die (1 through 6), there is ALWAYS exactly 1 matching number on the blue die to make 7 -- so 1 chance in 6!"
version: 1
tags:
  - math
  - probability
  - dice
  - combinatorics
  - combined-2-bank
  - bibm
  - written
---

## Problem Statement

If you throw **two unbiased dice** (each with six sides) together, what is the **probability that the sum of the two upward faces will be 7**? Explain your answer.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: The Red Die and the Blue Die.** Imagine two friends playing Ludo using one **Red die** and one **Blue die** (both completely fair, numbered 1 to 6). Even if you toss them at the exact same instant, they are two separate physical cubes -- getting Red `2` + Blue `5` is a totally different roll from getting Red `5` + Blue `2`!

**Scene 2: Counting Every Possible Landing.** The Red die can land in `6` ways, and for each of those, the Blue die can also land in `6` ways. Picture a neat `6 x 6` checkerboard of all possible landings: that gives **`6 x 6 = 36` equally likely squares**.

**Scene 3: The Magic Partner Trick for Sum = 7.** Now watch something magical about the number `7`:
- If Red lands on `1`, Blue needs `6` to make `7`.
- If Red lands on `2`, Blue needs `5`.
- If Red lands on `3`, Blue needs `4`.
- If Red lands on `4`, Blue needs `3`.
- If Red lands on `5`, Blue needs `2`.
- If Red lands on `6`, Blue needs `1`.

Notice that **no matter what the Red die rolls**, there is **always** exactly `1` winning number waiting on the Blue die! That lights up **`6` winning squares** out of `36` total squares -- which reduces cleanly to **`1` out of `6`**!

## 2. Connecting the Story to Real Math Terms

| In the Story | Exact Math Term & Formula |
|---|---|
| All `36` squares on the Red-vs-Blue grid | **Sample Space ($S$)** with total outcomes $n(S) = 6 \times 6 = 36$ |
| Fair, unweighted cubes | **Equally Likely / Equiprobable Outcomes** (uniform probability) |
| The `6` winning pairs that add to 7 | **Favorable Event ($E$)** with $n(E) = 6$ |
| Winning squares divided by total squares | **Classical Probability**: $P(E) = \frac{n(E)}{n(S)} = \frac{6}{36} = \frac{1}{6}$ |
| Red `2` + Blue `5` vs. Red `5` + Blue `2` | **Ordered Pairs** $(d_1, d_2)$ distinguishing the two dice |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Step 1: Determine the Sample Space ($S$)

Each unbiased die has 6 equally likely outcomes: $\{1, 2, 3, 4, 5, 6\}$. Since the two dice are independent, the sample space consists of all ordered pairs $(d_1, d_2)$:

$$n(S) = 6 \times 6 = 36$$

### Step 2: Identify Favorable Outcomes ($E$)

Let $E$ be the event that $d_1 + d_2 = 7$:

$$E = \{(1, 6),\ (2, 5),\ (3, 4),\ (4, 3),\ (5, 2),\ (6, 1)\}$$

Counting the ordered pairs gives:

$$n(E) = 6$$

### Visual $6 \times 6$ Sum Grid (Diagonal of 7s)

```text
Die 1 \ Die 2 |  1   2   3   4   5   6
--------------+------------------------
      1       |  2   3   4   5   6  [7]
      2       |  3   4   5   6  [7]  8
      3       |  4   5   6  [7]  8   9
      4       |  5   6  [7]  8   9  10
      5       |  6  [7]  8   9  10  11
      6       | [7]  8   9  10  11  12
```

The `[7]` entries form the entire main anti-diagonal of length `6`.

### Step 3: Compute the Probability

$$P(\text{Sum} = 7) = \frac{n(E)}{n(S)} = \frac{6}{36} = \mathbf{\frac{1}{6}} \approx 0.1667 \text{ (or } 16.67\%\text{)}$$

### Quick Reference: Complete Sum Distribution of Two Fair Dice

| Sum | 2 | 3 | 4 | 5 | 6 | **7** | 8 | 9 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| **Ways out of 36** | 1 | 2 | 3 | 4 | 5 | **6** | 5 | 4 | 3 | 2 | 1 |

### Why This Works & Why Not

- **Why the 1-line shortcut works:** Whatever value $d_1 \in \{1, 2, 3, 4, 5, 6\}$ lands on the first die, the required second die value $7 - d_1$ is *always* inside $\{1, 2, 3, 4, 5, 6\}$. Since $P(d_2 = 7 - d_1) = \frac{1}{6}$ for every possible $d_1$, the total probability is immediately $\frac{1}{6}$.
- **Why you MUST count $(1, 6)$ and $(6, 1)$ separately (even if both dice look identical!):** Two physical dice are still two separate random experiments. Treating $\{1, 6\}$ as a single unordered pair would wrongly treat outcomes like $(1, 6)$ and $(3, 3)$ as equally likely, when in reality $(1, 6)$ occurs twice as often as $(3, 3)$! Always use the **36 ordered pairs** so every elementary outcome has equal weight $\frac{1}{36}$.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Checklist
1. State total possible outcomes: $n(S) = 6 \times 6 = 36$ equally likely ordered pairs.
2. Explicitly list all 6 favorable pairs: $(1,6), (2,5), (3,4), (4,3), (5,2), (6,1) \implies n(E) = 6$.
3. Apply $P(E) = \frac{n(E)}{n(S)} = \frac{6}{36} = \frac{1}{6}$ and state the final simplified fraction clearly.

### High-Yield Traps to Avoid
1. **Counting Only 3 Unordered Pairs ($\{1,6\}, \{2,5\}, \{3,4\}$):** Dividing $3 / 36 = 1/12$ is a classic mistake -- you MUST count ordered pairs so $(1,6)$ and $(6,1)$ are both included!
2. **Assuming 11 Sums Mean $P = 1/11$:** The possible sums (`2` through `12`) are NOT equally likely; `2` happens in only 1 way while `7` happens in 6 ways.
3. **Leaving the Fraction Unsimplified:** Always reduce $\frac{6}{36}$ to $\frac{1}{6}$.
