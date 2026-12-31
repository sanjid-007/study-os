---
id: bpsc-ap-ict-2023-q5c
title: Paging and Thrashing in Operating Systems (Mechanism, Curve, and Prevention)
track: ict
trackLabel: ICT & Computer
subject: operating-systems
subjectLabel: Operating Systems
topic: Virtual Memory, Paging & Thrashing
itemType: written
category: previous-year
difficulty: medium
examSlug: bpsc-ap-ict-2023
examInstitute: "BPSC (Multiple Ministry)"
examPost: "Assistant Programmer (ICT)"
examYear: 2023
examDate: "2023-07-19"
examAuthority: "BPSC"
questionOrder: 11
hasErrata: false
inMistakeVault: false
quickSummary: "1. Paging is a non-contiguous memory management scheme that splits a process's logical memory into fixed-size Pages and physical RAM into equal-sized Frames, mapping them via a Page Table to eliminate external fragmentation and enable virtual memory.\n2. Thrashing is a severe performance collapse where the OS spends almost all its time swapping pages back and forth between RAM and disk (excessive page faults) instead of executing useful CPU work.\n3. Thrashing occurs when the combined working sets of active processes exceed available RAM frames; remedies include the Working-Set model, Page Fault Frequency (PFF) control, suspending excess processes, or adding RAM."
memoryHook: "Paging lets you tear a textbook into neat loose sheets (Pages) and tuck them into any empty pockets of your small desk binder (Frames); Thrashing happens when you open 10 huge textbooks on a tiny 2-sheet desk and spend 99% of your evening running back and forth to the bookshelf swapping pages without reading a single paragraph!"
version: 1
tags:
  - paging
  - thrashing
  - virtual-memory
  - page-fault
  - working-set
  - operating-systems
  - bpsc-ap-ict
  - bpsc
  - written
---

## Problem Statement

Define **paging** and **thrashing** in the context of an Operating System (OS).

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 — Neat Loose-Leaf Pages Instead of Giant Intact Books (Paging):** Imagine a tiny study desk with only 4 single-sheet slots scattered across it. If you try to lay an entire thick 10-page hardcover book flat on the desk in one unbroken piece, it simply will not fit — even if 4 separate slots are free in different corners! So instead, you unbind every textbook into **equal-sized single loose sheets** (`Page 0, Page 1, Page 2...`) and tuck whichever sheets you currently need into *any* free desk slot, keeping a small index card that notes *"Page 0 is in Desk Slot 3; Page 1 is in Desk Slot 1."* Zero space gets wasted between books, and you can read a huge 500-page encyclopedia on a tiny 4-slot desk by fetching pages from the bookshelf only when needed!

**Scene 2 — The Bookshelf Marathon Breakdown (Thrashing):** Now imagine getting greedy and trying to study **six different textbooks simultaneously** on that same tiny 4-slot desk, where every textbook actively needs at least 2 sheets right in front of you (12 sheets needed, only 4 slots available!). Look at what happens every single second:
- You pull out Math Sheet 1 (evicting Physics Sheet 1 back to the bookshelf).
- One second later, you look at Physics — oh no, Physics Sheet 1 is back on the shelf! You run to the shelf to fetch Physics Sheet 1 (evicting Chemistry Sheet 1).
- One second later, you need Chemistry Sheet 1 — back to the shelf you sprint!

You are sweating and sprinting nonstop between desk and bookshelf, yet **almost zero actual studying gets done**! That disastrous runaway page-swapping collapse is **Thrashing**.

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
|---|---|
| Unbinding books into equal-sized loose sheets | **Paging** — dividing logical process memory into fixed-size **Pages** (e.g., `4 KB`). |
| Equal-sized desk slots scattered across the table | **Physical Frames** in Main Memory (RAM), same size as Pages. |
| Small index card mapping Page # $\to$ Desk Slot # | **Page Table** (accelerated by hardware **TLB** — Translation Lookaside Buffer). |
| Running to the bookshelf when a needed sheet isn't on the desk | **Page Fault** — fetching a missing page from Secondary Storage (SSD/HDD) into RAM. |
| Minimum sheets actively needed by a textbook right now | **Working Set** of a process. |
| Nonstop sprinting between desk and shelf with zero real studying | **Thrashing** — excessive page-in/page-out swapping collapsing CPU utilization! |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Part 1: Paging

**Paging** is a **non-contiguous memory management scheme** used by modern operating systems to allocate physical RAM cleanly and implement **virtual memory**:
- **Pages & Frames:** A process's **logical (virtual) address space** is divided into fixed-size blocks called **Pages** (commonly `4 KB`), while **physical memory (RAM)** is divided into same-sized blocks called **Frames**.
- **Page Table Translation:** Each process has a **Page Table** maintained by the OS. The CPU splits every logical address into `(Page Number p, Offset d)`. The Memory Management Unit (**MMU**) looks up frame number $f = \text{PageTable}[p]$ and forms physical address `(f, d)`.
- **Demand Paging:** Only actively used pages are loaded from secondary storage into RAM; unreferenced pages remain on disk until accessed (triggering a **page fault**).

```text
  CPU Logical Address: [ Page # (p) | Offset (d) ]
                             |             |
                             v             |
                       [ Page Table ]      |
                       | p -> Frame f |    |
                             |             |
                             v             v
  Physical RAM Addr:   [ Frame # (f) | Offset (d) ]  ---> Physical RAM Frame
```

**Key Benefits of Paging:** Completely eliminates **external fragmentation**, enables programs larger than physical RAM to run via demand paging, and enforces clean per-page read/write/execute protection. *(Trade-off: slight **internal fragmentation** in the very last partially filled page of a process, plus Page Table memory overhead.)*

### Part 2: Thrashing

**Thrashing** is a severe OS performance degradation state in which a computer spends **far more time swapping pages between physical RAM and secondary storage (servicing page faults) than executing actual application instructions**.

#### Why Thrashing Happens (The Vicious Feedback Loop)
1. The OS increases the **degree of multiprogramming** (runs too many processes at once) so that the **sum of active working-set sizes exceeds total available physical RAM frames**:
   $$\sum_{i=1}^{k} \text{WorkingSet}(P_i) > \text{Total RAM Frames}$$
2. Processes lack enough frames to hold their actively needed pages $\implies$ **page-fault rate skyrockets**.
3. Processes block waiting for slow disk/swap I/O $\implies$ **CPU utilization drops sharply**!
4. A naive OS scheduler sees low CPU utilization and thinks *"The CPU is idle — let's admit EVEN MORE processes!"* $\implies$ steals even more frames $\implies$ **CPU utilization crashes near zero!**

```text
  CPU
  Utilization
   ^
   |          /----\   <-- Optimal multiprogramming knee
   |         /      \
   |        /        \     THRASHING ZONE!
   |       /          \    (CPU collapses while disk swaps nonstop)
   |      /            \___________________
   +------------------------------------------> Degree of Multiprogramming
```

#### Remedies to Prevent or Stop Thrashing
- **Working-Set Model:** Allocate each process enough frames to hold its active working set; if total demand exceeds RAM, **suspend (swap out)** one or more processes instead of starving everyone.
- **Page Fault Frequency (PFF) Control:** Monitor each process's page-fault rate; if it exceeds an upper threshold, grant more frames (or suspend a process); if below a lower threshold, reclaim surplus frames.
- **Hardware / Practical Fix:** Add more physical RAM or reduce the number of simultaneously running heavy applications.

### Why This Works & Why Not

- **Why Paging works so well under normal load:** Programs exhibit **locality of reference** — at any moment, a process actively touches only a small subset of its pages (its working set), so keeping just those hot pages in RAM delivers near-RAM speed with modest memory.
- **Why violating locality capacity triggers Thrashing:** Disk/swap access is orders of magnitude slower than RAM; the moment RAM cannot hold the combined active working sets, every memory reference triggers a slow swap-out/swap-in chain reaction.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. **Define Paging clearly:** Non-contiguous memory management splitting logical memory into fixed-size **Pages** and physical RAM into equal-sized **Frames**, mapped via a **Page Table** (mention eliminating external fragmentation & supporting virtual memory).
2. **Define Thrashing clearly:** Severe performance collapse where the OS spends more time swapping pages between RAM and disk (excessive page faults) than doing useful CPU work because too many processes compete for too few RAM frames.
3. Sketch the crisp 5-line **CPU Utilization vs. Degree of Multiprogramming Thrashing Curve** and list 2 remedies (**Working-Set model / reducing multiprogramming**, **adding RAM**).

### High-Yield Exam Traps
- **Trap 1 — Confusing Pages and Frames:** **Pages** belong to **Logical / Virtual memory**; **Frames** belong to **Physical RAM** — and a Page and a Frame ALWAYS have the **exact same fixed size**!
- **Trap 2 — Thinking Thrashing means "CPU is overloaded at 100%":** **Opposite!** During thrashing, **disk I/O** is pegged at 100%, while **useful CPU utilization collapses toward 0%** because every process is blocked waiting on page faults!
