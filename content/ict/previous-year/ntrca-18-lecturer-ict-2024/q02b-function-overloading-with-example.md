---
id: ntrca18-lec-2024-q2b
title: Function Overloading in OOP (C++) -- Rules, Compile-Time Resolution & Code Example
track: ict
trackLabel: ICT & Computer
subject: oop
subjectLabel: Object-Oriented Programming
topic: Compile-Time Polymorphism (Function Overloading)
itemType: written
category: previous-year
examSlug: ntrca-18-lecturer-ict-2024
examInstitute: 18th NTRCA
examPost: College Lecturer (ICT)
examYear: 2024
examDate: "2024-07-13"
questionOrder: 4
hasErrata: false
inMistakeVault: false
quickSummary: "1. Function Overloading is a form of compile-time (static) polymorphism where two or more functions in the same scope share the exact same name but have DIFFERENT parameter lists (different number of parameters, different data types, or different order of types).\n2. The compiler selects the exact matching version at compile time (early binding) based on the arguments passed at the call site -- e.g., area(5) calls circle/square area while area(4, 6) calls rectangle area.\n3. Critical rule: Functions differing ONLY in return type CANNOT be overloaded and cause a compiler error."
memoryHook: "One simple word 'cut' means completely different exact actions depending on what you hand the person: hand them hair -> barber shears; hand them cake -> cake knife; hand them paper -> office scissors!"
version: 1
tags:
  - function-overloading
  - polymorphism
  - oop
  - cpp
  - ntrca
  - written
---

## Problem Statement

Explain **Function Overloading** in Object-Oriented Programming (C++) with a clear working code example, rules for valid overloading, and its benefits.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: One Friendly Action Name, Multiple Smart Ways to Do It.**
Think about the everyday English verb **"measure"** (or **"pay"**) at a neighborhood shop. Nobody forces customers to memorize ten clumsy verb names like `payWithCash()`, `payWithCard()`, and `payWithMobileWalletAndPin()`. You just say **"Pay"**!
- If you hand the cashier **one cash bill**, she opens the cash drawer.
- If you hand her **a debit card + a 4-digit PIN**, she hands you the card machine.
- If you hand her **two discount vouchers + a phone number**, she scans the vouchers on her tablet.

**Scene 2: How the Cashier Never Gets Confused.**
Notice *how* the cashier instantly knows which routine to follow without even asking: she simply looks at **what items (how many and what types)** you placed on the counter!
- **Different count** (1 item vs. 2 items) -> crystal clear!
- **Different types** (a paper bill vs. a plastic card) -> crystal clear!
- **Wait — what if two routines took the *exact same* cash bill and only differed in what *receipt paper color* came out at the end?** Then when you hand over a cash bill and say "Pay!", the cashier would freeze in total confusion — she can't guess which routine you wanted just from the output!

**Scene 3: That Exact Rule Is Function Overloading.**
In C++ / Java, giving multiple functions the **same intuitive name** (`add` or `area`) while differentiating them by their **parameter lists** makes programs clean, readable, and effortless to use!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact OOP Term & What It Does |
|---|---|
| Using one clean verb `"Pay"` for several related tasks | **Function Overloading (Compile-Time / Static Polymorphism):** Multiple functions in the same scope share one name |
| Checking how many & what kinds of items are placed on the counter | **Function Signature (Parameter List):** Differentiated by **number**, **data types**, or **order** of parameters |
| Cashier picking the exact routine *before* starting | **Early / Static Binding (Overload Resolution):** Compiler chooses the matching function at **compile time** (using internal name mangling) |
| Refusing two routines with identical inputs and only different receipt colors | **Return-Type Exclusion Rule:** Changing ONLY the return type is NOT valid overloading (causes ambiguity/redeclaration error) |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Definition

**Function Overloading** is a feature of Object-Oriented Programming (e.g., C++, Java, C#) that allows two or more functions in the **same scope** to have the **exact same function name**, provided their **parameter lists differ** in at least one of the following three ways:
1. **Different number of parameters:** e.g., `add(int a, int b)` vs. `add(int a, int b, int c)`
2. **Different data types of parameters:** e.g., `add(int a, int b)` vs. `add(double a, double b)`
3. **Different order (sequence) of parameter types:** e.g., `display(int id, double score)` vs. `display(double score, int id)`

### Complete Working C++ Example (All 3 Overloading Ways)

```cpp
#include <iostream>
using namespace std;

// 1. Two integers
int add(int a, int b) {
    return a + b;
}

// 2. Three integers (different NUMBER of parameters)
int add(int a, int b, int c) {
    return a + b + c;
}

// 3. Two doubles (different DATA TYPE of parameters)
double add(double a, double b) {
    return a + b;
}

int main() {
    cout << "add(10, 20)      = " << add(10, 20) << "\n";
    cout << "add(10, 20, 30)  = " << add(10, 20, 30) << "\n";
    cout << "add(2.5, 4.75)   = " << add(2.5, 4.75) << "\n";
    return 0;
}
```

### Concrete Dry-Run & Compile-Time Binding Trace

| Call in `main()` | Argument Types Passed | Compiler Selects | Computed Result |
|---|---|---|---|
| `add(10, 20)` | `(int, int)` | Overload #1: `int add(int, int)` | **`30`** |
| `add(10, 20, 30)` | `(int, int, int)` | Overload #2: `int add(int, int, int)` | **`60`** |
| `add(2.5, 4.75)` | `(double, double)` | Overload #3: `double add(double, double)` | **`7.25`** |

**Output:**
```text
add(10, 20)      = 30
add(10, 20, 30)  = 60
add(2.5, 4.75)   = 7.25
```

### Key Advantages of Function Overloading
1. **Improved Readability & Clean APIs:** Programmers remember one logical name (`print()`, `area()`, `add()`) instead of awkward C-style names like `addInt2()`, `addInt3()`, `addDouble()`.
2. **Zero Runtime Performance Penalty:** Resolution happens entirely at **compile time** (no vtable lookup overhead unlike runtime overriding).
3. **Code Consistency & Maintainability:** Related operations stay logically grouped under a unified interface.

### Why This Works & Why Not

- **How the C++ compiler tells overloaded functions apart internally (**Name Mangling**):** Even though you write `add` three times in source code, the C++ compiler encodes the parameter types into unique internal linker names (e.g., `_Z3addii`, `_Z3addiii`, `_Z3adddd`). That is also why classic C (which does NOT mangle function names) does NOT support function overloading!
- **Why differing ONLY in return type is illegal:**
  ```cpp
  int getVal(int x);
  double getVal(int x);  // COMPILER ERROR!
  ```
  In C++, a caller is allowed to ignore a function's return value (`getVal(5);`) or assign it to `auto y = getVal(5);`. In both cases, the compiler has **zero way** to tell which `getVal(int)` you meant!
- **Why default arguments can accidentally cause ambiguity:** Defining `void f(int a)` alongside `void f(int a, int b = 0)` causes a compile error when calling `f(5)` because *both* overloads match a 1-argument call!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Checklist (5 Marks)
1. **Define Function Overloading** and explicitly identify it as **Compile-Time (Static) Polymorphism**.
2. **List all 3 valid ways to differentiate parameter lists** (number, data type, order of types).
3. **Write a crisp, complete C++ example** with 2–3 overloaded `add()` or `area()` functions and show the exact printed output.
4. **Explicitly state the return-type rule** (return type alone cannot overload) + 2–3 bullet benefits.

### High-Yield Exam Traps
1. **Confusing Function Overloading vs. Function Overriding:**
   - **Overloading:** Same scope, same name, **DIFFERENT parameter list**, **Compile-Time** polymorphism.
   - **Overriding:** Base vs. Derived class (inheritance), same name, **EXACT SAME parameter list**, **Runtime** polymorphism (`virtual`).
2. **Claiming C Supports Function Overloading:** Standard **C** does **NOT** support function overloading — **C++**, Java, and C# do!
3. **Writing `float` Literals Without `f` in Ambiguous Examples:** In C++, `2.5` is a **`double`** (not `float`). If you define `add(int, int)` and `add(float, float)` and call `add(2.5, 4.5)`, the compiler throws an **ambiguous call error** because `double` converts equally to `int` or `float`! Use `double` (or write `2.5f`) in exam examples!
