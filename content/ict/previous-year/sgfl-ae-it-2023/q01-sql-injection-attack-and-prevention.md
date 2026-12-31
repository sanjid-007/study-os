---
id: sgfl-2023-q1
title: SQL Injection Attack — How It Is Launched and Prevented
track: ict
trackLabel: ICT & Computer
subject: cybersecurity
subjectLabel: Cybersecurity
topic: Web Security (SQL Injection)
category: previous-year
itemType: written
difficulty: easy
examSlug: sgfl-ae-it-2023
examInstitute: SGFL
examPost: Assistant Engineer (IT)
examYear: 2023
examAuthority: BUET
questionOrder: 1
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: |-
  SQL Injection (SQLi) happens when an app pastes untrusted user input directly into a raw SQL query string, allowing an attacker to inject SQL commands (like ' OR '1'='1' --) to bypass login, steal data, or drop tables.
  Primary defense: Parameterized Queries (Prepared Statements), which strictly separate SQL code from user data so input is never executed as SQL.
memoryHook: "Pasting a visitor's text straight into an official command lets them write their own orders — Prepared Statements lock user text inside a safe data-only box!"
tags:
  - sql-injection
  - cybersecurity
  - web-security
  - prepared-statements
---

## Problem Statement

What is a SQL Injection (SQLi) attack? Explain how it is launched with an example, and how to prevent it.

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine a bank clerk who reads every customer's handwritten form out loud directly to an obedient vault robot that follows **every spoken order literally**.

Normally, Rahim writes his name `"Rahim"` in the blank box, and the clerk reads: *"Open the drawer belonging to Rahim."*

Now a clever thief walks up and writes inside the Name box: **`"anything" OR every drawer in the building, AND ignore the password check!`** Because the clerk blindly glues the thief's words straight into the command sentence, the obedient robot hears a brand-new order and swings **every single vault drawer** wide open!

How do you stop this forever? Put the visitor's text inside a **sealed glass envelope** and tell the robot: *"Treat everything inside this envelope strictly as a literal name — NEVER obey it as an instruction!"*

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
| --- | --- |
| Blindly gluing user text into the command sentence | **Unsafe String Concatenation** (`"... WHERE user='" + input + "'"`) |
| Thief writing extra commands inside the Name box | **SQL Injection Payload** (e.g., `' OR '1'='1' --`) |
| Sealed glass envelope separating data from commands | **Parameterized Query / Prepared Statement** (`?` or `$1`) |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### How SQL Injection Is Launched (Classic Login Bypass)
Suppose a vulnerable backend builds a query by string concatenation:
```sql
SELECT * FROM Users WHERE username = '$user' AND password = '$pass';
```
An attacker submits `username = admin' --` (or `' OR '1'='1' --`) and any random password. The database executes:
```sql
SELECT * FROM Users WHERE username = 'admin' --' AND password = 'xyz';
```
- The single quote `'` closes the string early.
- `--` turns the entire `AND password = ...` check into a **comment**, logging the attacker in as `admin` without knowing the password!
- Even worse, **UNION-based SQLi** dumps entire tables (`' UNION SELECT username, password FROM Users --`), and stacked queries can run `DROP TABLE`.

### How to Prevent SQL Injection
1. **Parameterized Queries / Prepared Statements (Gold Standard):**
   ```sql
   SELECT * FROM Users WHERE username = ? AND password_hash = ?;
   ```
   The DB compiles the SQL structure first and binds user values strictly as **data literals**.
2. **ORM Query Builders** (Prisma, Hibernate, SQLAlchemy) using bound parameters.
3. **Strict Input Validation** (allowlists, integer type-casting) + **Least-Privilege DB Accounts** (app DB user shouldn't have `DROP` or superuser rights) + **WAF** as defense-in-depth.

### Why This Works & Why Not
- **Why manually stripping quotes (`replace("'", "")`) is weak:** Attackers bypass fragile blacklists with numeric injections (no quotes needed!), hex encoding, or SQL comments (`/**/`). Prepared Statements solve SQLi structurally at the database parser level.

## 4. Written Exam Blueprint & Common Traps

1. **Define SQLi + show the 2-line before/after vulnerable vs. injected query (`' OR '1'='1' --`).**
2. **Highlight Prepared Statements (Parameterized Queries)** as the #1 fix plus Least Privilege & Input Validation.
3. **Common Trap:** Relying only on client-side JavaScript validation — attackers send raw HTTP requests directly to the server with `curl` or Burp Suite, bypassing browser JavaScript completely!
