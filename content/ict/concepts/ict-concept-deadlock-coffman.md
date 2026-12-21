---
id: ict-concept-deadlock-coffman
title: Deadlock -- 4 Coffman Conditions, RAG Cycle Rule & Banker's Algorithm
track: ict
trackLabel: ICT & Computer
subject: concepts
subjectLabel: Concepts
topic: Operating Systems
itemType: concept
category: concept-note
hasErrata: false
inMistakeVault: true
quickSummary: "Two chefs in a tiny kitchen need BOTH one Knife and one Cutting Board; Chef 1 grabs the Knife, Chef 2 grabs the Board, neither lets go, and dinner freezes forever -- that permanent mutual freeze is Deadlock.\nDeadlock requires ALL 4 Coffman conditions simultaneously (Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait); break just ONE to prevent it, or use Banker's Algorithm to stay in a Safe State."
memoryHook: "M-H-N-C are the 4 Coffman locks of Deadlock; a cycle in a Resource Allocation Graph guarantees deadlock ONLY for single-instance resources, and Unsafe State != Deadlock."
version: 1
tags:
  - concepts
  - operating-systems
  - deadlock
  - coffman-conditions
  - bankers-algorithm
---

## The Real-Life Story

Imagine two chefs, **Rahim** and **Karim**, sharing a tiny kitchen with **one Knife (`R1`)** and **one Cutting Board (`R2`)**. Rahim grabs the Knife and waits for the Cutting Board; Karim grabs the Cutting Board and waits for the Knife. Neither can cook, neither will drop what they're holding, and neither can snatch from the other -- both freeze forever!

That freeze happens **only when ALL FOUR Coffman Conditions lock together**:
1. **Mutual Exclusion:** Only one chef can hold the Knife at a time (non-shareable resource).
2. **Hold and Wait:** Each chef holds one tool while waiting for another.
3. **No Preemption:** Nobody can forcibly take a tool out of a chef's hand.
4. **Circular Wait:** Rahim waits on Karim, who waits right back on Rahim (`P1 -> R2 -> P2 -> R1 -> P1`).

**Four Ways Operating Systems Deal With It:**
- **Prevention (Break 1 of the 4 Rules):** Easiest in practice is breaking **Circular Wait** -- number all tools (`Knife = 1`, `Board = 2`) and force every chef to grab lower numbers before higher numbers.
- **Avoidance (Smart Banker):** Before handing out a tool, the **Banker's Algorithm** checks if at least one safe finishing order still exists (**Safe State**).
- **Detection & Recovery:** Let freezes happen, scan a **Wait-For Graph** for cycles, then kill or roll back a process.
- **Ostrich Algorithm (Ignore It):** Used by Linux & Windows -- deadlocks are rare, so let the user force-quit a frozen app instead of paying constant overhead.

## Classic Exam & MCQ Traps

1. **Single-Instance vs. Multi-Instance RAG Cycle:** In a Resource Allocation Graph, a cycle **guarantees** deadlock ONLY when every resource has **1 instance**. If a resource box has $\ge 2$ dots (instances), a cycle is *necessary* but **NOT sufficient** for deadlock!
2. **Arrow Direction Trap:** `P -> R` means Process **Requests** Resource; `R -> P` means Resource is **Assigned to** Process.
3. **Unsafe State vs. Deadlock:** Every Deadlock is an Unsafe State, **but an Unsafe State is NOT always a Deadlock** -- it merely means the OS can no longer *guarantee* deadlock won't happen.
