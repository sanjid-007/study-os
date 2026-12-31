---
id: shniyd-2023-q2
title: Virtual Function in C++ OOP — Runtime Polymorphism & vtable Mechanism
track: ict
trackLabel: ICT & Computer
subject: oop
subjectLabel: Object-Oriented Programming
topic: Polymorphism & Virtual Functions
itemType: written
category: previous-year
difficulty: medium
examSlug: shniyd-instructor-ict-2023
examInstitute: SHNIYD
examPost: Instructor (ICT)
examYear: 2023
examDate: "2023-05-20"
examAuthority: SHNIYD
questionOrder: 2
version: 1
hasErrata: false
inMistakeVault: true
quickSummary: "1. A Virtual Function is a base-class member function declared with the virtual keyword so that calling it via a base-class pointer or reference dynamically invokes the DERIVED class's overridden version at runtime.\n2. Without virtual, C++ uses early (static) binding based purely on the pointer's declared type (Base*), calling Base's method even when pointing to a Derived object!\n3. Under the hood, C++ implements dynamic dispatch using a hidden vptr (virtual pointer) in each object pointing to its class's vtable (virtual function lookup table)."
memoryHook: "Without 'virtual', the security guard only reads your generic 'Employee' lanyard (Base*) and treats the CEO like a generic clerk; WITH 'virtual', the guard checks who is ACTUALLY wearing the badge (Derived!) via the vtable!"
tags:
  - virtual-function
  - runtime-polymorphism
  - vtable
  - cpp
  - oop
  - shniyd
  - written
---

## Problem Statement

What is a **Virtual Function** in Object-Oriented Programming (C++)? Explain its purpose, internal mechanism, and behavior with a clear code example.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- The Uniform Lanyard Mix-Up:** Imagine a hospital hands every single staff member—doctors, nurses, and ambulance drivers—an identical green lanyard labeled simply `"Hospital Staff"`. One day, an emergency bell rings and the receptionist shouts: *"Hey, Hospital Staff member standing right there—do your emergency job!"*
- **Without Checking Who Is Actually Wearing the Badge (Non-Virtual):** A rigid guard only looks at the generic label `"Hospital Staff"` and forces the surgeon standing there to follow the plain generic desk-clerk manual—completely ignoring the surgeon's specialized training!
- **Checking the Actual Person Wearing the Badge (Virtual):** A smart coordinator marks the instruction *"Do Your Job"* as **"check the real person's specialty first!"** Now, even though the coordinator only sees a green `"Hospital Staff"` badge from afar, when she calls out `doEmergencyJob()`, the **Surgeon** runs to the operating room, the **Nurse** preps the IV drip, and the **Driver** starts the ambulance—automatically!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Generic `"Hospital Staff"` badge held by any specialist | **Base-Class Pointer or Reference** (`Base* ptr = &derivedObj;`). |
| Rigid guard blindly reading only the generic badge label | **Static (Early) Binding** — non-virtual calls resolved at compile time using the pointer's declared type. |
| Smart rule: *"Always check the actual person wearing the badge!"* | **`virtual` Keyword** — enables **Dynamic (Late) Binding / Runtime Polymorphism**. |
| Each specialist carrying a hidden specialty directory card | **`vptr`** (per-object hidden pointer) pointing to the class's **`vtable`** (table of function addresses). |
| Generic badge role that has NO default job (every specialist MUST define one) | **Pure Virtual Function** (`virtual void work() = 0;`) creating an **Abstract Base Class**. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Definition
A **Virtual Function** in C++ is a member function declared inside a **base class** using the **`virtual`** keyword and **overridden (redefined)** in one or more **derived classes**. It ensures that when the function is called through a **base-class pointer (`Base*`)** or **base-class reference (`Base&`)**, the program calls the function belonging to the **actual derived object** at **runtime** (Dynamic Dispatch), rather than the base class's version!

### Side-by-Side C++ Demonstration (With vs. Without `virtual`)

```cpp
#include <iostream>
using namespace std;

class Animal {
public:
    void nonVirtualSound() {                 // Static binding (no virtual)
        cout << "Animal generic sound\n";
    }
    virtual void speak() {                   // Dynamic binding (virtual!)
        cout << "Animal makes a sound\n";
    }
    virtual ~Animal() = default;             // Always make base destructor virtual!
};

class Dog : public Animal {
public:
    void nonVirtualSound() {
        cout << "Dog bark (non-virtual)\n";
    }
    void speak() override {                  // Overrides Animal::speak()
        cout << "Dog says: Woof!\n";
    }
};

int main() {
    Dog d;
    Animal* ptr = &d;       // Base pointer pointing to a Derived (Dog) object

    ptr->nonVirtualSound(); // Static binding -> calls Animal::nonVirtualSound()!
    ptr->speak();           // Dynamic binding -> calls Dog::speak()!
    return 0;
}
```

**Exact Output:**
```text
Animal generic sound
Dog says: Woof!
```

### How It Works Under the Hood (`vptr` & `vtable`)

```text
  Dog object d in RAM                  Dog's vtable (Read-Only Memory)
 +---------------------+              +---------------------------------+
 | vptr ---------------|------------->| [0] &Dog::speak()               |
 | (Dog data members)  |              | [1] &Dog::~Dog()                |
 +---------------------+              +---------------------------------+
```
1. Every class containing at least one `virtual` function gets a static **Virtual Table (`vtable`)** storing addresses of its active virtual functions.
2. Every object of that class stores a hidden **`vptr`** initialized by its constructor to point to its class's `vtable`.
3. At runtime, `ptr->speak()` follows `ptr->vptr -> vtable[0]` and jumps straight to **`Dog::speak()`**!

### Key Rules of Virtual Functions in C++
- Must be **non-static** member functions of a class (cannot be `static` or `friend`).
- **Constructors CANNOT be `virtual`** (the object's `vptr` isn't built yet!), whereas **Destructors SHOULD be `virtual`** in polymorphic base classes to avoid memory leaks on `delete basePtr;`.
- Adding `= 0` (`virtual void draw() = 0;`) creates a **Pure Virtual Function**, turning the class into an **Abstract Class** that cannot be instantiated directly.
- Using C++11's **`override`** keyword in derived classes makes the compiler catch accidental signature typos!

### Why This Works & Why Not

- **Why `virtual` is essential for extensible OOP designs:** Imagine a graphics engine holding `vector<Shape*> canvas;` containing Circles, Rectangles, and Triangles. Calling `shape->draw()` in one loop draws every shape correctly via `virtual` dispatch—and adding a new `Hexagon` class next year requires **zero changes** to the rendering loop!
- **Why C++ does NOT make every function `virtual` by default (unlike Java):** Virtual calls incur one tiny pointer indirection (`vptr -> vtable`), add one pointer (`8 bytes` on 64-bit) per object, and hinder compiler inlining. C++ follows the *"Zero-Overhead Principle"*—you only pay the tiny `vtable` cost on functions where you explicitly write `virtual`!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Give a crisp 2–3 line definition (member function declared with `virtual` in base class, overridden in derived class, resolved at **runtime** via base pointer/reference).
2. Write the short `Animal* ptr = &dog; ptr->speak();` C++ example clearly contrasting non-virtual vs. `virtual` output.
3. Sketch the tiny `vptr -> vtable` box diagram and state **3 key rules** (no virtual constructor, virtual destructor needed, pure virtual `= 0`).

### High-Yield Exam Traps
1. **Calling Through a Value Object (`Animal a = dog;`) Instead of a Pointer/Reference:** Assigning `Dog` by value into `Animal a` triggers **Object Slicing**—it chops off the `Dog` part and calls `Animal::speak()` even if `speak()` is `virtual`! Runtime polymorphism ONLY triggers through a **pointer (`Animal*`)** or **reference (`Animal&`)**.
2. **Claiming Constructors Can Be `virtual`:** **NEVER!** Constructors cannot be `virtual`, while Destructors *can* (and should) be `virtual`.
3. **Mismatched Signatures (`const` or parameter type mismatch):** If Base has `virtual void f(int)` and Derived writes `void f(double)`, it *hides* instead of *overriding*! Always use the **`override`** keyword so the compiler verifies the match!
