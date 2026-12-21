---
id: bgdcl-2024-q5
title: UML Class Diagram for a Library Management System
track: ict
trackLabel: ICT & Computer
subject: software-engineering
subjectLabel: Software Engineering
topic: Object-Oriented Design & UML Class Diagrams
itemType: written
category: previous-year
examSlug: bgdcl-am-cse-2024
examInstitute: BGDCL
examPost: Assistant Manager (CSE)
examYear: 2024
examDate: "2024-03-15"
examAuthority: BUET
questionOrder: 5
hasErrata: false
inMistakeVault: false
quickSummary: "1. A UML Class Diagram captures the static object structure of a Library Management System using 3-compartment boxes (Name, Attributes, Methods) with visibility markers (- private, + public, # protected).\n2. Core classes: LibraryManagementSystem, User (parent of Student and Staff via Inheritance <|--), Account (owned by User via Composition *--), Book, Librarian, and LibraryDatabase (cataloging Books via Aggregation o--).\n3. Label multiplicities (1, 0..*, 1..*) at both ends of every relationship and clearly distinguish Composition (bound lifecycle) from Aggregation (independent lifecycle)."
memoryHook: "Blueprint the university reading hall before building it: every 3-floor box holds Name/Details/Services, hollow triangles mark specialized members (Student IS-A User), filled diamonds shred personal ledgers when a member leaves, and hollow diamonds let books outlive the catalog binder!"
version: 2
tags:
  - software-engineering
  - uml
  - class-diagram
  - oop
  - library-management-system
  - bgdcl
  - buet
  - written
---

## Problem Statement

Draw a **UML Class Diagram** for a **Library Management System**, clearly showing classes, attributes, methods, relationships, and multiplicities.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: Drawing the Reading Hall Blueprint.** Imagine a university hiring an architect to design how its brand-new library will operate before anyone buys shelves or prints membership cards. Instead of drawing bricks and doors, the architect draws a tidy map of **every role and physical thing** in the building -- the Front Desk Portal, Library Members, Librarians, Books, Personal Borrowing Ledgers, and the Master Catalog Binder. On each box of the blueprint, she writes three stacked sections: the title at the top, the private records kept safely inside in the middle, and the public actions others can request at the bottom.

**Scene 2: Shared Families of Members.** Watching visitors walk in, the architect notices that both Students and Faculty Staff carry a name, email, and badge number, and both check books out the same way. Yet Students also record their class and roll number, while Staff record their department and job title. Rather than rewriting the shared details twice, she draws one general **Member** box on top and points hollow-triangle arrows upward from **Student** and **Staff** to say: *"Both are specialized kinds of Member."*

**Scene 3: Bound Ownership vs. Loose Grouping.** Next, the architect thinks carefully about what happens when things disappear. Every Member gets one personal Borrowing Ledger tracking overdue fines; if a Member graduates and cancels their membership permanently, that personal ledger makes no sense on its own and is destroyed immediately (marked with a **solid dark diamond**). By contrast, the Master Catalog Binder lists thousands of Books; if the old binder is replaced, the real physical Books still exist happily on the shelves (marked with an **empty hollow diamond**).

**Scene 4: Exact Counts on Every Link.** Finally, to stop confusion before the doors open, the architect writes exact headcounts at both ends of every connecting line: one Member may borrow zero or many Books, one Librarian updates one Master Catalog, and one Front Desk oversees one or more Members, Librarians, and Books. With every box, arrow, and count crystal clear, the entire staff knows exactly how the library fits together!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Map of roles, objects, and their static connections | **UML Class Diagram** (static structural view in Object-Oriented Design) |
| Three stacked sections (Title / Private records / Public actions) | **3-Compartment Class Box**: Class Name, Attributes (`-` private), Methods (`+` public) |
| Student and Staff sharing general Member traits | **Generalization / Inheritance (`<\|--`, hollow triangle)** -- "IS-A" relationship |
| Personal ledger destroyed when Member leaves | **Composition (`*--`, filled diamond)** -- strong "HAS-A" with bound lifecycle |
| Books surviving even if Master Catalog binder changes | **Aggregation (`o--`, hollow diamond)** -- weak "HAS-A" with independent lifecycle |
| Structural links between Front Desk, Member, Librarian, Book | **Association (`---`, solid line)** with role labels (`borrows`, `manages`, `updates`) |
| Exact headcounts (`one`, `zero or many`, `one or more`) | **Multiplicity / Cardinality** (`1`, `0..*`, `1..*`) placed at both association ends |
| Private locked records vs. public counter services | **Access Visibility Specifiers**: `-` Private, `+` Public, `#` Protected |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Complete ASCII UML Class Diagram

```text
                   +-------------------------------------+
                   |      LibraryManagementSystem        |
                   +-------------------------------------+
                   | - userType : String                 |
                   | - username : String                 |
                   | - password : String                 |
                   +-------------------------------------+
                   | + login() : Boolean                 |
                   | + register() : void                 |
                   | + logout() : void                   |
                   +-------------------------------------+
                      1               1               1
             +--------+               |               +-------------------+
             | manages                | manages                           | authenticates
             | 1..*                   | 1..*                              | 1..*
             v                        v                                   v
+-------------------------+   +-------------------------+   +--------------------------+
|          User           |   |          Book           |   |        Librarian         |
+-------------------------+   +-------------------------+   +--------------------------+
| # userId : int          | 1 | - isbn : String         |   | - librarianId : int      |
| # name : String         |---+ - title : String        |   | - name : String          |
| - email : String        |   | - author : String       | 1 | - password : String      |
+-------------------------+0..* - publication : String  |---+ - searchString : String  |
| + verify() : Boolean    |borrows - status : String    |   +--------------------------+
| + checkAccount() : void |   +-------------------------+0..* + verifyLibrarian(): Bool|
| + getBookInfo() : void  |   | + showDueDate() : Date  |manages + searchBook() : List |
+-------------------------+   | + reserveBook() : void  |   +--------------------------+
      ^              *        | + renewInfo() : void    |                  | 1
      | <|-- (IS-A)  | (1)    | + feedback() : void     |                  | updates
  +---+---+          |        +-------------------------+                  | 1
  |       |          | (Composition:                      1..*             v
  |       |          |  User owns Account)           +----o------------------------------+
  |       |          v                               |         LibraryDatabase           |
+-------+ +--------+ +----------------------------+  +-----------------------------------+
|Student| | Staff  | |          Account           |  | - listOfBooks : List<Book>        |
+-------+ +--------+ +----------------------------+  +-----------------------------------+
|-class | |-dept   | | - noBorrowedBooks : int    |  | + addBook(b : Book) : void        |
|-roll  | |-desig  | | - noReservedBooks : int    |  | + deleteBook(isbn : String) : void|
+-------+ +--------+ | - noReturnedBooks : int    |  | + updateBook(b : Book) : void     |
                     | - noLostBooks : int        |  | + displayBooks() : void           |
                     | - fineAmount : double      |  | + searchBook(key : String) : List |
                     +----------------------------+  +-----------------------------------+
                     | + calculateFine() : double |
                     +----------------------------+
```

### UML Notation & Relationship Breakdown

| Relationship | UML Symbol | Example in Diagram | Formal Meaning & Lifecycle Rule |
|---|---|---|---|
| **Generalization (Inheritance)** | Solid line + hollow triangle (`<\|--`) | `Student --\|> User`, `Staff --\|> User` | **IS-A:** Subclasses inherit `#`/`+` attributes and methods from `User` and add specialized attributes (`class/roll`, `dept/desig`). |
| **Composition** | Solid line + **filled diamond** (`*--`) | `User 1 *-- 1 Account` | **Strong Whole-Part:** `Account` is created and destroyed strictly with its owning `User`; it cannot belong to two users or survive orphanhood. |
| **Aggregation** | Solid line + **hollow diamond** (`o--`) | `LibraryDatabase 1 o-- 1..* Book` | **Weak Whole-Part:** `LibraryDatabase` groups/catalogs `Book` instances, but deleting a database view does not destroy the `Book` entities themselves. |
| **Association** | Solid line (`---`) | `User 1 --- 0..* Book` (`borrows`), `Librarian 1 --- 1 LibraryDatabase` (`updates`) | Structural interaction link between peer classes annotated with role names and multiplicities. |

### Access Visibility Specifiers

| Symbol | Visibility | Access Scope |
|---|---|---|
| `-` | **Private** | Accessible only inside the declaring class (enforces encapsulation). |
| `+` | **Public** | Callable from any external class (defines the class interface). |
| `#` | **Protected** | Accessible inside the declaring class and its subclasses (e.g., `User` -> `Student`, `Staff`). |

### Concrete Lifecycle Walkthrough (Checking Consistency)

Trace two real library actions against our diagram to confirm no missing classes or links exist:
1. **Student borrows a Book:**
   - `LibraryManagementSystem.login()` authenticates the `Student` (a subclass of `User`).
   - `Librarian.searchBook()` queries `LibraryDatabase.searchBook(key)` to find the `Book` (`status = "Available"`).
   - The `Student` (`User`) links to the `Book` along the `1 --- 0..* borrows` association; `Book.status` updates to `"Borrowed"`, and the student's composed `Account` increments `noBorrowedBooks`.
2. **Overdue fine & membership closure:**
   - `Account.calculateFine()` computes `fineAmount` using `Book.showDueDate()`.
   - When the `Student` permanently leaves the university and their `User` record is deleted, the **Composition (`*--`)** guarantees their `Account` object is deleted alongside them, while all returned `Book` objects remain safely cataloged in `LibraryDatabase` (**Aggregation `o--`**).

### Why This Works & Why Not

- **Why `User` generalizes `Student` and `Staff` instead of merging them into one fat class:** Putting `roll`, `class`, `dept`, and `designation` into a single `User` class leaves half the fields `NULL` for every object and violates the **Single Responsibility Principle**. Inheritance factors out shared identity (`userId`, `name`, `email`) cleanly while keeping subclass-specific fields separate.
- **Why `Account` is separated from `User` via Composition:** Separating billing/borrowing counters (`noBorrowedBooks`, `noLostBooks`, `fineAmount`, `calculateFine()`) into `Account` prevents `User` from becoming a bloated "God Class" while Composition enforces the 1-to-1 lifecycle constraint.
- **Why `LibraryDatabase` uses Aggregation (not Composition) for `Book`:** In domain modeling, a `Book` has an independent real-world identity (ISBN, title, author) outside a single database list; using Composition would wrongly imply that deleting a catalog index destroys the physical/conceptual books.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Checklist
1. Draw **7–8 clean 3-compartment boxes** (`LibraryManagementSystem`, `User`, `Student`, `Staff`, `Account`, `Book`, `Librarian`, `LibraryDatabase`), each showing typed attributes and methods.
2. Prefix every attribute with `-` (or `#` for inherited fields) and every method with `+`, plus return types (`: Boolean`, `: double`, `: void`).
3. Put **multiplicities** (`1`, `0..*`, `1..*`) and verb role labels (`borrows`, `manages`, `updates`) on associations.
4. Explicitly distinguish **Inheritance** (hollow triangle pointing to parent `User`), **Composition** (filled diamond on `User` side), and **Aggregation** (hollow diamond on `LibraryDatabase` side).

### High-Yield Traps to Avoid
1. **Diamond on the Wrong End:** The diamond (filled or hollow) ALWAYS touches the **Whole (Owner)** class (`User *-- Account`, `LibraryDatabase o-- Book`), NEVER the Part class!
2. **Inheritance Arrow Direction Mistake:** The hollow triangle ALWAYS points from the **subclass (`Student`) UP to the superclass (`User`)** -- never downward from parent to child.
3. **Swapping Aggregation and Composition:** Remember **Filled = Fatal** (`*--` Composition: deleting the whole kills the part); **Hollow = Holds loosely** (`o--` Aggregation: parts live on independently).
