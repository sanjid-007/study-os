---
id: bcc-ap-2023-q10
title: "What Are Built-in Classes in Object-Oriented Programming?"
track: ict
trackLabel: ICT & Computer
subject: programming
subjectLabel: Programming & OOP
topic: Built-in Classes & Standard Libraries
category: previous-year
itemType: written
difficulty: easy
examSlug: bcc-ap-2023
examInstitute: "BCC"
examPost: "Assistant Programmer"
examYear: 2023
examDate: "2023-11-11"
examAuthority: "BCC"
questionOrder: 10
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: "1. Built-in (or predefined/standard library) classes are classes already provided by a programming language so developers can use them immediately without writing them from scratch.\n2. They encapsulate common functionality such as text handling, math, collections, dates, networking, and file I/O (e.g., Java `String`, `Math`, `ArrayList`, `Scanner`; Python `str`, `list`, `dict`; C++ `std::string`, `std::vector`).\n3. Using built-in classes speeds up development, reduces bugs, and ensures well-tested, optimized performance."
memoryHook: "Built-in classes are the ready-made tools already sitting inside a carpenter's brand-new toolbox (hammer, saw, measuring tape) so you don't have to forge iron from scratch before building a chair!"
tags:
  - built-in-classes
  - oop
  - standard-library
  - programming
  - bcc
  - written
---

## Problem Statement

What are **built-in classes**?

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- A Ready-Stocked Kitchen vs. Forging Your Own Pots:** Suppose a chef opens a new restaurant and wants to cook biryani. Does the chef have to mine metal and forge every pot, knife, and measuring cup from scratch? Of course not! The kitchen already comes stocked with professionally tested pots, knives, blenders, and timers ready for instant use. The chef simply grabs those ready-made tools to focus all their energy on creating their unique recipe -- only building a custom gadget if nothing standard exists.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Ready-made pots, knives, and timers supplied with the kitchen | **Built-in / Predefined Classes** shipped inside a language's standard library. |
| Custom gadget invented by the chef for a special dish | **User-Defined Classes** written by the programmer (`class Student {}`). |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Direct Answer
**Built-in classes** (also called **predefined classes** or **standard library classes**) are ready-to-use classes already defined and provided by a programming language's core runtime or standard library. Programmers can directly create objects or call methods from them without implementing the underlying code from scratch.

### Concrete Examples Across Popular Languages

| Language | Common Built-in Classes | What They Provide |
|---|---|---|
| **Java** | `String`, `Math`, `Scanner`, `ArrayList`, `HashMap`, `File` | Text handling, math utilities, input reading, dynamic collections, file I/O |
| **Python** | `int`, `str`, `list`, `dict`, `set`, `datetime` | Core data types, collections, date/time operations |
| **C++ (STL)** | `std::string`, `std::vector`, `std::map`, `std::ifstream` | Dynamic strings, resizable arrays, balanced trees, file streams |

### Why This Works & Why Not
- **Why built-in classes are preferred over hand-rolling basic structures:** Built-in classes are heavily optimized, security-audited, memory-safe, and familiar to every developer on a team, saving development time and avoiding subtle bugs.
- **When you still need user-defined classes:** Built-in classes cover generic building blocks (strings, lists, sockets); domain-specific business models (like `BankAccount`, `LoanApplication`, `Employee`) must still be written as **user-defined classes**.

## 4. Written Exam Blueprint & Common Traps

### Full-Mark Answer Structure
1. **2-line definition:** Predefined classes provided by the language's standard library ready for direct reuse.
2. **3-4 concrete examples:** e.g., Java `String`, `Math`, `ArrayList`, `Scanner` (or Python `str`, `list`, `dict`).
3. **2 short benefits:** Saves coding time and improves reliability/performance.

### Common Exam Traps
- **Confusing built-in classes with primitive types:** In Java/C++, `int` and `double` are *primitive types*, whereas `Integer`, `String`, and `ArrayList` are **built-in classes** (in Python, even `int` and `str` are built-in classes!).
