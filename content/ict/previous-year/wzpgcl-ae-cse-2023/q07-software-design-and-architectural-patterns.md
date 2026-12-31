---
id: wzpgcl-2023-q7
title: Software Design Patterns & Architectural Patterns Overview
track: ict
trackLabel: ICT & Computer
subject: software-engineering
subjectLabel: Software Engineering
topic: Design Patterns & Software Architecture
itemType: written
category: previous-year
difficulty: medium
examSlug: wzpgcl-ae-cse-2023
examInstitute: WZPGCL
examPost: Assistant Engineer (CSE)
examYear: 2023
examDate: "2023-05-27"
examAuthority: WZPGCL
questionOrder: 7
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: "1. Design Patterns are proven, reusable blueprint solutions to recurring software design problems, famously organized into 3 Gang of Four (GoF) categories: Creational (object creation), Structural (object composition), and Behavioral (object communication).\n2. Architectural Patterns organize entire systems at a high level: MVC, MVVM, Layered (N-tier), Repository / Unit of Work, Dependency Injection, Microservices, and Event-Driven Architecture.\n3. Also know Concurrency Patterns (Producer-Consumer, Reader-Writer Lock) and Anti-Patterns (God Object, Spaghetti Code, Magic Numbers) to show complete architectural mastery."
memoryHook: "GoF Design Patterns = C-S-B: Creational (how to BUILD objects: Singleton/Factory), Structural (how to PLUG them together: Adapter/Proxy), Behavioral (how they TALK: Observer/Strategy)!"
tags:
  - design-patterns
  - architectural-patterns
  - creational-structural-behavioral
  - software-engineering
  - wzpgcl
  - written
---

## Problem Statement

What are **Software Design Patterns** and **Architectural Patterns**? Name and briefly explain the major categories with concrete pattern examples.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Why Architects Never Reinvent the Staircase from Scratch:** Imagine an architect designing a brand-new school building. Does she spend six months trying to invent from scratch how a staircase should support weight, how a revolving door prevents drafts, or how a hallway connects classrooms? **No!** Builders over centuries already discovered battle-tested **blueprints** for recurring building problems—some blueprints cover **how to manufacture parts**, some cover **how to connect mismatched pipes**, some cover **how people flow between rooms**, and high-level **city/floor plans** organize the entire building!

**Scene 2 -- Knowing Both Good Blueprints and Famous Mistakes:** Great architects also keep a warning wall of **"What NOT to Build"** (like putting every single switch, pipe, and furnace inside one cramped closet so one leak floods the whole school!). Software engineers follow the exact same craft—using proven **Design Patterns** at the code level, **Architectural Patterns** at the whole-system level, and steering clear of **Anti-Patterns**!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Proven reusable blueprints for recurring code problems | **Design Patterns** (reusable solutions, NOT copy-paste libraries). |
| Blueprints for manufacturing objects safely | **Creational Patterns** (`Singleton`, `Factory Method`, `Abstract Factory`, `Builder`, `Prototype`). |
| Blueprints for plugging mismatched parts cleanly together | **Structural Patterns** (`Adapter`, `Decorator`, `Proxy`, `Facade`, `Composite`, `Bridge`). |
| Blueprints for how parts notify and cooperate with each other | **Behavioral Patterns** (`Observer`, `Strategy`, `Command`, `Chain of Responsibility`, `State`). |
| Whole-building floor plans structuring the entire system | **Architectural Patterns** (`MVC`, `MVVM`, `Layered / N-Tier`, `Microservices`, `Repository`, `Event-Driven`). |
| Warning wall of famous bad building habits | **Anti-Patterns** (`God Object`, `Spaghetti Code`, `Circular Dependency`, `Magic Numbers`). |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Definition
A **Design Pattern** is a general, reusable, language-independent solution template to a commonly occurring problem in software design. While **Design Patterns** solve class/object-level problems, **Architectural Patterns** define the macro-level structural organization of an entire software system.

### Complete Categorized Reference Table

| Category | Scope / Focus | Key Patterns & 1-Line Purpose |
|---|---|---|
| **1. Creational Patterns** *(GoF)* | Flexible, controlled object creation | - **Singleton:** Ensures a class has only **one** global instance (e.g., DB pool / logger). - **Factory Method:** Lets subclasses decide which concrete class to instantiate. - **Abstract Factory:** Creates families of related objects without naming concrete classes. - **Builder:** Constructs complex objects step-by-step (e.g., HTTP request builder). - **Prototype:** Clones existing objects instead of building from scratch. |
| **2. Structural Patterns** *(GoF)* | Composing classes & objects into larger structures | - **Adapter:** Converts an incompatible interface into one clients expect (plug converter). - **Decorator:** Adds extra behavior dynamically without subclass explosion. - **Proxy:** Controls access, caching, or security in front of a real object. - **Facade:** Provides one clean simplified front door to a complex subsystem. - **Composite:** Treats individual objects and tree groups uniformly. - **Bridge:** Decouples abstraction from its implementation. |
| **3. Behavioral Patterns** *(GoF)* | Communication & responsibility sharing between objects | - **Observer:** Auto-notifies all subscribers when a subject's state changes (pub/sub). - **Strategy:** Swaps interchangeable algorithms at runtime (e.g., payment or sorting strategy). - **Command:** Wraps requests as objects (enables Undo/Redo & job queues). - **Chain of Responsibility:** Passes a request down a chain of handlers (middleware). - **Visitor / State:** Separates algorithms from object structures / changes behavior by state. |
| **4. Architectural Patterns** | Macro-level system structure | - **MVC (Model-View-Controller):** Separates data, UI, and request routing. - **MVVM (Model-View-ViewModel):** Data-bound UI state separation (mobile/SPA). - **Layered (N-Tier):** Presentation -> Business -> Data Access layers. - **Repository & Unit of Work:** Abstracts persistence/DB access cleanly. - **Microservices & Event-Driven:** Independent deployable services communicating via APIs/events. - **Dependency Injection (DI):** Injects dependencies externally for loose coupling & testing. |
| **5. Concurrency Patterns** | Safe multi-threaded coordination | - **Producer-Consumer** (bounded buffer queue), **Reader-Writer Lock**, **Thread Pool**, **Double-Checked Locking**. |
| **6. Enterprise / J2EE Patterns** | Distributed enterprise backends | - **Front Controller**, **Data Access Object (DAO)**, **Transfer Object (DTO)**, **Service Locator**. |

### Anti-Patterns (What to Avoid!)
- **God Object:** One bloated class that knows and does everything (violates Single Responsibility).
- **Spaghetti Code:** Tangled, unstructured control flow impossible to maintain.
- **Circular Dependency:** Module A depends on B and B depends on A, breaking modularity and testing.
- **Magic Numbers:** Hard-coded unexplained literals (`if (status == 42)`) instead of named constants.
- **Singletonitis:** Overusing Singleton everywhere, turning it into hidden global state that ruins unit testing!

### Why This Works & Why Not

- **Why Design Patterns improve engineering teams:** Beyond cleaner loose coupling (SOLID principles), patterns give developers a **shared vocabulary**—saying *"Let's wrap the legacy SMS gateway behind an Adapter and notify listeners via Observer"* communicates an entire class diagram in one sentence!
- **Why blindly forcing patterns everywhere backfires (Over-Engineering):** Adding an `AbstractFactoryBuilderProxy` to a 30-line script creates needless complexity and slows everyone down. Apply a pattern ONLY when the real flexibility problem it solves actually exists!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Give a crisp 2-line definition of Design Patterns vs. Architectural Patterns.
2. Group cleanly into the **3 GoF Design Pattern categories** (**Creational, Structural, Behavioral**) with **3–4 named patterns** each.
3. Add **Architectural Patterns** (**MVC, MVVM, Layered/N-Tier, Repository, Microservices, Dependency Injection**) plus a short bonus list of **Concurrency Patterns** (Producer-Consumer, Reader-Writer) or **Anti-Patterns** (God Object, Spaghetti Code).

### High-Yield Exam Traps
1. **Mixing Up Pattern Categories in MCQs/Written Answers:**
   - **Singleton, Factory, Builder** = **Creational**
   - **Adapter, Decorator, Proxy, Facade** = **Structural**
   - **Observer, Strategy, Command** = **Behavioral**
   - **MVC, MVVM, Microservices** = **Architectural**
2. **Thinking a Design Pattern Is Ready-to-Paste Code:** A pattern is a **conceptual blueprint** adapted to your language and problem—not a fixed library function!
3. **Forgetting to Mention Concrete Names:** Naming specific patterns (`Singleton`, `Adapter`, `Observer`, `MVC`, `Repository`) is what earns marks—never just write the category headers without examples!
