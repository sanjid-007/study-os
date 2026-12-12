---
id: cb-ap-2024-q4
title: Polymorphism in OOP -- Compile-Time vs. Runtime Types & Examples
track: bb-ad-ict
trackLabel: Bangladesh Bank AD (ICT)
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
inMistakeVault: false
memoryHook: "Overloading = compile-time (same class, different parameter lists); Overriding = runtime (parent-child inheritance, identical signature resolved by object type via vtable)."
version: 1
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

## Definition

**Polymorphism** (*"many forms"*) is an Object-Oriented Programming principle allowing a single interface, method name, or reference type to exhibit different behaviors depending on the argument signature or the actual runtime object type.

## Two Types of Polymorphism

| Dimension | Compile-Time (Static) Polymorphism | Runtime (Dynamic) Polymorphism |
|---|---|---|
| **Primary mechanism** | Method Overloading (and Operator Overloading in C++) | Method Overriding via Inheritance / Interfaces |
| **Binding time** | Resolved at **compile time** (early binding) | Resolved at **runtime** via dynamic dispatch / vtable (late binding) |
| **Scope** | Within the **same class** | Across **superclass and subclass** |
| **Method signature** | Same name, **different** parameter count/types/order | **Identical** name, parameter list, and compatible return type |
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
}

class SavingsAccount extends Account {
    @Override
    double getInterestRate() {
        return 0.06;
    }
}

public class Main {
    public static void main(String[] args) {
        InterestCalculator calc = new InterestCalculator();
        System.out.println(calc.compute(10000, 0.05));       // 500.0
        System.out.println(calc.compute(10000, 0.05, 3));    // 1500.0

        Account acc = new SavingsAccount();                  // Upcasting
        System.out.println(acc.getInterestRate());           // 0.06 (resolved at runtime)
    }
}
```
