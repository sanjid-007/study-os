---
id: bnmpc-2024-q9
title: Differences Between Class and Object With Code Example
track: ict
trackLabel: ICT & Computer
subject: oop
subjectLabel: Object-Oriented Programming
topic: Classes & Objects
itemType: written
category: previous-year
examSlug: bnmpc-lecturer-ict-2024
examInstitute: BNMPC
examPost: Lecturer (ICT)
examYear: 2024
questionOrder: 9
hasErrata: false
inMistakeVault: false
quickSummary: "A Class is a logical blueprint/template declared once (occupies no instance memory on its own); an Object is a concrete runtime instance built from that class (occupies heap/stack memory with its own independent data).\nOne Class (e.g., Car) can stamp out many Objects (car1 = Red Toyota, car2 = Blue Tesla)."
memoryHook: "Class is the cookie cutter (declared once, zero dough); Objects are the baked cookies (each holds its own flavor and takes real space on the plate)."
version: 1
tags:
  - oop
  - class
  - object
  - java
  - cpp
  - bnmpc
  - written
---

## Problem Statement

Write the key differences between a **Class** and an **Object** in Object-Oriented Programming, with a clear code example.

## Real-Life Story Analogy

Think of an architect's **house floor plan** versus actual **built houses**:
- The **floor plan (`Class`)** is a single piece of paper specifying that every house will have a `color`, `rooms`, and an `openDoor()` action. You cannot live inside a blueprint, and drawing it doesn't buy bricks or land!
- Using that ONE blueprint, a builder constructs **House #1 (`Object 1`: white, 3 rooms)** and **House #2 (`Object 2`: yellow, 4 rooms)**. Each house occupies real land (**memory**), and painting House #1 blue does not affect House #2!

## Side-by-Side Comparison Table

| Basis | Class | Object |
|---|---|---|
| **Definition** | A **logical blueprint** or user-defined data type specifying attributes and methods | A **physical runtime instance** created from a class |
| **Nature** | Logical / conceptual entity | Real-world / physical runtime entity |
| **Memory Allocation** | Does **not** allocate instance memory when defined | **Allocates memory** (heap/stack) upon instantiation (`new` or declaration) |
| **Multiplicity** | Declared **once** | Can be instantiated **many times** (unlimited independent objects from one class) |
| **State Independence** | Holds no instance-specific values (except `static` class fields) | Maintains its **own independent state** (unique field values) |
| **Creation Syntax** | Defined using the `class` keyword | Created via constructor / `new` keyword (e.g., `Car c1 = new Car();`) |
| **Real-World Example** | `Student`, `Car`, `BankAccount` | `Rahim (ID: 101)`, `Red Toyota`, `Account #5501` |

## Clean Code Example (Java / C++ Style)

```java
// 1. CLASS: Logical Blueprint (declared once)
class Car {
    String brand;
    int speed;

    Car(String brand, int speed) {
        this.brand = brand;
        this.speed = speed;
    }

    void drive() {
        System.out.println(brand + " is driving at " + speed + " km/h.");
    }
}

public class Main {
    public static void main(String[] args) {
        // 2. OBJECTS: Independent runtime instances occupying memory
        Car car1 = new Car("Toyota", 80);
        Car car2 = new Car("Tesla", 120);

        car1.drive(); // Output: Toyota is driving at 80 km/h.
        car2.drive(); // Output: Tesla is driving at 120 km/h.
    }
}
```

## Memory Layout Snapshot

```text
  CLASS (Blueprint in Metadata/Method Area):
    Car { brand, speed, drive() }

  OBJECTS (Independent Instances in Heap Memory):
    car1 ---> [ brand: "Toyota" | speed: 80  ]
    car2 ---> [ brand: "Tesla"  | speed: 120 ]
```

## Written Exam Angle

- Include a clean **6-row comparison table** (Definition, Nature, Memory Allocation, Multiplicity, Syntax, Example) followed by a short 10-line code snippet showing **1 class -> 2 objects** with distinct outputs.

## Exam-Ready MCQ Traps

1. **`static` Member Exception:** While a class itself does not allocate *instance* memory, **`static` variables** belong to the **class** (allocated once in static/method area and shared across ALL objects of that class!).
2. **Instantiation Keyword:** Creating an object from a class is officially called **instantiation** (using `new` in Java/C#/C++ heap, or direct stack declaration `Car c1;` in C++).
3. **Empty Class Size in C++:** In C++, `sizeof(EmptyClass)` is **`1` byte** (not `0`), so two distinct objects of an empty class can still have unique memory addresses!
