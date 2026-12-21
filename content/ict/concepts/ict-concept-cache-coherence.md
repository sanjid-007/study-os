---
id: ict-concept-cache-coherence
title: Cache Coherence -- Snooping vs. Directory-Based Protocols
track: ict
trackLabel: ICT & Computer
subject: concepts
subjectLabel: Concepts
topic: Computer Architecture
itemType: concept
category: concept-note
hasErrata: false
inMistakeVault: false
quickSummary: "Two chefs share one master recipe board (Shared Memory) but keep private sticky notes (Private Caches) reading 'Salt = 1'. If Chef 1 edits his sticky note to 'Salt = 2', Chef 2 cooks with stale data unless notified.\nSnooping yells across a shared bus (fast, <=16 CPUs); Directory-Based keeps a library checkout ledger and messages ONLY holders (scales to 1000s of CPUs)."
memoryHook: "Cache Coherence fixes stale sticky notes: Snooping broadcasts on a shared bus (small scale, MESI), while Directory-Based checks a ledger to message only holders (large scale)."
version: 1
tags:
  - concepts
  - computer-architecture
  - cache-coherence
  - snooping
  - directory
---

## The Real-Life Story

Two chefs (CPU 1 and CPU 2) share one master recipe board (**Shared Memory**), but each keeps a fast private sticky note (**Private Cache**) beside their stove. Both copy `Salt = 1 spoon`. Chef 1 changes his note to `Salt = 2 spoons`. Without a rule to tell Chef 2, Chef 2 keeps using the stale `1 spoon` -- that mismatch is the **Cache Coherence Problem**.

Two ways to keep sticky notes synced:
1. **Snooping Protocol (Small Kitchen -- Broadcast):** Every cache eavesdrops ("snoops") on a shared bus. When CPU 1 writes, it shouts on the bus so all other caches invalidate or update their copy (e.g., **MESI**). Simple, but the bus gets noisy past ~16 CPUs.
2. **Directory-Based Protocol (Giant Hotel -- Library Ledger):** A Directory records exactly which CPUs checked out each memory block. On a write, it sends private messages **only to those specific CPUs** -- scales to thousands of cores.

*(Write policies inside both: **Write-Invalidate** crosses out stale copies so readers re-fetch later; **Write-Update** sends the fresh value immediately.)*
