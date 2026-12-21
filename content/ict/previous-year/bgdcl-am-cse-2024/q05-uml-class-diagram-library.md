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
quickSummary: "A UML Class Diagram models the static structure of a Library Management System using classes (3 compartments: Name, Attributes, Methods), visibility markers (+ public, - private), relationships (Association, Composition *--, Aggregation o--, Inheritance/Generalization <|--), and multiplicities (1, 0..*, 1..*).\nCore classes include LibraryManagementSystem, User (generalizing Student & Staff), Account (composed inside User), Book, Librarian, and LibraryDatabase."
memoryHook: "Every UML class box has 3 floors (Name / Attributes / Methods): remember the 3 arrow heads -- solid line = Association, hollow triangle = Inheritance (Student IS-A User), filled diamond = Composition (User OWNS Account)!"
version: 1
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

## Real-Life Story Analogy (Zero Prerequisites)

Before coding a single line of a library app, think of drawing an **architect's blueprint of the people, objects, and paperwork inside a university library**:
- The **Library Management System** portal sits at the front desk managing logins.
- **Users** walk in — specifically two specialized kinds of users, **Students** and **Staff** (*Inheritance: a Student IS-A User*).
- Every User owns a personal **Account** card tracking borrowed books and overdue fines (*Composition: if a User leaves the library permanently, their Account dies with them!*).
- The **Librarian** manages **Books** and maintains the master catalog inside the **Library Database** (*Association & Aggregation*).

A **UML Class Diagram** captures that exact static blueprint so every developer agrees on every class name, field, method, and cardinality before programming begins!

## Complete ASCII UML Class Diagram

```text
                   +-----------------------------------+
                   |     LibraryManagementSystem       |
                   +-----------------------------------+
                   | - userType : String               |
                   | - username : String               |
                   | - password : String               |
                   +-----------------------------------+
                   | + login() : Boolean               |
                   | + register() : void               |
                   | + logout() : void                 |
                   +-----------------------------------+
                      1             1             1
             +--------+             |             +------------------+
             | manages              | manages                        | authenticates
             | 1..*                 | 1..*                           | 1..*
             v                      v                                v
+-------------------------+   +------------------------+   +-------------------------+
|          User           |   |          Book          |   |        Librarian        |
+-------------------------+   +------------------------+   +-------------------------+
| - userId : int          | 1 | - isbn : String        |   | - librarianId : int     |
| - name : String         |---+ - title : String       |   | - name : String         |
| - email : String        |   | - author : String      | 1 | - password : String     |
+-------------------------+0..* - publication : String |---+ - searchString : String |
| + verify() : Boolean    |borrows + status : String   |   +-------------------------+
| + checkAccount() : void |   +------------------------+0..* + verifyLibrarian() : Bool|
| + getBookInfo() : void  |   | + showDueDate() : Date |manages + searchBook() : List |
+-------------------------+   | + reserveBook() : void |   +-------------------------+
      ^              *        | + renewInfo() : void   |                 | 1
      | (IS-A)       | (1)    | + feedback() : void    |                 | updates
  +---+---+          |        +------------------------+                 | 1
  |       |          | (Composition:                     1..*            v
  |       |          |  User owns Account)          +----o-----------------------------+
  |       |          v                              |         LibraryDatabase          |
+-------+ +--------+ +---------------------------+  +----------------------------------+
|Student| | Staff  | |          Account          |  | - listOfBooks : List<Book>       |
+-------+ +--------+ +---------------------------+  +----------------------------------+
|-class | |-dept   | | - noBorrowedBooks : int   |  | + addBook(b : Book) : void       |
|-roll  | |-desig  | | - noReservedBooks : int   |  | + deleteBook(isbn) : void        |
+-------+ +--------+ | - noReturnedBooks : int   |  | + updateBook(b : Book) : void    |
                     | - noLostBooks : int       |  | + displayBooks() : void          |
                     | - fineAmount : double     |  | + searchBook(key) : List<Book>   |
                     +---------------------------+  +----------------------------------+
                     | + calculateFine() : double|
                     +---------------------------+
```

## Key UML Relationship & Multiplicity Breakdown

| Relationship | UML Symbol | Example in Diagram | Meaning |
|---|---|---|---|
| **Generalization (Inheritance)** | Hollow triangle arrow (`<\|--`) | `Student --\|> User`, `Staff --\|> User` | **IS-A**: Both `Student` and `Staff` inherit common fields (`userId`, `name`) and methods from `User`, adding specialized fields (`class/roll`, `dept`). |
| **Composition** | Filled diamond (`*--`) | `User 1 *-- 1 Account` | **Strong HAS-A (lifecycle bound)**: Each User owns exactly 1 Account; deleting the User destroys their Account. |
| **Aggregation** | Hollow diamond (`o--`) | `LibraryDatabase 1 o-- 1..* Book` | **Weak HAS-A**: The database catalogs many `Book` records, while books exist independently as physical/logical entities. |
| **Association** | Solid line (`---`) | `User 1 --- 0..* Book`, `Librarian 1 --- 1 LibraryDatabase` | Structural link showing interaction and multiplicities (a User borrows `0..*` Books; a Librarian updates `1` LibraryDatabase). |

### UML Visibility Legend
- **`-` (Private):** Encapsulated attributes accessible only inside the class.
- **`+` (Public):** Operations/methods callable by external classes.
- **`#` (Protected):** Accessible inside the class and its subclasses (`Student`, `Staff`).

## Written Exam Angle & MCQ Traps

- **Full-Marks Blueprint:** Draw **at least 6–7 clean 3-compartment boxes** (`LibraryManagementSystem`, `User`, `Student`, `Staff`, `Account`, `Book`, `Librarian`, `LibraryDatabase`), put `-` / `+` visibility markers, show **multiplicities** (`1`, `0..*`, `1..*`) at both ends of lines, and visibly distinguish **Inheritance** (hollow triangle) from **Composition/Aggregation** (filled/hollow diamond).
- **Classic MCQ Trap (Aggregation vs. Composition):**
  - **Hollow Diamond (`o--`) = Aggregation** (*independent lifecycle* — e.g., `Department` and `Professor`: if the department closes, the professor still exists).
  - **Filled Diamond (`*--`) = Composition** (*dependent lifecycle* — e.g., `User` and `Account` or `House` and `Room`: destroying the whole destroys its parts!).
