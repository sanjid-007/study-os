---
id: biwta-2023-q6
title: Software Project Decision Tree — Build from Scratch vs. Reuse vs. Buy and Modify
track: ict
trackLabel: ICT & Computer
subject: software-engineering
subjectLabel: Software Engineering
topic: Risk Management & Decision Trees
itemType: written
category: previous-year
examSlug: biwta-ae-cse-2023
examInstitute: BIWTA
examPost: Assistant Engineer (CSE)
examYear: 2023
examDate: "2023-02-24"
examAuthority: BUET
questionOrder: 6
hasErrata: false
inMistakeVault: false
quickSummary: "1. A decision tree starts at a square Decision Node branching into the 3 options: Build from Scratch, Reuse Partial Components, or Buy & Modify.\n2. Each option leads to a circular Chance Node splitting into uncertain outcomes (e.g., Simple vs. Complex / Minor vs. Major changes) with probabilities summing to 1.0 and estimated costs.\n3. Multiply each branch's probability by its cost and sum them to compute Expected Monetary Value (EMV), then choose the option with the lowest expected cost/risk."
memoryHook: "Squares are choices YOU control (Build, Reuse, Buy); circles are dice rolls FATE controls (Easy vs. Hard)—multiply chance by cost on every branch and pick the cheapest path!"
version: 1
tags:
  - software-engineering
  - decision-tree
  - risk-management
  - emv
  - build-vs-buy
  - biwta
  - buet
  - written
---

## Problem Statement

Your company earns a contract to develop a software system for a government agency. The project team is considering three options:
1. **Build** the system from scratch,
2. **Reuse** existing partial-experience components, or
3. **Buy** an available software product and modify it to meet the requirements.

As a system analyst, draw a **decision tree** for this scenario and explain how it helps choose the best option.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Catering a Big Government Banquet:** Imagine your catering company wins a contract to feed `500` government officials next month. You sit down with your head chef to weigh three realistic ways to get the food ready:
1. **Cook everything from scratch:** Total control over taste, but takes huge kitchen staff and time—and if a rare ingredient runs short, costs skyrocket.
2. **Reuse your tried-and-tested base sauces and recipes:** Much faster if the base recipes fit the guests' taste, though minor tweaks might still be needed—or major rework if the officials reject the spice level.
3. **Buy ready-made catering dishes and customize them:** Super cheap if only light seasoning changes are needed, but very expensive if the dishes do not meet strict official standards and need a full overhaul.

**Scene 2 -- Drawing a Forking Road Map:** Instead of guessing blindly, you sketch a branching road map from left to right:
- At the start, you draw a **square box** because *you* choose which of the 3 roads to take.
- Down each road, you draw a **round circle** because *luck and project uncertainty* decide whether things go smoothly (`Easy / Minor changes`) or hit snags (`Complex / Major changes`).
- On every outcome twig, you write two numbers: how likely it is (say, `70%` vs `30%`, always adding up to `100%`) and how much money it will cost.

**Scene 3 -- Picking the Smartest Bet:** For each of the 3 roads, you compute the weighted average cost (`probability × cost`, added across its twigs). The road with the lowest average cost—while still meeting quality and deadlines—wins the vote!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Square box where your team picks Build, Reuse, or Buy | **Decision Node (`[]`)** — a strategic choice under management's control. |
| Round circle where fate decides smooth vs. difficult outcome | **Chance / Uncertainty Node (`()`)** — probabilistic project outcomes outside direct control. |
| Percentage likelihood written on each twig | **Branch Probability ($P$)** — probabilities leaving any chance node must sum to `1.0` (`100%`). |
| Dollar/Taka cost at the right end of each twig | **Leaf / Payoff / Cost Node** — total projected cost (or loss) if that path occurs. |
| Weighted average cost of a road | **Expected Monetary Value (EMV)** $= \sum (P_i \times \text{Cost}_i)$. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Decision Tree Diagram (Build vs. Reuse vs. Buy & Modify)

```text
                                           |-- Smooth (P = 0.70) ---------> Cost: $500k
                                           |
                       |-- Build ----------(O)
                       |   from Scratch    |
                       |                   |-- Complex/Delays (P = 0.30) -> Cost: $750k
                       |
                       |                   |-- Minor Changes (P = 0.40) --> Cost: $275k
                       |                   |
[ Decision:       ] ---|-- Reuse ----------(O)
[ Govt System     ]    |   Components      |
[ Strategy        ]    |                   |-- Major Changes (P = 0.60) --> Cost: $450k
                       |
                       |                   |-- Minor Mods (P = 0.60) -----> Cost: $300k
                       |                   |
                       |-- Buy & ----------(O)
                           Modify          |
                                           |-- Major Overhaul (P = 0.40) -> Cost: $550k

Legend:  [ ] = Decision Node    (O) = Chance Node
```

### Worked Expected Cost (EMV) Evaluation

Using the representative software engineering estimates shown above, we compute the **Expected Cost** of each strategy:

1. **Option 1 — Build from Scratch:**
   $$\text{EMV}_{\text{Build}} = (0.70 \times \$500\text{k}) + (0.30 \times \$750\text{k}) = \$350\text{k} + \$225\text{k} = \mathbf{\$575\text{k}}$$

2. **Option 2 — Reuse Partial-Experience Components:**
   $$\text{EMV}_{\text{Reuse}} = (0.40 \times \$275\text{k}) + (0.60 \times \$450\text{k}) = \$110\text{k} + \$270\text{k} = \mathbf{\$380\text{k}}$$

3. **Option 3 — Buy Available Product & Modify:**
   $$\text{EMV}_{\text{Buy}} = (0.60 \times \$300\text{k}) + (0.40 \times \$550\text{k}) = \$180\text{k} + \$220\text{k} = \mathbf{\$400\text{k}}$$

### Strategic Comparison Summary

| Option | Key Strength | Key Risk | Expected Cost (Example) |
|---|---|---|---|
| **Build from Scratch** | 100% tailored to government rules; full source ownership | Highest cost & longest schedule | \$575k |
| **Reuse Components** | Lower cost; team already understands core modules | Integration friction if requirements diverge | **\$380k (Lowest)** |
| **Buy & Modify (COTS)** | Fastest initial deployment | Vendor lock-in; costly customization if source is closed | \$400k |

Based on this quantitative analysis, **Reusing existing partial-experience components** yields the lowest expected cost (\$380k), making it the recommended baseline strategy—provided schedule and government security/ownership requirements are met.

### Why This Works & Why Not

- **Why a Decision Tree beats a simple pros-and-cons list:** A pros-and-cons list ignores *how likely* each risk is and *how expensive* it would be. A decision tree forces analysts to combine probability and financial impact into one comparable number (EMV).
- **Why probabilities at every Chance Node MUST sum to `1.0`:** Every chance node represents a complete set of mutually exclusive outcomes (e.g., `Minor` vs. `Major`). If the percentages sum to `0.90` or `1.20`, the weighted average is mathematically invalid.
- **Why qualitative factors still matter:** Even if Buy & Modify came out slightly cheaper, a government defense or national ID contract might legally forbid third-party vendor lock-in, tipping the final choice toward Reuse or Build.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Draw the tree cleanly from left to right using standard notation: **Square (`[]`)** for the root Decision Node and **Circles (`()`)** for Chance Nodes.
2. Show all three required branches from the question: **Build from Scratch**, **Reuse Existing Components**, and **Buy & Modify**.
3. Attach realistic outcome sub-branches (`Minor/Simple` vs. `Major/Complex`) with probabilities summing to `1.0` at every circle and sample cost figures at the leaves.
4. Compute the **Expected Cost (EMV)** for all three branches and conclude with a clear analyst recommendation.

### High-Yield Exam Traps
1. **Using Circles for Everything:** Mixing up Decision Nodes (squares) and Chance Nodes (circles) is the #1 notation mistake graders penalize.
2. **Probabilities Not Summing to 1.0:** Always double-check that every circle's outgoing probabilities add up to exactly `1.00` (e.g., `0.40 + 0.60 = 1.00`).
3. **Drawing an Empty Skeleton with No Decision Logic:** Even when numbers are not supplied in the prompt, adding clean illustrative probabilities/costs and showing the EMV formula turns a bare sketch into a full-marks software engineering answer.
