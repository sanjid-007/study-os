---
id: btcl-2024-q9
title: Differences Between Paging and Segmentation in Operating Systems
track: ict
trackLabel: ICT & Computer
subject: operating-systems
subjectLabel: Operating Systems
topic: Memory Management
itemType: written
category: previous-year
examSlug: btcl-jam-tech-2024
examInstitute: BTCL
examPost: Junior Assistant Manager (Technical)
examYear: 2024
examDate: "2024-04-05"
examAuthority: BUET
questionOrder: 9
hasErrata: false
inMistakeVault: true
quickSummary: "Paging chops a program into fixed-size chunks (pages/frames) managed invisibly by the OS -> suffers ONLY Internal Fragmentation (in the last page), ZERO external fragmentation.\nSegmentation splits a program into variable-size logical units (code, stack, heap) visible to the user/compiler -> suffers External Fragmentation, ZERO internal fragmentation."
memoryHook: "Paging = equal-size moving boxes (wasted space INSIDE the last box = Internal Fragmentation); Segmentation = custom-size rooms (awkward gaps OUTSIDE between rooms = External Fragmentation)."
version: 1
tags:
  - paging
  - segmentation
  - memory-management
  - operating-systems
  - btcl
  - buet
  - written
---

## Problem Statement

Write the key differences between **Paging** and **Segmentation** in Operating Systems.

## Real-Life Story Analogy

Suppose you are packing your apartment into a storage warehouse:
- **Paging (Identical Moving Boxes):** The storage manager hands you identical `4 KB` cardboard boxes and slices all your belongings blindly to fit them -- half a lamp in Box 1, the other half in Box 2. Any box fits into **any** empty warehouse shelf (**no external gaps**!), and you never even see how items were sliced. The only waste is a half-empty final box (**Internal Fragmentation**).
- **Segmentation (Logical Furniture Zones):** Instead of chopping objects blindly, you keep meaningful units intact -- one space for the **Sofa (Code)**, one for the **Dining Table (Data)**, one for the **Bookshelf (Stack)**. Each piece has a different size, so moving them in and out leaves awkward narrow hallways between pieces where a new sofa cannot fit even though total free floor space is enough (**External Fragmentation**).

## Comprehensive Comparison Table

| Feature | Paging | Segmentation |
|---|---|---|
| **Block Size** | **Fixed size** (all pages and physical frames are identical, e.g., `4 KB`) | **Variable size** (each segment matches a logical unit like code, stack, heap) |
| **Who Determines Size?** | Hardware / Operating System | Programmer / Compiler |
| **User / Programmer View** | **Invisible** (flat linear 1D address space) | **Visible** (logical 2D modules: code, data, stack) |
| **Fragmentation Type** | **Internal fragmentation** (only in the last page of a process); **NO external fragmentation** | **External fragmentation** (unusable free holes between variable segments); **NO internal fragmentation** |
| **Logical Address Format** | `(Page Number p, Offset d)` | `(Segment Number s, Offset d)` |
| **Mapping Table** | **Page Table** (stores Frame Number + valid/dirty/protection bits) | **Segment Table** (stores **Base** address + **Limit** length) |
| **Bounds / Overflow Check** | Implicit (offset `d` always fits within fixed page size) | Explicit hardware check: must satisfy $0 \le d < \text{Limit}$, else **Segmentation Fault** |
| **Protection & Sharing** | Harder (a single page may mix code and data boundaries) | Easy & natural (mark entire Code segment Read+Execute, Data segment Read+Write) |
| **Compaction Needed?** | Never needed | May require compaction to reclaim scattered free holes |

## Address Translation Diagrams

```text
PAGING (Fixed Frame Size):
  CPU -> [ Page # p | Offset d ]
              |           |
              v           |
         [ Page Table ]   |
              | Frame # f |
              v           v
  RAM -> [ Frame # f | Offset d ]   (Simple concatenation!)


SEGMENTATION (Variable Segment Size):
  CPU -> [ Seg # s | Offset d ]
              |          |
              v          +----> Is d < Limit? --No--> [ Trap: Segmentation Fault ]
       [ Segment Table ]            | Yes
        (Limit, Base)               v
              |                  [ Base + d ] ---> Physical RAM Address
              +---------------------+
```

## Written Exam Angle

- Draw the **comparison table** with at least 6–7 concrete rows (Size, Who decides, Fragmentation, Address format, Data structure, Protection/Sharing).
- Add a 2-line closing note on **Segmented Paging** (used in x86/modern OS): dividing variable segments into fixed-size pages gives the best of both worlds -- logical protection with zero external fragmentation!

## Exam-Ready MCQ Traps

1. **Fragmentation Swap Trap:** **Paging -> Internal fragmentation** (average $\frac{1}{2}$ page per process); **Segmentation -> External fragmentation**. Swapping these two is the #1 OS exam mistake!
2. **Limit Check Trap:** In segmentation, if `Offset d == Limit`, is it valid? **NO!** Valid offsets are `0` through `Limit - 1`, so `d >= Limit` triggers a trap (`Segmentation Fault`).
3. **Physical Address Formula:** Paging concatenates `Frame# || Offset` (no adder needed when page size is a power of 2), while Segmentation **adds** `Base + Offset`.
