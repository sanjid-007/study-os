---
id: desco-ae-2023-q2
title: Access Specifiers in Object-Oriented Programming
track: ict
trackLabel: ICT & Computer
subject: oop
subjectLabel: Object-Oriented Programming
topic: Encapsulation & Access Specifiers
category: previous-year
itemType: written
difficulty: easy
examSlug: desco-ae-2023
examInstitute: DESCO
examPost: Assistant Engineer
examYear: 2023
examDate: "2023-05-20"
examAuthority: DESCO
questionOrder: 3
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: |-
  Access specifiers enforce encapsulation by controlling which parts of a program can read or modify a class's data and methods.
  C++ has 3 specifiers (public, private, protected); Java adds a 4th (default / package-private when no keyword is written).
memoryHook: "Public = front lobby (everyone), Protected = family room (class + subclasses), Default = same building floor (same package), Private = personal diary (only this class!)."
tags:
  - oop
  - access-specifiers
  - encapsulation
  - java
  - cpp
---

## Problem Statement

Explain the various types of access specifiers in Object-Oriented Programming (OOP).

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine a family apartment building with four different zones of privacy:

1. **The Front Reception Lobby (`public`):** Anyone from the street, any neighbor, or any visitor can walk right in and use the lobby freely.
2. **The Personal Bedroom Safe (`private`):** ONLY the exact room owner has the key — not even their own children or next-door neighbors can open it directly!
3. **The Family Heirloom Room (`protected`):** Strangers from the street are locked out, **but** the owner's own children (descendants) inherit keys and can walk inside freely.
4. **The Shared Floor Hallway (`default` / package-private in Java):** Only neighbors living in the exact same apartment wing share access — outsiders from other buildings stay locked out.

Those four privacy doors are how OOP **Access Specifiers** protect sensitive data from accidental corruption!

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
| --- | --- |
| Front lobby open to everyone | **`public`** |
| Personal safe locked strictly to one class | **`private`** |
| Family room inherited by children (subclasses) | **`protected`** |
| Shared hallway open only inside the same wing | **`default` (Package-Private)** in Java |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Visibility Matrix (Java — 4 Levels; C++ uses the 3 keyword levels)

| Access Specifier | Same Class | Same Package (Java) | Subclass (Any Package) | World / Outside |
| --- | :---: | :---: | :---: | :---: |
| **`public`** | Yes | Yes | Yes | **Yes** |
| **`protected`** | Yes | Yes | **Yes** | No |
| **`default` (no keyword, Java)** | Yes | **Yes** | No | No |
| **`private`** | **Yes** | No | No | No |

### Key Default Behavior Difference (C++ vs. Java)
- **C++ `class` default:** **`private`** (while C++ `struct` defaults to `public`).
- **Java default (no modifier):** **Package-Private** (accessible within the same package only).

### Why This Works & Why Not
- **Why keep fields `private` and expose `public` getters/setters:** If `balance` were `public`, any buggy code could set `account.balance = -999999`. Keeping it `private` forces every change through a validated `withdraw()` method (**Encapsulation**)!

## 4. Written Exam Blueprint & Common Traps

1. **Draw the 4-row visibility table** (`public`, `protected`, `default`, `private`) and explain each in 2 crisp lines.
2. **Note C++ vs. Java:** C++ has 3 (`public`, `private`, `protected`); Java has 4 (adding `default` / package-private).
3. **Common Trap:** Thinking `private` members can be accessed directly inside subclasses — they CANNOT; use `protected` or `public` getters/setters instead!
