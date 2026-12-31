---
id: bcc-ap-2023-q8
title: "Difference Between Null and Void in Programming"
track: ict
trackLabel: ICT & Computer
subject: programming
subjectLabel: Programming & OOP
topic: Types, Pointers & Values
category: previous-year
itemType: written
difficulty: easy
examSlug: bcc-ap-2023
examInstitute: "BCC"
examPost: "Assistant Programmer"
examYear: 2023
examDate: "2023-11-11"
examAuthority: "BCC"
questionOrder: 8
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: "1. `null` (or `NULL`/`nullptr`) is a special VALUE indicating that a pointer, reference, or field currently points to no object or has no assigned value.\n2. `void` is a TYPE keyword indicating the absence of a data type -- most commonly used when a function returns nothing (`void printHello()`), takes no parameters, or declares a generic pointer (`void*` in C/C++).\n3. Short rule: `null` is a runtime value you can assign or compare; `void` is a compile-time type declaration you cannot assign to a variable."
memoryHook: "`null` is an empty mailbox (a box exists, holding nothing inside right now); `void` means there is no mailbox at all (the function hands nothing back)!"
tags:
  - null-vs-void
  - data-types
  - pointers
  - programming
  - bcc
  - written
---

## Problem Statement

What is the **difference between `Null` and `Void`**?

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- An Empty Delivery Box vs. A Task With No Return Package:** Imagine two clerks in an office:
- **Clerk A (Holds a folder labeled "Customer Address"):** Right now, no address card has been placed inside that folder yet -- the folder exists, it is meant to hold an address, and today it is explicitly marked **"Empty / Nothing Inside Yet."** Later, you can check whether the folder is empty and put a real address in it.
- **Clerk B (Assigned to ring the office bell at 5 PM):** When you tell Clerk B to ring the bell, does Clerk B bring any parcel or receipt back to your desk? **No!** That task simply performs an action and has **no return item at all** -- you would never even set up a return tray for it!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Folder currently marked "Nothing Inside Yet" | **`null` / `NULL` / `nullptr`** (a special value representing absence of a reference/object). |
| Action task that hands back no return item at all | **`void`** (a type keyword meaning "returns no value" or "no specific type"). |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Side-by-Side Comparison: `null` vs. `void`

| Feature | `null` (`NULL` / `nullptr`) | `void` |
|---|---|---|
| **Category** | **Value / Literal** (runtime representation) | **Data Type Keyword** (compile-time type) |
| **Core Meaning** | Represents "no object," "no valid memory address," or "absent value" | Represents "no return value," "no parameters," or "unspecified type" |
| **Where Used** | Assigned to pointers, object references, or database columns (`String s = null;`) | Function return types (`void display()`), empty parameter lists (`int f(void)`), generic pointers (`void* p`) |
| **Can Be Assigned to a Variable?** | Yes (`Node* head = nullptr;`) | No -- you cannot declare a normal variable of type `void` (`void x;` is a compile error!) |
| **Can Be Compared at Runtime?** | Yes (`if (ptr == null)`) | No -- `void` is not a value |

```java
// void: function returns no value
void greet(String name) {
    if (name == null) { // null: reference points to no String object
        System.out.println("Hello, Guest!");
        return;
    }
    System.out.println("Hello, " + name);
}
```

### Why This Works & Why Not
- **Why `null` is NOT the same as `0` or `""`:** In Java, Python (`None`), and SQL (`NULL`), `null` means *missing/unknown/no object*, whereas `0` is a real integer and `""` is a real empty string object! (In C, `NULL` is typically defined as `(void*)0`, while modern C++ uses `nullptr` for type safety.)
- **Why `void*` exists in C/C++:** A `void*` pointer can store the address of *any* data type (used by `malloc`), though it must be cast back to a concrete pointer type before dereferencing.

## 4. Written Exam Blueprint & Common Traps

### Full-Mark Answer Structure
1. **Crisp 1-line distinction:** `null` is a **value** (absence of an object/reference); `void` is a **type keyword** (absence of a return type/value).
2. **4-row comparison table** + tiny 3-line code snippet showing both `void` and `null` in action.

### Common Exam Traps
- **Calling `void` a "value" or saying a `void` function returns `null`:** A `void` function returns **nothing at all** -- you cannot write `String x = greet();`!
- **Saying `void x;` is legal in C/Java:** Declaring a plain variable of type `void` is a **compile-time error** (only `void*` pointers are valid in C/C++).
