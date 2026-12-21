---
id: bcs45-cse-q20e
title: 2-to-1 Multiplexer Logic Circuit & MUX vs. DEMUX Comparison
track: ict
trackLabel: ICT & Computer
subject: digital-logic
subjectLabel: Digital Logic Design
topic: Combinational Circuits -- Multiplexers & Demultiplexers
itemType: written
category: previous-year
examSlug: bcs-45-written-cse-971-2024
examInstitute: 45th BCS (BPSC)
examPost: Written Technical (CSE-971)
examYear: 2024
examDate: "2024-01-31"
examAuthority: BPSC
questionOrder: 9
hasErrata: false
inMistakeVault: false
quickSummary: "1. A 2-to-1 Multiplexer (MUX) has 2 data inputs (I0, I1), 1 select line (S), and 1 output Y = S'*I0 + S*I1 -- built with 1 NOT, 2 AND, and 1 OR gate.\n2. MUX = Many-to-One Data Selector (2^n inputs -> 1 output, used at transmitter end for parallel-to-serial); DEMUX = One-to-Many Data Distributor (1 input -> 2^n outputs, used at receiver end for serial-to-parallel).\n3. Both are combinational circuits using n select lines."
memoryHook: "MUX is a TV HDMI switch picking 1 of 2^n cables for 1 screen (Data Selector: Y = S'I0 + SI1); DEMUX is a railway track switcher routing 1 incoming train onto 1 of 2^n tracks (Data Distributor)."
version: 1
tags:
  - digital-logic
  - multiplexer
  - demultiplexer
  - combinational-circuits
  - bcs-45
  - bpsc
  - written
---

## Problem Statement

Draw the logic circuit of a two-input multiplexer. Compare between a multiplexer and a demultiplexer.

## Story Analogy: TV HDMI Selector vs. Railway Track Switcher

- **Multiplexer (MUX = Many-to-One):** Your smart TV has **1 screen ($Y$)**, while you own **2 devices** plugged into HDMI-0 ($I_0$, PlayStation) and HDMI-1 ($I_1$, Laptop). Your remote's source button is the **select line ($S$)**: press `S = 0` to route the PlayStation straight to the screen; press `S = 1` to route the Laptop to the screen. That is why a MUX is called a **Data Selector**.
- **Demultiplexer (DEMUX = One-to-Many):** Now reverse the direction at a train junction. **1 incoming main track ($D$)** arrives at the yard, and a signal lever ($S$) flips the iron switch to send that single train onto **either Platform 0 ($Y_0$) or Platform 1 ($Y_1$)**. That is why a DEMUX is called a **Data Distributor**.

## Part 1: 2-to-1 Multiplexer (Two-Input MUX)

A **2-to-1 Multiplexer** selects one of two data inputs ($I_0, I_1$) using a single select input ($S$) and forwards it to a single output ($Y$). Since $2^n = 2$, the number of select lines is $n = 1$.

### Boolean Expression
$$Y = \overline{S} \cdot I_0 + S \cdot I_1$$

### Function / Truth Table

| Select Line $S$ | Output $Y$ | Active Channel |
|---|---|---|
| `0` | $I_0$ | Upper AND gate enabled ($\overline{S} = 1$), lower disabled |
| `1` | $I_1$ | Lower AND gate enabled ($S = 1$), upper disabled |

### Gate-Level Logic Circuit Diagram

**Gates required:** **1 NOT gate**, **2 two-input AND gates**, and **1 two-input OR gate**.

```text
I0 ---------------------------+
                              +---[ AND ]---+
S ----+---[ NOT ]---(S')------+    (S'I0)   |
      |                                     +---[ OR ]---> Y = S'I0 + SI1
      |                                     |
      +-----------------------+---[ AND ]---+
                              |    (SI1)
I1 ---------------------------+
```

*(Compact Block Symbol: Trapezoid with inputs `I0`, `I1` on the left, select pin `S` at the bottom, label `2:1 MUX`, and single output `Y` on the right.)*

## Part 2: Comparison Between Multiplexer (MUX) and Demultiplexer (DEMUX)

| Feature | Multiplexer (MUX) | Demultiplexer (DEMUX) |
|---|---|---|
| **Alternative Name** | **Data Selector** | **Data Distributor** |
| **Signal Flow** | **Many-to-One** (combines multiple inputs onto one line). | **One-to-Many** (routes one input line to one of many outputs). |
| **Number of Data Inputs** | $2^n$ data inputs (e.g., 2, 4, 8, 16). | $1$ single data input. |
| **Number of Data Outputs** | $1$ single output line. | $2^n$ output lines (e.g., 2, 4, 8, 16). |
| **Select Lines** | $n$ select lines (where inputs $= 2^n$). | $n$ select lines (where outputs $= 2^n$). |
| **Circuit Category** | Combinational logic circuit. | Combinational logic circuit. |
| **Conversion Type** | **Parallel-to-Serial** data conversion. | **Serial-to-Parallel** data conversion. |
| **Role in TDM Communication** | Placed at the **Transmitter** end to share one channel. | Placed at the **Receiver** end to separate channels back out. |
| **Logic Function Implementation** | Can act as a **universal Boolean function generator** directly (no extra gates needed for $n$-variable functions using a $2^n:1$ MUX). | Acts as a **Decoder with Enable** (tying data input $D = 1$ turns a $1:2^n$ DEMUX into an $n$-to-$2^n$ decoder). |

## Written Exam Angle (How to Score Full Marks)

- **Include 3 items for the 2:1 MUX part:** (1) Boolean equation $Y = \overline{S}I_0 + SI_1$, (2) compact 2-row function table, and (3) crisp gate-level circuit (1 NOT + 2 AND + 1 OR).
- **Watch exponents carefully in the table:** Write **$2^n$** (power of 2), NEVER `2n`! For $n = 3$ select lines, a MUX has $2^3 = 8$ inputs (an `8:1` MUX), not $2 \times 3 = 6$.

## Exam-Ready Facts & Common MCQ Traps

- **MCQ Trap #1 (Select Line Count Formula):** For an $N:1$ MUX (or $1:N$ DEMUX), the number of select lines is $n = \log_2 N$. Example: a **16-to-1 MUX** needs $\log_2 16 = \mathbf{4}$ select lines.
- **MCQ Trap #2 (Building Big MUXes From 2:1 MUXes):** To construct an $N:1$ MUX solely from $2:1$ MUXes, you always need exactly **$N - 1$** two-input MUXes (e.g., a `16:1` MUX requires $16 - 1 = 15$ `2:1` MUXes!).
- **MCQ Trap #3 (DEMUX = Decoder + Enable):** A $1:4$ DEMUX with its single data input permanently held at logic `1` behaves identically to a $2:4$ binary decoder.
