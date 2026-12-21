---
id: sb-adba-2024-q14
title: Boolean Logic Circuit & Evaluation of Q = C' + A'B + (BC)'(B + C)' at (0, 0, 1)
track: ict
trackLabel: ICT & Computer
subject: digital-logic
subjectLabel: Digital Logic Design
topic: Boolean Algebra Simplification, De Morgan's Law & Logic Gates
itemType: written
category: previous-year
examSlug: sonali-bank-adba-2024
examInstitute: Sonali Bank PLC
examPost: Assistant Database Administrator
examYear: 2024
examDate: "2024-02-23"
questionOrder: 14
hasErrata: false
inMistakeVault: true
quickSummary: "1. Break both continuous overbars with De Morgan's Law: (BC)' = B' + C' and (B + C)' = B'C', so (BC)'(B + C)' = (B' + C')(B'C') = B'C' + B'C' = B'C'.\n2. Absorb B'C' into C': Q = C' + A'B + B'C' = C'(1 + B') + A'B = C' + A'B (uses only 2 NOT, 1 AND, 1 OR gates).\n3. Evaluate at (A, B, C) = (0, 0, 1): C' = 0 and A'B = 1 * 0 = 0 -> Q = 0 (verified on both original and simplified forms)."
memoryHook: "Electrician Sajid's redundant alarm wire: Rule 3 ('both B and C OFF') is completely swallowed by Rule 1 ('C is OFF'), so snip it off to leave Q = C' + A'B -- silent (0) at (0, 0, 1)."
version: 3
tags:
  - digital-logic
  - boolean-algebra
  - de-morgan
  - absorption-law
  - sonali-bank
  - written
---

## Problem Statement

Simplify and draw the logic circuit for the Boolean expression:

$$Q = \overline{C} + \overline{A}B + \overline{BC}(\overline{B + C})$$

and evaluate the output $Q$ for input $(A, B, C) = (0, 0, 1)$.

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine **Sajid**, a factory electrician called in to inspect a noisy, tangled safety bell wired to three wall switches -- **Switch A**, **Switch B**, and **Switch C**. Each switch can be flipped either **OFF (`0`)** or **ON (`1`)**.

**Scene 1: Three Trigger Wires Connected to One Bell**
Looking at the old wiring chart, Sajid discovers the bell rings whenever **AT LEAST ONE** of three separate trigger wires sends power:
- **Wire 1:** Sends power whenever **Switch C is OFF**.
- **Wire 2:** Sends power whenever **Switch A is OFF AND Switch B is ON** at the exact same moment.
- **Wire 3 (The Confusing Tangled Mess):** Connects two bulky mystery boxes side by side so power flows ONLY when BOTH of these sentences are true at once:
  - *Box 1 says:* **"It is NOT true that both B and C are ON."**
  - *Box 2 says:* **"It is NOT true that either B or C is ON."**

**Scene 2: Untangling Wire 3 Using Pure Common Sense**
Sajid reads Box 2 slowly aloud: *"Wait a minute! If it is NOT true that either B or C is ON, what does that mean in plain English?"* It means **BOTH Switch B AND Switch C MUST BE OFF!**

Now Sajid checks Box 1: *"If BOTH B and C are already OFF, is it true that 'not both B and C are ON'?"* Of course! Whenever both switches are OFF, they obviously cannot both be ON! That means Box 1 NEVER blocks anything once Box 2 is satisfied. The entire bulky tangle on Wire 3 boils down to one tiny rule: **"Both Switch B AND Switch C are OFF."**

**Scene 3: The "Aha!" Moment -- Snipping Wire 3 Away Completely**
Now Sajid places Wire 3 right beside Wire 1 and laughs out loud:
- **Wire 1** ALREADY rings the bell whenever **Switch C is OFF** (whether Switch B is ON or OFF!).
- **Wire 3** ONLY rings the bell when **both Switch B and Switch C are OFF**.

Think about that: every single time Wire 3 tries to ring the bell, Switch C is OFF -- which means **Wire 1 is ALREADY ringing the bell!** Wire 3 never rings the bell by itself even once! Sajid grabs his wire cutters, snips the entire tangled Wire 3 right off the wall, and leaves just **two crisp, clean trigger rules**:
> **Ring the bell if Switch C is OFF, OR if Switch A is OFF while Switch B is ON.**

**Scene 4: Checking the Manager's Test Setting `(0, 0, 1)`**
The factory manager walks over and asks: *"What does the bell do when Switch A is OFF (`0`), Switch B is OFF (`0`), and Switch C is ON (`1`)?"* Sajid checks both surviving rules in two seconds:
- **Check Rule 1 (Is Switch C OFF?):** No -- Switch C is **ON (`1`)**, so Wire 1 stays silent.
- **Check Rule 2 (Is Switch A OFF AND Switch B ON?):** Switch A is OFF (`0`), *but* Switch B is also **OFF (`0`)**, so Wire 2 stays silent too.

Neither trigger fires -- so **the bell stays completely quiet (`0`)**!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| **Wall switches A, B, C (`OFF = 0`, `ON = 1`)** | **Boolean Input Variables ($A, B, C \in \{0, 1\}$)** -- Binary logic signals fed into the circuit. |
| **Safety bell ringing (`1`) or silent (`0`)** | **Boolean Output ($Q$)** -- Final logic state computed by the circuit. |
| **Wire 1 ("Switch C is OFF")** | **NOT Gate ($\overline{C}$)** -- Complement of input $C$. |
| **Wire 2 ("Switch A is OFF AND Switch B is ON")** | **NOT + AND Product Term ($\overline{A}B$)** -- High only when $A = 0$ and $B = 1$. |
| **Box 1 ("NOT both B and C ON")** | **NAND Term ($\overline{BC}$)** -- Converts via **De Morgan's Law** to $\overline{B} + \overline{C}$. |
| **Box 2 ("NOT either B or C ON")** | **NOR Term ($\overline{B + C}$)** -- Converts via **De Morgan's Law** to $\overline{B}\cdot\overline{C}$. |
| **Box 1 adding zero restriction on top of Box 2** | **Distributive + Idempotent Simplification** -- $(\overline{B} + \overline{C})(\overline{B}\overline{C}) = \overline{B}\overline{C}$. |
| **Snipping Wire 3 because Wire 1 already covers it** | **Absorption Law ($X + XY = X$)** -- $\overline{C} + \overline{B}\overline{C} = \overline{C}(1 + \overline{B}) = \overline{C}$. |
| **Bell rings if AT LEAST ONE wire fires** | **OR Gate (`+`)** -- Combines the surviving terms into $Q = \overline{C} + \overline{A}B$. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### A. Step-by-Step Verified Algebraic Proof

Start with the exact given expression:

$$Q = \overline{C} + \overline{A}B + \overline{BC}(\overline{B + C})$$

**Step 1 -- Apply De Morgan's Laws to both continuous overbars:**
- First De Morgan's Law: $\overline{BC} = \overline{B} + \overline{C}$
- Second De Morgan's Law: $\overline{B + C} = \overline{B} \cdot \overline{C}$

Substitute both into $Q$:

$$Q = \overline{C} + \overline{A}B + (\overline{B} + \overline{C})(\overline{B} \cdot \overline{C})$$

**Step 2 -- Apply the Distributive Law to expand the product:**

$$(\overline{B} + \overline{C})(\overline{B} \cdot \overline{C}) = \overline{B}\overline{B}\overline{C} + \overline{B}\overline{C}\overline{C}$$

**Step 3 -- Apply the Idempotent Law ($X \cdot X = X$ and $X + X = X$):**
- $\overline{B}\overline{B} = \overline{B}$ and $\overline{C}\overline{C} = \overline{C}$

$$= \overline{B}\overline{C} + \overline{B}\overline{C} = \overline{B}\overline{C}$$

Substitute this back into $Q$:

$$Q = \overline{C} + \overline{A}B + \overline{B}\overline{C}$$

**Step 4 -- Group and Apply the Absorption Law ($X + XY = X$):**
Factor $\overline{C}$ out of the first and third terms:

$$Q = \overline{C}(1 + \overline{B}) + \overline{A}B$$

Using the **Annulment / Dominance Law** ($1 + X = 1$) and **Identity Law** ($X \cdot 1 = X$):

$$Q = \overline{C} \cdot 1 + \overline{A}B = \mathbf{\overline{C} + \overline{A}B}$$

---

### B. Full 8-Row Truth Table Cross-Check (Original vs. Simplified)

Let us prove 100% equivalence on every single possible combination of $(A, B, C)$ -- and spotlight the target input **$(0, 0, 1)$**:

| $A$ | $B$ | $C$ | $\overline{C}$ | $\overline{A}B$ | $\overline{BC}$ | $\overline{B+C}$ | $\overline{BC}(\overline{B+C})$ | $Q_{\text{orig}}$ | $Q_{\text{simp}} = \overline{C} + \overline{A}B$ | Match? |
|---|---|---|---|---|---|---|---|---|---|---|
| `0` | `0` | `0` | `1` | `0` | `1` | `1` | `1` | `1` | **`1`** | Yes |
| **`0`** | **`0`** | **`1`** | **`0`** | **`0`** | **`1`** | **`0`** | **`0`** | **`0`** | **`0`** | **Yes (Target)** |
| `0` | `1` | `0` | `1` | `1` | `1` | `0` | `0` | `1` | **`1`** | Yes |
| `0` | `1` | `1` | `0` | `1` | `0` | `0` | `0` | `1` | **`1`** | Yes |
| `1` | `0` | `0` | `1` | `0` | `1` | `1` | `1` | `1` | **`1`** | Yes |
| `1` | `0` | `1` | `0` | `0` | `1` | `0` | `0` | `0` | **`0`** | Yes |
| `1` | `1` | `0` | `1` | `0` | `1` | `0` | `0` | `1` | **`1`** | Yes |
| `1` | `1` | `1` | `0` | `0` | `0` | `0` | `0` | `0` | **`0`** | Yes |

### C. Direct Step-by-Step Evaluation at $(A, B, C) = (0, 0, 1)$

- **Using the original expression:**
  1. $\overline{C} = \overline{1} = 0$
  2. $\overline{A}B = \overline{0} \cdot 0 = 1 \cdot 0 = 0$
  3. $\overline{BC} = \overline{0 \cdot 1} = \overline{0} = 1$
  4. $\overline{B + C} = \overline{0 + 1} = \overline{1} = 0$
  5. $\overline{BC}(\overline{B + C}) = 1 \cdot 0 = 0$
  6. $Q = 0 + 0 + 0 = \mathbf{0}$
- **Using the simplified expression $Q = \overline{C} + \overline{A}B$:**
  1. $\overline{C} = \overline{1} = 0$
  2. $\overline{A}B = \overline{0} \cdot 0 = 1 \cdot 0 = 0$
  3. $Q = 0 + 0 = \mathbf{0}$ (Exact match!)

---

### D. Simplified Logic Circuit Diagram ($Q = \overline{C} + \overline{A}B$)

Minimal gate count: **2 NOT gates**, **1 2-input AND gate**, and **1 2-input OR gate** (4 gates total).

```text
A ---[ NOT ]---+
      (A')     |
               +---[ AND ]---+
B -------------+    (A'B)    |
                             +---[ OR ]---> Q = C' + A'B
                             |
C ---[ NOT ]-----------------+
      (C')
```

---

### E. Why This Works & Why Not Other Approaches

- **Why simplify before building the hardware circuit?**
  Building the unsimplified expression directly requires **8+ gates** (2 NOTs, 1 NAND, 1 NOR, 2 ANDs, and a 3-input OR) across **4 gate levels** of propagation delay. Simplifying to $Q = \overline{C} + \overline{A}B$ cuts hardware cost in half (**4 gates**), halves power consumption, and drops propagation delay down to **3 gate levels** (`NOT -> AND -> OR`) with identical truth-table output on all 8 rows.
- **Why NOT use a K-Map blindly without algebraic justification?**
  A 3-variable Karnaugh Map confirms the exact same answer in seconds (minterms `0, 2, 3, 4, 6`: grouping the four cells where $C=0$ gives $\overline{C}$, and grouping cells `2, 3` where $A=0, B=1$ gives $\overline{A}B$). However, in written exams, explicitly naming **De Morgan's Law**, **Idempotent Law**, and **Absorption Law** step by step secures full method marks!

## 4. Written Exam Blueprint & Common Traps

### High-Scoring Written Exam Structure
1. **Rewrite the Given Expression Clearly** with neat continuous overbars on $\overline{BC}$ and $\overline{B+C}$.
2. **Show Every Algebraic Law Explicitly:** De Morgan's Law -> Distribution -> Idempotent Law -> Absorption Law -> Final Boxed Result **$Q = \overline{C} + \overline{A}B$**.
3. **Draw the Minimal Logic Circuit** (2 NOT, 1 AND, 1 OR) with intermediate wire labels ($\overline{A}$, $\overline{A}B$, $\overline{C}$).
4. **Evaluate at $(A, B, C) = (0, 0, 1)$** clearly showing **$Q = 0$** (cross-checking both original and simplified expressions takes 2 lines and proves zero errors).

### Common Exam Traps to Avoid
- **Continuous Overbar vs. Split Overbar Trap:** $\overline{BC}$ is a **NAND** ($\overline{B} + \overline{C}$), completely different from $\overline{B}C$ (bar only over $B$) or $\overline{B}\cdot\overline{C}$ (separate bars). Likewise, $\overline{B+C}$ is a **NOR** ($\overline{B}\overline{C}$), NOT $\overline{B} + \overline{C}$. Remember the golden De Morgan rhyme: *"Break the bar, change the sign!"*
- **Forgetting the Absorption Step:** Many students stop at $Q = \overline{C} + \overline{A}B + \overline{B}\overline{C}$ and draw a 6-gate circuit, losing simplification marks because they missed $\overline{C} + \overline{B}\overline{C} = \overline{C}(1 + \overline{B}) = \overline{C}$!
- **Fast Intuition Sanity Check:** Whenever $\overline{B + C} = 1$, *both* $B$ and $C$ are `0`, which forces $BC = 0 \implies \overline{BC} = 1$. So $\overline{BC}(\overline{B + C})$ ALWAYS equals $\overline{B + C} = \overline{B}\overline{C}$ immediately!
