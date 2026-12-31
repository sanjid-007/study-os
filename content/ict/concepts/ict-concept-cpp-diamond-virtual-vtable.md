---
id: ict-concept-cpp-diamond-virtual-vtable
title: C++ Diamond Problem, Virtual Inheritance & vtable Dispatch
track: ict
trackLabel: ICT & Computer
subject: concepts
subjectLabel: Concepts
topic: Object-Oriented Programming
itemType: concept
category: concept-note
hasErrata: false
inMistakeVault: false
quickSummary: |-
  The C++ Diamond Problem happens when B and C both inherit from A, and D inherits from BOTH B and C — giving D two duplicate copies of A and causing ambiguity errors until B and C inherit with virtual public A (sharing ONE single A subobject).
  Virtual Functions enable runtime polymorphism through a hidden per-class lookup table (vtable) and per-object pointer (vptr) so Base* pointers execute the real Derived method at runtime.
memoryHook: "Diamond = 2 duplicate Grandpas inside child D (fix: virtual public A); Virtual Function = ask the real person inside the Base* uniform via vtable!"
version: 1
tags:
  - concepts
  - oop
  - cpp
  - diamond-problem
  - virtual-function
---

## The Real-Life Story

Imagine two tricky family-tree problems in C++:
- **The Diamond Problem (`A -> B, C -> D`):** Grandpa (`Device`) has an `id` badge. Both Parent B (`Printer`) and Parent C (`Scanner`) inherit from Grandpa. Now Child D (`AllInOneMachine`) inherits from **BOTH** Printer and Scanner! By default, Child D accidentally carries **TWO separate Grandpa copies** — so asking `d.id` crashes compilation (*"Ambiguous! Grandpa via Printer or Grandpa via Scanner?"*). Adding **`virtual public Device`** tells both parents to share **ONE single Grandpa copy**!
- **Virtual Functions & `vtable`:** If you hold a generic `Shape*` pointer pointing to a `Circle` and call `s->draw()`, C++ without `virtual` looks ONLY at the label (`Shape*`) at compile time. Marking `virtual void draw()` adds a hidden directory pointer (`vptr -> vtable`) inside every object so C++ checks who actually lives at that address at runtime and calls `Circle::draw()`!

## Exam-Ready Contrast

| Concept | Problem Solved | C++ Keyword / Mechanism |
|---|---|---|
| **Diamond Problem** | Duplicate base subobject & ambiguity in multiple inheritance | `class B : virtual public A`, `class C : virtual public A` |
| **Virtual Function** | Runtime polymorphism (dynamic dispatch via `Base*`) | `virtual void draw()`, resolved via **`vptr` + `vtable`** |
| **Pure Virtual Function** | Forces every subclass to implement a contract | `virtual void draw() = 0;` (makes class **abstract**) |
| **Why Java avoids Diamond** | Classes have single inheritance only | Multiple inheritance allowed for **interfaces** only |
