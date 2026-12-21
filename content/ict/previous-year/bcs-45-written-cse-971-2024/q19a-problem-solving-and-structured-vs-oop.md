---
id: bcs45-cse-q19a
title: Problem Solving Technique & Structured vs. Object-Oriented Programming
track: ict
trackLabel: ICT & Computer
subject: oop
subjectLabel: Object-Oriented Programming
topic: Problem Solving Methodology & Programming Paradigms
itemType: written
category: previous-year
examSlug: bcs-45-written-cse-971-2024
examInstitute: 45th BCS (BPSC)
examPost: Written Technical (CSE-971)
examYear: 2024
examDate: "2024-01-31"
examAuthority: BPSC
questionOrder: 1
hasErrata: false
inMistakeVault: false
quickSummary: "1. Problem solving technique is a systematic step-by-step workflow: understand the problem, break it down (divide & conquer), design an algorithm/data model, code, test, and refine.\n2. Structured Programming is top-down and function-centric (data floats openly between functions, e.g. C); OOP is bottom-up and object-centric (data + methods bundled securely via encapsulation, e.g. C++, Java).\n3. OOP outperforms Structured Programming on large systems via encapsulation, inheritance, and polymorphism."
memoryHook: "Structured Programming is a top-down recipe checklist sharing an open pantry (functions first); OOP is a team of specialist chef stations where each station locks up its own ingredients and tools (objects first)."
version: 1
tags:
  - oop
  - structured-programming
  - problem-solving
  - bcs-45
  - bpsc
  - written
---

## Problem Statement

Define problem solving technique. Write the differences between structured programming and object-oriented programming.

## Story Analogy: Running a Grand Wedding Kitchen

Imagine organizing dinner for 500 wedding guests:

- **Problem Solving Technique** is your **master planning blueprint** before anyone lights a stove: confirm the guest count and dietary rules (understand the problem), split the menu into starters, mains, and desserts (divide & conquer), write the exact cooking schedule (algorithm), buy the ingredients (data structures), cook (code), taste-test (debug), and plate neatly (optimize & document).
- **Structured Programming** runs the kitchen like **one giant top-down checklist**: Step 1 chop onions, Step 2 fry spices, Step 3 boil rice. Every ingredient sits in an open shared pantry where any helper can accidentally grab or overwrite someone else's spice bowl. That works beautifully for a small family meal, but turns chaotic for a 500-guest banquet.
- **Object-Oriented Programming (OOP)** splits the banquet into **independent specialist stations** — a Biryani Station, a Dessert Station, and a Drinks Station. Each station (**Object**) locks up its own ingredients (**private data**) along with the exact chef actions allowed on them (**methods**). Other stations cannot mess with the Biryani pot directly; they politely ask the Biryani chef via a defined counter (**public interface**).

## Part 1: Problem Solving Technique

A **problem solving technique** in programming is a systematic, disciplined methodology used to analyze a computational problem, break it into manageable sub-problems, design an unambiguous algorithm, implement it in code, and verify that the solution is correct and efficient.

### Core Steps of a Programming Problem Solving Technique

1. **Problem Definition & Requirement Analysis:** Identify exact inputs, expected outputs, constraints, and edge cases before writing a single line of code.
2. **Divide and Conquer (Decomposition):** Break a large, complex problem into smaller, independent, solvable sub-problems.
3. **Algorithm Design:** Formulate a finite, step-by-step logical procedure using pseudocode or flowcharts.
4. **Data Structure Selection:** Choose the right data representation (arrays, linked lists, trees, hash tables) to make operations fast and clean.
5. **Coding & Implementation:** Translate the algorithm into clean, modular source code in an appropriate programming language.
6. **Testing & Debugging:** Run normal, boundary, and invalid test cases to locate and fix logical or runtime bugs.
7. **Optimization & Documentation:** Improve time/space complexity and document the design for future maintenance.

```text
Understand Problem --> Divide & Conquer --> Design Algorithm & Data Model
                                                        |
Maintain & Document <-- Optimize <-- Test & Debug <-- Write Code
```

## Part 2: Differences Between Structured Programming and Object-Oriented Programming

| Feature | Structured Programming (Procedural) | Object-Oriented Programming (OOP) |
|---|---|---|
| **Design Approach** | **Top-down** approach (main task split into sub-functions). | **Bottom-up** approach (build reusable objects first, then assemble the system). |
| **Primary Focus** | Focuses on **functions/procedures** (verbs — *how to do tasks*). | Focuses on **data and objects** (nouns — *real-world entities and their behavior*). |
| **Program Decomposition** | Divided into **functions / subroutines / modules**. | Divided into **classes and objects** bundling data + methods. |
| **Data Security & Access** | Low security: global data moves openly between functions with no access specifiers. | High security via **encapsulation** and access specifiers (`private`, `protected`, `public`). |
| **Code Reusability** | Limited (reusing standalone functions or libraries). | Extensive via **inheritance**, composition, and **polymorphism**. |
| **Function / Operator Overloading** | Not supported. | Supported (compile-time & runtime polymorphism). |
| **Data & Function Binding** | Data and functions are stored and managed separately. | Data and the functions operating on it are tightly bound inside a class. |
| **Real-World Modeling** | Difficult to map complex real-world systems cleanly. | Naturally models real-world entities (e.g., `BankAccount`, `Student`, `Car`). |
| **Scalability & Maintenance** | Becomes hard to maintain as codebase grows very large. | Scales cleanly for large, evolving enterprise applications. |
| **Examples** | C, Pascal, Fortran, ALGOL. | C++, Java, Python, C#, Kotlin. |

## Written Exam Angle (How to Score Full Marks)

- **Split marks cleanly (5 marks = 2 + 3):** Spend ~1 paragraph + 5–6 crisp bullet steps defining problem solving technique, then present a sharp **7–8 row comparison table** contrasting Structured Programming vs. OOP.
- **Underline the 4 golden keywords:** *Top-down vs. Bottom-up*, *Function-centric vs. Data/Object-centric*, *Encapsulation / Data Hiding*, and *Inheritance & Polymorphism*.

## Exam-Ready Facts & Common MCQ Traps

- **MCQ Trap #1 (Direction of Design):** Structured Programming is **Top-Down**, while OOP is **Bottom-Up** — examiners frequently flip these two in MCQs.
- **MCQ Trap #2 (C vs. C++):** Pure **C** is a Structured (Procedural) language; **C++** is a multi-paradigm language supporting both Structured Programming and OOP.
- **MCQ Trap #3 (Structured Control Constructs):** By the Bohm-Jacopini theorem, any structured program can be built using just **3 control structures**: **Sequence**, **Selection (`if/switch`)**, and **Iteration (`for/while`)** — avoiding spaghetti `goto` statements.
