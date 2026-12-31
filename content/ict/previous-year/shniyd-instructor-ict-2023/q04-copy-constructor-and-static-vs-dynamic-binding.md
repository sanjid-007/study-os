---
id: shniyd-2023-q4
title: Copy Constructor and Static Binding vs. Dynamic Binding in OOP
track: ict
trackLabel: ICT & Computer
subject: oop
subjectLabel: Object-Oriented Programming
topic: Constructors & Binding Mechanisms
itemType: written
category: previous-year
difficulty: medium
examSlug: shniyd-instructor-ict-2023
examInstitute: SHNIYD
examPost: Instructor (ICT)
examYear: 2023
examDate: "2023-05-20"
examAuthority: SHNIYD
questionOrder: 4
version: 1
hasErrata: false
inMistakeVault: true
quickSummary: "1. A Copy Constructor (ClassName(const ClassName& other)) initializes a brand-new object as a copy of an existing object—invoked on copy-initialization (Box b2 = b1), pass-by-value, or return-by-value; write a custom Deep Copy when managing heap pointers to prevent double-free crashes.\n2. Static (Early) Binding resolves which function to call at COMPILE TIME (non-virtual methods, overloading, static/private/final methods)—fast with zero runtime overhead.\n3. Dynamic (Late) Binding resolves which overridden method to call at RUNTIME based on the actual object type via vtable/vptr (virtual functions in C++, overridden methods in Java)—enabling runtime polymorphism."
memoryHook: "Copy Constructor = photocopying a notebook (Deep Copy buys fresh pages instead of sharing the same sticky note!); Static Binding = route locked before leaving home (compile time); Dynamic Binding = GPS rerouting live on the road (runtime)!"
tags:
  - copy-constructor
  - static-binding
  - dynamic-binding
  - deep-vs-shallow-copy
  - oop
  - shniyd
  - written
---

## Problem Statement

1. Define a **Copy Constructor** in OOP (C++) with its main uses and a clean code example.
2. Differentiate between **Static Binding** and **Dynamic Binding** with examples.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Photocopying a Student ID Form (Copy Constructor):** Imagine Rahim already filled out a detailed college registration card (`Card 1`). Now his twin brother needs an identical card (`Card 2`) as a starting point! Instead of starting from a blank card and typing every field all over again, the clerk feeds `Card 1` into a copier to produce a brand-new `Card 2` pre-filled with the exact same details!
- **Watch Out for Shared Locker Keys (Shallow vs. Deep Copy):** If `Card 1` only holds plain text (name, age), simple photocopying works great. But if `Card 1` lists a **personal locker number**, blindly writing the *same* locker number on `Card 2` means if Rahim later empties and destroys his locker, his brother suddenly opens an empty broken locker! A smart clerk gives `Card 2` its **own fresh locker** with copied contents!

**Scene 2 -- Pre-Printed Train Ticket vs. Live Traffic Police (Static vs. Dynamic Binding):**
- **Static Binding (Decided Before the Trip Starts):** Rahim buys a pre-printed express train ticket locking in Platform 2 and Seat 14 *days before* departure. Fast and zero hesitation at the station, because everything is decided ahead of time!
- **Dynamic Binding (Decided Right When You Arrive):** At a busy Dhaka intersection, which lane Rahim turns into isn't printed on paper ahead of time—it is decided **right on the spot** depending on which vehicle is actually sitting at the front of the line when the traffic officer signals!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Creating a brand-new `Card 2` copied from existing `Card 1` | **Copy Constructor** — `ClassName(const ClassName& other)`. |
| Two cards pointing to the exact same shared locker vs. separate fresh lockers | **Shallow Copy** (default bitwise copy) vs. **Deep Copy** (allocating separate heap memory). |
| Pre-printed ticket locked before the journey begins | **Static (Early / Compile-Time) Binding** — method overloading, non-virtual calls. |
| Traffic officer deciding the exact turn live on the spot | **Dynamic (Late / Runtime) Binding** — `virtual` overridden functions resolved via **`vtable`/`vptr`**. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Part 1: Copy Constructor (C++)

- **Definition:** A **Copy Constructor** is a special constructor that creates a **new object** by initializing it from an **already existing object of the exact same class**.
- **Signature:** `ClassName(const ClassName& other)` *(passing by `const` reference prevents infinite copy recursion and protects the source object from modification!)*.
- **Three Situations Where It Is Automatically Invoked:**
  1. Direct/copy initialization of a new object: `Student s2 = s1;` or `Student s2(s1);`
  2. Passing an object **by value** to a function: `void print(Student s)`
  3. Returning an object **by value** from a function (when not elided by NRVO/RVO).

#### Clean C++ Copy Constructor Example (With Deep Copy)

```cpp
#include <iostream>
using namespace std;

class Box {
private:
    int* length; // Dynamically allocated on heap

public:
    // Parameterized Constructor
    Box(int l) {
        length = new int(l);
    }

    // Custom Copy Constructor (Deep Copy!)
    Box(const Box& other) {
        length = new int(*other.length); // Allocates independent memory!
    }

    void setLength(int l) { *length = l; }
    int getLength() const { return *length; }

    ~Box() { delete length; }
};

int main() {
    Box b1(10);
    Box b2 = b1;        // Invokes Copy Constructor!
    b2.setLength(25);   // Does NOT corrupt b1 because of Deep Copy

    cout << "b1 = " << b1.getLength() << ", b2 = " << b2.getLength() << endl;
    return 0;
}
```
**Output:** `b1 = 10, b2 = 25` (and zero double-free crash on exit!).

---

### Part 2: Static Binding vs. Dynamic Binding

| Feature | Static Binding (Early Binding) | Dynamic Binding (Late Binding) |
|---|---|---|
| **When Resolved** | At **Compile Time** | At **Runtime** |
| **Based On** | Declared type of the **reference / pointer** | Actual **runtime type of the object** being pointed to |
| **OOP Mechanism** | **Method Overloading**, Operator Overloading, non-virtual / `static` / `private` / `final` methods | **Method Overriding** with `virtual` functions (C++) or non-final instance methods (Java) |
| **Execution Speed** | **Faster** (direct jump; compiler can inline) | Slightly slower (tiny `vptr -> vtable` lookup overhead) |
| **Flexibility** | Less flexible (fixed at compile time) | **Highly flexible** (powers extensible runtime polymorphism) |
| **Example (C++)** | `calc.add(2, 3)` vs. `calc.add(2.5, 3.5)` | `Shape* s = new Circle(); s->draw();` (where `draw()` is `virtual`) |

### Why This Works & Why Not

- **Why the Copy Constructor parameter MUST be passed by reference (`const Box&`), NEVER by value (`Box other`):** If you wrote `Box(Box other)`, calling the copy constructor would try to copy the argument `other` by value—which calls the copy constructor again, calling itself infinitely! The C++ compiler rejects pass-by-value copy constructors immediately.
- **Why Shallow Copy (the compiler's default copy constructor) crashes heap-owning classes:** Without our custom deep copy above, `b2.length` and `b1.length` would store the exact same heap address—so `b2.setLength(25)` would silently corrupt `b1`, and when `main()` ends, both destructors call `delete length` on the **same address twice (Double-Free crash!)**.
- **Why Copy Constructor is NOT Copy Assignment (`=`):**
  - `Box b2 = b1;` -> **Copy Constructor** (`b2` is being **created** for the first time!).
  - `b2 = b1;` (when `b2` *already exists*) -> **Copy Assignment Operator (`operator=`)**!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. **Part 1 (Copy Constructor):** Define it clearly, list its **3 invocation triggers** (init from existing object, pass-by-value, return-by-value), write the exact signature `ClassName(const ClassName& obj)`, and give a short working C++ example noting Shallow vs. Deep Copy!
2. **Part 2 (Static vs. Dynamic Binding):** Present a clean **6-row Comparison Table** covering Resolution Time, Type Checked, OOP Feature (Overloading vs. Overriding/`virtual`), Performance, Flexibility, and 1-line C++/Java examples.

### High-Yield Exam Traps
1. **Omitting `&` in Copy Constructor Signature:** Always write `ClassName(const ClassName& other)`—missing `&` causes a compile error due to infinite recursion!
2. **Confusing `Box b2 = b1;` with Assignment:** Even though it uses the `=` sign, because `b2` is being *declared and created* on that line, C++ invokes the **Copy Constructor**, NOT `operator=`!
3. **Mixing Up Overloading and Overriding Under Binding:** **Overloading = Static (Compile-Time) Binding**; **Overriding (with `virtual`) = Dynamic (Runtime) Binding**!
