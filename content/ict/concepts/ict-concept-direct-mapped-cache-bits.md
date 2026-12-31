---
id: ict-concept-direct-mapped-cache-bits
title: Direct-Mapped Cache Address Split (Tag, Index, Byte Offset)
track: ict
trackLabel: ICT & Computer
subject: concepts
subjectLabel: Concepts
topic: Computer Architecture
itemType: concept
category: concept-note
hasErrata: false
inMistakeVault: false
quickSummary: |-
  Every CPU memory address entering a direct-mapped cache splits cleanly right-to-left into 3 bit fields: Byte Offset = log2(block/line size in bytes), Index = log2(number of cache lines), and Tag = Address bits - (Index + Offset).
  Watch the classic exam trap: always check whether cache size & block size are in BYTES or WORDS before taking log2, and Tag is ALWAYS the leftover bits on the far left!
memoryHook: "Read cache bits right-to-left: Offset = which seat inside the row (log2 line size), Index = which row (log2 num lines), Tag = leftover ID badge on the left!"
version: 1
tags:
  - concepts
  - computer-architecture
  - cache-memory
  - direct-mapped-cache
---

## The Real-Life Story

Imagine a tiny VIP parking garage with **only 64 numbered rows (`Index` = 6 bits)**, where each row fits **4 cars side-by-side (`Offset` = 2 bits)**, serving a huge city with millions of cars!

Because thousands of different streets share Row #12, whenever a car parks in Row #12, the attendant clips a **neighborhood ID sticker (`Tag`)** onto the windshield. When a driver arrives with a full 32-bit ticket:
1. The rightmost bits (**Offset**) pick the exact car inside the 4-car row.
2. The middle bits (**Index**) walk straight to Row #12.
3. The leftover leftmost bits (**Tag**) must match the sticker on Row #12's windshield — match = **Cache Hit**, mismatch = **Cache Miss**!

## Exam-Ready Contrast

| Address Field (Left -> Right) | Formula | Role |
|---|---|---|
| **Tag** | $\text{Total Address Bits} - (\text{Index} + \text{Offset})$ | Distinguishes which RAM block is currently sitting in that cache line |
| **Index (Line / Set #)** | $\log_2(\text{Number of Cache Lines})$ | Picks the exact cache row (`Cache Size / Block Size`) |
| **Byte Offset** | $\log_2(\text{Block Size in Bytes})$ | Picks the exact byte inside that cache line |
