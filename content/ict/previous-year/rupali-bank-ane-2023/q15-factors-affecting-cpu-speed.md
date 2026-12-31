---
id: rupali-ane-2023-q15
title: "Factors That Affect the Speed and Performance of a CPU"
track: ict
trackLabel: ICT & Computer
subject: computer-architecture
subjectLabel: Computer Architecture
topic: CPU Performance Factors
category: previous-year
itemType: written
difficulty: easy
examSlug: rupali-bank-ane-2023
examInstitute: "Rupali Bank PLC"
examPost: "Assistant Network Engineer"
examYear: 2023
examDate: "2023-11-04"
examAuthority: "MIST"
questionOrder: 15
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: "1. CPU execution time depends fundamentally on Instruction Count, CPI (inverse of IPC), and Clock Cycle Time: Time = (IC x CPI) / Clock Rate.\n2. Core architectural factors include Clock Speed (GHz), Number of Cores & Threads, Instructions Per Cycle (IPC), Cache Size/Hierarchy (L1/L2/L3), Word Size & Microarchitecture, and Pipelining.\n3. System and physical factors -- Bus/Memory Speed, Cooling (preventing thermal throttling), and safe Overclocking -- determine whether the CPU actually sustains its peak speed."
memoryHook: "A bakery's output speed depends on how fast the metronome ticks (Clock Speed), how many bakers work side by side (Cores), how many loaves each baker handles per beat (IPC), how close the flour shelf sits (Cache), and whether the kitchen AC keeps them from overheating (Cooling)!"
tags:
  - cpu-speed
  - clock-speed
  - multi-core
  - ipc
  - cache-memory
  - pipelining
  - computer-architecture
  - rupali-bank
  - mist
  - written
---

## Problem Statement

Discuss the **factors that affect the speed of a CPU**.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Inside a High-Speed Bakery Workshop:** Suppose two bakeries are racing to bake 1,000 loaves of bread. Why might Bakery B finish in half the time of Bakery A?
1. **Faster Rhythm (Work Pace):** If a baker chops and kneads twice as fast per minute, loaves finish sooner.
2. **More Bakers Working Together:** Putting 8 bakers at 8 ovens instead of 1 baker lets 8 loaves bake at the exact same moment -- especially when orders can be split up!
3. **Smarter Work per Beat:** A master baker with better tools kneads *three* dough balls in the exact same time an amateur kneads one. So raw hand-speed alone never tells the whole story!
4. **Ingredients Within Arm's Reach:** Keeping flour and salt in tiny bowls right on the workbench (instant reach), a medium pantry two steps away, and the main warehouse down the street stops bakers from wasting half their day walking back and forth for supplies.
5. **Assembly-Line Workflow:** While Baker 1 mixes dough, Baker 2 shapes the previous batch, and Baker 3 bakes the batch before that -- a new loaf pops out every minute instead of waiting for one loaf to finish end-to-end.
6. **Wide Supply Doors & Cool Kitchen:** Wide doors bring flour in rapidly without bottlenecks, and strong air conditioning keeps the kitchen cool so bakers never have to slow down from heat exhaustion!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Faster work rhythm per second | **Clock Speed (Frequency in GHz)** (cycles per second). |
| More bakers working side by side | **Number of Cores & Hardware Threads (SMT/Hyper-Threading)**. |
| Master baker handling 3 balls per beat | **Instructions Per Cycle (IPC)** and **Microarchitecture** (superscalar, out-of-order execution). |
| Bowls on bench -> nearby pantry -> warehouse | **Cache Hierarchy (L1, L2, L3 Cache)** vs. main RAM. |
| Assembly-line stages overlapping work | **Instruction Pipelining** (Fetch, Decode, Execute, Memory, Write-back). |
| Wide supply doors | **System Bus / Memory Bandwidth & Word Size (32-bit vs. 64-bit)**. |
| Air conditioning preventing heat exhaustion | **Thermal Design & Cooling Solution** (preventing **Thermal Throttling**). |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Fundamental CPU Performance Equation
Every major CPU factor connects directly to the classic CPU Execution Time formula:
$$\text{CPU Execution Time} = \frac{\text{Instruction Count} \times \text{CPI}}{\text{Clock Rate}} = \frac{\text{Instruction Count}}{\text{IPC} \times \text{Clock Rate}}$$
Lowering execution time (making the CPU faster) means increasing **Clock Rate**, increasing **IPC** (lowering CPI), or executing work in parallel across multiple **Cores**.

### Detailed Factors Affecting CPU Speed

1. **Clock Speed (Clock Frequency):**
   - Measured in Hertz (**GHz** = billions of cycles per second), it sets the pace at which CPU circuits step through operations. Higher clock speed executes more cycles per second, though clock speed alone cannot compare two different CPU architectures reliably.
2. **Number of Cores & Multi-Threading (SMT):**
   - Modern CPUs place multiple independent processing cores on a single die (e.g., 4, 8, 16, 64 cores), enabling true parallel execution of multi-threaded applications and multitasking workloads.
3. **Instructions Per Cycle (IPC) & Microarchitecture:**
   - IPC measures how many instructions a core completes in a single clock cycle. Newer microarchitectures boost IPC using superscalar execution, out-of-order execution, accurate branch prediction, and wider SIMD/vector units.
4. **Cache Size & Hierarchy (L1, L2, L3 Cache):**
   - On-chip SRAM caches store frequently used instructions and data close to the execution units. Larger, faster caches raise the **cache hit rate**, drastically cutting idle stalls spent waiting on much slower main RAM.
5. **Word Size & Register Architecture (32-bit vs. 64-bit):**
   - Wider registers and data paths (64-bit vs. 32-bit) process larger integers/pointers per instruction and directly address far larger RAM spaces.
6. **Pipeline Depth & Execution Efficiency:**
   - Pipelining overlaps instruction stages (Fetch, Decode, Execute, Memory, Write-back) to achieve near 1+ instruction completed per cycle. Very deep pipelines allow higher clock speeds but suffer higher penalties on branch mispredictions or data hazards.
7. **System Bus & Memory Speed (RAM Bandwidth/Latency):**
   - The memory controller and bus (e.g., DDR5 multi-channel, PCIe lanes) govern how quickly instructions and data feed into the CPU; a slow bus starves a fast processor.
8. **Cooling Solution & Thermal Throttling:**
   - Effective cooling (heatsinks, fans, liquid cooling) keeps silicon within safe thermal limits. Poor cooling triggers **thermal throttling**, forcing the CPU to drop its clock speed dramatically to avoid hardware damage.
9. **Overclocking (and Turbo Boost):**
   - Dynamically boosting (or manually overclocking) clock speed above base frequency increases performance at the cost of higher power consumption and heat, requiring stronger cooling and power delivery.

### Why This Works & Why Not
- **Why a 3.5 GHz modern CPU easily beats a 4.0 GHz 10-year-old CPU (The "Megahertz Myth"):** Clock speed is only *one* term in $\text{Throughput} \propto \text{Cores} \times \text{IPC} \times \text{Clock Rate}$. A modern CPU with `2x` higher IPC, `4x` more cores, and `8x` larger L3 cache finishes real workloads vastly faster even at a lower GHz number!
- **Why doubling cores does not always halve runtime (Amdahl's Law):** Single-threaded programs that cannot be split into parallel tasks still depend mostly on single-core Clock Speed, IPC, and Cache speed.

## 4. Written Exam Blueprint & Common Traps

### Full-Mark Answer Structure
1. **1-line CPU performance formula** ($\text{Time} = \frac{\text{IC}}{\text{IPC} \times \text{Clock Rate}}$) to impress technical examiners immediately.
2. **8-9 clearly titled factors** (Clock Speed, Number of Cores, IPC, Cache Size/Hierarchy, Microarchitecture, Pipelining, Bus/Memory Speed, Cooling/Thermal Throttling, Overclocking) with 2 crisp lines each.

### Common Exam Traps
- **Equating CPU speed exclusively with GHz:** Always state explicitly that **Clock Speed alone** is insufficient -- **IPC**, **Cores**, and **Cache** are equally decisive.
- **Confusing CPU Cache with RAM:** Cache (L1/L2/L3) is ultra-fast **SRAM** built inside the CPU chip; main memory is slower **DRAM** connected over the memory bus.
