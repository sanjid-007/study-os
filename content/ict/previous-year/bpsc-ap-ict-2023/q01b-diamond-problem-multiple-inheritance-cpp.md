---
id: bpsc-ap-ict-2023-q1b
title: The Diamond Problem of Multiple Inheritance in C++ and Virtual Inheritance Solution
track: ict
trackLabel: ICT & Computer
subject: oop
subjectLabel: Object-Oriented Programming
topic: Multiple Inheritance, Ambiguity & Virtual Base Classes in C++
itemType: written
category: previous-year
difficulty: hard
examSlug: bpsc-ap-ict-2023
examInstitute: "BPSC (Multiple Ministry)"
examPost: "Assistant Programmer (ICT)"
examYear: 2023
examDate: "2023-07-19"
examAuthority: "BPSC"
questionOrder: 2
hasErrata: false
inMistakeVault: true
quickSummary: "1. The Diamond Problem occurs in C++ multiple inheritance when class D inherits from BOTH B and C, and both B and C inherit from the same common base class A — forming a diamond shape (A -> B, C -> D).\n2. Without virtual inheritance, an object of class D contains TWO separate copies of A's members (B::A and C::A), causing wasted memory, inconsistent state, and a compile-time ambiguity error when calling d.show() or accessing d.x.\n3. C++ solves this cleanly with Virtual Inheritance ('class B : virtual public A' and 'class C : virtual public A'), ensuring D shares ONE single A subobject initialized directly by D."
memoryHook: "If Printer and Scanner both inherit a Power Switch from Device, then an All-in-One Copier inheriting from both ends up with TWO competing Power Switches (Diamond Problem!) — adding 'virtual public Device' merges them into ONE shared Power Switch!"
version: 1
tags:
  - diamond-problem
  - multiple-inheritance
  - virtual-inheritance
  - cpp
  - oop
  - bpsc-ap-ict
  - bpsc
  - written
---

## Problem Statement

What is the **diamond problem of multiple inheritance in C++**?

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 — Two Specialists Built From the Same Blueprint:** Imagine an electronics factory that starts with one basic blueprint called **Basic Machine**, which includes a **Serial Number** tag and a **Power Button**.
- Team 1 builds a **Printer** blueprint by copying everything from **Basic Machine** and adding a paper tray.
- Team 2 builds a **Scanner** blueprint by copying everything from **Basic Machine** and adding a glass lid.

**Scene 2 — The Diamond Disaster (Building an All-in-One Copier):** Now Team 3 wants to build an **All-in-One Copier** by combining *both* the **Printer** blueprint AND the **Scanner** blueprint! Look at the family tree shape they just created: **Basic Machine** at the top, branching out to **Printer** and **Scanner** in the middle, and merging back together into **Copier** at the bottom — a classic **diamond**!

Suddenly two huge problems explode on the factory floor:
1. **Double Parts Inside One Box:** Because Printer brought along its own copy of Basic Machine and Scanner brought along *its* own copy of Basic Machine, every single Copier ends up with **two separate Serial Numbers and two separate Power Buttons**!
2. **Total Confusion ("Which Button Do You Mean?"):** When a technician shouts *"Press the Copier's Power Button!"* or *"Read the Copier's Serial Number!"*, nobody knows whether they mean the Printer-side Power Button or the Scanner-side Power Button — work halts immediately in confusion!

**Scene 3 — The Smart Shared-Core Fix:** To fix the chaos permanently, the factory adds a special **"Shared Base"** label on both Printer and Scanner saying: *"If anybody combines us later, merge our Basic Machine parts into ONE single shared Power Button and Serial Number!"* Now the All-in-One Copier has cleanly one Serial Number, one Power Button, and zero ambiguity.

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
|---|---|
| `Basic Machine` $\to$ `Printer` & `Scanner` $\to$ `All-in-One Copier` | **Diamond Inheritance Hierarchy** (`A` $\to$ `B`, `C` $\to$ `D`) in C++ Multiple Inheritance. |
| Copier ending up with TWO Serial Numbers and TWO Power Buttons | **Duplicate Base Subobjects** (`B::A` and `C::A`) inside a single `D` object. |
| Technician confused over *"Press the Power Button!"* | **Compile-Time Ambiguity Error** (`error: request for member 'show' is ambiguous`). |
| Marking Printer & Scanner with the "Shared Base" rule | **C++ Virtual Inheritance:** `class B : virtual public A` and `class C : virtual public A`. |
| Copier building the ONE shared Basic Machine directly | **Most-Derived Class (`D`) Initializes the Virtual Base (`A`)** directly once! |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Visual Diagram of the Diamond Problem

```text
   WITHOUT Virtual Inheritance (PROBLEM!)              WITH Virtual Inheritance (SOLVED!)

              [ Class A ]                                          [ Class A ]
               /       \                                      (virtual) / \ (virtual)
              v         v                                              v   v
        [ Class B ]  [ Class C ]                                 [ Class B ] [ Class C ]
              \         /                                              \   /
               v       v                                                v v
              [ Class D ]                                           [ Class D ]

   Memory layout inside one D object:                    Memory layout inside one D object:
   +-----------------------------------+                 +-------------------------------+
   | [A subobject #1] | B members      |                 | B (vbptr + B members)         |
   | [A subobject #2] | C members      |  <-- DUPLICATE! | C (vbptr + C members)         |
   | D members                         |                 | D members                     |
   +-----------------------------------+                 | [ONE shared A subobject]      |
   d.x -> COMPILE ERROR (Ambiguous!)                     +-------------------------------+
                                                         d.x -> UNCHANGED & UNAMBIGUOUS!
```

### Exact C++ Code Demonstrating the Problem (Compile Error)

```cpp
#include <iostream>
using namespace std;

class Device {
public:
    int id = 101;
    void powerOn() { cout << "Device powered on\n"; }
};

class Printer : public Device {};   // Inherits copy #1 of Device
class Scanner : public Device {};   // Inherits copy #2 of Device

class Copier : public Printer, public Scanner {}; // Diamond!

int main() {
    Copier c;
    // c.powerOn();     // ERROR: request for member 'powerOn' is ambiguous!
    // cout << c.id;    // ERROR: request for member 'id' is ambiguous!
    c.Printer::powerOn(); // Workaround via scope resolution, STILL has 2 Device copies!
    return 0;
}
```

**Why It Fails:** `Copier` inherits *two separate `Device` subobjects* (`Printer::Device` and `Scanner::Device`). Calling `c.powerOn()` or reading `c.id` fails compilation because the compiler cannot decide which copy to use. Even worse, setting `c.Printer::id = 200` leaves `c.Scanner::id` stuck at `101` (inconsistent object state) and calls `Device`'s constructor **twice**!

### The C++ Solution: Virtual Inheritance (`virtual public`)

```cpp
#include <iostream>
using namespace std;

class Device {
public:
    int id;
    Device(int i = 101) : id(i) { cout << "Device constructed once\n"; }
    void powerOn() { cout << "Device " << id << " powered on\n"; }
};

class Printer : virtual public Device {
public:
    Printer() { cout << "Printer constructed\n"; }
};

class Scanner : virtual public Device {
public:
    Scanner() { cout << "Scanner constructed\n"; }
};

class Copier : public Printer, public Scanner {
public:
    // Most-derived class (Copier) directly initializes the single shared Device!
    Copier() : Device(500) { cout << "Copier constructed\n"; }
};

int main() {
    Copier c;
    c.powerOn();  // Compiles cleanly & unambiguously!
    return 0;
}
```

**Exact Output:**
```text
Device constructed once
Printer constructed
Scanner constructed
Copier constructed
Device 500 powered on
```

### Why This Works & Why Not

- **Why `virtual` inheritance works:** Marking `B` and `C` as `virtual public A` tells the C++ compiler to store a hidden **virtual base pointer (`vbptr`)** / table offset so both `B` and `C` point to **one shared `A` subobject** inside `D`. `Device`'s constructor runs **exactly once** (invoked by the most-derived class `Copier`), eliminating both duplicate state and ambiguity!
- **Why scope resolution (`c.Printer::id`) is NOT a true fix:** Using `c.Printer::id` only silences the ambiguity error — it still wastes memory on **two** `Device` subobjects and still runs `Device`'s constructor twice!
- **Why Java and C# avoid this altogether:** Java and C# disallow multiple inheritance of *classes* entirely, allowing multiple inheritance only of **interfaces** (which have no mutable instance-field state to duplicate).

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Define the **Diamond Problem** clearly: occurs in **multiple inheritance** when class `D` inherits from `B` and `C`, which both inherit from a common ancestor `A`.
2. Draw the crisp **Diamond UML/ASCII diagram** (`A -> B, C -> D`) and state **both consequences**: (1) **duplicate copies** of `A`'s members/constructor calls and (2) **compile-time ambiguity** when accessing `A`'s members through `D`.
3. Show the exact **C++ solution using `virtual` inheritance** (`class B : virtual public A`, `class C : virtual public A`) with a short clean C++ snippet.

### High-Yield Exam Traps
- **Trap 1 — Defining only ordinary Multiple Inheritance without mentioning the Diamond:** Explaining `class Child : public Father, public Mother` does **NOT** answer the Diamond Problem! A diamond specifically requires a **shared grandparent class `A`** (`A -> B`, `A -> C`, `B & C -> D`)!
- **Trap 2 — Putting `virtual` on class `D` instead of `B` and `C`:** The `virtual` keyword MUST be placed on the **intermediate classes** (`class B : virtual public A`, `class C : virtual public A`), NOT on `class D : public B, public C`!
- **Trap 3 — Confusing `virtual` inheritance with `virtual` functions:** Virtual functions enable runtime polymorphism (vtable); **virtual base classes** (`virtual public A`) merge duplicate diamond ancestors into one shared subobject!
