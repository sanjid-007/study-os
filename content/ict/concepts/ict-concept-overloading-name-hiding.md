---
id: ict-concept-overloading-name-hiding
title: Cross-Class Method Overloading vs. Overriding & C++ Name Hiding
track: ict
trackLabel: ICT & Computer
subject: concepts
subjectLabel: Concepts
topic: OOP
itemType: concept
category: concept-note
hasErrata: false
inMistakeVault: false
quickSummary: "Overloading is a universal pay() button that checks what you hand it (cash vs. card+PIN) at compile time -- it does NOT need inheritance, though Java/C# also allow overloading across Parent & Child classes.\nOverriding is a generic play() remote whose behavior depends on the real device (TV vs. Speaker) at runtime -- and watch the C++ trap where a Child overload HIDES the Parent version unless you write 'using Parent::fn;'."
memoryHook: "Overloading = compile-time (inheritance optional -- valid across Parent-Child in Java/C#, but HIDES base methods in C++ without 'using'); Overriding = runtime (inheritance strictly required)."
version: 1
tags:
  - concepts
  - oop
  - polymorphism
  - overloading
  - name-hiding
---

## The Real-Life Story

- **Method Overloading (Compile-Time):** Like a shop counter's `pay()` action -- hand it `pay(cash)` or `pay(card, pin)`. Because the arguments look different right on paper, the compiler picks the exact method **before the program ever runs**.
- **Method Overriding (Runtime):** Like pressing `play()` on a universal remote -- pointing it at a **TV** plays a channel, pointing it at a **Speaker** plays music. The exact action is decided **while running** based on the real object in memory.

## The Classic Scope Trap (Java/C# vs. C++)

Many summaries lazily say *"Overloading only happens in the same class."* That is **incomplete**:
- **In Java and C#:** A `Child` class **can** overload an inherited `Parent` method (`Parent.show(int)` + `Child.show(String)`). Calling `child.show(10)` and `child.show("hi")` both compile and run cleanly! The true rule is: **Overloading does NOT require inheritance**, whereas **Overriding strictly requires inheritance**.
- **In C++ (Name Hiding Trap):** Writing `Child::show(string)` **hides** `Parent::show(int)` so `child.show(10)` fails to compile unless you add `using Parent::show;` inside `Child`.
