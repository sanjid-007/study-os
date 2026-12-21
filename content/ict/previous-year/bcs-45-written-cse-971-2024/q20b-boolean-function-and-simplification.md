---
id: bcs45-cse-q20b
title: Boolean Function & Simplification of F = A'B'C + A'BC + AB'
track: ict
trackLabel: ICT & Computer
subject: digital-logic
subjectLabel: Digital Logic Design
topic: Boolean Algebra Laws, Minimization & K-Map Verification
itemType: written
category: previous-year
examSlug: bcs-45-written-cse-971-2024
examInstitute: 45th BCS (BPSC)
examPost: Written Technical (CSE-971)
examYear: 2024
examDate: "2024-01-31"
examAuthority: BPSC
questionOrder: 6
hasErrata: false
inMistakeVault: false
quickSummary: "1. A Boolean function maps n binary variables (0 or 1) to a single binary output using logical operators (AND, OR, NOT) and constants.\n2. Factor A'C from the first two terms: F = A'C(B' + B) + AB' = A'C(1) + AB' = A'C + AB'.\n3. K-map and truth table confirm A'C + AB' is minimal (2 essential prime implicants covering m1, m3, m4, m5; B'C is a redundant consensus term)."
memoryHook: "If a vault unlocks whenever Switch A is OFF and Switch C is ON regardless of whether Switch B is OFF or ON (A'B'C + A'BC), Switch B has zero vote -- snip B out to get A'C + AB'."
version: 2
tags:
  - digital-logic
  - boolean-algebra
  - simplification
  - k-map
  - bcs-45
  - bpsc
  - written
---

## Problem Statement

What is a Boolean function? How can we simplify the following Boolean function?

$$F = A'B'C + A'BC + AB'$$

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine a bank manager installing a special security lock on a vault door controlled by three simple wall switches labeled **Switch A**, **Switch B**, and **Switch C**. Each wall switch can only ever be in one of two positions -- **UP (ON)** or **DOWN (OFF)** -- and the vault door itself can only ever end up in one of two states -- **OPEN** or **LOCKED**.

**Scene 1 -- What a Two-State Decision Rule Really Is:**
Any completely clear instruction sheet that looks at the UP/DOWN settings of those three switches and tells the lock *"OPEN"* or *"STAY LOCKED"* is a **two-state decision rule**. You can write that rule down in three ways that all mean the exact same thing: as a written sentence of switch combos, as a complete chart checking all 8 possible switch combos, or as actual copper wiring behind the wall.

**Scene 2 -- The Overcomplicated Three-Combo Wiring Sheet:**
The first electrician hired to wire the vault wrote down **three separate combos** that unlock the door (if *any* one of the three combos matches, the door unlocks):
- **Combo 1:** Unlock if **A is DOWN**, **B is DOWN**, and **C is UP**.
- **Combo 2:** Unlock if **A is DOWN**, **B is UP**, and **C is UP**.
- **Combo 3:** Unlock if **A is UP** and **B is DOWN** (C does not matter at all).

**Scene 3 -- Spotting the Useless Switch & Cutting Hardware in Half:**
Before paying for all that wiring, a sharp inspector compares Combo 1 and Combo 2 side by side:
- Suppose **A is DOWN** and **C is UP**.
- What happens if Switch B is DOWN? Combo 1 unlocks the door!
- What happens if Switch B is UP? Combo 2 ALSO unlocks the door!

Wait a minute! Switch B only has *two* positions in the entire world (DOWN or UP), and the door unlocks in **both** of them! That means whenever A is DOWN and C is UP, Switch B has **absolutely no vote** -- wiring Switch B into Combos 1 and 2 was completely pointless! The inspector snips Switch B straight out of Combos 1 and 2, collapsing them into ONE clean rule: **"A is DOWN and C is UP"**.

Combined with Combo 3 (**"A is UP and B is DOWN"**), the whole vault now needs only **two short rules instead of three**, behaves 100% identically for all 8 switch combinations, uses half the wiring, costs less money, and unlocks faster!

**Scene 4 -- Why Adding One More "Clever" Rule Wastes Wire:**
An apprentice peeks at the two remaining rules and asks: *"Hey, notice that whenever B is DOWN and C is UP, the door always opens too -- should we add a third rule for 'B is DOWN and C is UP'?"* The inspector smiles and checks: if B is DOWN and C is UP, then either A is DOWN (Rule 1 ALREADY opens the door!) or A is UP (Rule 2 ALREADY opens the door!). Adding that extra rule never unlocks a single new case -- it is pure clutter! So those two short rules cannot be trimmed any further.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Wall switches (UP/DOWN) controlling a vault (OPEN/LOCKED) | **Boolean Function ($F: \{0,1\}^n \to \{0,1\}$):** Maps binary inputs (`0`/`1`) to a binary output via AND ($\cdot$), OR ($+$), and NOT ($'$). |
| Written rule, 8-combo chart, and copper wall wiring | **Three Equivalent Representations:** Algebraic expression, Truth Table ($2^n$ rows), and Digital Logic Gate Circuit. |
| Original three unlocking combos | **Original SOP Expression:** $F = A'B'C + A'BC + AB'$ (3 product terms, 8 literals). |
| Spotting that A DOWN & C UP appear in both Combo 1 and Combo 2 | **Distributive Law (Factoring):** $A'B'C + A'BC = A'C(B' + B)$. |
| Switch B being DOWN or UP covers 100% of possibilities | **Complement Law ($B' + B = 1$) & Identity Law ($X \cdot 1 = X$):** Eliminates the redundant literal $B$, collapsing $A'C(B' + B)$ to $A'C$. |
| Two final rules that unlock all exact same cases | **Minimal Sum-of-Products (SOP):** $F = A'C + AB'$ (2 product terms, 4 literals -- 50% literal savings!). |
| Apprentice's unnecessary extra rule ("B DOWN and C UP") | **Redundant Consensus Term ($B'C$):** Already covered by essential prime implicants $A'C$ and $AB'$ ($XY + X'Z + YZ = XY + X'Z$). |
| Less copper wire, lower cost, faster unlocking | **Hardware Minimization Benefits:** Fewer logic gates, smaller silicon area, lower power draw, and shorter propagation delay. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Part 1: Formal Definition of a Boolean Function

A **Boolean function** is an algebraic expression constructed from binary variables (each taking values strictly in $\{0, 1\}$), binary constants (`0`, `1`), and Boolean operators (**AND** $\cdot$, **OR** $+$, **NOT** $'$ or $\overline{\phantom{x}}$) that maps every $n$-bit input tuple to a single binary output:

$$F: \{0, 1\}^n \to \{0, 1\}$$

Every Boolean function can be expressed equivalently as:
1. An **algebraic Boolean expression**,
2. A **truth table** with $2^n$ input rows, or
3. A **combinational logic gate diagram**.

### Part 2: Step-by-Step Algebraic Simplification

Given:
$$F = A'B'C + A'BC + AB'$$

| Step | Resulting Expression | Boolean Algebra Law Applied |
|---|---|---|
| 1 | $F = A'B'C + A'BC + AB'$ | Given expression |
| 2 | $F = A'C(B' + B) + AB'$ | **Distributive Law** (factor common term $A'C$) |
| 3 | $F = A'C \cdot 1 + AB'$ | **Complement Law** ($B' + B = 1$) |
| 4 | $F = \mathbf{A'C + AB'}$ | **Identity Law** ($X \cdot 1 = X$) |

**Final Minimal Expression:**
$$F = A'C + AB'$$

### Independent Proof #1: Karnaugh Map (Proving True Minimality)

Convert $AB'$ to canonical minterms: $AB' = AB'(C' + C) = AB'C' + AB'C$. Thus $F = \sum m(1, 3, 4, 5)$:

```text
           BC
        00   01   11   10
      +----+----+----+----+
A = 0 |  0 |  1 |  1 |  0 |   <-- Group 1 (m1, m3) = A'C  (Essential: solely covers m3)
      +----+----+----+----+
A = 1 |  1 |  1 |  0 |  0 |   <-- Group 2 (m4, m5) = AB'  (Essential: solely covers m4)
      +----+----+----+----+
```

- **Group 1 (`m1, m3` -> $A'C$):** Essential Prime Implicant because `m3` (`011`) belongs to no other valid group.
- **Group 2 (`m4, m5` -> $AB'$):** Essential Prime Implicant because `m4` (`100`) belongs to no other valid group.
- All four `1` cells (`m1, m3, m4, m5`) are completely covered by just these two groups. The vertical pair (`m1, m5` -> $B'C$) is the **redundant consensus term** and must NOT be added. Therefore, $F = A'C + AB'$ is **provably minimal**!

### Independent Proof #2: Complete 8-Row Truth Table Verification

| Minterm | $A$ | $B$ | $C$ | $A'B'C$ | $A'BC$ | $AB'$ | Original $F$ | $A'C$ | $AB'$ | Simplified $A'C + AB'$ | Match? |
|---|---|---|---|---|---|---|---|---|---|---|---|
| $m_0$ | `0` | `0` | `0` | `0` | `0` | `0` | `0` | `0` | `0` | `0` | Yes |
| $m_1$ | `0` | `0` | `1` | `1` | `0` | `0` | **`1`** | `1` | `0` | **`1`** | Yes |
| $m_2$ | `0` | `1` | `0` | `0` | `0` | `0` | `0` | `0` | `0` | `0` | Yes |
| $m_3$ | `0` | `1` | `1` | `0` | `1` | `0` | **`1`** | `1` | `0` | **`1`** | Yes |
| $m_4$ | `1` | `0` | `0` | `0` | `0` | `1` | **`1`** | `0` | `1` | **`1`** | Yes |
| $m_5$ | `1` | `0` | `1` | `0` | `0` | `1` | **`1`** | `0` | `1` | **`1`** | Yes |
| $m_6$ | `1` | `1` | `0` | `0` | `0` | `0` | `0` | `0` | `0` | `0` | Yes |
| $m_7$ | `1` | `1` | `1` | `0` | `0` | `0` | `0` | `0` | `0` | `0` | Yes |

### Hardware Cost Comparison (Before vs. After)

| Metric | Original $A'B'C + A'BC + AB'$ | Simplified $A'C + AB'$ | Savings |
|---|---|---|---|
| **Product Terms** | 3 | **2** | -33% |
| **Literal Inputs** | 8 | **4** | **-50%** |
| **AND Gates** | Two 3-input + one 2-input | Two 2-input | Simpler gates |
| **OR Gate** | One 3-input | One 2-input | Smaller & faster |

### Why This Works & Why Not Other Approaches

- **Why Combine Algebraic Laws + K-Map Check:** Algebraic manipulation is fast and direct for small expressions, yet by itself algebra doesn't visually prove you didn't miss one more reduction. A 10-second K-map confirms all essential prime implicants visually.
- **Why Not Use K-Maps for 7+ Variables:** K-maps shine up to 4 variables (tolerable up to 5–6), beyond which visual adjacency breaks down -- computer EDA tools switch to algorithmic methods like **Quine-McCluskey** or **Espresso**.
- **Why Not Add the Consensus Term $B'C$:** While $A'C + AB' + B'C = A'C + AB'$ logically, adding $B'C$ wastes an extra AND gate and OR input (only added deliberately in specialized asynchronous circuits when preventing static-1 timing hazards).

## 4. Written Exam Blueprint & Common Traps

### How to Score Full Marks
1. **Part 1 (Definition):** Write the formal definition + $F: \{0,1\}^n \to \{0,1\}$ + note why simplification matters (fewer gates, lower cost/power/delay).
2. **Part 2 (Simplification):** Show every algebraic step clearly and **name each Boolean law beside the line** (Distributive, Complement, Identity), then draw the quick 2x4 K-map underneath to prove minimality.

### High-Yield Exam Traps to Avoid
- **Trap #1 (Including Redundant Consensus Term `B'C`):** Students reading the K-map sometimes circle every possible pair (`m1,m3`, `m4,m5`, AND `m1,m5`), writing `A'C + AB' + B'C`. Never add a group whose `1`s are already 100% covered!
- **Trap #2 (Skipping Law Names):** Writing `A'B'C + A'BC + AB' = A'C + AB'` in one leap risks losing step marks -- explicitly cite Distributive, Complement ($B'+B=1$), and Identity ($X\cdot 1 = X$).
- **Trap #3 (Forgetting to Expand `AB'` When Plotting K-Map):** `AB'` misses variable `C`, so it covers **two** cells (`m4 = 100` and `m5 = 101`), NOT just one!
