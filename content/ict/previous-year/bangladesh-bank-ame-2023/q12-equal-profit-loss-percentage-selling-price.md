---
id: bb-ame-2023-q12
title: "Arithmetic: Equal Profit & Loss Percentage — Find Selling Price for 25% Profit"
track: math
trackLabel: Mathematics
subject: arithmetic
subjectLabel: Arithmetic
topic: Profit & Loss
itemType: written
category: previous-year
examSlug: bangladesh-bank-ame-2023
examInstitute: Bangladesh Bank
examPost: Assistant Maintenance Engineer
examYear: 2023
examDate: "2023-02-04"
examAuthority: BIBM
questionOrder: 12
hasErrata: false
inMistakeVault: false
quickSummary: "1. When the percentage profit at selling price SP1 equals the percentage loss at selling price SP2 (on the same cost price CP), CP is simply the exact midpoint: CP = (SP1 + SP2) / 2.\n2. Here CP = (1920 + 1280) / 2 = 3200 / 2 = Tk. 1600.\n3. To earn a 25% profit, Selling Price = 1600 x 1.25 = Tk. 2000."
memoryHook: "If going up to 1920 gains the exact same percent as dropping down to 1280 loses, the Cost Price sits dead in the middle at 1600—then add a quarter (400) to sell at Tk. 2000!"
version: 1
tags:
  - profit-and-loss
  - percentage
  - arithmetic
  - math
  - bangladesh-bank
  - bibm
  - written
---

## Problem Statement

The **percentage profit** earned by selling an article for **Tk. $1{,}920$** is equal to the **percentage loss** incurred by selling the same article for **Tk. $1{,}280$**. At what price should the article be sold to make a **$25\%$ profit**?

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- A Shopkeeper's Price Number Line:** Imagine a shopkeeper buys a watch at a mystery Cost Price ($CP$) and puts it on a straight price ruler.
- Selling it to the right at **Tk. `1,920`** earns a certain percentage profit above $CP$.
- Selling it to the left at **Tk. `1,280`** causes the *exact same* percentage loss below $CP$.

**Scene 2 -- Why the Cost Price Must Sit Dead in the Middle:** Since both percentage profit and percentage loss are measured out of the **exact same Cost Price**, having the same *percentage* means the Taka distance above $CP$ (`1920 - CP`) equals the exact Taka distance below $CP$ (`CP - 1280`)! That puts $CP$ dead-center between `1,280` and `1,920`:
$$CP = \frac{1920 + 1280}{2} = \frac{3200}{2} = 1600 \text{ Taka}$$
Check it! Above `1,600` by `320` is `1,920` (`+20%`). Below `1,600` by `320` is `1,280` (`-20%`). Perfectly balanced!

**Scene 3 -- Marking Up by 25%:** Now the shopkeeper wants a `25%` (one-quarter) profit on his `1,600`-Taka watch. One-quarter of `1,600` is `400` Taka. Add `1,600 + 400`, and he should tag the watch at **Tk. `2,000`**!

## 2. Connecting the Story to Real Math Terms

| In the Story | Exact Math Term & What It Does |
|---|---|
| Mystery purchase price | **Cost Price ($CP$)** — always the base ($100\%$) for both profit% and loss%. |
| Same Taka distance above and below $CP$ | **Midpoint Property:** $\frac{SP_1 - CP}{CP} = \frac{CP - SP_2}{CP} \implies CP = \frac{SP_1 + SP_2}{2}$. |
| Adding one-quarter (`25%`) profit to $CP$ | **Target Selling Price:** $SP = CP \times \left(1 + \frac{25}{100}\right) = 1.25 \times CP$. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Step-by-Step Mathematical Solution

Let the Cost Price of the article be $CP$ Taka.

1. **Equate Percentage Profit and Percentage Loss:**
   $$\text{Profit } \% = \frac{1920 - CP}{CP} \times 100, \qquad \text{Loss } \% = \frac{CP - 1280}{CP} \times 100$$

   Setting them equal:
   $$\frac{1920 - CP}{CP} \times 100 = \frac{CP - 1280}{CP} \times 100$$

   Cancel $\frac{100}{CP}$ from both sides ($CP > 0$):
   $$1920 - CP = CP - 1280$$
   $$2 \cdot CP = 1920 + 1280 = 3200$$
   $$CP = \frac{3200}{2} = \mathbf{1{,}600 \text{ Taka}}$$

2. **Find Selling Price for a $25\%$ Profit:**
   $$SP = CP + 25\% \text{ of } CP = 1600 \times \frac{125}{100} = 1600 \times \frac{5}{4} = 400 \times 5 = \mathbf{2{,}000 \text{ Taka}}$$

### Independent Verification

- Selling at `1,920`: Profit $= 1920 - 1600 = 320 \implies \frac{320}{1600} \times 100\% = \mathbf{20\%}$.
- Selling at `1,280`: Loss $= 1600 - 1280 = 320 \implies \frac{320}{1600} \times 100\% = \mathbf{20\%}$. (Equal!)
- Selling at `2,000`: Profit $= 2000 - 1600 = 400 \implies \frac{400}{1600} \times 100\% = \mathbf{25\%}$. Exact match!

### Why This Works & Why Not

- **Why the shortcut $CP = \frac{SP_1 + SP_2}{2}$ ALWAYS works when `% profit = % loss`:** Because both percentages share the exact same denominator $CP$, cancelling $CP$ reduces the equation strictly to equal absolute profit and loss ($SP_1 - CP = CP - SP_2$), which is always the arithmetic mean of $SP_1$ and $SP_2$.
- **When that shortcut does NOT work:** If the question says *"profit% is **twice** the loss%"*, you cannot take the simple average—you must write $SP_1 - CP = 2(CP - SP_2)$ and solve ($3CP = SP_1 + 2SP_2$).

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Write out the full equality $\frac{1920 - CP}{CP} \times 100 = \frac{CP - 1280}{CP} \times 100$ (takes 2 lines and shows complete rigor in a written exam!).
2. Cancel $\frac{100}{CP}$, solve $2CP = 3200 \implies CP = 1600\text{ Tk}$.
3. Compute $SP = 1600 \times 1.25 = \mathbf{2{,}000\text{ Tk}}$ and box the final answer.

### High-Yield Exam Traps
1. **Stopping at `CP = 1600`:** Always finish Step 2 to compute the `25%` profit selling price (**Tk. 2,000**)!
2. **Computing `25%` on `1920` Instead of `1600`:** Profit percentage is ALWAYS calculated on **Cost Price (`1600`)**, never on a previous Selling Price (`1920`).
3. **Writing `CP - 1920` Instead of `1920 - CP`:** Profit is `SP - CP`; Loss is `CP - SP`.
