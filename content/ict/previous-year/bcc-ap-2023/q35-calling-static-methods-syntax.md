---
id: bcc-ap-2023-q35
title: Syntax for Calling Static Methods in a Class
track: ict
trackLabel: ICT & Computer
subject: oop
subjectLabel: Object-Oriented Programming
topic: Static Methods & Class Syntax
category: previous-year
itemType: written
difficulty: easy
examSlug: bcc-ap-2023
examInstitute: BCC
examPost: Assistant Programmer
examYear: 2023
examDate: "2023-11-11"
examAuthority: BCC
questionOrder: 35
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: |-
  Static methods belong to the class itself rather than any individual object, so you call them directly using the class name without creating an instance.
  Java / C# / Python syntax: ClassName.methodName(arguments); C++ syntax: ClassName::methodName(arguments);
memoryHook: "Static = wall clock shared by the whole office; check it via Office.time() without buying a personal watch (new object)."
tags:
  - oop
  - java
  - cpp
  - static-method
---

## Problem Statement

What syntax is used for calling static methods in a class?

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine an office building with 200 employees. Each employee has their own personal lunchbox sitting at their desk — if you want to open Rahim's lunchbox, you have to walk up to Rahim personally.

But hanging high on the main lobby wall is **one shared building clock**. You do NOT need to hire a new employee or walk over to Rahim's desk just to check what time it is. You simply look straight at the building's wall clock: "Building, what is the time?"

In programming, normal tools belong to individual objects (like personal lunchboxes), while **shared class-level tools** belong directly to the blueprint itself (like the lobby wall clock). You call them straight by the blueprint's name!

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
| --- | --- |
| The office blueprint / building itself | **Class** (`ClassName`) |
| An individual employee hired into the building | **Object / Instance** (`new ClassName()`) |
| Personal lunchbox unique to each employee | **Instance Method / Instance Variable** |
| Shared lobby clock accessible without hiring anyone | **Static Method** (`static`) |
| Asking the building directly for the time | **`ClassName.methodName(arguments);`** |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

Because a `static` method is stored once at the **class level** (not inside individual objects), it is invoked using the **class name** directly — no object creation (`new`) is needed.

### Syntax Across Major Languages
- **Java / C# / JavaScript / Python:**
  ```java
  ClassName.methodName(arguments);

  // Example:
  double root = Math.sqrt(25);
  double dist = Point.distance(p1, p2);
  ```
- **C++ (Scope Resolution Operator `::`):**
  ```cpp
  ClassName::methodName(arguments);

  // Example:
  int sum = MathHelper::add(5, 7);
  ```

### Why This Works & Why Not
- **Why you don't need an object:** Static methods cannot use `this` or access non-static instance variables directly because no specific object exists when they run.
- **Why calling via an object (`obj.staticMethod()`) is bad practice:** Although Java and C++ technically compile it, it misleads readers into thinking the method depends on `obj`'s state (and can even run without throwing a `NullPointerException` when `obj == null` in Java!). Always use `ClassName.methodName()`.

## 4. Written Exam Blueprint & Common Traps

1. **Exact Java Syntax (Standard Exam Answer):** `ClassName.methodName(arguments);` (plus a 1-line example like `Math.max(10, 20);`).
2. **Bonus C++ Note:** Mention `ClassName::methodName(arguments);` if the exam is C++-focused.
3. **Common Trap:** Trying to use `this` inside a `static` method — that causes a compile-time error because `static` methods have no `this` reference!
