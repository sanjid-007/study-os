---
id: cb-ap-2023-q8
title: Five-Table SQL Joins Across Two Many-to-Many Junction Tables
track: ict
trackLabel: ICT & Computer
subject: dbms-sql
subjectLabel: DBMS & SQL
topic: SQL Joins & Many-to-Many Relationships
itemType: written
category: previous-year
difficulty: medium
examSlug: combined-bank-ap-2023
examInstitute: Combined Bank
examPost: Assistant Programmer
examYear: 2023
examDate: "2023-06-09"
examAuthority: BIBM
questionOrder: 8
version: 1
hasErrata: false
inMistakeVault: true
quickSummary: "1. Schema chain: S(sid, A) -- R(sid, tid, D) -- T(tid, B) -- Q(tid, uid, E) -- U(uid, C), where R and Q are many-to-many bridge tables sharing tid.\n2. Part (A) for (sid, uid) only needs the two bridge tables joined on tid: SELECT R.sid, Q.uid FROM R JOIN Q ON R.tid = Q.tid;\n3. Part (B) for (A, C) adds S and U to fetch attributes A and C (still skipping T!): SELECT S.A, U.C FROM S JOIN R ON S.sid = R.sid JOIN Q ON R.tid = Q.tid JOIN U ON Q.uid = U.uid;"
memoryHook: "To walk from S to U across bridge tables R and Q, R and Q already shake hands on tid—so Part (A) only joins R and Q, and Part (B) simply plugs S onto R's left and U onto Q's right!"
tags:
  - sql
  - joins
  - many-to-many
  - relational-database
  - dbms
  - combined-bank
  - bibm
  - written
---

## Problem Statement

Suppose we have a relational database with five tables (primary keys listed first):

- `S(sid, A)` — key: `sid`
- `T(tid, B)` — key: `tid`
- `U(uid, C)` — key: `uid`
- `R(sid, tid, D)` — key: `(sid, tid)` — implements a many-to-many relationship between entity tables `S` and `T`
- `Q(tid, uid, E)` — key: `(tid, uid)` — implements a many-to-many relationship between entity tables `T` and `U`

**(A)** Write an SQL query that returns all records of the form `(sid, uid)` where `sid` is the key of an `S`-record, `uid` is the key of a `U`-record, and these two records are related through the relations `R` and `Q`. Use `SELECT` and **not** `SELECT DISTINCT` in your query.

**(B)** Write an SQL query that returns records of the form `(A, C)` where the `A`-value is from an `S`-record, the `C`-value is from a `U`-record, and these two records are related through the relations `R` and `Q`. Use `SELECT` and **not** `SELECT DISTINCT` in your query.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Students, Courses, and Textbooks:** Imagine a university keeps five separate ledgers:
- **Student Ledger (`S`)**: Student ID (`sid`) and Student Name (`A`).
- **Course Ledger (`T`)**: Course ID (`tid`) and Course Title (`B`).
- **Textbook Ledger (`U`)**: Book ID (`uid`) and Book Title (`C`).
- **Enrollment Sheet (`R`)**: Lists which Student ID (`sid`) is taking which Course ID (`tid`).
- **Syllabus Sheet (`Q`)**: Lists which Course ID (`tid`) uses which Book ID (`uid`).

**Scene 2 -- Question (A): Just Matching IDs!** Suppose the registrar asks: *"Give me every pair of `(Student ID, Book ID)` where the student takes a course that uses that book."* Look closely! Do we need to open the Student Ledger, Course Ledger, or Textbook Ledger? **NO!** The Enrollment Sheet (`R`) already has `Student ID` and `Course ID`, and the Syllabus Sheet (`Q`) already has `Course ID` and `Book ID`! You simply match rows where the `Course ID` is the same across `R` and `Q`, and read off `(R.Student ID, Q.Book ID)`!

**Scene 3 -- Question (B): Now We Want Actual Names!** Next, the registrar asks: *"Now give me `(Student Name, Book Title)` instead of IDs."* Now `R` and `Q` don't contain names—only IDs! So we pull out the Student Ledger (`S`) to translate `sid` into `Student Name`, and the Textbook Ledger (`U`) to translate `uid` into `Book Title`. Notice we **still** never need to open the Course Ledger (`T`) because nobody asked for the Course Title (`B`)!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Ledgers `S`, `T`, `U` holding main entities | **Entity Tables** with primary keys `sid`, `tid`, `uid`. |
| Enrollment Sheet `R` and Syllabus Sheet `Q` | **Junction / Bridge (Associative) Tables** decomposing many-to-many (`M:N`) relationships. |
| Matching `Course ID` across `R` and `Q` | **Inner Equi-Join** `FROM R JOIN Q ON R.tid = Q.tid`. |
| Skipping `T` when `B` is not requested | **Redundant Join Elimination** (valid under Foreign Key **Referential Integrity**). |
| Keeping duplicate `(sid, uid)` if a student uses the same book in two courses | **SQL Bag (Multiset) Semantics** — `SELECT` without `DISTINCT` preserves every valid join path. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Schema Relationship Chain

```text
+------------+     +---------------+     +------------+     +---------------+     +------------+
| S (Entity) |     |  R (Bridge)   |     | T (Entity) |     |  Q (Bridge)   |     | U (Entity) |
| PK: sid    |<----| FK: sid       |     | PK: tid    |<----| FK: tid       |     | PK: uid    |
|     A      |     | FK: tid       |---->|     B      |     | FK: uid       |---->|     C      |
+------------+     |     D         |     +------------+     |     E         |     +------------+
                   +---------------+                        +---------------+
```

### Answer to Part (A): Return `(sid, uid)`

Because `R` already contains `sid` and `tid` (valid foreign keys into `S` and `T`) and `Q` already contains `tid` and `uid` (valid foreign keys into `T` and `U`), joining `R` and `Q` directly on `tid` is both **minimal and exact**:

```sql
SELECT R.sid, Q.uid
FROM R
JOIN Q ON R.tid = Q.tid;
```

### Answer to Part (B): Return `(A, C)`

To retrieve attribute `A` from `S` and attribute `C` from `U`, chain `S -> R -> Q -> U` (we still do not need to scan `T`):

```sql
SELECT S.A, U.C
FROM S
JOIN R ON S.sid = R.sid
JOIN Q ON R.tid = Q.tid
JOIN U ON Q.uid = U.uid;
```

### Concrete Dry-Run Walkthrough

Suppose the tables hold:
- `S`: `(s1, 'Rahim')`, `(s2, 'Karim')`
- `T`: `(t1, 'DBMS')`, `(t2, 'OS')`
- `U`: `(u1, 'SQL Guide')`, `(u2, 'Kernel Book')`
- `R`: `(s1, t1, 'Fall')`, `(s1, t2, 'Fall')`, `(s2, t2, 'Spring')`
- `Q`: `(t1, u1, 'Req')`, `(t2, u1, 'Ref')`, `(t2, u2, 'Req')`

**Matching `R.tid = Q.tid`:**
1. `R(s1, t1)` joins `Q(t1, u1)` -> `(s1, u1)` -> `('Rahim', 'SQL Guide')`
2. `R(s1, t2)` joins `Q(t2, u1)` -> `(s1, u1)` -> `('Rahim', 'SQL Guide')` *(second path via `t2`!)*
3. `R(s1, t2)` joins `Q(t2, u2)` -> `(s1, u2)` -> `('Rahim', 'Kernel Book')`
4. `R(s2, t2)` joins `Q(t2, u1)` -> `(s2, u1)` -> `('Karim', 'SQL Guide')`
5. `R(s2, t2)` joins `Q(t2, u2)` -> `(s2, u2)` -> `('Karim', 'Kernel Book')`

Notice how `('Rahim', 'SQL Guide')` appears **twice** because `s1` reaches `u1` through *both* `t1` and `t2`. Using plain `SELECT` (without `DISTINCT`) preserves both join paths exactly as requested!

### Why This Works & Why Not

- **Why joining `T` is unnecessary in both queries:** Under referential integrity, every `tid` in `R` and `Q` already references an existing unique primary key `T.tid`. Joining `T` on `R.tid = T.tid AND T.tid = Q.tid` matches the exact same rows as `R.tid = Q.tid`—only slower because the database has to perform an extra table lookup on `T`!
- **Why the question explicitly forbids `SELECT DISTINCT`:** Two reasons: (1) It tests pure join semantics (counting every `(R, Q)` relationship path without deduplicating), and (2) `SELECT DISTINCT` forces an expensive sort/hash-deduplication pass—and in Part (B) would even collapse two *different* entities `s1` and `s2` that happened to share the same `A` name!
- **Why `R.sid` and `Q.uid` don't need `S` or `U` in Part (A):** As long as foreign keys enforce referential integrity, every `R.sid` exists in `S` and every `Q.uid` exists in `U`. (Only if foreign keys were disabled and orphan keys existed would you need to add `JOIN S` and `JOIN U`.)

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Briefly sketch the 5-table chain `S - R - T - Q - U` showing the join keys (`sid`, `tid`, `uid`).
2. Write the clean 2-table `JOIN` for Part (A): `SELECT R.sid, Q.uid FROM R JOIN Q ON R.tid = Q.tid;`.
3. Write the clean 4-table `JOIN` for Part (B): `SELECT S.A, U.C FROM S JOIN R ON S.sid = R.sid JOIN Q ON R.tid = Q.tid JOIN U ON Q.uid = U.uid;`.
4. Add a 1-line note explaining why table `T` can be skipped safely (referential integrity on `tid`).

### High-Yield Exam Traps
1. **Using `SELECT DISTINCT` Anyway:** Always obey explicit prompt constraints! Adding `DISTINCT` violates the prompt and loses marks.
2. **Joining on Wrong Columns (e.g., `R.sid = Q.uid`):** Check the schema carefully—`R` and `Q` share ONLY **`tid`**, never `sid` or `uid`!
3. **Unnecessary Cartesian Product:** Writing `FROM S, R, Q, U` without matching `WHERE` / `ON` predicates multiplies every row by every row and explodes the output. Always use explicit `JOIN ... ON`!
