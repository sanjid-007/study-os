---
id: ict-concept-four-multis
title: Multiprogramming vs. Multitasking vs. Multiprocessing vs. Multicomputing
track: ict
trackLabel: ICT & Computer
subject: concepts
subjectLabel: Concepts
topic: Operating Systems
itemType: concept
category: concept-note
hasErrata: false
inMistakeVault: false
quickSummary: "Multiprogramming = 1 chef juggling dishes when rice boils (I/O wait); Multitasking = 1 chef rapidly swapping dishes every 5 seconds (time quantum).\nMultiprocessing = many chefs in ONE kitchen sharing ONE fridge (shared RAM); Multicomputing = chefs in SEPARATE apartments passing delivery messages (distributed RAM)."
memoryHook: "1 CPU = Multiprogramming (switch on I/O) & Multitasking (switch on timer); Many CPUs = Multiprocessing (1 shared fridge) & Multicomputing (separate apartments + messages)."
version: 1
tags:
  - concepts
  - operating-systems
  - computer-architecture
  - multiprogramming
  - multiprocessing
---

## The Real-Life Kitchen Story

Bank IT exams constantly mix up all four **"Multi-"** words. Picture chefs and kitchens:

1. **Multiprogramming (1 Chef, Switches on Wait):** One chef (**1 CPU**) puts rice on the stove. While waiting for it to boil (**I/O wait**), the chef chops vegetables for curry so zero seconds are wasted. Goal = **CPU utilization** (*concurrency*, NOT true parallelism).
2. **Multitasking / Time-Sharing (1 Chef, Switches on Timer):** One chef switches rapidly between dishes every 5 seconds (**fixed time quantum / Round Robin**) so every customer feels served right away. Goal = **responsiveness**.
3. **Multiprocessing / Multiprocessor (Many Chefs, 1 Shared Fridge):** Multiple CPUs inside **one machine** sharing **one RAM** and **one OS** (tightly coupled, fast variable sharing, harder to scale to thousands).
4. **Multicomputing / Multicomputer (Many Chefs in Separate Apartments):** Multiple independent computers -- each with its own CPU, private RAM, and OS -- passing messages over a network (loosely coupled, scales to cloud clusters).

## Exam Trap

- **Degree of Multiprogramming** = number of processes currently loaded in RAM, controlled by the **Long-Term Scheduler** (Job Scheduler) -- NOT the Short-Term Scheduler.
