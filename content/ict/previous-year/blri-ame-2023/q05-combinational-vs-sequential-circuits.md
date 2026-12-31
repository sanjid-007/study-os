---
id: blri-2023-q5
title: Difference Between Combinational and Sequential Circuits
track: ict
trackLabel: ICT & Computer
subject: digital-logic
subjectLabel: Digital Logic & Architecture
topic: Digital Logic Design Fundamentals
itemType: written
category: previous-year
difficulty: easy
examSlug: blri-ame-2023
examInstitute: BLRI
examPost: Assistant Maintenance Engineer
examYear: 2023
examDate: "2023-05-20"
examAuthority: BLRI
questionOrder: 5
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: "1. Combinational circuits compute output strictly from PRESENT inputs only—no memory, no feedback loop, and no clock signal (e.g., Adder, Multiplexer, Decoder, Encoder).\n2. Sequential circuits compute output from BOTH present inputs AND past state stored in memory elements (flip-flops/latches) via a feedback path, usually synchronized by a clock (e.g., Flip-Flops, Registers, Counters).\n3. Combinational circuits are faster and simpler; sequential circuits are essential for storing state, counting, and running CPU instruction cycles."
memoryHook: "Combinational = basic light switch (on/off depends ONLY on switch position right now); Sequential = TV channel '+' button (next channel depends on BOTH the button press AND which channel you were just watching!)"
tags:
  - combinational-circuits
  - sequential-circuits
  - digital-logic
  - flip-flops
  - blri
  - written
---

## Problem Statement

Differentiate between **Combinational Circuits** and **Sequential Circuits** with block diagrams and examples.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- The Simple Hallway Light Switch (No Memory Needed):** Imagine Rahim walks up to a normal wall switch that controls a bulb. If the switch is UP, the bulb is ON. If the switch is DOWN, the bulb is OFF. Does the bulb care whether the switch was up or down ten minutes ago? **Not at all!** Looking ONLY at the switch position **right this instant** tells you with 100% certainty whether the bulb glows.

**Scene 2 -- The Stadium Turnstile Counter (Needs Memory!):** Now imagine Rahim presses the button on a cricket stadium hand-clicker counter. Pressing the button right now does *not* always show the same number! If the screen previously showed `14`, pressing the button makes it `15`. If it previously showed `99`, pressing the exact same button makes it `100`! To figure out the next display, the clicker **must remember its previous number** and feed that memory back into its next step—often advancing cleanly on every steady beat of a referee's whistle!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Light bulb depending ONLY on the switch right now | **Combinational Logic Circuit** — output is a pure Boolean function $Y = f(X_{\text{present}})$. |
| Clicker counter depending on button press + previous count | **Sequential Logic Circuit** — output is $Y = f(X_{\text{present}}, Q_{\text{past}})$. |
| Number wheels inside the clicker holding the previous count | **Memory Elements** (Latches and **Flip-Flops** storing current state $Q$). |
| Feeding the remembered count back to compute the next number | **Feedback Path** from memory outputs back to combinational logic inputs. |
| Steady referee's whistle keeping every step synchronized | **Clock Signal (`CLK`)** in **Synchronous Sequential Circuits**. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Block Diagrams

#### 1. Combinational Circuit (No Feedback, No Memory)
```text
               +-----------------------+
Inputs (X) --->|  Combinational Logic  |---> Outputs (Y)
               |    (Logic Gates)      |
               +-----------------------+
```

#### 2. Sequential Circuit (Memory + Feedback + Clock)
```text
               +-----------------------+
Inputs (X) --->|  Combinational Logic  |---> Outputs (Y)
       +------>|                       |
       |       +-----------+-----------+
       |                   | Next State
       |                   v
       |       +-----------------------+
       +-------|   Memory Elements     |<--- Clock (CLK)
 Present State |   (Flip-Flops)        |
               +-----------------------+
```

### Comprehensive Comparison Table

| Feature | Combinational Circuit | Sequential Circuit |
|---|---|---|
| **Output Dependency** | Depends **only on present inputs** | Depends on **present inputs AND past outputs (previous state)** |
| **Memory Capability** | **No memory** (cannot store past data) | **Has memory** (stores state in latches/flip-flops) |
| **Feedback Loop** | **No** feedback path | **Yes** — feedback from memory back to input logic |
| **Clock Signal** | **Not required** | Required for **synchronous** circuits (optional for asynchronous) |
| **Building Blocks** | Basic logic gates (AND, OR, NOT, XOR, NAND, NOR) | Logic gates **plus** memory elements (SR, JK, D, T Flip-Flops) |
| **Speed** | **Faster** (only gate propagation delay) | **Slower** (gate delay + flip-flop setup/hold + clock period) |
| **Design Complexity** | Simpler (Truth Tables, K-Maps) | More complex (State Diagrams, State Tables, Excitation Tables) |
| **Time Independence** | Time-independent | Time-dependent (ordered sequence of states) |
| **Examples** | Half/Full Adder, Subtractor, MUX, DEMUX, Decoder, Encoder, Comparator | Flip-Flops, Shift Registers, Counters, RAM cells, CPU Control Units (FSMs) |

### Why This Works & Why Not

- **Why a real CPU ALWAYS needs BOTH circuit types:** The CPU's **ALU** (adders, shifters, logic units) is mostly *combinational*—crunching bits at blazing speed. Meanwhile, **Registers, Program Counter (PC), Cache, and Control State Machines** are *sequential*—remembering instructions and intermediate values from one clock cycle to the next. Without sequential circuits, a computer could calculate `5 + 3 = 8` for a nanosecond and immediately forget `8` the moment the inputs changed!
- **Why synchronous (clocked) sequential circuits dominate over asynchronous ones:** Asynchronous sequential circuits react immediately without a clock, making them vulnerable to dangerous **race conditions** and timing glitches when signals arrive slightly skewed. Adding a global **clock** forces all flip-flops to sample inputs cleanly on clock edges only.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Draw both **Block Diagrams** side by side (highlighting the Memory + Feedback + Clock loop in Sequential).
2. Present a crisp **6–8 row Comparison Table** (Output dependency, Memory, Feedback, Clock, Speed, Building blocks, Examples).
3. List at least **3 concrete examples** of each (Combinational: Adder, MUX, Decoder; Sequential: Flip-Flop, Register, Counter).

### High-Yield Exam Traps
1. **Misclassifying a Multiplexer (MUX) or Decoder as Sequential:** Neither a MUX nor a Decoder has memory—both are **100% Combinational**!
2. **Claiming ALL Sequential Circuits Need a Clock:** **Synchronous** sequential circuits use a clock, while **Asynchronous** sequential circuits (like a basic unclocked SR latch) do *not* use a clock—state "clocked (synchronous) or unclocked (asynchronous)" for exact accuracy!
3. **Forgetting the Feedback Arrow in the Sequential Block Diagram:** The feedback loop from Memory back into Combinational Logic is the single most important visual element examiners look for.
