---
id: bpsc-ap-ict-2023-q8a
title: Function Overloading vs. Function Overriding in OOP With C++ Examples
track: ict
trackLabel: ICT & Computer
subject: oop
subjectLabel: Object-Oriented Programming
topic: Polymorphism — Compile-Time Overloading vs. Run-Time Overriding
itemType: written
category: previous-year
difficulty: medium
examSlug: bpsc-ap-ict-2023
examInstitute: "BPSC (Multiple Ministry)"
examPost: "Assistant Programmer (ICT)"
examYear: 2023
examDate: "2023-07-19"
examAuthority: "BPSC"
questionOrder: 16
hasErrata: false
inMistakeVault: false
quickSummary: "1. Function Overloading (Compile-Time / Static Polymorphism) defines multiple functions with the SAME name in the SAME scope/class, differing in the number, types, or order of parameters (e.g., add(int, int) vs. add(double, double) vs. add(int, int, int)).\n2. Function Overriding (Run-Time / Dynamic Polymorphism) occurs across inheritance when a derived class redefines a base class's virtual method with the EXACT same signature (name + parameters), resolved dynamically via a base pointer/reference at runtime.\n3. Key rule: Return type alone CANNOT overload a function, and in C++, true runtime overriding requires the 'virtual' keyword in the base class!"
memoryHook: "Overloading is ONE barista who responds to 'Make Coffee' differently depending on what cup you hand them (small, large, or iced — same class, different inputs), whereas Overriding is a Child Chef inheriting Grandma's exact 'Bake Cake()' recipe name and inputs, then replacing the recipe inside with their own modern version!"
version: 1
tags:
  - function-overloading
  - function-overriding
  - polymorphism
  - virtual-functions
  - oop
  - cpp
  - bpsc-ap-ict
  - bpsc
  - written
---

## Problem Statement

Define **function overloading** and **function overriding** with **examples**.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 — One Multi-Talented Cashier Taking Different Payments (Overloading):** Imagine a single supermarket cashier standing at one counter who answers to one simple command: **`pay(...)`**.
- If you hand her **cash (`pay(500)`)**, she opens the cash drawer and gives change.
- If you hand her a **card + PIN (`pay(card, pin)`)**, she taps the card terminal.
- If you hand her **two discount vouchers + cash (`pay(v1, v2, cash)`)**, she scans both vouchers first.

Notice that it is the **same single counter**, the **same command name (`pay`)**, and the cashier instantly knows which version to run simply by looking at **how many items and what types of items** you handed over!

**Scene 2 — Son Replacing His Father's Exact Recipe (Overriding):** Now picture a family restaurant passed down from Father to Son. The Father's master menu has a dish called **`cookBiryani(1kg_rice)`** cooked in the classic mild style. When the Son inherits the restaurant, he keeps the **exact same dish name AND exact same ingredient list (`cookBiryani(1kg_rice)`)**, **but** rewrites the kitchen steps to add smoky charcoal spice! Now when a customer orders `cookBiryani(1kg_rice)` at the Son's branch, the Son's custom version runs instead of the Father's default version — even though the order slip looks 100% identical!

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
|---|---|
| One counter handling `pay(cash)`, `pay(card, pin)`, `pay(v1, v2, cash)` | **Function Overloading** — same name, **different parameter list**, **same scope/class**, **Compile-Time Polymorphism**. |
| Son inheriting Father's exact `cookBiryani(1kg_rice)` & replacing its body | **Function Overriding** — same name, **identical parameter list**, **Base $\to$ Derived inheritance**, **Run-Time Polymorphism**. |
| Cashier picking the matching rule immediately from what you hold | **Static / Early Binding** (resolved by the compiler at compile time). |
| Serving Father's vs. Son's dish depending on *which restaurant branch* you actually walk into | **Dynamic / Late Binding** (resolved at runtime via `virtual` + vtable dispatch!). |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### 1. Function Overloading (Compile-Time Polymorphism)

- **Definition:** **Function Overloading** allows two or more functions in the **same scope or same class** to share the **exact same function name**, provided their **parameter lists differ** in at least one of:
  1. **Number** of parameters,
  2. **Data types** of parameters, or
  3. **Order (sequence)** of parameter types.
- **Binding Time:** Resolved at **compile time** (*Static / Early Binding*).
- **Important Rule:** Changing **only the return type** (`int f(int)` vs. `double f(int)`) is **NOT** valid overloading and causes a compile error!

#### Working C++ Example of Function Overloading
```cpp
#include <iostream>
using namespace std;

class Calculator {
public:
    int add(int a, int b) {                 // 2 ints
        return a + b;
    }
    int add(int a, int b, int c) {          // 3 ints (different count)
        return a + b + c;
    }
    double add(double a, double b) {        // 2 doubles (different type)
        return a + b;
    }
};

int main() {
    Calculator calc;
    cout << calc.add(3, 5) << "\n";         // Output: 8
    cout << calc.add(3, 5, 2) << "\n";      // Output: 10
    cout << calc.add(2.5, 4.1) << "\n";     // Output: 6.6
    return 0;
}
```

### 2. Function Overriding (Run-Time Polymorphism)

- **Definition:** **Function Overriding** occurs in an **inheritance hierarchy** when a **derived (child) class** provides its own specific implementation of a **`virtual` member function** already defined in its **base (parent) class**, using the **exact same function name, parameter list, and compatible return type**.
- **Binding Time:** Resolved at **run time** (*Dynamic / Late Binding*) via a base-class pointer or reference using the C++ **vtable (virtual method table)**.

#### Working C++ Example of Function Overriding
```cpp
#include <iostream>
using namespace std;

class Animal {
public:
    virtual void speak() const {            // 'virtual' enables runtime overriding
        cout << "Animal makes a sound\n";
    }
    virtual ~Animal() = default;
};

class Dog : public Animal {
public:
    void speak() const override {           // Exact same signature overrides base method
        cout << "Dog barks: Woof!\n";
    }
};

int main() {
    Animal* pet = new Dog();
    pet->speak();                           // Output: Dog barks: Woof! (Resolved at runtime!)
    delete pet;
    return 0;
}
```

### Side-by-Side Comparison Table

| Feature | Function Overloading | Function Overriding |
|---|---|---|
| **Polymorphism Type** | **Compile-time** (Static) Polymorphism | **Run-time** (Dynamic) Polymorphism |
| **Binding Time** | Early / Static Binding (at compile time) | Late / Dynamic Binding (at run time via vtable) |
| **Inheritance Required?** | **No** (occurs within the **same class or scope**) | **Yes** (occurs across **Base and Derived classes**) |
| **Function Signature (Parameters)** | Must be **different** (number, type, or order) | Must be **identical** (same name, params, const-ness) |
| **Return Type** | Can differ, but return type alone cannot overload | Must match (or be a covariant pointer/reference type) |
| **`virtual` Keyword (C++)** | Not required | **Required** in base class for true dynamic dispatch |

### Why This Works & Why Not

- **Why Overloading improves API readability:** Instead of forcing programmers to remember ugly separate names like `printInt()`, `printDouble()`, `printString()`, overloading gives every type one intuitive name `print(...)` with zero runtime performance cost!
- **Why forgetting `virtual` in C++ breaks true overriding:** If you omit `virtual` on `Animal::speak()`, calling `pet->speak()` through an `Animal*` pointing to a `Dog` calls `Animal::speak()` (**static binding / name hiding**) instead of `Dog::speak()`! *(In Java, non-static non-final methods are virtual by default, whereas C++ requires explicit `virtual`!)*

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Define **Function Overloading** crisply (same name, same scope, different parameter list, compile-time polymorphism) + short clean **C++ / Java example** (`add(int, int)` vs `add(double, double)`).
2. Define **Function Overriding** crisply (derived class redefines base class `virtual` method with exact same signature, runtime polymorphism) + short clean **C++ example** (`Animal::speak()` overridden by `Dog::speak()`, invoked via `Animal*`).
3. Close with a tight **5-row comparison table** (Scope, Inheritance, Signature, Binding Time, Polymorphism Type).

### High-Yield Exam Traps
- **Trap 1 — Claiming two functions differing ONLY by return type are overloaded:** `int calc(int x)` and `float calc(int x)` cause a **compile error**! Parameters MUST differ!
- **Trap 2 — Writing C++ overriding WITHOUT `virtual` and calling via a plain `Dog d; d.speak();`:** Always include `virtual` in the base class and call through a base pointer (`Animal* p = new Dog(); p->speak();`) so you genuinely demonstrate **run-time polymorphism**!
