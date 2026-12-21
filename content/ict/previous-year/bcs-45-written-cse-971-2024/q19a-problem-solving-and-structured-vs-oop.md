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
quickSummary: "1. Problem solving technique is a systematic step-by-step workflow: understand the problem, divide and conquer, design an algorithm and data model, code, test/debug, and optimize/maintain.\n2. Structured Programming is top-down and function-centric (data floats openly between functions, e.g. C); OOP is bottom-up and object-centric (data + methods bundled securely inside classes via encapsulation, e.g. C++, Java).\n3. OOP scales far better for large evolving systems through encapsulation, inheritance, and polymorphism."
memoryHook: "Structured Programming runs a kitchen from one top-down chore checklist sharing an open pantry (functions first); OOP runs independent specialist chef stations that lock up their own ingredients and only take polite counter requests (objects first)."
version: 2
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

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine you have been put in charge of catering a grand wedding feast for 500 guests. If you simply yell *"Start cooking!"* the moment you walk into the kitchen, total disaster follows: someone forgets the vegetarian guests, the rice finishes two hours before the curry, and two helpers accidentally salt the same pot twice.

**Scene 1 -- Planning Before Anyone Lights a Stove:**
A seasoned head caterer never touches a knife first. Instead, she follows a calm, disciplined seven-step routine. First, she clarifies the exact requirements: 500 guests, dinner served at 8:00 PM sharp, 40 vegetarian plates, no peanuts. Second, she refuses to treat "500 dinners" as one giant terrifying chore; she splits it into smaller, self-contained jobs -- Starters, Main Course, Drinks, and Desserts. Third, she writes down an exact, step-by-step cooking schedule so nothing is ambiguous. Fourth, she picks the right pots, trays, and measuring jugs for each dish so prep moves smoothly. Fifth, the team actually cooks according to the plan. Sixth, she tastes every dish -- including tricky edge cases like the allergy-free plates -- to spot and fix mistakes before guests arrive. Finally, she trims wasted steps and writes down the improved menu notes for the next wedding. That disciplined, repeatable way of turning a messy challenge into a reliable solution is what good planning is all about.

**Scene 2 -- Kitchen Style A: One Giant Master Checklist & An Open Pantry:**
Now suppose you have to organize the kitchen team. Under Style A, you start from the big top goal ("Serve Wedding Dinner") and break it downward into a giant numbered list of chores on the wall: *Step 1: Chop onions. Step 2: Mix spices. Step 3: Boil rice. Step 4: Simmer meat.* Every single bag of salt, sugar, oil, and spice sits unlocked on one big shared pantry table in the middle of the room. Any helper from any chore can walk over, scoop out ingredients, or dump leftover seasoning back into any bowl. For a cozy dinner of 5 family members, Style A is wonderfully simple and fast. But when 25 busy helpers cater a 500-guest banquet, chaos erupts: a dessert helper accidentally grabs the chili jar thinking it is paprika, or someone changes how the gravy bowl is stored and suddenly ten other chore steps on the wall break at once!

**Scene 3 -- Kitchen Style B: Self-Contained Specialist Chef Stations:**
Fed up with pantry accidents, the caterer redesigns the kitchen from the ground up using self-contained **specialist stations** -- a Biryani Station, a Dessert Station, and a Drinks Station. First, she draws clean reusable blueprints for each station type, and then she builds real working stations from those blueprints and connects them together into the full banquet. Inside the Biryani Station, the biryani ingredients stay **locked in private drawers** right next to the exact tools and chef actions meant for biryani. No outsider can reach over and poke the rice pot directly; if the serving team wants a plate, they politely place an order across the Biryani Station's front counter window, and the Biryani chef checks the rules before handing out a plate. Better yet, when the client requests a royal "Saffron Kacchi Station," the caterer does not start from scratch -- she **inherits** the entire standard Biryani Station blueprint and just adds two extra saffron steps! And when the banquet manager calls out one simple command -- *"Serve!"* -- every station responds in its own natural way: the Biryani Station ladles hot rice, the Drinks Station pours chilled lemonade, and the Dessert Station plates sweets. Adding a brand-new Ice Cream Station next month takes minutes without disturbing any other counter.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| The caterer's 7-step disciplined workflow before and during cooking | **Problem Solving Technique (Methodology):** Systematic process of analyzing requirements, decomposing problems, designing algorithms, coding, testing, and optimizing. |
| Splitting a 500-guest dinner into Starters, Mains, Drinks, Desserts | **Divide and Conquer (Modular Decomposition):** Breaking one complex problem into smaller, manageable sub-problems. |
| The unambiguous step-by-step cooking schedule | **Algorithm:** A finite, step-by-step logical procedure that transforms inputs into desired outputs. |
| Choosing the right pots, trays, and measuring jugs | **Data Structure Selection:** Organizing data (arrays, lists, trees, maps) so operations stay clean and fast. |
| Tasting normal and allergy-free dishes to fix errors | **Testing & Debugging:** Checking normal, boundary, and invalid cases to locate and eliminate bugs. |
| **Kitchen Style A** (starting from the big goal, breaking downward into chores) | **Structured / Procedural Programming (Top-Down Approach):** Organizes software around functions/procedures (verbs -- *how to do tasks*), e.g., C, Pascal. |
| Unlocked shared pantry table where any chore helper can touch any bowl | **Global / Open Data:** Data and functions are separated; global variables are exposed across functions with low data security. |
| **Kitchen Style B** (building reusable specialist stations first, then assembling) | **Object-Oriented Programming / OOP (Bottom-Up Approach):** Organizes software around classes and objects (nouns -- *real-world entities*), e.g., C++, Java, Python. |
| Reusable station blueprint vs. live working Biryani Station | **Class vs. Object:** A class defines the blueprint (attributes + methods); an object is a live instance in memory. |
| Locked spice drawers + polite requests across the front counter window | **Encapsulation & Data Hiding:** Bundling private data (`private`) with public methods (`public`) to guard internal state from accidental corruption. |
| Saffron Kacchi Station reusing the standard Biryani Station blueprint | **Inheritance:** Deriving a specialized child class from an existing parent class to reuse and extend code cleanly. |
| One *"Serve!"* command causing different stations to act in their own way | **Polymorphism:** A single interface or method call triggering different behaviors depending on the object's type. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Part 1: Problem Solving Technique in Computer Science

A **problem solving technique** in programming is a systematic, disciplined engineering methodology used to understand a computational problem, decompose it into solvable sub-problems, formulate a verified algorithm, choose suitable data structures, implement clean code, test all edge cases, and refine performance.

#### The 7-Step Programming Problem Solving Lifecycle

1. **Problem Definition & Requirement Analysis:** Precisely determine inputs, outputs, domain constraints, and boundary conditions before writing code.
2. **Decomposition (Divide and Conquer):** Split the overarching task into smaller, independent, cohesive modules or sub-problems.
3. **Algorithm Design:** Design a finite, unambiguous step-by-step procedure expressed via pseudocode or flowcharts, verifying correctness and termination.
4. **Data Structure Selection:** Pick representations (arrays, linked lists, stacks, hash tables, trees) aligned with the algorithm's access and update patterns.
5. **Coding (Implementation):** Translate the algorithm into readable, maintainable source code in an appropriate programming language.
6. **Testing & Debugging:** Execute normal, boundary, and error test cases to identify syntax, runtime, and logic defects and fix them systematically.
7. **Optimization & Documentation:** Analyze and improve time/space complexity and record clear documentation for future maintenance.

```text
+--------------------+    +--------------------+    +-------------------------+
| 1. Analyze Problem | -> | 2. Divide & Conquer| -> | 3. Algorithm & Data     |
+--------------------+    +--------------------+    |    Structure Design     |
                                                    +------------+------------+
                                                                 |
+--------------------+    +--------------------+    +------------v------------+
| 7. Optimize &      | <- | 6. Test & Debug    | <- | 5. Write Modular Code   |
|    Document        |    +--------------------+    +-------------------------+
+--------------------+
```

#### Structured Control Foundation (Bohm-Jacopini Theorem)
Structured programming replaced chaotic, unstructured `goto`-heavy ("spaghetti") code by proving mathematically (**Bohm-Jacopini Structured Program Theorem**) that **any** computable algorithm can be written using only **three clean control constructs**:
1. **Sequence:** Executing statements one after another in order.
2. **Selection (Branching):** Choosing a path via `if / else` or `switch`.
3. **Iteration (Looping):** Repeating a block via `for`, `while`, or `do-while`.

### Part 2: Structured Programming vs. Object-Oriented Programming (OOP)

| Comparison Criterion | Structured Programming (Procedural) | Object-Oriented Programming (OOP) |
|---|---|---|
| **Design Approach** | **Top-down** approach (decompose `main()` downward into smaller sub-functions). | **Bottom-up** approach (design reusable classes/objects first, then compose the full system). |
| **Primary Focus** | **Functions / Procedures** (actions/verbs -- *what steps to execute*). | **Data and Objects** (entities/nouns -- *what real-world things exist and how they behave*). |
| **Program Decomposition** | Divided into **functions, subroutines, and modules**. | Divided into **classes and objects** bundling state (fields) and behavior (methods). |
| **Data Security & Hiding** | Low: data floats openly between functions (often via global variables); no access specifiers. | High: **encapsulation** enforces strict access control (`private`, `protected`, `public`). |
| **Data & Function Binding** | Data and functions are stored and managed separately. | Data and the methods allowed to mutate it are tightly bound together inside a class. |
| **Code Reusability** | Limited to reusing standalone functions or utility libraries. | Extensive via **inheritance**, composition, interfaces, and **polymorphism**. |
| **Overloading & Polymorphism** | Function and operator overloading are generally not supported (e.g., standard C). | Supported via compile-time overloading and runtime dynamic dispatch (virtual methods). |
| **Real-World Modeling** | Awkward for modeling complex interacting real-world domains. | Natural 1-to-1 mapping to domain entities (`BankAccount`, `Student`, `Order`). |
| **Scalability & Maintenance** | Becomes fragile and harder to maintain as codebase grows very large. | Scales cleanly across large teams because internal class changes stay isolated. |
| **Representative Languages** | C, Pascal, Fortran, ALGOL, COBOL. | C++, Java, Python, C#, Kotlin, Ruby. |

#### Side-by-Side Conceptual Walkthrough: Protecting a Bank Balance

In **Structured Programming (C style)**, any function anywhere can corrupt the balance directly:
```c
double balance = 5000.0;       // Open global data!
void buggyReport(void) {
    balance = -9999.0;         // Nothing stops an unrelated function from corrupting it!
}
```
In **OOP (C++/Java style)**, the balance is locked behind `private` access and guarded by validation inside the object's own public method:
```cpp
class BankAccount {
private:
    double balance = 5000.0;   // Locked inside the object (Encapsulation)
public:
    bool withdraw(double amount) {
        if (amount <= 0 || amount > balance) return false; // Invariant enforced!
        balance -= amount;
        return true;
    }
};
```

### Why This Works & Why Not Other Approaches

- **Why Structured Programming beat Unstructured (`goto`) Programming:** Eliminating arbitrary `goto` jumps guarantees every block has a single entry and exit, making code readable, testable, and provably verifiable.
- **Why OOP beats Structured Programming on Large Systems:** When hundreds of developers collaborate on an enterprise system (banking, e-commerce, GUIs), hiding internal data behind strict interfaces prevents ripple-effect bugs across unrelated modules, while inheritance and polymorphism eliminate copy-pasted `if/else` chains.
- **Why Not Use OOP Everywhere (Where Structured Programming Still Wins):** OOP introduces object-allocation overhead, indirection (virtual tables), and conceptual boilerplate. For small scripts, OS kernels, hardware drivers, or ultra-tight embedded microcontrollers (like programming in C), Structured Programming stays leaner, faster, and easier to reason about directly at the hardware level.

## 4. Written Exam Blueprint & Common Traps

### How to Score Full Marks (5 Marks = 2 + 3)
1. **Part 1 (2 Marks):** Write a crisp 2-line formal definition of **problem solving technique**, followed by **6–7 numbered steps** plus the compact horizontal lifecycle diagram.
2. **Part 2 (3 Marks):** Present an **8-row neat comparison table** contrasting Structured Programming vs. OOP.
3. **Underline the 4 golden keywords examiners scan for:** *Top-down vs. Bottom-up*, *Function-centric vs. Object/Data-centric*, *Encapsulation (Data Hiding)*, and *Inheritance & Polymorphism*.

### High-Yield Exam Traps to Avoid
- **Trap #1 (Flipping Top-Down vs. Bottom-Up):** Structured Programming is **Top-Down**; OOP is **Bottom-Up**. Examiners love reversing this in MCQs and viva questions.
- **Trap #2 (Misclassifying C vs. C++):** Pure **C** is a **Structured (Procedural)** language (no classes/encapsulation); **C++** is a **multi-paradigm** language supporting both Structured Programming and OOP.
- **Trap #3 (Forgetting the 3 Structured Control Constructs):** Under the Bohm-Jacopini theorem, structured programs rely exclusively on **Sequence, Selection, and Iteration** -- never arbitrary `goto` jumps.
