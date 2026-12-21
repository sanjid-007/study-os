---
id: ict-concept-dirty-bit-nru
title: Dirty / Modified Bit (M) vs. Reference Bit (R) in NRU
track: ict
trackLabel: ICT & Computer
subject: concepts
subjectLabel: Concepts
topic: Operating Systems
itemType: concept
category: concept-note
hasErrata: false
inMistakeVault: false
quickSummary: "Think of M = 1 as the little 'unsaved dot' on a VS Code or Word tab: ignoring the tab for 2 hours resets R (recently used) to 0, but NEVER wipes the unsaved dot M.\nHardware (MMU) sets R and M; the OS clock tick clears ONLY R to 0, while M resets to 0 only after saving the page back to disk (or loading a fresh page)."
memoryHook: "M is the 'unsaved dot' on your file tab -- clock interrupts clear ONLY R (recency), never M, so unsaved RAM edits are never silently lost."
version: 1
tags:
  - concepts
  - operating-systems
  - nru
  - dirty-bit
  - virtual-memory
---

## The Real-Life Story

Open a document in VS Code or MS Word and type one word. A tiny **unsaved dot** lights up on the tab -- that is **`M = 1` (Modified / Dirty Bit)**.

- If you walk away for 2 hours, the alarm clock marks the file as *"not used recently"* (**`R` resets to `0`**), **but the unsaved dot `M = 1` stays lit!** Ignoring a file does not save it.
- The unsaved dot only disappears (**`M = 0`**) in 3 exact cases: (1) background **Ctrl+S disk flush**, (2) **evicting the page** to disk and loading a fresh clean page into that frame, or (3) **closing the program**.

## Why Examiners Love Testing This

- **Clock Interrupt Trap:** On every clock tick in NRU, **ONLY `R` is cleared to `0`** -- never `M`. That is why **Class 1 (`R=0, M=1`)** exists!
- **Who Sets vs. Clears:** **MMU hardware** sets `R = 1` (read/write) and `M = 1` (write); **OS software** clears `R` on clock ticks and clears `M` only after disk write-back.
