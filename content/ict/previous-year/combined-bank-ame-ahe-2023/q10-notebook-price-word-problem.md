---
id: cb-ame-2023-q10
title: Finding Original Price of Each Notebook (Rs. 300 Budget Word Problem)
track: math
trackLabel: Mathematics
subject: algebra
subjectLabel: Algebra & Word Problems
topic: Price, Quantity & Quadratic Equations
category: previous-year
itemType: written
difficulty: easy
examSlug: combined-bank-ame-ahe-2023
examInstitute: Combined Bank
examPost: Assistant Maintenance / Hardware Engineer
examYear: 2023
examDate: "2023-11-23"
examAuthority: BIBM
questionOrder: 10
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: "1. Let the original price of each notebook be x (Rs.). With Rs. 300, the man buys 300/x notebooks originally and 300/(x + 5) notebooks if each costs Rs. 5 more.\n2. Setting the quantity drop to 10: 300/x - 300/(x + 5) = 10  =>  divide by 10  =>  30/x - 30/(x + 5) = 1  =>  x^2 + 5x - 150 = 0  =>  (x + 15)(x - 10) = 0.\n3. Original price x = Rs. 10 (check: 300/10 = 30 notebooks; at Rs. 15 each, 300/15 = 20 notebooks — exactly 10 fewer!)."
memoryHook: "Fixed Rs. 300 budget: divide 300/x - 300/(x+5) = 10 by 10 right away to get x^2 + 5x - 150 = 0, giving Rs. 10 (30 books) vs Rs. 15 (20 books)!"
tags:
  - algebra
  - quadratic-equation
  - word-problem
  - math
  - combined-bank
  - bibm
  - written
---

## Problem Statement

A man could buy a certain number of notebooks for **Rs. 300**. If each notebook cost **Rs. 5 more**, he could have bought **10 notebooks less** for the same amount. Find the **price of each notebook**.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Shopping With a Fixed 300-Rupee Note:** Imagine Karim walks into a stationery store holding one crisp **Rs. 300** budget to buy notebooks for a local school. Whatever the shopkeeper charges per notebook, the number of notebooks Karim walks out with is simply `300 divided by the price of one notebook`.

**Scene 2 -- The Price Hike Comparison:** Suddenly the shopkeeper says, *"Wait—if paper prices go up by **Rs. 5 per notebook**, your exact same Rs. 300 will buy you **10 fewer notebooks**!"* Think about easy pairs of prices separated by Rs. 5 that divide 300 cleanly:
- If each notebook costs **Rs. 10**, Rs. 300 buys **30 notebooks**.
- Raise the price by Rs. 5 to **Rs. 15**, and Rs. 300 buys **20 notebooks**.
- How many fewer notebooks is that? $30 - 20 = \mathbf{10\text{ notebooks}}$! Perfect match! Now let's prove it cleanly using algebra so you get full written-exam marks.

## 2. Connecting the Story to Real Math Terms

| In the Story | Exact Math Term & Expression |
|---|---|
| Fixed shopping budget | Total Cost $= \text{Rs. } 300$ |
| Original price of one notebook | Unknown variable $x$ (where $x > 0$) |
| Original number of notebooks bought | $\frac{300}{x}$ |
| Increased price (Rs. 5 more per notebook) | $x + 5$ |
| New smaller number of notebooks bought | $\frac{300}{x + 5}$ |
| Drop of 10 notebooks for the same Rs. 300 | $\frac{300}{x} - \frac{300}{x + 5} = 10$ |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Step-by-Step Algebraic Solution

Let the original price of each notebook be $\text{Rs. } x$ (with $x > 0$).
- Original quantity bought for $\text{Rs. } 300$: $\frac{300}{x}$
- New price per notebook after $\text{Rs. } 5$ increase: $\text{Rs. } (x + 5)$
- New quantity bought for $\text{Rs. } 300$: $\frac{300}{x + 5}$

**Step 1: Set up the equation**
$$\frac{300}{x} - \frac{300}{x + 5} = 10$$

**Step 2: Divide both sides by $10$ first to keep numbers tiny and error-free**
$$\frac{30}{x} - \frac{30}{x + 5} = 1$$

**Step 3: Combine fractions over the common denominator $x(x + 5)$**
$$30\left(\frac{(x + 5) - x}{x(x + 5)}\right) = 1$$
$$\frac{30 \times 5}{x^2 + 5x} = 1$$
$$\frac{150}{x^2 + 5x} = 1$$

**Step 4: Rearrange into standard quadratic form**
$$x^2 + 5x - 150 = 0$$

**Step 5: Factor the quadratic**
Find two numbers whose product is $-150$ and sum is $+5$:
$$15 \times (-10) = -150 \quad \text{and} \quad 15 + (-10) = +5$$
$$(x + 15)(x - 10) = 0$$

Thus $x = -15$ or $x = 10$. Since price cannot be negative, reject $x = -15$:
$$x = \mathbf{\text{Rs. } 10}$$

### Verification Check
- At **Rs. 10** per notebook: $\frac{300}{10} = 30\text{ notebooks}$.
- At **Rs. 15** per notebook ($10 + 5$): $\frac{300}{15} = 20\text{ notebooks}$.
- Difference: $30 - 20 = \mathbf{10\text{ notebooks less}}$. Exact match!

### Why This Works & Why Not

- **Why dividing by 10 at Step 2 is a killer exam habit:** Working with $x^2 + 5x - 150 = 0$ is instant to factor mentally ($15 \times 10 = 150$), whereas skipping the division leaves $10x^2 + 50x - 1500 = 0$ where careless arithmetic mistakes happen much more easily!
- **Why $\frac{300}{x}$ MUST come before $\frac{300}{x + 5}$:** Lower price buys **more** notebooks, so $\frac{300}{x} > \frac{300}{x+5}$. Putting the larger fraction first keeps the difference positive ($+10$).

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Declare: *"Let the original price of each notebook = Rs. $x$."*
2. Express original quantity ($\frac{300}{x}$) and new quantity ($\frac{300}{x+5}$).
3. Write $\frac{300}{x} - \frac{300}{x+5} = 10$, simplify cleanly by dividing by $10$ to get $x^2 + 5x - 150 = 0$.
4. Factor $(x + 15)(x - 10) = 0$, explicitly reject $x = -15$ (*"price cannot be negative"*), and box the final answer: **Rs. 10**.

### High-Yield Exam Traps
1. **Answering the *number* of notebooks (`30`) instead of the *price* (`Rs. 10`):** Always re-read the last sentence: *"Find the **price** of each notebook."*
2. **Answering the increased price (`Rs. 15`) instead of the original price (`Rs. 10`):** The question says *"If each notebook cost Rs. 5 more, he could have bought..."* (hypothetical condition), so the actual current price is the original price, **Rs. 10**.
3. **Forgetting to state why $x = -15$ is discarded:** Examiners deduct half a mark in written math if you drop a negative root without writing *"Since price cannot be negative, $x = 10$."*
