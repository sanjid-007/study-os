---
id: desco-sae-2023-q6
title: Four Principles of OOP, Polymorphism, and Three OOP Languages
track: ict
trackLabel: ICT & Computer
subject: oop
subjectLabel: Object-Oriented Programming
topic: OOP Four Pillars & Polymorphism
category: previous-year
itemType: written
difficulty: easy
examSlug: desco-sae-2023
examInstitute: DESCO
examPost: Sub-Assistant Engineer
examYear: 2023
examDate: "2023-05-20"
examAuthority: DESCO
questionOrder: 6
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: |-
  The 4 core principles (pillars) of OOP are Encapsulation, Abstraction, Inheritance, and Polymorphism.
  Polymorphism ("many forms") lets one shared interface or method name behave differently depending on the object or parameters (Compile-time Overloading & Runtime Overriding); 3 major OOP languages are Java, C++, and Python (or C#).
memoryHook: "A-P-I-E = Abstraction, Polymorphism, Inheritance, Encapsulation — and Polymorphism means one button ('Play') doing the right thing on Music, Video, or Game!"
tags:
  - oop
  - polymorphism
  - encapsulation
  - inheritance
  - abstraction
---

## Problem Statement

Write down the principles of Object-Oriented Programming (OOP). What is Polymorphism? Write the names of three OOP languages.

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine designing a smart home controlled by one universal remote control. Four smart design ideas keep the system clean and easy to expand:

1. **Sealed Protective Case (`Encapsulation`):** Every appliance locks its sensitive wires inside a neat plastic shell so nobody accidentally touches live circuits — you only use safe outside buttons.
2. **Simple Front Panel (`Abstraction`):** The microwave only shows "Start" and "Timer" — it hides all the scary magnetron physics happening inside.
3. **Family Upgrades (`Inheritance`):** A brand-new "Smart Air Conditioner" automatically inherits all the basic features of a regular "Air Conditioner" (cooling, fan speed) and simply adds Wi-Fi control on top instead of reinventing the compressor from scratch!
4. **One Button, Many Behaviors (`Polymorphism`):** Look at the single **`PLAY`** button on your universal remote. Point it at the **TV** -> a movie plays. Point it at the **Speaker** -> a song plays. Point it at the **Game Console** -> a game starts! **One identical command, completely tailored behavior for each device!**

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
| --- | --- |
| Sealed protective shell keeping wires safe inside | **Encapsulation** (bundling data + methods with `private` guards) |
| Simple front buttons hiding complex physics | **Abstraction** (exposing *what*, hiding *how*) |
| Smart AC inheriting features from basic AC | **Inheritance** (reusing parent class properties/methods) |
| Single `PLAY` button acting differently on TV, Speaker, and Console | **Polymorphism** ("many forms") |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### 1. The 4 Principles (Pillars) of OOP
1. **Encapsulation:** Wrapping data (fields) and behavior (methods) inside a single class and restricting direct outside access via access specifiers (`private`/`protected`).
2. **Abstraction:** Hiding complex internal implementation details and exposing only essential interfaces (`abstract` classes / `interface`).
3. **Inheritance:** Allowing a child (derived) class to acquire attributes and methods from a parent (base) class for code reuse and logical hierarchies.
4. **Polymorphism:** Allowing one unified interface, method name, or parent reference to take **many forms** depending on object type or parameter list.

### 2. Polymorphism in Detail
Derived from Greek *poly* ("many") + *morph* ("forms"):
- **Compile-Time (Static) Polymorphism:** **Method Overloading** (same method name, different parameter count/types — e.g., `add(int, int)` vs. `add(double, double)`).
- **Runtime (Dynamic) Polymorphism:** **Method Overriding** (child class provides its own version of a parent's virtual method, dispatched at runtime — e.g., `Animal.speak()` -> `Dog` barks, `Cat` meows).

### 3. Three Popular OOP Languages
1. **Java**
2. **C++**
3. **Python** *(also C#, Ruby, Kotlin, TypeScript)*

### Why This Works & Why Not
- **Why Polymorphism makes large systems easy to extend:** You can add a brand-new `ElectricCar` subclass tomorrow without modifying a single line of the existing `Vehicle` fleet loop that calls `v.start()`!

## 4. Written Exam Blueprint & Common Traps

1. **List all 4 pillars (`A-P-I-E`):** Encapsulation, Abstraction, Inheritance, Polymorphism (1 crisp sentence each).
2. **Define Polymorphism** and briefly mention its two types (**Overloading** vs. **Overriding**).
3. **Name 3 clear OOP languages:** **Java, C++, Python** (NEVER list plain **C**, which is procedural, NOT object-oriented!).
