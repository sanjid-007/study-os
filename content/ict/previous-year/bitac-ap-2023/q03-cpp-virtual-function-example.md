---
id: bitac-ap-2023-q3
title: Virtual Function in C++ with Runtime Polymorphism Example
track: ict
trackLabel: ICT & Computer
subject: oop
subjectLabel: Object-Oriented Programming
topic: Virtual Functions & Dynamic Dispatch
category: previous-year
itemType: written
difficulty: medium
examSlug: bitac-ap-2023
examInstitute: BITAC
examPost: Assistant Programmer
examYear: 2023
examDate: "2023-10-27"
examAuthority: BUTEX
questionOrder: 3
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: |-
  A virtual function is a base-class member function declared with the virtual keyword that allows derived classes to override it and enables runtime polymorphism (dynamic dispatch).
  When called through a base-class pointer or reference, C++ looks up the real object's vtable at runtime so Circle runs Circle::draw() and Square runs Square::draw().
memoryHook: "Without virtual, C++ judges by the uniform label (Base*); with virtual, C++ asks the actual person inside the uniform (Derived object)."
tags:
  - cpp
  - virtual-function
  - polymorphism
  - oop
  - vtable
---

## Problem Statement

What is a virtual function? Explain with a C++ example.

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine an art teacher holding a plain folder labeled **"Student"**. Inside the room are two different artists: Rahim, who paints **circles**, and Karim, who paints **squares**.

The teacher points to a seat and calls out, **"Student, draw your artwork!"**

- **Without the special rule:** The loudspeaker ignores who is actually sitting in the chair, reads only the generic folder label "Student", and plays a boring default recording: *"Drawing a generic shape."* Both Rahim and Karim's unique skills are completely ignored!
- **With the special rule:** The teacher glances at **who is actually sitting in that chair right now**. When pointing at Rahim, Rahim draws a circle. When pointing at Karim, Karim draws a square! The exact same command (`draw`) produces the right specialized action at the exact moment it runs.

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
| --- | --- |
| The generic folder label `"Student"` | **Base-Class Pointer (`Shape*`)** |
| Rahim (circle artist) and Karim (square artist) | **Derived Classes (`Circle`, `Square`)** |
| Checking who actually sits in the chair when the command runs | **Runtime Polymorphism (Late / Dynamic Binding)** |
| The special rule enabling that runtime check | **`virtual` Keyword** + **vtable / vptr lookup** |
| Ignoring the person and playing the generic label's recording | **Static / Early Binding** (default in C++ without `virtual`) |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

A **virtual function** is a member function declared in a base class with the `virtual` keyword so derived classes can override it and calls via a **base-class pointer or reference** resolve to the **derived object's version at runtime**.

```cpp
#include <iostream>
using namespace std;

class Shape {
public:
    virtual void draw() const {
        cout << "Drawing a generic shape." << endl;
    }
    virtual ~Shape() {} // Best practice: virtual destructor in polymorphic base
};

class Circle : public Shape {
public:
    void draw() const override {
        cout << "Drawing a circle." << endl;
    }
};

class Square : public Shape {
public:
    void draw() const override {
        cout << "Drawing a square." << endl;
    }
};

int main() {
    Circle circle;
    Square square;

    Shape* shape1 = &circle;
    Shape* shape2 = &square;

    shape1->draw(); // Output: Drawing a circle.
    shape2->draw(); // Output: Drawing a square.
    return 0;
}
```

### Step-by-Step Execution Walkthrough
1. Each polymorphic class gets a hidden lookup table of function pointers (**vtable**), and each object holds a hidden pointer (**vptr**) to its class's vtable.
2. `shape1` has static type `Shape*`, but points to a `Circle` object whose `vptr` points to `Circle`'s vtable.
3. At runtime, `shape1->draw()` follows `vptr -> Circle::draw()`, printing `Drawing a circle.`.
4. Similarly, `shape2->draw()` resolves to `Square::draw()`, printing `Drawing a square.`.

### Why This Works & Why Not
- **Why removing `virtual` breaks it:** Without `virtual`, C++ uses **early (compile-time) binding** based only on the pointer's declared type (`Shape*`), so BOTH lines print `Drawing a generic shape.`!
- **Why Java doesn't need a `virtual` keyword:** In Java, all non-`static`, non-`final`, non-`private` methods are virtual by default; C++ makes it opt-in to avoid vptr overhead when polymorphism isn't needed.

## 4. Written Exam Blueprint & Common Traps

1. **Definition:** Base-class function declared with `virtual` enabling **dynamic (late) binding** through base pointers/references.
2. **Code Example:** Write the clean `Shape -> Circle, Square` code above and show the exact output.
3. **Common Traps:**
   - Constructors **cannot** be `virtual` (the object's vptr isn't fully set up yet), whereas **destructors SHOULD be `virtual`** in base classes!
   - A **pure virtual function** (`virtual void draw() = 0;`) makes the class an **abstract class** that cannot be instantiated directly.
