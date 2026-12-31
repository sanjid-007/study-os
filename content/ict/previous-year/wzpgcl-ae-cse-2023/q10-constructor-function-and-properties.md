---
id: wzpgcl-2023-q10
title: Constructor Function in OOP — Definition, Properties & Types
track: ict
trackLabel: ICT & Computer
subject: oop
subjectLabel: Object-Oriented Programming
topic: Classes, Objects & Constructors
itemType: written
category: previous-year
difficulty: easy
examSlug: wzpgcl-ae-cse-2023
examInstitute: WZPGCL
examPost: Assistant Engineer (CSE)
examYear: 2023
examDate: "2023-05-27"
examAuthority: WZPGCL
questionOrder: 10
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: "1. A Constructor is a special member function of a class invoked AUTOMATICALLY the instant an object is created to initialize its member variables into a valid starting state.\n2. Five core properties (C++/Java): exact same name as the class, NO return type (not even void!), invoked automatically on instantiation, can be overloaded (multiple parameter lists), and cannot be inherited or marked virtual (C++).\n3. Three main types: Default (no-arg) Constructor, Parameterized Constructor, and Copy Constructor (cloning an existing object)."
memoryHook: "A Constructor is the factory setup checklist that runs automatically the moment a new phone leaves the box—same name as the brand, no return receipt (not even void!), and guaranteed never to be skipped!"
tags:
  - constructor
  - oop
  - c-plus-plus
  - java
  - classes-and-objects
  - wzpgcl
  - written
---

## Problem Statement

What is a **Constructor function** in Object-Oriented Programming (OOP)? Write down its key **properties**, **types**, and illustrate with a clear code example.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Opening a Bank Account Without Half-Filled Paperwork:** Imagine Rahim walks into a bank to open a brand-new savings account. What if the bank handed him a blank account folder with random unreadable ink scribbles in the `Balance` and `AccountNumber` boxes—and hoped Rahim would remember to call a separate clerk later to set his starting balance to `0`? If anyone forgot that second step, the account could accidentally show a crazy garbage balance like `-98,421,300` taka!

**Scene 2 -- The Automatic Welcome-Setup Rule:** To make sure a half-baked account can NEVER exist, the bank creates an **automatic setup rule**: the very second a new account folder is created, the desk system **automatically** fills in the account holder's name and starting balance (`0` by default, or the customer's initial deposit if provided—or copies settings from an existing template account!). You never have to remember to call this setup step manually; creating the account *triggers* it every single time!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Blank account folder blueprint | **Class** (e.g., `class BankAccount`). |
| Actual customer account created at the desk | **Object / Instance** (`BankAccount acc1(...)`). |
| Automatic setup rule running the instant an account is opened | **Constructor** — initializes member fields to valid state automatically. |
| Three ways to open: empty default, with opening deposit, or copying a template | **Constructor Overloading** — **Default**, **Parameterized**, and **Copy** Constructors. |
| Preventing garbage balance `-98,421,300` | Eliminating **uninitialized memory / invalid object state** (RAII in C++). |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Definition
A **Constructor** is a special member method of a class that is **automatically invoked whenever an object of that class is instantiated**. Its primary responsibility is to **initialize data members** and allocate any required resources so every object begins life in a valid, predictable state.

### Key Properties of a Constructor (C++ / Java)
1. **Exact Same Name as the Class:** In C++ and Java, the constructor's name MUST match the class name identically (in Python, it uses the special method `__init__`).
2. **No Return Type (Not Even `void`):** A constructor never specifies any return type—writing `void BankAccount()` turns it into a normal method, NOT a constructor!
3. **Automatic Invocation:** Called implicitly by the compiler/runtime upon object creation (`new BankAccount(...)` in Java or `BankAccount acc(...);` in C++); you cannot call it like a normal method on an existing object.
4. **Can Be Overloaded:** A class can define multiple constructors with different parameter counts or types (**Constructor Overloading**).
5. **Default Compiler-Generated Constructor:** If you define *zero* constructors, the compiler automatically provides a public no-argument default constructor. *(Crucial rule: the moment you write ANY custom constructor, the compiler stops generating the implicit default one!)*
6. **Non-Inherited & Modifier Restrictions:** Constructors are **not inherited** by subclasses (though a child constructor invokes its parent's constructor via `super(...)` in Java or initializer list in C++), and cannot be declared `virtual` (C++) or `static`/`final`/`abstract` (Java).

### Clean C++ Example Showing All 3 Constructor Types

```cpp
#include <iostream>
#include <string>
using namespace std;

class BankAccount {
private:
    string owner;
    double balance;

public:
    // 1. Default Constructor
    BankAccount() : owner("Guest"), balance(0.0) {}

    // 2. Parameterized Constructor (Overloaded)
    BankAccount(string name, double initialDeposit)
        : owner(name), balance(initialDeposit) {}

    // 3. Copy Constructor
    BankAccount(const BankAccount& other)
        : owner(other.owner), balance(other.balance) {}

    void display() const {
        cout << owner << " -> Balance: BDT " << balance << endl;
    }
};

int main() {
    BankAccount a1;                      // Calls Default Constructor
    BankAccount a2("Rahim", 5000.0);     // Calls Parameterized Constructor
    BankAccount a3 = a2;                 // Calls Copy Constructor

    a1.display();
    a2.display();
    a3.display();
    return 0;
}
```

**Output:**
```text
Guest -> Balance: BDT 0
Rahim -> Balance: BDT 5000
Rahim -> Balance: BDT 5000
```

### Why This Works & Why Not

- **Why a constructor CANNOT have a return type (not even `void`):** You don't call a constructor to compute and hand back an answer—the `new` operator or stack allocation creates the object itself and implicitly runs the constructor to initialize that memory in place. Adding `void` tells the compiler *"this is an ordinary method that happens to share the class's name!"*
- **Why a `private` constructor is actually useful (Singleton Pattern!):** While constructors are usually `public`, declaring a constructor **`private`** deliberately prevents external code from calling `new ClassName()`, which is the exact trick used by the **Singleton** and **Static Utility Class** patterns!
- **Constructor vs. Destructor:** A **Constructor** runs at object *birth* (allocating/initializing resources), while a **Destructor** (`~ClassName()` in C++) runs automatically at object *death* (freeing memory/files cleanly—can NEVER be overloaded and takes zero parameters!).

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Give a crisp 2-line definition of a **Constructor** (special method called automatically upon object creation to initialize member fields).
2. List **5–6 key properties** cleanly with bold headings: **Same Name as Class**, **No Return Type (not even `void`)**, **Automatic Invocation**, **Supports Overloading**, **Compiler Default Behavior**, and **Cannot Be Inherited / Virtual**.
3. Briefly list the **3 types** (**Default, Parameterized, Copy**) and write a compact 12-line C++ or Java example with output.

### High-Yield Exam Traps
1. **Writing `void Student() { ... }` as a Constructor:** Putting `void` makes it a **regular method**, NOT a constructor—it will NOT run automatically on `new Student()`!
2. **Expecting the Default Constructor to Still Exist After Writing a Parameterized One:** Once you write `Student(int id)`, writing `Student s;` fails to compile unless you ALSO explicitly define `Student() {}`!
3. **Thinking Constructors Must Always Be `public`:** Constructors *can* be `private` or `protected` (e.g., Singleton pattern or abstract base classes).
