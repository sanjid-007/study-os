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
quickSummary: "1. A Class is a logical blueprint/template declared once using the class keyword and allocates NO instance memory on its own.\n2. An Object is a concrete runtime instance created from a class (via constructor / new) that occupies real memory (heap/stack) and holds its own independent data values.\n3. One Class (e.g., Car) can instantiate unlimited Objects (car1 = Toyota at 80 km/h, car2 = Tesla at 120 km/h) whose instance fields stay completely independent."
memoryHook: "A Class is the architect's paper floor plan hanging on the wall (zero bricks, drawn once); Objects are the real houses built from it (each occupies real land and painting House 1 blue leaves House 2 untouched)!"
version: 2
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

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: The Single Drawing Hanging on the Workshop Wall.**
Step inside a sunlit carpentry workshop. Pinned cleanly onto the foreman's corkboard is a **single paper floor plan for a wooden study desk**. The paper specifies that every desk built from this design will have a wood color, a height, a drawer count, and a smooth sliding-drawer action. Pause and notice two crucial truths about that paper drawing: first, nobody can actually sit down and write a letter on a piece of paper; second, drawing that design once on paper uses **zero timber** and takes up **zero showroom floor space**!

**Scene 2: Building Real Desks From That One Plan.**
Now two customers walk in with different orders. Using that **exact same drawing**, the carpenters build **Desk #1** in dark teak wood with 2 drawers, and **Desk #2** in pale oak wood with 3 drawers. Unlike the paper drawing, each finished desk is a **tangible physical thing** occupying its own real patch of showroom floor!

**Scene 3: Complete Independence Between Finished Desks.**
Suppose the delivery worker accidentally scratches Desk #1 or repaints Desk #1 bright blue. Does Desk #2 turn blue? Of course not! Even though both desks came from the identical master plan, each physical desk carries its **own private condition**. Only one thing is shared across the whole showroom: a single large wall clock mounted above the master plan — if the foreman resets that shared wall clock, every desk in the shop sees the same updated time!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Single paper floor plan specifying desk traits & actions | **Class** — logical blueprint / user-defined data type declared once (`class Car { ... }`) |
| Paper plan uses zero timber and zero showroom space | **No Instance Memory Allocation** — defining a class alone does not reserve heap/stack space for object fields |
| Physical Desk #1 (teak, 2 drawers) & Desk #2 (oak, 3 drawers) | **Objects (`car1`, `car2`)** — concrete runtime instances created via **instantiation** (`new Car(...)`), occupying real memory |
| Repainting Desk #1 leaves Desk #2 untouched | **Independent Instance State** — each object stores its own copy of non-static fields in memory |
| Single shared wall clock visible to every desk in the shop | **`static` Class Variable** — allocated once at the class level and shared across every object of that class |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Side-by-Side Comparison Table (Class vs. Object)

| Basis of Comparison | Class | Object |
|---|---|---|
| **Definition** | A **logical blueprint / template** defining attributes (fields) and behaviors (methods) | A **concrete runtime instance** built from a class |
| **Nature** | Logical / conceptual entity | Physical / runtime entity in memory |
| **Memory Allocation** | Does **not** allocate instance memory when declared | **Allocates memory** (heap/stack) upon creation (`new` or declaration) |
| **Multiplicity** | Declared **once** in source code | Can be instantiated **many times** (0, 1, or millions of objects per class) |
| **State Storage** | Holds no per-instance data values (except `static` class fields) | Maintains its **own independent state** (unique attribute values) |
| **Syntax / Creation** | Defined with the `class` keyword | Instantiated via constructor (`Car car1 = new Car(...);` in Java, `Car car1(...);` in C++) |
| **Real-World Examples** | `Car`, `Student`, `BankAccount` | `car1 ("Toyota", 80)`, `Rahim (ID 101)`, `Account #5501` |

### Complete Runnable Code Example (Java)

```java
// 1. CLASS: Logical Blueprint (declared once; no instance memory allocated yet)
class Car {
    String brand;
    int speed;

    // Constructor initializes each newly created object's independent state
    Car(String brand, int speed) {
        this.brand = brand;
        this.speed = speed;
    }

    void accelerate(int delta) {
        this.speed += delta;
    }

    void drive() {
        System.out.println(brand + " is driving at " + speed + " km/h.");
    }
}

public class Main {
    public static void main(String[] args) {
        // 2. OBJECTS: Concrete runtime instances occupying independent heap memory
        Car car1 = new Car("Toyota", 80);
        Car car2 = new Car("Tesla", 120);

        car1.accelerate(20); // Modifies ONLY car1's speed (80 -> 100)

        car1.drive(); // Output: Toyota is driving at 100 km/h.
        car2.drive(); // Output: Tesla is driving at 120 km/h.
    }
}
```

### Concrete Dry-Run Trace & Runtime Memory Layout

| Line Executed | `car1` Heap State | `car2` Heap State | Console Output |
|---|---|---|---|
| `Car car1 = new Car("Toyota", 80);` | `{ brand: "Toyota", speed: 80 }` | *(not created yet)* | -- |
| `Car car2 = new Car("Tesla", 120);` | `{ brand: "Toyota", speed: 80 }` | `{ brand: "Tesla", speed: 120 }` | -- |
| `car1.accelerate(20);` | `{ brand: "Toyota", speed: 100 }` | `{ brand: "Tesla", speed: 120 }` *(unchanged!)* | -- |
| `car1.drive();` | `{ brand: "Toyota", speed: 100 }` | `{ brand: "Tesla", speed: 120 }` | `Toyota is driving at 100 km/h.` |
| `car2.drive();` | `{ brand: "Toyota", speed: 100 }` | `{ brand: "Tesla", speed: 120 }` | `Tesla is driving at 120 km/h.` |

```text
  CLASS METADATA (Method Area -- stored ONCE):
  +-----------------------------------+
  | class Car                         |
  |   fields: brand, speed            |
  |   methods: accelerate(), drive()  |
  +-----------------------------------+

  OBJECTS (Heap Memory -- ONE block per `new Car(...)`):
    car1 ---> [ brand: "Toyota" | speed: 100 ]
    car2 ---> [ brand: "Tesla"  | speed: 120 ]
```

### Why This Works & Why Not

- **Why Separating Class (Blueprint) From Objects (Instances) Is Memory-Efficient:** Method bytecode (`drive()`, `accelerate()`) is stored **only once** inside the class metadata area — even if you create `10,000` `Car` objects, each object only allocates space for its own fields (`brand`, `speed`), avoiding `10,000` duplicate copies of identical code!
- **Why Mutating `car1` Never Corrupts `car2`:** Each `new Car(...)` call allocates a separate memory block with its own address. Inside `car1.accelerate(20)`, the implicit `this` pointer points strictly to `car1`'s heap block.
- **Why Not Treat `static` Fields as Ordinary Instance Fields:** Marking a field `static` (e.g., `static int totalCarsCreated = 0;`) moves it out of individual objects into the **Class** area so all objects share one value. Mutating a `static` field through one reference immediately changes what every other object sees!

## 4. Written Exam Blueprint & Common Traps

### Exam-Sheet Checklist (For Full Marks)
1. **Draw a clean 6-to-7-row side-by-side comparison table** covering *Definition, Nature, Memory Allocation, Multiplicity, State, Creation Syntax,* and *Example*.
2. **Write a compact 12–15 line Java or C++ snippet** defining **1 Class (`Car` or `Student`)** and instantiating **2 distinct Objects** (`car1`, `car2`) with visible console output.
3. **Sketch the 2-box Memory Layout** showing `car1` and `car2` pointing to two independent memory blocks while sharing one class blueprint.

### High-Yield Exam Traps
1. **`static` Member Exception Trap:** A class allocates zero *instance* memory on its own, **except** **`static` variables**, which belong to the class itself and are allocated once at class-loading time (shared across all objects).
2. **Official Terminology Trap:** Creating an object from a class is called **instantiation**, and the special method that initializes it is the **constructor** (same name as the class, no return type).
3. **Empty Class Size in C++ Trap (Classic MCQ):** In C++, `sizeof(EmptyClass)` is **`1` byte** (NOT `0` bytes!), so two distinct objects of an empty class are still guaranteed to have distinct memory addresses!
