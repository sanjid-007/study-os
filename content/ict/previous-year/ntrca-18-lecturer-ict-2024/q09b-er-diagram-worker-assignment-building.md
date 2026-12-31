---
id: ntrca18-lec-2024-q9b
title: ER Diagram From Relational Schema -- Worker, Assignment, and Building
track: ict
trackLabel: ICT & Computer
subject: dbms
subjectLabel: DBMS & SQL
topic: Entity-Relationship (ER) Modeling
itemType: written
category: previous-year
examSlug: ntrca-18-lecturer-ict-2024
examInstitute: 18th NTRCA
examPost: College Lecturer (ICT)
examYear: 2024
examDate: "2024-07-13"
questionOrder: 18
hasErrata: false
inMistakeVault: true
quickSummary: "1. The given relational schema has 2 strong entities -- Worker(Worker_ID, Worker_Name, Hour_Rate, Skill_Type) and Building(Building_ID, Address, Building_Type) -- connected by a Many-to-Many (M:N) relationship called Assignment (Assigned_To).\n2. Assignment(Worker_ID, Building_ID, Start_Date, Num_Days) is the junction/associative relation whose composite primary key combines both foreign keys (Worker_ID, Building_ID) and carries 2 descriptive relationship attributes (Start_Date, Num_Days).\n3. In Chen ER notation: Rectangles = Worker & Building; Diamond = Assigned_To (M : N) with ovals for Start_Date & Num_Days attached directly to the diamond; Underlined ovals = Primary Keys Worker_ID and Building_ID."
memoryHook: "Workers and Buildings are the two real nouns (Rectangles); one worker works on many buildings and one building hires many workers (M:N), so the Assignment contract forms the Diamond bridge in the middle carrying Start_Date and Num_Days!"
version: 1
tags:
  - er-diagram
  - chen-notation
  - many-to-many
  - relational-schema
  - dbms
  - ntrca
  - written
---

## Problem Statement

Draw a complete **Entity-Relationship (ER) Diagram** for the following relational database schema:

- **`Worker`** (`Worker_ID`, `Worker_Name`, `Hour_Rate`, `Skill_Type`)
- **`Assignment`** (`Worker_ID`, `Building_ID`, `Start_Date`, `Num_Days`)
- **`Building`** (`Building_ID`, `Address`, `Building_Type`)

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: Managing Electricians Across Construction Sites.**
Imagine you manage a construction company in Dhaka with dozens of skilled workers (electricians, plumbers, carpenters) and dozens of active building sites (hospitals, offices, apartments).
- Each **Worker** has a unique ID badge (`Worker_ID`), name, hourly pay rate, and skill type.
- Each **Building** has a unique site code (`Building_ID`), street address, and building type.

**Scene 2: Why You Need an Assignment Logbook Between Them.**
Look at how workers and buildings pair up in real life:
- Can **1 Worker** be assigned to **many different Buildings** over the year? **Yes!** (Electrician Rahim works at Building B1 in March and Building B2 in April.)
- Can **1 Building** employ **many different Workers** at the same time? **Yes!** (Building B1 needs an electrician, a plumber, and three masons!)
So the connection between **Worker** and **Building** is **Many-to-Many (`M:N`)**!

**Scene 3: Where Do `Start_Date` and `Num_Days` Live?**
Ask yourself a quick sanity test:
- Does `Start_Date` belong to Rahim alone? *No!* Rahim starts different buildings on different dates!
- Does `Start_Date` belong to Building B1 alone? *No!* Different workers arrive at Building B1 on different dates!
`Start_Date` and `Num_Days` ONLY make sense for a specific **Worker-on-Building Assignment** — so they hang right off the **Assignment relationship diamond** connecting `Worker` and `Building`!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact ER Modeling Term & What It Does |
|---|---|
| Two physical things: `Worker` and `Building` | **Strong Entity Sets (Rectangles):** Each has its own independent Primary Key (`Worker_ID` and `Building_ID`) |
| Unique ID badge & unique site code | **Key Attributes (Underlined Ovals):** `Worker_ID` (PK of `Worker`) and `Building_ID` (PK of `Building`) |
| Regular details (`Worker_Name`, `Hour_Rate`, `Address`) | **Simple Attributes (Plain Ovals):** Attached directly to their parent entity rectangle |
| The pairing *"Worker works on Building"* (`Assignment`) | **Many-to-Many (`M:N`) Relationship Set (Diamond):** Converted into the junction table `Assignment(Worker_ID, Building_ID, ...)` in relational schema |
| `Start_Date` and `Num_Days` belonging to the pairing itself | **Descriptive Relationship Attributes (Ovals attached to Diamond):** Facts describing the association rather than either entity alone |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Step 1: Reverse-Engineer the Relational Schema Into ER Components

| Relational Table | Primary Key (PK) | Foreign Keys (FK) | ER Role |
|---|---|---|---|
| **`Worker`** | `Worker_ID` | None | **Strong Entity** (`Worker_Name`, `Hour_Rate`, `Skill_Type`) |
| **`Building`** | `Building_ID` | None | **Strong Entity** (`Address`, `Building_Type`) |
| **`Assignment`** | Composite `(Worker_ID, Building_ID)` *(or `(Worker_ID, Building_ID, Start_Date)` if re-assigned later)* | `Worker_ID` $\to$ `Worker`; `Building_ID` $\to$ `Building` | **Many-to-Many (`M:N`) Relationship** with descriptive attributes `Start_Date` & `Num_Days` |

### Step 2: Complete Chen-Notation ER Diagram

```text
   (Worker_Name)   (Hour_Rate)               (Start_Date)   (Num_Days)             (Address)
         \              |                          \            /                      |
          \             |                           \          /                       |
       +---+------------+---+                 +------+--------+------+        +--------+--------+
       |       WORKER       |------- M -------<     ASSIGNMENT       >--- N --|    BUILDING     |
       +---+------------+---+                 +----------------------+        +---+--------+----+
          /             |                                                        /         |
         /              |                                                       /          |
   (_Worker_ID_)   (Skill_Type)                                         (_Building_ID_) (Building_Type)
       [PK]                                                                  [PK]
```

**Legend (Chen ER Symbols to Draw on Your Exam Sheet):**
- **Rectangles `[ ... ]`:** Strong Entities (`WORKER`, `BUILDING`)
- **Diamond `< ... >`:** Relationship (`ASSIGNMENT` / `Assigned_To`)
- **Ovals `( ... )`:** Attributes (`Worker_Name`, `Hour_Rate`, `Skill_Type`, `Address`, `Building_Type`, `Start_Date`, `Num_Days`)
- **Underlined Ovals `(_..._)`:** Primary Key attributes (`Worker_ID`, `Building_ID`)
- **Cardinality Labels (`M` and `N`):** Many-to-Many (`M:N`) — one worker can be assigned to many buildings, and one building can have many workers assigned.

### Step 3: Optional Crow's Foot (Associative Entity) Representation

If drawn in modern Crow's Foot / Relational ER notation (where `Assignment` is drawn as an **Associative Entity** rectangle between the two strong entities):

```text
  +--------------------+          +----------------------+          +--------------------+
  |      WORKER        |          |      ASSIGNMENT      |          |      BUILDING      |
  +--------------------+          +----------------------+          +--------------------+
  | PK Worker_ID       | 1 ----<  | PK,FK Worker_ID      |  >---- 1 | PK Building_ID     |
  |    Worker_Name     |          | PK,FK Building_ID    |          |    Address         |
  |    Hour_Rate       |          |       Start_Date     |          |    Building_Type   |
  |    Skill_Type      |          |       Num_Days       |          +--------------------+
  +--------------------+          +----------------------+
```

*(Both notations represent the exact same database! On university & NTRCA written exams, **Chen Notation** — 2 Rectangles + 1 `M:N` Diamond + Ovals — is the gold standard!)*

### Why This Works & Why Not

- **Why `Assignment` becomes a *Diamond* in Chen ER instead of a standalone Strong Entity:** Notice `Assignment` has **no independent key of its own** (like `Assignment_ID`) — its primary key is purely the combination of the two foreign keys `(Worker_ID, Building_ID)`. That is the textbook signature of an **`M:N` Relationship** mapped to a relational junction table!
- **Why you MUST NOT draw `Worker_ID` and `Building_ID` again as ovals on the `Assignment` diamond:** In an ER diagram, **foreign keys are NEVER drawn as explicit ovals on the relationship diamond!** The connecting lines between `WORKER`, `<ASSIGNMENT>`, and `BUILDING` *already represent* those links — foreign keys only appear later when converting the ER diagram into SQL tables!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Checklist (5 Marks)
1. **Identify Entities, Primary Keys & Cardinality first in 3 crisp lines:**
   - Strong Entity 1: `WORKER` (`Worker_ID` PK)
   - Strong Entity 2: `BUILDING` (`Building_ID` PK)
   - `M:N` Relationship: `ASSIGNMENT` (descriptive attributes: `Start_Date`, `Num_Days`)
2. **Draw the clean Chen ER diagram** with neat **Rectangles** (`WORKER`, `BUILDING`), **Diamond** (`ASSIGNMENT`), **Ovals** for all attributes, **underlines** under `Worker_ID` and `Building_ID`, and **`M` / `N`** labels on the relationship edges!

### High-Yield Exam Traps
1. **Attaching `Worker_ID` and `Building_ID` Ovals to the `Assignment` Diamond:** **Common exam error!** Foreign keys do NOT appear as ovals in Chen ER diagrams — ONLY `Start_Date` and `Num_Days` belong on the `ASSIGNMENT` diamond!
2. **Forgetting to Underline Primary Key Attributes:** In Chen notation, underlining **`Worker_ID`** and **`Building_ID`** is mandatory to identify keys.
3. **Writing `1:N` Instead of `M:N`:** Because the relational table `Assignment` has BOTH `Worker_ID` and `Building_ID` as a composite key (junction table), the relationship is unambiguously **Many-to-Many (`M:N`)**!
