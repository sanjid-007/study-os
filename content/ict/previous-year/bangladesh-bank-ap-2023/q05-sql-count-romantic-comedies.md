---
id: bb-ap-2023-q5
title: SQL Query to Count Romantic Comedy Movies From a Normalized Movie Database
track: ict
trackLabel: ICT & Computer
subject: dbms
subjectLabel: Database Management Systems
topic: SQL Joins & Aggregation
itemType: written
category: previous-year
examSlug: bangladesh-bank-ap-2023
examInstitute: Bangladesh Bank
examPost: Assistant Programmer
examYear: 2023
examDate: "2023-02-03"
examAuthority: BIBM
questionOrder: 5
hasErrata: false
inMistakeVault: true
quickSummary: "1. Join Movies, HasGenre, and Genres on mid and gid, filter for genre = 'romantic comedy', and use COUNT(DISTINCT m.mid) to count matching movies cleanly.\n2. If the database stores 'Romance' and 'Comedy' as two separate genre rows instead of one combined label, group HasGenre by mid and use HAVING COUNT(DISTINCT g.genre) = 2.\n3. Watch table spelling carefully (Genres, HasGenre) and prefer explicit INNER JOIN over old comma joins."
memoryHook: "In the Cinema Archive Room, the Movie Shelf and Genre Shelf never touch directly—you cross the HasGenre Bridge Card to link each movie ID to its genre label, then count unique movie IDs!"
version: 1
tags:
  - sql
  - joins
  - count
  - group-by
  - dbms
  - bangladesh-bank
  - bibm
  - written
---

## Problem Statement

Suppose that we have a relational database with the following tables (underlined attributes represent primary keys):

- `Movies` (<u>`mid`</u>, `title`, `year`)
- `People` (<u>`pid`</u>, `name`)
- `Genres` (<u>`gid`</u>, `genre`)
- `HasRole` (<u>`pid`</u>, <u>`mid`</u>, <u>`role`</u>)
- `HasGenre` (<u>`gid`</u>, <u>`mid`</u>)

Write an SQL query to return the **number of movies that are romantic comedies**.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Three Separate Filing Cabinets in a Film Archive:** Imagine a classic cinema library that organizes its records across separate filing cabinets instead of cramming everything onto one giant sheet:
- **Cabinet 1 (Movies):** Lists each movie's ID number, title, and release year (e.g., Movie `#101: When Harry Met Sally, 1989`).
- **Cabinet 2 (Genres):** Lists each genre's ID number and label (e.g., Genre `#7: romantic comedy`, or separate labels `#3: Romance` and `#4: Comedy`).
- **Cabinet 3 (HasGenre Bridge Cards):** Because one movie can belong to multiple genres and one genre covers many movies, this cabinet holds simple link cards pairing one Movie ID with one Genre ID (e.g., `Movie #101 <-> Genre #7`).

**Scene 2 -- Counting the Romantic Comedies:** The librarian asks: *"How many movies in our archive are romantic comedies?"*
- **Case A (Single Combined Label):** If Cabinet 2 has a single card `#7: romantic comedy`, you simply look up `#7`, walk to the Bridge Cards cabinet, collect every card pointing to `#7`, match it to Cabinet 1, and count how many distinct movies matched!
- **Case B (Two Separate Labels):** What if Cabinet 2 only stores `"Romance"` (`#3`) and `"Comedy"` (`#4`) separately? Then a romantic comedy is any movie that has **two** bridge cards—one pointing to `#3` AND another pointing to `#4`! You sort the bridge cards by movie, keep only cards matching `#3` or `#4`, and count every movie pile that has **both** distinct genres (`count = 2`).

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Movies cabinet with unique movie ID | **Entity Table `Movies`** with Primary Key `mid`. |
| Genres cabinet with unique genre ID | **Entity Table `Genres`** with Primary Key `gid`. |
| Bridge Cards cabinet pairing movie IDs & genre IDs | **Junction / Associative Table `HasGenre`** implementing a Many-to-Many (`M:N`) relationship with composite PK `(gid, mid)`. |
| Connecting Bridge Cards to Genres and Movies | **`INNER JOIN`** on `HasGenre.gid = Genres.gid` and `HasGenre.mid = Movies.mid`. |
| Counting unique matched movies | **`COUNT(DISTINCT m.mid)`** aggregate function. |
| Checking that a movie has BOTH `Romance` and `Comedy` | **Relational Division / `GROUP BY ... HAVING COUNT(DISTINCT ...) = 2`**. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Solution 1: Single Combined Genre Name (`'romantic comedy'`)

When `'romantic comedy'` is stored as a single row in `Genres.genre`:

```sql
SELECT COUNT(DISTINCT m.mid) AS romantic_comedy_count
FROM Movies AS m
INNER JOIN HasGenre AS hg ON m.mid = hg.mid
INNER JOIN Genres AS g ON hg.gid = g.gid
WHERE LOWER(g.genre) = 'romantic comedy';
```

*(Note: Because `HasGenre.mid` references `Movies.mid` as a foreign key, joining only `HasGenre` and `Genres` gives the same count when referential integrity holds; including `Movies` guarantees every counted ID exists in `Movies`.)*

### Solution 2: Separate `'Romance'` and `'Comedy'` Genre Rows (Bonus Relational-Intersection Pattern)

In real-world movie schemas (like IMDb), a romantic comedy is often tagged with two separate rows in `HasGenre`: `'Romance'` AND `'Comedy'`. Counting movies that have **both** genres requires grouping per movie:

```sql
SELECT COUNT(*) AS romantic_comedy_count
FROM (
    SELECT hg.mid
    FROM HasGenre AS hg
    INNER JOIN Genres AS g ON hg.gid = g.gid
    WHERE LOWER(g.genre) IN ('romance', 'comedy')
    GROUP BY hg.mid
    HAVING COUNT(DISTINCT LOWER(g.genre)) = 2
) AS romcom_movies;
```

### Concrete Sample Table Walkthrough

Suppose we have:

**`Movies`:** `(1, 'Notting Hill', 1999)`, `(2, 'Inception', 2010)`, `(3, 'Pretty Woman', 1990)`  
**`Genres` (Case A):** `(10, 'romantic comedy')`, `(20, 'sci-fi')`  
**`HasGenre` (Case A):** `(10, 1)`, `(20, 2)`, `(10, 3)`

- Join `Movies -> HasGenre -> Genres`:
  - `(1, 'Notting Hill', 10, 'romantic comedy')` -> matches `WHERE`!
  - `(2, 'Inception', 20, 'sci-fi')` -> filtered out.
  - `(3, 'Pretty Woman', 10, 'romantic comedy')` -> matches `WHERE`!
- `COUNT(DISTINCT m.mid)` returns **`2`**.

### Why This Works & Why Not

- **Why `WHERE g.genre = 'Romance' AND g.genre = 'Comedy'` FAILS for Case B:** A single joined row can hold only *one* value of `g.genre` at a time, so `g.genre = 'Romance' AND g.genre = 'Comedy'` is always FALSE and returns `0`! You must either use `GROUP BY ... HAVING COUNT(DISTINCT ...) = 2`, `INTERSECT`, or two `EXISTS` subqueries.
- **Why single quotes `'romantic comedy'` matter in standard SQL:** ANSI SQL uses **single quotes `'...'`** for string literals; double quotes `"..."` denote column/table identifiers in PostgreSQL and Oracle and will cause an error if used for strings.
- **Why `INNER JOIN ... ON` beats old comma-separated joins:** Explicit `JOIN ... ON` separates join predicates from filter predicates (`WHERE`), preventing accidental Cartesian products and keeping queries readable.
- **Why we ignore `People` and `HasRole`:** The question asks only about movie genres, not actors or directors; joining `HasRole` would multiply each movie row by every cast member and inflate `COUNT(*)`!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Write Solution 1 cleanly using explicit `INNER JOIN` between `Movies`, `HasGenre`, and `Genres` with `COUNT(DISTINCT m.mid)` and single quotes `'romantic comedy'`.
2. Add a crisp 3-line note with Solution 2 (`GROUP BY hg.mid HAVING COUNT(DISTINCT g.genre) = 2`) in case the schema stores `'Romance'` and `'Comedy'` as separate genres—graders love seeing awareness of both interpretations!
3. Double-check every table and column name against the exact schema (`Movies`, `Genres`, `HasGenre`, `mid`, `gid`, `genre`).

### High-Yield Exam Traps
1. **Joining `HasRole` Unnecessarily:** Joining `HasRole` duplicates each movie once per actor/crew member, ruining `COUNT(*)`!
2. **Table-Name Typos (`Geners` vs. `Genres`) & Quotes:** Always spell `Genres` and `HasGenre` exactly as given, and use `'single quotes'` for SQL text literals.
3. **Writing `AND` on a Single Column:** Never write `WHERE genre = 'Romance' AND genre = 'Comedy'`—a single row cannot equal two different strings simultaneously.
