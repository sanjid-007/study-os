---
id: bcc-ap-2023-q22
title: "What Does `runFinalization()` Do in Java?"
track: ict
trackLabel: ICT & Computer
subject: programming
subjectLabel: Programming & Java
topic: Java Garbage Collection & Finalization
category: previous-year
itemType: written
difficulty: medium
examSlug: bcc-ap-2023
examInstitute: "BCC"
examPost: "Assistant Programmer"
examYear: 2023
examDate: "2023-11-11"
examAuthority: "BCC"
questionOrder: 22
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: "1. `System.runFinalization()` (which calls `Runtime.getRuntime().runFinalization()`) suggests to the JVM to make a best-effort attempt to execute the `finalize()` methods of objects that are already pending finalization.\n2. It is only a HINT to the JVM -- it does NOT guarantee that every pending object will be finalized immediately.\n3. In modern Java (deprecated since Java 9/18), `try-with-resources` (`AutoCloseable`) and `java.lang.ref.Cleaner` replace finalization for deterministic resource cleanup."
memoryHook: "`runFinalization()` is a polite nudge to the hotel cleaning crew: 'Hey, please finish clearing the rooms already marked for checkout!' -- helpful hint, never a strict guarantee."
tags:
  - java
  - runfinalization
  - garbage-collection
  - finalize
  - jvm
  - programming
  - bcc
  - written
---

## Problem Statement

What does **`runFinalization()`** do?

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Nudging the Hotel Checkout Cleanup Crew:** Imagine a hotel where guests check out of rooms and leave keys at the front desk. Those vacated rooms sit on a "Waiting for Final Inspection & Cleanup" clipboard before they can be rented again. Normally, the cleaning crew processes that clipboard on their own schedule whenever they have spare time. Calling `runFinalization()` is like the manager walking over and politely asking the crew: *"Please try your best right now to finish inspecting all the rooms already waiting on the cleanup clipboard!"* The crew makes a best effort to run through the waiting list, though exact timing still depends on the hotel's workflow.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Vacated rooms waiting on the cleanup clipboard | **Unreachable Java Objects Pending Finalization** (placed on the JVM finalizer queue). |
| Final room inspection before reuse | **`Object.finalize()` Method** (legacy cleanup hook before memory reclamation). |
| Manager politely nudging the crew right now | **`System.runFinalization()` / `Runtime.getRuntime().runFinalization()`**. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Direct Answer
In Java, **`System.runFinalization()`** (internally invoking `Runtime.getRuntime().runFinalization()`) runs the finalization methods (`finalize()`) of any objects currently **pending finalization**. Specifically, it signals the Java Virtual Machine (JVM) to expend best effort toward executing `finalize()` on discarded objects waiting in the finalizer queue before they are reclaimed by Garbage Collection.

### Typical Legacy Usage Pattern
```java
System.gc();              // Suggests JVM run Garbage Collection
System.runFinalization(); // Suggests JVM execute finalize() on pending objects
```

### Key Technical Details
1. **Best-Effort Hint Only:** Just like `System.gc()`, `runFinalization()` is a *suggestion* to the JVM -- it does **not** guarantee immediate execution of all `finalize()` methods.
2. **Thread Execution:** Finalizers execute asynchronously on a JVM finalizer thread; `runFinalization()` encourages the JVM to catch up on that queue.
3. **Modern Java Deprecation:** Finalization (`finalize()` and `runFinalization()`) has been **deprecated** (Java 9 / deprecated for removal in Java 18, JEP 421) because finalizers are unpredictable, slow, and can resurrect dead objects. Modern Java uses **`try-with-resources`** (`AutoCloseable`) and **`java.lang.ref.Cleaner`**.

### Why This Works & Why Not
- **Why `System.gc()` and `System.runFinalization()` are NOT the same:** `System.gc()` asks the JVM to *find and collect* unreachable objects (moving finalizable ones onto the finalization queue); `System.runFinalization()` specifically asks the JVM to *run `finalize()`* on objects already sitting in that queue!

## 4. Written Exam Blueprint & Common Traps

### Full-Mark Answer Structure
1. **Direct 1-sentence answer:** Runs (requests the JVM to make a best-effort attempt to run) the `finalize()` methods of any objects currently pending finalization.
2. **2 quick technical notes:** Called via `System.runFinalization()` / `Runtime.getRuntime().runFinalization()`, acts as a hint (not guaranteed), and deprecated in modern Java in favor of `try-with-resources` / `Cleaner`.

### Common Exam Traps
- **Claiming `runFinalization()` immediately frees all RAM:** It only requests running pending `finalize()` hooks -- actual memory reclamation happens on a subsequent GC cycle!
