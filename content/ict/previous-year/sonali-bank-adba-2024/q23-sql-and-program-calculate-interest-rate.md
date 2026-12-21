---
id: sb-adba-2024-q23
title: SQL & High-Level Program to Calculate Interest Rate from a Bank Account Table
track: ict
trackLabel: ICT & Computer
subject: dbms
subjectLabel: DBMS & SQL
topic: SQL Queries, Stored Logic & Host-Language Database Integration
itemType: written
category: previous-year
examSlug: sonali-bank-adba-2024
examInstitute: Sonali Bank PLC
examPost: Assistant Database Administrator
examYear: 2024
examDate: "2024-02-23"
questionOrder: 23
hasErrata: false
inMistakeVault: false
quickSummary: "1. In a banking database, interest rates are determined either directly inside SQL using CASE expressions / tier-table JOINs, or by a host-language program (Python/Java/C#) querying the DB via DB-API/JDBC.\n2. Core formula: Annual Interest = Balance * (Rate / 100), where Rate depends on account_type and balance tier (e.g., Savings >= 100,000 gets 6.0%, Savings < 100,000 gets 4.5%, Fixed Deposit gets 8.5%, Current gets 0.0%).\n3. Best practice: perform bulk interest calculations set-based in SQL (faster, transactional) and wrap execution inside a host program with COMMIT/ROLLBACK for audit logging."
memoryHook: "SQL does the heavy set-based ledger math (CASE/JOIN + DECIMAL precision), while the host language (Python/Java) orchestrates the connection, reporting, and transaction commit."
version: 1
tags:
  - dbms
  - sql
  - banking-interest
  - python-sqlite
  - database-programming
  - sonali-bank
  - written
---

## Problem Statement

**Write a database program using SQL and a high-level programming language to determine the applicable interest rate and calculate the interest amount from a given bank account database table.**

## Story Analogy: The Head Teller's Rate Card vs. the Branch Manager's Script

Picture end-of-year interest posting at a Sonali Bank branch with 50,000 accounts:
- **SQL (the database layer)** is like the **central ledger vault** with an automatic rate chart: given every account's type and balance, it instantly matches each row against the official rate slabs and computes exact amounts in one sweep without losing a single paisa (**set-based processing**).
- **The High-Level Language (Python / Java / PHP)** is like the **branch manager's dashboard tool**: it connects safely to the ledger vault, triggers the SQL calculation inside an atomic transaction, prints a neat summary report for auditors, and rolls back everything if an unexpected error occurs.

## Step 1: Sample Bank Database Schema & Seed Data (SQL)

To write a clean, self-contained exam answer when the prompt leaves the exact column names open, first declare a crisp, realistic `accounts` table (always use `DECIMAL`/`NUMERIC`, never `FLOAT`, for banking money to avoid binary rounding errors!):

```sql
CREATE TABLE accounts (
    account_no    INT PRIMARY KEY,
    holder_name   VARCHAR(100) NOT NULL,
    account_type  VARCHAR(20)  NOT NULL, -- 'SAVINGS', 'FDR', 'CURRENT'
    balance       DECIMAL(12, 2) NOT NULL CHECK (balance >= 0),
    interest_rate DECIMAL(5, 2)  DEFAULT 0.00
);

INSERT INTO accounts (account_no, holder_name, account_type, balance) VALUES
(1001, 'Rahim Uddin',   'SAVINGS',  80000.00),
(1002, 'Karima Begum',  'SAVINGS', 250000.00),
(1003, 'Belal Hossain', 'FDR',     500000.00),
(1004, 'Rony Traders',  'CURRENT', 300000.00);
```

### Interest Rate Policy (Business Rule)

| Account Type | Balance Slab (BDT) | Annual Interest Rate ($R$) |
|---|---|---|
| `FDR` (Fixed Deposit) | Any balance | `8.50%` |
| `SAVINGS` | $\ge 100,000$ | `6.00%` |
| `SAVINGS` | $< 100,000$ | `4.50%` |
| `CURRENT` | Any balance | `0.00%` |

## Step 2: Pure SQL Solution (Query + Transactional Update)

### A. Read-Only SQL Query to Compute Interest Rate & Annual Interest

```sql
SELECT
    account_no,
    holder_name,
    account_type,
    balance,
    CASE
        WHEN account_type = 'FDR' THEN 8.50
        WHEN account_type = 'SAVINGS' AND balance >= 100000 THEN 6.00
        WHEN account_type = 'SAVINGS' THEN 4.50
        ELSE 0.00
    END AS interest_rate_pct,
    ROUND(
        balance * (
            CASE
                WHEN account_type = 'FDR' THEN 8.50
                WHEN account_type = 'SAVINGS' AND balance >= 100000 THEN 6.00
                WHEN account_type = 'SAVINGS' THEN 4.50
                ELSE 0.00
            END
        ) / 100.0,
        2
    ) AS annual_interest
FROM accounts
ORDER BY account_no;
```

### B. Updating the Stored `interest_rate` Column in SQL

```sql
BEGIN TRANSACTION;

UPDATE accounts
SET interest_rate = CASE
    WHEN account_type = 'FDR' THEN 8.50
    WHEN account_type = 'SAVINGS' AND balance >= 100000 THEN 6.00
    WHEN account_type = 'SAVINGS' THEN 4.50
    ELSE 0.00
END;

COMMIT;
```

## Step 3: High-Level Language Program (Python + SQLite)

This complete, runnable program connects to the database, applies the SQL rate calculation inside a transaction, verifies the interest rate for every account (or a specific user-entered account number), and prints a formatted table:

```python
import sqlite3
from decimal import Decimal, ROUND_HALF_UP

def compute_and_display_interest(db_path: str = "bank.db") -> None:
    conn = sqlite3.connect(db_path)
    cursor = conn.cursor()

    try:
        # 1. Setup sample table (for standalone execution)
        cursor.execute("""
            CREATE TABLE IF NOT EXISTS accounts (
                account_no    INTEGER PRIMARY KEY,
                holder_name   TEXT NOT NULL,
                account_type  TEXT NOT NULL,
                balance       NUMERIC NOT NULL,
                interest_rate NUMERIC DEFAULT 0.00
            )
        """)

        cursor.executemany(
            "INSERT OR REPLACE INTO accounts (account_no, holder_name, account_type, balance) VALUES (?, ?, ?, ?)",
            [
                (1001, "Rahim Uddin",   "SAVINGS",  80000.00),
                (1002, "Karima Begum",  "SAVINGS", 250000.00),
                (1003, "Belal Hossain", "FDR",     500000.00),
                (1004, "Rony Traders",  "CURRENT", 300000.00),
            ],
        )

        # 2. Set-based SQL update to assign applicable interest rates
        cursor.execute("""
            UPDATE accounts
            SET interest_rate = CASE
                WHEN account_type = 'FDR' THEN 8.50
                WHEN account_type = 'SAVINGS' AND balance >= 100000 THEN 6.00
                WHEN account_type = 'SAVINGS' THEN 4.50
                ELSE 0.00
            END
        """)
        conn.commit()

        # 3. Fetch updated rows and compute exact financial interest
        cursor.execute("""
            SELECT account_no, holder_name, account_type, balance, interest_rate
            FROM accounts
            ORDER BY account_no
        """)

        print(f"{'Acc No':<8} {'Holder':<16} {'Type':<9} {'Balance':>12} {'Rate(%)':>8} {'Annual Int':>12}")
        print("-" * 70)

        for acc_no, name, acc_type, bal, rate in cursor.fetchall():
            bal_dec = Decimal(str(bal))
            rate_dec = Decimal(str(rate))
            interest = (bal_dec * rate_dec / Decimal("100")).quantize(
                Decimal("0.01"), rounding=ROUND_HALF_UP
            )
            print(f"{acc_no:<8} {name:<16} {acc_type:<9} {bal_dec:>12.2f} {rate_dec:>8.2f} {interest:>12.2f}")

    except sqlite3.Error as exc:
        conn.rollback()
        print(f"Database error (transaction rolled back): {exc}")
    finally:
        conn.close()

if __name__ == "__main__":
    compute_and_display_interest()
```

## Verified Output Dry-Run

Let us check every single calculation by hand:
- **1001 (Rahim Uddin, SAVINGS, `80,000.00`):** Balance $< 100,000 \rightarrow 4.50\%$; Interest $= 80,000 \times 0.045 = 3,600.00$.
- **1002 (Karima Begum, SAVINGS, `250,000.00`):** Balance $\ge 100,000 \rightarrow 6.00\%$; Interest $= 250,000 \times 0.06 = 15,000.00$.
- **1003 (Belal Hossain, FDR, `500,000.00`):** FDR $\rightarrow 8.50\%$; Interest $= 500,000 \times 0.085 = 42,500.00$.
- **1004 (Rony Traders, CURRENT, `300,000.00`):** Current $\rightarrow 0.00\%$; Interest $= 0.00$.

```text
Acc No   Holder           Type           Balance  Rate(%)   Annual Int
----------------------------------------------------------------------
1001     Rahim Uddin      SAVINGS       80000.00     4.50      3600.00
1002     Karima Begum     SAVINGS      250000.00     6.00     15000.00
1003     Belal Hossain    FDR          500000.00     8.50     42500.00
1004     Rony Traders     CURRENT      300000.00     0.00         0.00
```

## Written Exam Angle (Full-Marks Structure)

1. **State your assumed table schema explicitly** (columns + primary key + `DECIMAL(12,2)`).
2. **State the interest slab rules** cleanly in a tiny table.
3. **Write the SQL `SELECT` / `UPDATE` with `CASE WHEN`** (and mention that in production, slabs can live in a separate `interest_slabs` lookup table joined by `account_type` so bank policy changes do not require rewriting code!).
4. **Write a short, clean host-language wrapper** (Python `sqlite3`/`psycopg2`, Java `JDBC`, or PHP `PDO`) showing connection, query execution, `commit()`/`rollback()`, and `close()`.
5. **Show the exact sample output table.**

## Exam Tips & Common MCQ Traps

- **Never use `FLOAT` or `DOUBLE` for currency in banking exams:** Binary floating-point cannot represent `0.10` exactly (e.g., `0.1 + 0.2 = 0.30000000000000004`). Always use `DECIMAL(p, s)` / `NUMERIC(p, s)` in SQL and `Decimal` in Python / `BigDecimal` in Java.
- **Alternative Dynamic Formula:** If the prompt gives `principal`, `interest_earned`, and `time_years` in the table instead of slab rules, compute the rate via SQL as:
  $$R = \frac{I \times 100}{P \times T} \quad\longrightarrow\quad \texttt{SELECT account\_no, (interest\_earned * 100.0) / (principal * time\_years) AS interest\_rate FROM accounts;}$$
  Always guard against division by zero using `NULLIF(principal * time_years, 0)`.
