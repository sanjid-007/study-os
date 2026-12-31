---
id: breb-2023-q2
title: Software Design Patterns and the Singleton Design Pattern
track: ict
trackLabel: ICT & Computer
subject: software-engineering
subjectLabel: Software Engineering
topic: Design Patterns & Singleton
itemType: written
category: previous-year
examSlug: breb-ap-2023
examInstitute: BREB
examPost: Assistant Programmer
examYear: 2023
examDate: "2023-02-18"
questionOrder: 2
hasErrata: false
inMistakeVault: false
quickSummary: "1. A Software Design Pattern is a general, reusable architectural blueprint for solving a commonly recurring software design problem—divided into Creational, Structural, and Behavioral categories.\n2. The Singleton Pattern (Creational) ensures a class has ONLY ONE instance in the entire application and provides a single global access point to it.\n3. Three implementation essentials: (a) private constructor (blocks external 'new'), (b) private static instance variable, and (c) public static getInstance() method (Early/Eager or Lazy instantiation)—commonly used for loggers, config managers, and database pools."
memoryHook: "A country has only ONE President: you cannot call 'new President()' on the street (private constructor)—every department asks the single office 'getPresident()' (static method) and talks to the exact same person!"
version: 1
tags:
  - software-engineering
  - design-patterns
  - singleton
  - oop
  - creational-patterns
  - breb
  - written
---

## Problem Statement

Define **Design Pattern**. Write about the **Singleton Pattern** (definition, structure/UML, instantiation forms, code example, advantages, and real-world uses).

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Standard Kitchen Blueprints vs. Reinventing the Wheel:** Imagine opening a brand-new restaurant. You do not need to invent from scratch how orders travel from waiters to chefs or how cash registers stay balanced—generations of restaurant owners already discovered proven, repeatable **blueprints** (like a ticket rail between the counter and kitchen). A blueprint is NOT a cooked meal; it is a proven plan you adapt to your own kitchen!

**Scene 2 -- The Single Central Key-Safe in a Hotel:** Inside a large hotel, suppose `50` staff members all need access to the hotel's master settings book (room rates, Wi-Fi password, alarm schedule). What disaster happens if every receptionist prints their own separate notebook copy? One desk updates a room price while the other `49` desks still read outdated prices—total chaos and wasted paper!

**Scene 3 -- Enforcing "Strictly One Master Copy":** To fix this forever, the hotel manager locks the printing press so **nobody outside can ever create a second copy**. Instead, the hotel keeps **one single official binder** in a glass case at the front desk, with one window labeled *"Ask here for the Master Binder."*
- Either the manager prints that one binder right when the hotel opens in the morning (**early setup**), OR waits until the very first employee actually asks for it (**on-demand setup**).
- Either way, every single employee—whether the 1st caller or the 500th caller—always receives the **exact same single binder**!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Proven, repeatable restaurant workflow blueprints | **Software Design Patterns** — reusable architectural solutions to recurring OOP design problems. |
| Locking the printing press so nobody can make a 2nd copy | **`private` Constructor** — prevents outside code from calling `new Singleton()`. |
| The single official binder kept in the glass case | **`private static` Instance Field** — holds the sole object inside the class itself. |
| The front-desk window handing out that one binder | **`public static getInstance()` Method** — global access point returning the same instance every time. |
| Printing at hotel opening vs. printing on first request | **Early (Eager) Instantiation** vs. **Lazy Instantiation**. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Part 1: What Is a Software Design Pattern?

A **Design Pattern** is a general, repeatable, battle-tested architectural solution (template/blueprint) to a commonly occurring problem in software design. It is **not** finished copy-paste code—rather, it is a structured description of how classes and objects collaborate to solve a problem cleanly.

#### Three Classic Categories of Design Patterns
1. **Creational Patterns:** Control object creation cleanly so systems stay flexible (e.g., *Singleton*, *Factory Method*, *Abstract Factory*, *Builder*).
2. **Structural Patterns:** Compose classes and objects into larger structures cleanly (e.g., *Adapter*, *Decorator*, *Facade*, *Proxy*).
3. **Behavioral Patterns:** Manage communication and responsibility sharing between objects (e.g., *Observer*, *Strategy*, *Command*, *Iterator*).

---

### Part 2: The Singleton Design Pattern

**Definition:** The **Singleton Pattern** (a Creational pattern) guarantees that a class has **only one instance** across the entire application lifecycle and provides a **global point of access** to that sole instance.

#### UML Class Diagram of Singleton

```text
+------------------------------------------+
|                Singleton                 |
+------------------------------------------+
| - static instance : Singleton            |
+------------------------------------------+
| - Singleton()                            |  <-- private constructor
| + static getInstance() : Singleton       |  <-- returns the sole instance
+------------------------------------------+
```

#### Two Forms of Singleton Instantiation

1. **Early (Eager) Instantiation:** The single object is created immediately when the class is loaded into memory (naturally thread-safe, even if never used).
2. **Lazy Instantiation:** The single object is created **only on the first call** to `getInstance()` (saves memory if never needed; requires synchronization/locking in multi-threaded apps so two threads do not create two instances simultaneously!).

#### Clean Java Code Example (Lazy & Early)

```java
// Early (Eager) Instantiation
public class ConfigManager {
    private static final ConfigManager instance = new ConfigManager();

    private ConfigManager() {} // Private constructor blocks external 'new'

    public static ConfigManager getInstance() {
        return instance;
    }
}

// Thread-Safe Lazy Instantiation
public class Logger {
    private static Logger instance;

    private Logger() {}

    public static synchronized Logger getInstance() {
        if (instance == null) {
            instance = new Logger();
        }
        return instance;
    }
}
```

#### Advantages & Real-World Uses
- **Advantages:** Saves memory (avoids repeatedly creating heavy objects), guarantees consistent shared state across modules, and provides controlled global access.
- **Common Uses:** Application **logging** (`Logger`), **configuration settings** loader, **database connection pools**, **thread pools**, hardware device drivers (e.g., print spooler), and in-memory **caches**.

### Why This Works & Why Not

- **Why the constructor MUST be `private`:** If the constructor were `public`, any developer could write `new Logger()` twice and silently break the single-instance guarantee. Making it `private` forces every caller through `getInstance()`.
- **Why Singleton should NOT be overused everywhere:** Because a Singleton acts like global shared state, overusing it creates **tight coupling** between classes and makes **unit testing harder** (tests can leak state into each other unless dependency injection is used). Use Singleton strictly when *physically* or *logically* only one coordinator should exist!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Define **Design Pattern** clearly and list its 3 core categories (**Creational**, **Structural**, **Behavioral**) with 1–2 examples each.
2. Define **Singleton Pattern** (exactly 1 instance + global access point) and highlight its **3 structural pillars**: `private` constructor, `private static` instance, `public static getInstance()`.
3. Draw the clean **UML class diagram** showing `-` (private) and `+` (public) visibility markers.
4. Distinguish **Early vs. Lazy Instantiation**, give a short code snippet, and list 3–4 practical uses (**Logging, Caching, Configuration, DB Connection Pool**).

### High-Yield Exam Traps
1. **Writing a Public Constructor in Singleton Code:** Forgetting `private Singleton() {}` completely invalidates the Singleton pattern!
2. **Forgetting Thread Safety in Lazy Instantiation:** In multi-threaded apps, two threads checking `if (instance == null)` at the exact same instant can accidentally build two objects—mention `synchronized` (or double-checked locking) for instant bonus points!
3. **Confusing Design Patterns with Data Structures or Libraries:** A design pattern is a *conceptual blueprint*, NOT a compiled library you import!
