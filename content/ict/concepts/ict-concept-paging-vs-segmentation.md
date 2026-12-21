---
id: ict-concept-paging-vs-segmentation
title: Paging vs. Segmentation in Operating Systems
track: ict
trackLabel: ICT & Computer
subject: concepts
subjectLabel: Concepts
topic: Operating Systems
itemType: concept
category: concept-note
hasErrata: false
inMistakeVault: true
quickSummary: "Paging slices a program blindly into identical fixed-size moving boxes (pages/frames) managed by the OS -- any box fits any free shelf (ZERO external fragmentation), wasting space only inside the last half-empty box (Internal Fragmentation).\nSegmentation keeps logical rooms intact (variable-size Code, Stack, Heap) visible to the programmer -- causing awkward unusable gaps between rooms (External Fragmentation) and requiring a Base + Limit check."
memoryHook: "Paging = Fixed-size boxes -> Internal Fragmentation (Page Table); Segmentation = Variable-size logical units -> External Fragmentation (Segment Table with Base & Limit)."
version: 1
tags:
  - concepts
  - paging
  - segmentation
  - fragmentation
  - memory-management
  - operating-systems
---

## The Real-Life Story

Suppose you are moving your apartment into a storage warehouse:
- **Paging (Identical Fixed-Size Boxes):** The warehouse hands you identical `4 KB` cardboard boxes and packs everything uniformly -- even splitting a bookcase across Box 3 and Box 4. Every box slides effortlessly into *any* open shelf anywhere in the warehouse (**zero external gaps**!). The only wasted space sits **inside** your partially filled final box (**Internal Fragmentation**, averaging half a page per process).
- **Segmentation (Custom Logical Furniture Zones):** You keep logical items whole -- one zone for the **Sofa (Code)**, one for the **Table (Data)**, one for the **Wardrobe (Stack)**. Each piece has a different size, so as tenants move in and out, scattered narrow gaps appear between zones where a large sofa can't fit even though total free floor space is plenty (**External Fragmentation**).

## Side-by-Side Comparison

| Feature | Paging | Segmentation |
|---|---|---|
| **Block Size** | **Fixed** (OS/Hardware controlled) | **Variable** (Programmer/Compiler logical modules) |
| **Fragmentation** | **Internal** (last page only); **No External** | **External** (gaps between segments); **No Internal** |
| **Address Pair** | `(Page p, Offset d)` | `(Segment s, Offset d)` |
| **Translation Table** | **Page Table** (`Frame #`) | **Segment Table** (`Base + Limit`) |
| **Hardware Calculation** | Concatenation `Frame# \|\| Offset` | Bounds check `d < Limit`, then Addition `Base + d` |

## Classic MCQ Traps

1. **Fragmentation Swap Trap:** **Paging = Internal Fragmentation**; **Segmentation = External Fragmentation** -- swapping these two is one of the highest-frequency OS exam mistakes!
2. **Exact Boundary Trap (`d == Limit`):** In segmentation, valid offsets run `0` to `Limit - 1`. If `Offset >= Limit`, the CPU raises a **Segmentation Fault** trap!
3. **Modern Hybrid (Segmented Paging):** Real OS/CPU architectures divide variable logical segments into fixed-size pages so you get logical protection AND zero external fragmentation simultaneously.
