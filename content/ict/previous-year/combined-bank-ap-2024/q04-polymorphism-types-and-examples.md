---
id: cb-ap-2024-q4
title: Polymorphism in OOP -- Compile-Time vs. Runtime Types & Examples
track: ict
trackLabel: ICT & Computer
subject: oop
subjectLabel: Object-Oriented Programming
topic: Static & Dynamic Polymorphism
itemType: written
category: previous-year
examSlug: combined-bank-ap-2024
examInstitute: Combined Bank
examPost: Assistant Programmer
examYear: 2024
examDate: "2024-02-09"
examAuthority: BIBM
questionOrder: 4
hasErrata: false
inMistakeVault: true
memoryHook: "Overloading = compile-time (inheritance optional -- same class or parent-child in Java/C#, different parameter lists); Overriding = runtime (inheritance required, identical signature resolved by object type via vtable)."
version: 2
tags:
  - oop
  - polymorphism
  - java
  - combined-bank
  - bibm
  - written
---

## Problem Statement

What is **Polymorphism** in Object-Oriented Programming? Discuss the **different types of polymorphism** with a clear code example.

## Plain-English Intuition

**Polymorphism** literally means **"many forms."** Think of a single button or command name that does the right thing depending on context:

- **Compile-Time (Overloading):** Like a universal `pay()` action that behaves differently depending on **what you hand it** -- `pay(cash)` vs. `pay(cardNumber, pin)`. The compiler sees the arguments you passed and picks the matching method before the program even starts.
- **Runtime (Overriding):** Like pressing `play()` on a generic remote -- if the device in front of you is a **TV**, it plays a channel; if it is a **Speaker**, it plays music. The exact method is chosen **while the program is running**, based on the actual object created in memory.

## Definition

**Polymorphism** is an Object-Oriented Programming principle allowing a single interface, method name, or reference type to exhibit different behaviors depending on the argument signature (compile time) or the actual runtime object type (runtime).

## Two Types of Polymorphism

| Dimension | Compile-Time (Static) Polymorphism | Runtime (Dynamic) Polymorphism |
|---|---|---|
| **Primary mechanism** | Method Overloading (and Operator Overloading in C++) | Method Overriding via Inheritance / Interfaces |
| **Binding time** | Resolved at **compile time** (early binding) | Resolved at **runtime** via dynamic dispatch / vtable (late binding) |
| **Scope & inheritance** | **Inheritance NOT required** -- usually in the same class, **also valid across parent and child classes in Java/C#** | **Inheritance REQUIRED** -- strictly across superclass/interface and subclass (never inside a single class) |
| **Method signature** | Same name, **different** parameter count/types/order | **Identical** name, parameter list, and compatible (covariant) return type |
| **Execution speed** | Slightly faster (direct static call) | Minor indirection overhead (virtual lookup) |

## Code Example (Java)

```java
// 1. Compile-Time Polymorphism (Method Overloading)
class InterestCalculator {
    double compute(double principal, double rate) {
        return principal * rate;
    }

    double compute(double principal, double rate, int years) {
        return principal * rate * years;
    }
}

// 2. Runtime Polymorphism (Method Overriding)
class Account {
    double getInterestRate() {
        return 0.03;
    }

    // Overloading also works across parent & child in Java!
    void notifyUser(String message) {
        System.out.println("Notice: " + message);
    }
}

class SavingsAccount extends Account {
    @Override
    double getInterestRate() {
        return 0.06;
    }

    // Valid cross-class overload (same name, different parameter list)
    void notifyUser(String message, int priority) {
        System.out.println("[P" + priority + "] Notice: " + message);
    }
}

public class Main {
    public static void main(String[] args) {
        InterestCalculator calc = new InterestCalculator();
        System.out.println(calc.compute(10000, 0.05));       // 500.0
        System.out.println(calc.compute(10000, 0.05, 3));    // 1500.0

        Account acc = new SavingsAccount();                  // Upcasting
        System.out.println(acc.getInterestRate());           // 0.06 (resolved at runtime)

        SavingsAccount sa = new SavingsAccount();
        sa.notifyUser("Deposit received");                   // Calls Account.notifyUser(String)
        sa.notifyUser("Low balance", 1);                     // Calls SavingsAccount.notifyUser(String, int)
    }
}
```

## Exam Tips & Common Traps

- **Parent-Child Overloading Trap (Java/C# vs. C++):**
  - In **Java and C#**, a subclass *can* overload an inherited superclass method by declaring the same name with a different parameter list -- it is still resolved at **compile time**.
  - In **C++**, defining a same-named function with different parameters in a derived class **hides** (shadows) the base class overloads instead of overloading them, unless you explicitly bring them into scope with `using Base::methodName;`.
- **Return Type Alone Cannot Overload:** Changing only the return type (`int compute()` vs. `double compute()`) causes a **compile-time error** because the compiler cannot tell which version to call from the arguments alone.
- **Static & Private Methods Cannot Be Overridden:** In Java, re-declaring a `static` method in a subclass is **method hiding** (resolved by reference type at compile time), not runtime overriding.
