---
id: bcs45-ict281-q02a
title: Universal Gates & Implementing F = AB + CD + E Using NAND Gates Only
track: ict
trackLabel: ICT & Computer
subject: digital-logic
subjectLabel: Digital Logic Design
topic: Universal Gates & Boolean Simplification
itemType: written
category: previous-year
examSlug: bcs-45-written-ict-281-2024
examInstitute: 45th BCS (BPSC)
examPost: Written Technical Cadre (ICT-281)
examYear: 2024
examDate: "2024-01-31"
examAuthority: BPSC
questionOrder: 1
hasErrata: false
inMistakeVault: false
quickSummary: "1. Universal gates (NAND and NOR) can independently build NOT, AND, OR, and therefore any Boolean function without needing any other gate chip.\n2. Double-negate and apply De Morgan's Law to F = AB + CD + E -> F = ((AB)' . (CD)' . E')', which maps directly to a two-level NAND-NAND circuit.\n3. Needs 4 NAND gates (with a 3-input final NAND) or 6 strictly 2-input NAND gates -- never forget to invert the standalone literal E with a tied-input NAND."
memoryHook: "Tariq's warehouse storm proves one 'Not-Both' valve replaces every other switch, and double-flipping the alarm wires AB + CD + E cleanly -- just never leave Chief E's rope unflipped!"
version: 2
tags:
  - digital-logic
  - universal-gates
  - nand-implementation
  - de-morgan
  - bcs-45
  - bpsc
  - written
---

## Problem Statement

What are **universal gates**? Implement the Boolean function $F = AB + CD + E$ using **NAND gates only**.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 — One Chameleon Switch After the Storm:** An alarm-maker named Tariq normally builds warehouse sirens from three brass parts: a **Flipper** (turns ON to OFF), a **Both-Must-Pull** lock (rings only when two guards pull together), and an **Either-Can-Ring** bell (rings if any rope is pulled). Tonight a storm cuts off supply deliveries, leaving his workshop with only crates of a **"Not-Both" valve**, whose lamp stays ON *unless* every attached lever is pulled ON together. Testing one valve, Tariq discovers its hidden versatility: tie both levers to one rope and it acts as a **Flipper**; add a Flipper after it to build a **Both-Must-Pull** lock; place Flippers before its levers to build an **Either-Can-Ring** bell. One standardized part replaces all three!

**Scene 2 — Wiring the Warehouse Alarm:** The warehouse wants the siren to sound if **Pair 1** (Guards A and B pull together), OR **Pair 2** (Guards C and D pull together), OR the **Solo Chief** (Guard E) pulls his cord. Instead of mixing locks and bells, Tariq applies a **double-mirror trick**: two Flippers back-to-back cancel out cleanly, yet pushing the inner Flipper across the junction converts the entire alarm rule into two neat rows made purely of "Not-Both" valves.

**Scene 3 — Why One Skipped Flipper Ruins Everything:** An apprentice tries wiring the Chief's single cord straight into the final valve without its own tied-lever Flipper. Immediately the siren behaves backward — ringing when the Chief *lets go* and falling silent when he pulls! Adding the Chief's Flipper fixes it. Meanwhile, another shop switch that lights only when two levers *disagree* fails completely: when every rope sits idle, it can never turn ON by itself, proving not every clever switch can build everything alone.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Three basic parts (Flipper, Both-Must-Pull, Either-Can-Ring) | **Basic Logic Gates (`NOT`, `AND`, `OR`)** — the three elementary operators that express any Boolean function. |
| The "Not-Both" valve that can imitate every basic part | **Universal Gate (`NAND` — and symmetrically `NOR`)** — a single gate type capable of implementing any Boolean circuit alone. |
| Tying both levers of a "Not-Both" valve to one rope | **Tied-Input `NAND` Inverter** ($\overline{X \cdot X} = \overline{X}$) — turns a 2-input NAND into a `NOT` gate. |
| Double-mirror trick pushing one flip across the junction | **Double Involution ($\overline{\overline{X}} = X$) + De Morgan's Law** ($\overline{X + Y + Z} = \overline{X}\cdot\overline{Y}\cdot\overline{Z}$) — converts Sum-of-Products into pure `NAND-NAND` form. |
| Chief's solo rope needing its own tied-lever Flipper | **Inverting a Standalone Literal ($E \to \overline{E}$)** before feeding it into the final output `NAND` gate. |
| The "levers disagree" switch that stays stuck OFF on idle inputs | **`XOR` Gate (Non-Universal / Linear)** — fails functional completeness because it cannot generate constant `1` from all-`0` inputs (`0 XOR 0 = 0`). |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Part 1: Formal Definition of Universal Gates

A **universal gate** is a logic gate that is **functionally complete** on its own — meaning any Boolean function or combinational/sequential digital circuit can be constructed using copies of that single gate type alone, with no other gates required.

There are **two** standard universal gates in digital logic:
1. **NAND Gate** ($Y = \overline{A \cdot B}$)
2. **NOR Gate** ($Y = \overline{A + B}$)

#### Proof of Universality (Building `NOT`, `AND`, `OR`)

Since $\{\text{NOT}, \text{AND}, \text{OR}\}$ is a functionally complete set, showing how NAND and NOR each build all three proves universality:

| Basic Gate | Formula Using `NAND` Only | Formula Using `NOR` Only |
|---|---|---|
| **NOT** ($\overline{A}$) | $\overline{A \cdot A}$ (tie inputs together) | $\overline{A + A}$ (tie inputs together) |
| **AND** ($A \cdot B$) | $\overline{\overline{A \cdot B} \cdot \overline{A \cdot B}}$ (`NAND` then `NAND-NOT`) | $\overline{\overline{A} + \overline{B}}$ (invert inputs, then `NOR`) |
| **OR** ($A + B$) | $\overline{\overline{A} \cdot \overline{B}}$ (invert inputs, then `NAND`) | $\overline{\overline{A + B} + \overline{A + B}}$ (`NOR` then `NOR-NOT`) |

### Part 2: Algebraic Derivation for $F = AB + CD + E$

Start with the given Sum-of-Products (SOP) expression and apply **double complementation** ($\overline{\overline{F}} = F$):

$$F = AB + CD + E = \overline{\overline{AB + CD + E}}$$

Apply **De Morgan's Law** ($\overline{X + Y + Z} = \overline{X} \cdot \overline{Y} \cdot \overline{Z}$) to the **inner** bar only, leaving the outer bar intact:

$$F = \overline{(\overline{AB}) \cdot (\overline{CD}) \cdot (\overline{E})}$$

Notice that every single sub-expression is now a pure **NAND** operation:
- **Gate 1 (2-input NAND):** $G_1 = \overline{A \cdot B}$
- **Gate 2 (2-input NAND):** $G_2 = \overline{C \cdot D}$
- **Gate 3 (2-input NAND with tied inputs):** $G_3 = \overline{E \cdot E} = \overline{E}$
- **Gate 4 (3-input NAND):** $F = \overline{G_1 \cdot G_2 \cdot G_3} = \overline{\overline{AB} \cdot \overline{CD} \cdot \overline{E}} = AB + CD + E$

### Circuit Implementation A: Minimal Two-Level Circuit (4 NAND Gates)

Using three 2-input NAND gates in Level 1 and one 3-input NAND gate in Level 2:

```text
A ---\
      [NAND 1]--- (AB)' -----\
B ---/                        \
                               \
C ---\                          [3-in NAND 4]--- F = AB + CD + E
      [NAND 2]--- (CD)' -------/
D ---/                        /
                             /
E ---+-[NAND 3]--- E' ------/
     |  (tied)
     +---/
```

### Circuit Implementation B: Strictly 2-Input NAND Gates Only (6 NAND Gates)

If hardware constraints allow **only 2-input NAND ICs** (such as standard 7400 quad 2-input NAND chips), combine $AB + CD$ first, invert it, and NAND the result with $\overline{E}$:

1. $G_1 = \overline{AB}$
2. $G_2 = \overline{CD}$
3. $G_3 = \overline{G_1 \cdot G_2} = \overline{\overline{AB} \cdot \overline{CD}} = AB + CD$
4. $G_4 = \overline{G_3 \cdot G_3} = \overline{AB + CD}$
5. $G_5 = \overline{E \cdot E} = \overline{E}$
6. $G_6 = \overline{G_4 \cdot G_5} = \overline{\overline{AB + CD} \cdot \overline{E}} = AB + CD + E$

```text
A ---\
      [N1]--(AB)'--\
B ---/              \
                     [N3]--(AB+CD)--+-[N4]--(AB+CD)'--\
C ---\              /               +-/                \
      [N2]--(CD)'--/                                    [N6]--- F = AB + CD + E
D ---/                                                 /
                                                      /
E ---+---------------------------------[N5]--- E' ---/
     +---/
```

### Verification Walkthrough (Sample Input Vectors)

| Test Case $(A, B, C, D, E)$ | Expected $AB + CD + E$ | $G_1 = \overline{AB}$ | $G_2 = \overline{CD}$ | $G_3 = \overline{E}$ | Final $F = \overline{G_1 G_2 G_3}$ | Match? |
|---|---|---|---|---|---|---|
| `(0, 1, 1, 0, 0)` | $0 + 0 + 0 = 0$ | `1` | `1` | `1` | $\overline{1 \cdot 1 \cdot 1} = 0$ | Yes |
| `(0, 1, 0, 1, 1)` | $0 + 0 + 1 = 1$ | `1` | `1` | `0` | $\overline{1 \cdot 1 \cdot 0} = 1$ | Yes |
| `(1, 1, 0, 0, 0)` | $1 + 0 + 0 = 1$ | `0` | `1` | `1` | $\overline{0 \cdot 1 \cdot 1} = 1$ | Yes |
| `(0, 0, 1, 1, 0)` | $0 + 1 + 0 = 1$ | `1` | `0` | `1` | $\overline{1 \cdot 0 \cdot 1} = 1$ | Yes |

### Why This Works & Why Not

- **Why NAND-NAND matches SOP so cleanly:** An `AND-OR` two-level network becomes `NAND-NAND` by inserting paired inversion bubbles on every internal wire (`AND` + bubble = `NAND`; bubble + `OR` = negative-input `OR`, which by De Morgan's Law IS a `NAND`!). Every two-level SOP expression therefore maps directly onto a 2-level NAND tree with minimal propagation delay.
- **Why CMOS hardware prefers NAND over AND/OR:** In CMOS silicon, a 2-input `NAND` requires only **4 transistors**, whereas a 2-input `AND` is physically built as a `NAND` followed by an inverter (**6 transistors** and extra gate delay). Using pure NAND logic reduces chip area, cost, and latency.
- **Why standalone $E$ CANNOT bypass Gate 3:** Passing raw $E$ directly into the output `NAND` produces $\overline{\overline{AB} \cdot \overline{CD} \cdot E} = AB + CD + \overline{E}$, inverting the required logic for $E$.
- **Why `AND`, `OR`, and `XOR` are NOT universal:** `AND` and `OR` are monotone (cannot invert `1` to `0` without `NOT`), and `XOR` is linear and zero-preserving (`0 XOR 0 = 0`, so it can never create `1` from all-`0` inputs).

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Writing Checklist
1. **Define Universal Gate** clearly ("can implement any Boolean function alone by realizing NOT, AND, and OR") and name **both NAND and NOR**.
2. **Show the 3-row universality proof** for NAND (tied-input NOT, double-NAND AND, inverted-input NAND for OR).
3. **Write the algebraic proof step-by-step**: start with $F = AB + CD + E$, add the double bar, apply De Morgan's Law to the inner bar to reach $F = \overline{(\overline{AB})(\overline{CD})(\overline{E})}$.
4. **Draw a clean, labeled circuit diagram** showing intermediate wire outputs ($\overline{AB}$, $\overline{CD}$, $\overline{E}$) and clearly state both the **4-gate** (with 3-input output NAND) and **6-gate** (strictly 2-input NAND) options.

### High-Yield Exam Traps
- **Trap 1 — Forgetting the Inverter on Standalone $E$:** The #1 point deduction on this exact question is wiring $E$ straight into the final NAND gate instead of passing it through a tied-input NAND inverter first.
- **Trap 2 — Calling `XOR` or `XNOR` Universal:** Neither `XOR` nor `XNOR` is functionally complete; only **NAND** and **NOR** are universal among standard 2-input gates.
- **Trap 3 — Miscounting Strict 2-Input NAND Gates:** Merging $AB + CD$ via a 2-input NAND yields $AB + CD$ directly, which **must** be inverted (`N4`) before the final 2-input NAND (`N6`) with $\overline{E}$ — making it **6** two-input NAND gates, not 5!
