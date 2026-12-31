---
id: mra-sco-2023-q9
title: Comparing Performance and Speedup Ratio of Computer A vs. Computer B
track: ict
trackLabel: ICT & Computer
subject: computer-architecture
subjectLabel: Computer Architecture
topic: CPU Performance, CPI & Speedup Ratio
category: previous-year
itemType: written
difficulty: medium
examSlug: mra-sco-2023
examInstitute: MRA
examPost: Senior Computer Operator
examYear: 2023
examDate: "2023-02-24"
examAuthority: IBA
questionOrder: 9
version: 1
hasErrata: false
inMistakeVault: true
quickSummary: |-
  Performance is the inverse of execution time (Speedup = Time_B / Time_A).
  Under the classic CPU architecture interpretation (Clock Cycle Time T_c = 250 ps & CPI = 2.0 vs. 500 ps & 1.2): Time_A = 250 * 2.0 = 500 ps vs. Time_B = 500 * 1.2 = 600 ps -> Computer A is 600 / 500 = 1.2x faster!
  Under the literal time-per-operation interpretation (250 ps / 2.0 ops = 125 ps/op vs. 500 ps / 1.2 ops = 416.67 ps/op): Computer A is 416.67 / 125 = 3.33x faster. Always verify whether the prompt gives Clock Cycle Time + CPI or Time per Instruction + Ops per Instruction!
memoryHook: "Speedup = Slower Time / Faster Time: with Clock Cycle x CPI -> 600/500 = 1.2x; with Time / Ops -> 416.67/125 = 3.33x!"
tags:
  - cpu-performance
  - cpi
  - speedup
  - computer-architecture
---

## Problem Statement

Computer A has a time requirement of **$250\text{ picoseconds}$** and **$2.0$** cycles/operations per instruction, while Computer B has a time requirement of **$500\text{ picoseconds}$** and **$1.2$** cycles/operations per instruction (running the same program / instruction count). Calculate which computer processes faster and by how much.

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine two factories packing boxes — **Factory A** and **Factory B** — and we want to know which one is faster and by what ratio!

First rule of speed: **less time per task = faster machine!** If Machine B takes `600 seconds` and Machine A takes `500 seconds`, Machine A is faster by the ratio `600 ÷ 500 = 1.2 times`.

Now look closely at how a word problem can describe the numbers (`250` with `2.0` vs. `500` with `1.2`):
- **Meaning 1 (Classic CPU Clock Ticks × Ticks per Task):** Each tick of Factory A's metronome is `250 ps` and one box needs `2.0` ticks -> total time per box is `250 × 2.0 = 500 ps`. Factory B's metronome tick is `500 ps` and one box needs `1.2` ticks -> total time per box is `500 × 1.2 = 600 ps`. Factory A wins by **`600 ÷ 500 = 1.2x`**!
- **Meaning 2 (Literal Time per Bundle ÷ Tasks Inside Each Bundle):** If `250 ps` is ALREADY the total time for 1 instruction that packs `2.0` mini-operations inside it, then each mini-operation takes `250 ÷ 2.0 = 125 ps` on A vs. `500 ÷ 1.2 = 416.67 ps` on B -> Factory A wins by **`416.67 ÷ 125 = 3.33x`**!

Knowing **both** cleanly ensures you nail the exact exam wording every single time!

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
| --- | --- |
| Length of one metronome tick (`250 ps`, `500 ps`) | **Clock Cycle Time ($T_c$)** |
| Ticks required per instruction (`2.0`, `1.2`) | **CPI (Cycles Per Instruction)** |
| Total time to run a program of $I$ instructions | **CPU Execution Time** $= I \times \text{CPI} \times T_c$ |
| Ratio of slower time to faster time | **Speedup Factor** $= \frac{\text{Execution Time}_B}{\text{Execution Time}_A}$ |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Case 1: Standard Computer Architecture Form (Clock Cycle Time & CPI)
*(The classic benchmark problem with identical instruction count $I$, $T_{c,A} = 250\text{ ps}, \text{CPI}_A = 2.0$, and $T_{c,B} = 500\text{ ps}, \text{CPI}_B = 1.2$):*

$$\text{CPU Time}_A = I \times \text{CPI}_A \times T_{c,A} = I \times 2.0 \times 250\text{ ps} = 500\,I\text{ ps}$$
$$\text{CPU Time}_B = I \times \text{CPI}_B \times T_{c,B} = I \times 1.2 \times 500\text{ ps} = 600\,I\text{ ps}$$

$$\text{Speedup} = \frac{\text{CPU Time}_B}{\text{CPU Time}_A} = \frac{600\,I}{500\,I} = \mathbf{1.2}$$
**Result (Case 1):** **Computer A is $1.2\times$ (20%) faster than Computer B.**

### Case 2: Literal Wording ("Time per Instruction" & "Operations per Instruction")
If $T_A = 250\text{ ps/instruction}$ executes $O_A = 2.0\text{ operations/instruction}$, and $T_B = 500\text{ ps/instruction}$ executes $O_B = 1.2\text{ operations/instruction}$:

$$\text{Time per operation}_A = \frac{250}{2.0} = 125\text{ ps/op}$$
$$\text{Time per operation}_B = \frac{500}{1.2} = 416.67\text{ ps/op}$$

$$\text{Speedup} = \frac{416.67}{125} = \frac{10}{3} \approx \mathbf{3.33}$$
**Result (Case 2):** **Computer A is $3.33\times$ faster per operation than Computer B.**

### Why This Works & Why Not
- **Why both cases agree on WHO is faster:** In BOTH interpretations, **Computer A** is strictly faster than Computer B!
- **How to pick instantly on exam day:** Look closely at the words on your question paper:
  - If it says **"clock cycle time"** and **"CPI (cycles per instruction)"** -> **MULTIPLY** ($250 \times 2.0 = 500$ vs. $500 \times 1.2 = 600 \implies \mathbf{1.2\times}$).
  - If it literally says **"time for an instruction"** and **"operations per instruction"** -> **DIVIDE** ($250 / 2.0 = 125$ vs. $500 / 1.2 = 416.67 \implies \mathbf{3.33\times}$).

## 4. Written Exam Blueprint & Common Traps

1. **Always write the exact units** (`ps/cycle × cycles/instr = ps/instr` vs. `ps/instr ÷ ops/instr = ps/op`) — dimensional analysis prevents multiplying when you should divide (or vice versa)!
2. **Always compute Speedup as $\text{Time}_{\text{slower}} / \text{Time}_{\text{faster}}$** (never inverted to a number $< 1$).
