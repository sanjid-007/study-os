---
id: bcc-ap-2023-q18
title: "Which Base Class Members Cannot Be Accessed by a Derived Class? (Private Members)"
track: ict
trackLabel: ICT & Computer
subject: programming
subjectLabel: Programming & OOP
topic: Inheritance & Access Modifiers
category: previous-year
itemType: written
difficulty: easy
examSlug: bcc-ap-2023
examInstitute: "BCC"
examPost: "Assistant Programmer"
examYear: 2023
examDate: "2023-11-11"
examAuthority: "BCC"
questionOrder: 18
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: "1. `private` members (private variables and private methods) of a base (parent) class CANNOT be accessed directly inside a derived (child) class.\n2. `public` members are accessible everywhere, and `protected` members are accessible inside the base class AND its derived classes.\n3. A derived class can only interact with a base class's private data indirectly via inherited `public` or `protected` getter/setter methods (or `friend` declarations in C++)."
memoryHook: "`public` = open family living room (everyone enters); `protected` = family-only bedroom (parents & children enter); `private` = parent's personal locked diary (not even children can open it directly)!"
tags:
  - inheritance
  - private-members
  - access-modifiers
  - oop
  - programming
  - bcc
  - written
---

## Problem Statement

Which **members of a base class cannot be accessed by a derived class**?

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Three Rooms in a Parent's House:** Imagine a parent builds a house with three areas and passes the house down to their child:
1. **Front Courtyard (`public`):** Open to everyone -- neighbors, guests, and the child alike.
2. **Family Study Room (`protected`):** Locked to outside strangers, yet the parent gives the child a spare key so family descendants can use everything inside.
3. **Parent's Personal Locked Diary (`private`):** Belongs strictly to the parent alone! Even though the child inherits the house, the child cannot directly open or read that personal diary -- the child must politely ask the parent (through a shared family note) if they need any information from it.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Front Courtyard open to everyone | **`public` Members** (accessible from base, derived, and external code). |
| Family Study Room shared with descendants | **`protected` Members** (accessible in base class and derived subclasses). |
| Parent's personal locked diary | **`private` Members** (accessible ONLY inside the base class itself -- NOT in derived classes). |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Direct Answer
**`private` members** (private data members/variables and private member functions/methods) of a base class **cannot be accessed directly** by a derived class.

### OOP Access Modifier Matrix (C++ / Java / C#)

| Access Specifier in Base Class | Inside Base Class | Inside Derived (Child) Class | Outside Class |
|---|---|---|---|
| **`public`** | Yes | **Yes** | Yes |
| **`protected`** | Yes | **Yes** | No *(same-package in Java)* |
| **`private`** | Yes | **NO** | No |

```cpp
class Base {
private:
    int secretPin = 1234;   // Cannot be accessed directly by Derived!
protected:
    int familyCode = 5678;  // Accessible by Derived!
public:
    int getSecretPin() const { return secretPin; } // Indirect access allowed
};

class Derived : public Base {
public:
    void test() {
        // secretPin = 9999; // COMPILE ERROR: private member of Base!
        familyCode = 1111;   // OK: protected member
        int p = getSecretPin(); // OK: indirect access via public method
    }
};
```

### Why This Works & Why Not
- **Why `private` data still exists inside a derived object's memory:** Even though `Derived` cannot *access* `secretPin` directly by name, `secretPin` IS still stored as part of the `Derived` object in memory (which is why `getSecretPin()` works!). Blocking direct child access protects the base class's internal invariants so subclasses cannot accidentally break base-class logic.
- **Extra note:** Base class **constructors**, **destructors**, and **`friend`** functions (in C++) are also not inherited as regular member functions (though base constructors are invoked via `super()` / initializer lists).

## 4. Written Exam Blueprint & Common Traps

### Full-Mark Answer Structure
1. **Bold direct answer:** **`private` members** (both private variables and private methods).
2. **Mini 3-row visibility table** (`public`, `protected`, `private`) + 1-line note explaining indirect access via `public`/`protected` getters/setters.

### Common Exam Traps
- **Saying `protected` members cannot be accessed by a derived class:** Wrong! Allowing derived classes to access them (while blocking outsiders) is the entire reason `protected` exists!
