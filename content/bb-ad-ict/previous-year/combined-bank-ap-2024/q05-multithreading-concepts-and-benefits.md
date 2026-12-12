---
id: cb-ap-2024-q5
title: Multithreading Programming -- Concepts, Mechanisms & Benefits
track: bb-ad-ict
trackLabel: Bangladesh Bank AD (ICT)
subject: operating-systems
subjectLabel: Operating Systems
topic: Threads, Concurrency & Parallelism
itemType: written
category: previous-year
examSlug: combined-bank-ap-2024
examInstitute: Combined Bank
examPost: Assistant Programmer
examYear: 2024
examDate: "2024-02-09"
examAuthority: BIBM
questionOrder: 5
hasErrata: false
inMistakeVault: false
memoryHook: "Threads are lightweight execution paths sharing one process's heap and code while keeping private stacks and registers -- giving cheap context switches, responsiveness, and multi-core parallelism."
version: 1
tags:
  - operating-systems
  - multithreading
  - concurrency
  - combined-bank
  - bibm
  - written
---

## Problem Statement

What is **Multithreading** programming? Explain **why multithreading is used** in modern software systems.

## What Is Multithreading?

**Multithreading** is a programming and OS execution model that allows a single process to run multiple independent paths of execution (**threads**) concurrently. All threads within a process share the same code section, heap memory, and open file descriptors, while each thread maintains its own **Program Counter (PC)**, **CPU registers**, and **call stack**.

In Java, threads are commonly created in two ways:
1. **Extending the `Thread` class** and overriding `run()`.
2. **Implementing the `Runnable` interface** (preferred because Java supports single class inheritance and separates task logic from execution).

## Why Multithreading Is Used (6 Core Reasons)

| Benefit | Engineering Explanation |
|---|---|
| **1. Concurrency** | Interleaves multiple tasks (UI, networking, disk I/O) so one stalled operation does not block the whole application. |
| **2. Multi-Core Utilization (Parallelism)** | Distributes threads across multiple CPU cores to execute CPU-bound workloads truly in parallel. |
| **3. Asynchronous I/O Handling** | Offloads slow blocking I/O (database calls, network sockets) to worker threads while the main thread stays active. |
| **4. Improved Responsiveness** | Keeps interactive user interfaces responsive during long background computations or downloads. |
| **5. Fast Resource Sharing** | Threads share the same address space natively, avoiding expensive IPC serialization required between separate processes. |
| **6. Lower Creation & Switch Overhead** | Creating and context-switching threads is far cheaper than spawning full OS processes because page tables do not change. |

## Exam Caution: Concurrency vs. Parallelism

- **Concurrency** is *dealing with* multiple tasks at once (possible on a single core via time-slicing).
- **Parallelism** is *executing* multiple tasks at the exact same instant (requires multiple CPU cores).
- Shared memory introduces **race conditions** and **deadlocks**, which must be controlled with locks, mutexes, or semaphores.
