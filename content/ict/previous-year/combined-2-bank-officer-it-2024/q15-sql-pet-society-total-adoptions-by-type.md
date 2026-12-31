---
id: c2b-oit-2024-q15
title: SQL Query for Pet Society Total Adoptions on June 30, 2024 by Animal Type
track: ict
trackLabel: ICT & Computer
subject: dbms
subjectLabel: DBMS & SQL
topic: SQL Joins, Filtering (WHERE) & Aggregation (GROUP BY)
itemType: written
category: previous-year
examSlug: combined-2-bank-officer-it-2024
examInstitute: Combined 2 Bank (Sonali & Janata)
examPost: Officer (IT)
examYear: 2024
examDate: "2024-10-04"
examAuthority: BIBM
questionOrder: 15
hasErrata: false
inMistakeVault: false
quickSummary: "1. Join Animals (A) with Adoption (AD) on A.ID = AD.AnimalID; the Adopter table is not needed because the query only asks for Animal Type and adoption counts.\n2. Filter adoption rows to the exact date with WHERE AD.AdoptDate = '2024-06-30', then group by A.Type and count rows with COUNT(*).\n3. Final SQL: SELECT A.Type AS AnimalType, COUNT(*) AS TotalAdoptions FROM Animals A INNER JOIN Adoption AD ON A.ID = AD.AnimalID WHERE AD.AdoptDate = '2024-06-30' GROUP BY A.Type;"
memoryHook: "Two clinic clipboards -- Animal Profiles and Adoption Log: staple them together by Animal ID, pull only June 30, 2024 sheets, sort into Dog/Cat/Bird piles, and count each pile!"
version: 1
tags:
  - dbms
  - sql
  - inner-join
  - group-by
  - count
  - combined-2-bank
  - bibm
  - written
---

## Problem Statement

Consider that you are given a database of a **"Pet Society"** with the following relations:
- `Animals(ID: integer, Name: string, PrevOwner: string, DateAdmitted: date, Type: string)`
- `Adopter(PSIN: integer, Name: string, Address: string, OtherAnimals: integer)`
- `Adoption(AnimalID: integer, PSIN: integer, AdoptDate: date, chipNo: integer)`

Write a **SQL query** that lists the **total number of adoptions on June 30, 2024 for each animal type**.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: Three Clipboards at the Pet Shelter.** Imagine a friendly animal shelter keeping three paper registers on the front desk:
1. **Animals Register:** Lists every pet's unique `ID`, name, and **animal type** (like `Dog`, `Cat`, `Rabbit`).
2. **Adopter Register:** Lists the human adopters' names and home addresses.
3. **Adoption Log:** Lists every adoption receipt with the `AnimalID`, adopter number, and **adoption date**.

**Scene 2: Picking Only the Clipboards You Actually Need.** The shelter director walks in and asks: *"How many adoptions happened on **June 30, 2024** for each **animal type**?"* Notice she did NOT ask for any human adopter's name or address! So you leave the **Adopter Register** closed in the drawer -- you only need the **Adoption Log** (to get the date) and the **Animals Register** (to look up each pet's type).

**Scene 3: Staple, Filter, Pile, and Count.** You follow four quick desk steps:
1. **Match & Staple:** Pair every receipt in the Adoption Log with its matching pet sheet in the Animals Register using the pet's ID (`ID = AnimalID`).
2. **Filter the Date:** Keep ONLY the stapled pairs dated **`2024-06-30`** and set all other dates aside.
3. **Sort Into Piles:** Separate the June 30 sheets into neat piles by animal type (`Dog` pile, `Cat` pile, `Bird` pile).
4. **Count Each Pile:** Count how many sheets sit in each pile and write down the summary table!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact SQL Clause & Keyword |
|---|---|
| Stapling Adoption Log rows to Animals rows by pet ID | `FROM Animals A INNER JOIN Adoption AD ON A.ID = AD.AnimalID` |
| Leaving the Adopter Register closed in the drawer | **Ignoring unneeded distractor table (`Adopter`)** |
| Keeping only June 30, 2024 adoption sheets | `WHERE AD.AdoptDate = '2024-06-30'` (ISO `YYYY-MM-DD` date literal) |
| Sorting matched sheets into Dog / Cat / Bird piles | `GROUP BY A.Type` |
| Counting the sheets in each pile | `SELECT A.Type AS AnimalType, COUNT(*) AS TotalAdoptions` |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Exact SQL Solution

```sql
SELECT
    A.Type AS AnimalType,
    COUNT(*) AS TotalAdoptions
FROM Animals AS A
INNER JOIN Adoption AS AD
    ON A.ID = AD.AnimalID
WHERE AD.AdoptDate = '2024-06-30'
GROUP BY A.Type;
```

### Concrete Sample Data & Step-by-Step Dry-Run Trace

**Input Table `Animals`:**

| ID | Name | Type |
|---|---|---|
| `101` | Bruno | `Dog` |
| `102` | Milo | `Cat` |
| `103` | Bella | `Dog` |
| `104` | Kiwi | `Bird` |

**Input Table `Adoption`:**

| AnimalID | PSIN | AdoptDate | chipNo |
|---|---|---|---|
| `101` | `501` | `2024-06-30` | `9001` |
| `102` | `502` | `2024-06-30` | `9002` |
| `103` | `503` | `2024-06-30` | `9003` |
| `104` | `504` | `2024-07-01` | `9004` |

**Logical SQL Execution Order:**
1. **`FROM` + `INNER JOIN`:** Links `101 -> Dog`, `102 -> Cat`, `103 -> Dog`, `104 -> Bird`.
2. **`WHERE AD.AdoptDate = '2024-06-30'`:** Drops row `104` (`2024-07-01`), keeping rows `101 (Dog)`, `102 (Cat)`, `103 (Dog)`.
3. **`GROUP BY A.Type`:** Forms two groups: `Dog -> {101, 103}` and `Cat -> {102}`.
4. **`SELECT A.Type, COUNT(*)`:** Produces the exact result set:

| AnimalType | TotalAdoptions |
|---|---|
| `Dog` | `2` |
| `Cat` | `1` |

### Why This Works & Why Not

- **Why `WHERE` is used instead of `HAVING` for the date filter:** `AD.AdoptDate = '2024-06-30'` filters **individual adoption rows** *before* grouping. Filtering early with `WHERE` lets the database use an index on `AdoptDate` and shrinks the dataset before `GROUP BY` runs. (`HAVING` is reserved for filtering *aggregated* group results like `HAVING COUNT(*) > 5`.)
- **Why `Adopter` is NOT joined:** None of the requested columns or filter conditions come from `Adopter`. Adding an unnecessary join wastes CPU/I/O without changing the answer (assuming referential integrity on `PSIN`).
- **What if the director also wants animal types with `0` adoptions shown?** Use a `LEFT JOIN` with the date condition inside the **`ON`** clause (NOT `WHERE`!) and count `AD.AnimalID`:
  ```sql
  SELECT A.Type AS AnimalType, COUNT(AD.AnimalID) AS TotalAdoptions
  FROM Animals AS A
  LEFT JOIN Adoption AS AD
      ON A.ID = AD.AnimalID AND AD.AdoptDate = '2024-06-30'
  GROUP BY A.Type;
  ```
  Putting `AD.AdoptDate = '2024-06-30'` inside `WHERE` on a `LEFT JOIN` would silently filter out `NULL` matches and turn the `LEFT JOIN` back into an `INNER JOIN`!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Checklist
1. Identify the **exact join keys** directly from the schema: `Animals.ID = Adoption.AnimalID`.
2. Write clean, formatted SQL with aliases (`Animals A`, `Adoption AD`), ISO date format `'2024-06-30'`, `WHERE`, `GROUP BY A.Type`, and `COUNT(*)`.
3. Never include unnecessary joins (`Adopter` is a distractor).

### High-Yield Traps to Avoid
1. **Joining on Wrong Column Names (`A.AnimalID` instead of `A.ID`):** Read the schema carefully! In `Animals` the primary key is **`ID`**, while in `Adoption` the foreign key is **`AnimalID`**.
2. **Forgetting Quotes Around the Date Literal:** Always write `'2024-06-30'` in single quotes -- unquoted `2024-06-30` is evaluated as integer subtraction (`2024 - 6 - 30 = 1988`)!
3. **Selecting a Non-Aggregated Column Not in `GROUP BY`:** Only `A.Type` and aggregate functions like `COUNT(*)` may appear in the `SELECT` list when grouping by `A.Type`.
