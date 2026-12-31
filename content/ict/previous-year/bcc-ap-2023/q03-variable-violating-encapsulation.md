---
id: bcc-ap-2023-q3
title: "Which Type of Variable Violates Encapsulation Rules? (Global Variable)"
track: ict
trackLabel: ICT & Computer
subject: programming
subjectLabel: Programming & OOP
topic: Encapsulation & Variable Scope
category: previous-year
itemType: written
difficulty: easy
examSlug: bcc-ap-2023
examInstitute: "BCC"
examPost: "Assistant Programmer"
examYear: 2023
examDate: "2023-11-11"
examAuthority: "BCC"
questionOrder: 3
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: "1. A Global Variable violates OOP encapsulation rules because it sits outside every class and can be read or modified directly from anywhere in the program.\n2. Inside a class, declaring mutable data fields as `public` (without getters/setters) also weakens encapsulation.\n3. Proper encapsulation keeps data `private` inside a class and exposes controlled access only through validated public methods."
memoryHook: "Encapsulation puts your bank balance inside a locked glass safe with a teller window; a Global Variable leaves your cash pile sitting out in the open street for anyone to grab!"
tags:
  - encapsulation
  - global-variable
  - oop
  - access-modifiers
  - programming
  - bcc
  - written
---

## Problem Statement

Which **type of variable** violates **encapsulation rules**?

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Cash Inside a Vault vs. Cash Left on the Public Counter:** Imagine a bank branch that protects customer balances by locking cash inside a safe. If anyone wants to deposit or withdraw money, they must go through a trained teller who checks ID, verifies the account has enough money, and logs every change. Now imagine one careless manager dumps the branch's entire cash balance in an open basket right on the sidewalk outside! Any passerby, delivery worker, or stranger can reach in and alter the amount without leaving a trace or passing any check. That completely destroys the protection of the locked vault.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Locking cash inside the vault with a teller window | **Encapsulation** (bundling `private` data with controlled `public` methods). |
| Open cash basket on the public sidewalk | **Global Variable** (accessible and modifiable from any function or file anywhere). |
| Teller checking ID and balance before withdrawal | **Getter / Setter Validation Methods** enforcing data invariants. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Direct Answer
A **Global Variable** violates encapsulation rules. *(Within OOP classes, exposing mutable data fields as **`public`** also breaks encapsulation.)*

### Code Comparison: Broken vs. Proper Encapsulation

```cpp
// BAD: Global variable violates encapsulation (anyone can corrupt it!)
double balance = 1000.0;

void rogueFunction() {
    balance = -99999.0; // No protection or validation!
}

// GOOD: Encapsulated inside a class with private data & validated method
class BankAccount {
private:
    double balance = 1000.0;
public:
    void withdraw(double amount) {
        if (amount > 0 && amount <= balance) {
            balance -= amount;
        }
    }
    double getBalance() const { return balance; }
};
```

### Why This Works & Why Not
- **Why Global Variables violate encapsulation:** Encapsulation requires data to be **bound to a specific object/class** and **hidden (`private`)** so only that class's authorized methods can modify it. A global variable lives in global scope outside every class, allowing arbitrary code anywhere in the program to mutate it silently, creating hidden coupling and hard-to-trace bugs.
- **Why read-only global constants (`const` / `final`) are generally acceptable:** True constants (like `PI = 3.14159`) cannot be mutated, so they do not risk state corruption the way mutable global variables do.

## 4. Written Exam Blueprint & Common Traps

### Full-Mark Answer Structure
1. **Bold direct answer:** **Global variable** (also briefly noting mutable `public` fields inside a class).
2. **2-line justification:** Encapsulation restricts data access to an object's own methods (`private` data + `public` interface), whereas a global variable is freely accessible and modifiable everywhere in the program.

### Common Exam Traps
- **Confusing local variables with global variables:** A **local variable** exists only inside one function/block and does *not* violate encapsulation; it is the **global variable** that breaks data hiding.
- **Confusing Encapsulation with Inheritance:** Encapsulation = data hiding + bundling; Inheritance = reusing properties from a parent class.
