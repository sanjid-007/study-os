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
quickSummary: "1. Store bank balances with exact DECIMAL(12,2) (NEVER FLOAT/DOUBLE, which causes binary paisa rounding bugs) and define explicit interest tiers.\n2. Compute rates directly inside SQL using CASE WHEN (fast set-based update across 50,000+ accounts inside one transaction), then use a high-level host program (Python/Java) to run the query, handle COMMIT/ROLLBACK, and print formatted reports.\n3. Alternative formula when interest earned I, principal P, and time T are already stored: R = (I * 100.0) / NULLIF(P * T, 0)."
memoryHook: "Keep the heavy ledger math inside the bank vault (set-based SQL CASE + DECIMAL precision), while the branch manager's script (Python/Java) drives the transaction, handles errors with ROLLBACK, and prints the audit report."
version: 2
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

Write a database program using **SQL** and a **high-level programming language** to determine the applicable **interest rate** and calculate the **interest amount** from a given bank account database table.

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine it is December 31st at a large Sonali Bank branch with **50,000 customer accounts**, and the branch must calculate annual interest for every single customer before midnight.

**Scene 1: Two Ways to Do the Math (Slow vs. Smart)**
Think of what happens if a clerk walks into the basement ledger room, carries **one single customer folder** all the way upstairs to the manager's office, reads the balance, walks back down to put the folder away, and repeats that **50,000 separate times**! The clerk's legs give out, and it takes all night.
Instead, a smart branch uses **two people working as a team**:
1. **The Vault Calculator (Inside the Ledger Room):** The bank posts one clear **Official Rate Chart** right on the vault wall:
   - Fixed Deposit accounts earn **8.5%**.
   - Savings accounts holding **Tk 1,00,000 or more** earn **6.0%**.
   - Smaller Savings accounts under Tk 1,00,000 earn **4.5%**.
   - Business Current accounts earn **0.0%**.
   The Vault Calculator sweeps through all 50,000 folders **in one single batch right inside the room** using an exact paisa-accurate accounting calculator (never a rough scientific calculator that rounds `0.10 + 0.20` into `0.30000000004`!).
2. **The Branch Manager's Control Desk (Outside Program):** The Manager doesn't manually carry folders. Instead, the Manager presses **"Start Batch"**, instructs the Vault Calculator to apply the official chart, double-checks that zero errors happened before stamping **"FINALIZED"** (if the power flickers halfway, the Manager cancels the entire batch cleanly so half the customers aren't left uncredited!), and prints a neat summary table for the auditors.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| **Basement ledger room holding 50,000 folders** | **Relational Database Table (`accounts`)** -- Stores every account's type, balance, and interest rate. |
| **Exact paisa-accurate accounting calculator** | **`DECIMAL(12, 2)` / `NUMERIC` & Python `Decimal`** -- Exact base-10 arithmetic (eliminates binary `FLOAT` rounding errors). |
| **Official Rate Chart swept across all rows at once** | **Set-Based SQL `CASE WHEN` inside `SELECT` / `UPDATE`** -- Evaluates all accounts inside the DB engine without 50,000 network round-trips. |
| **Branch Manager's Control Desk & Summary Sheet** | **High-Level Host Language (Python `sqlite3` / Java JDBC / PHP PDO)** -- Connects to the DB, manages `COMMIT`/`ROLLBACK`, and formats reports. |
| **Stamping "FINALIZED" or canceling the whole batch** | **Database Transaction (`BEGIN ... COMMIT / ROLLBACK`)** -- Ensures all-or-nothing integrity during batch posting. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### A. Step 1 -- Database Schema & Sample Accounts (SQL)

When an exam prompt leaves exact column names open, define a crisp schema first:

```sql
CREATE TABLE accounts (
    account_no    INT PRIMARY KEY,
    holder_name   VARCHAR(100)   NOT NULL,
    account_type  VARCHAR(20)    NOT NULL, -- 'SAVINGS', 'FDR', 'CURRENT'
    balance       DECIMAL(12, 2) NOT NULL CHECK (balance >= 0),
    interest_rate DECIMAL(5, 2)  DEFAULT 0.00
);

INSERT INTO accounts (account_no, holder_name, account_type, balance) VALUES
(1001, 'Rahim Uddin',   'SAVINGS',  80000.00),
(1002, 'Karima Begum',  'SAVINGS', 250000.00),
(1003, 'Belal Hossain', 'FDR',     500000.00),
(1004, 'Rony Traders',  'CURRENT', 300000.00);
```

### B. Step 2 -- Pure SQL Query & Transactional Update

```sql
-- 1. Update applicable interest_rate in one set-based sweep
BEGIN TRANSACTION;

UPDATE accounts
SET interest_rate = CASE
    WHEN account_type = 'FDR' THEN 8.50
    WHEN account_type = 'SAVINGS' AND balance >= 100000 THEN 6.00
    WHEN account_type = 'SAVINGS' THEN 4.50
    ELSE 0.00
END;

COMMIT;

-- 2. Query rate and exact annual interest: Interest = Balance * (Rate / 100)
SELECT
    account_no,
    holder_name,
    account_type,
    balance,
    interest_rate AS rate_pct,
    ROUND(balance * interest_rate / 100.0, 2) AS annual_interest
FROM accounts
ORDER BY account_no;
```

*(Note: If the exam table instead gives `principal`, `interest_earned`, and `time_years` and asks you to solve for the rate $R$, use the simple-interest formula $R = \frac{I \times 100}{P \times T}$ with a divide-by-zero guard: `SELECT account_no, ROUND((interest_earned * 100.0) / NULLIF(principal * time_years, 0), 2) AS interest_rate FROM accounts;`.)*

### C. Step 3 -- High-Level Host Program (Python + SQLite)

```python
import sqlite3
from decimal import Decimal, ROUND_HALF_UP

def run_interest_batch(db_path: str = "bank.db") -> None:
    conn = sqlite3.connect(db_path)
    cur = conn.cursor()

    try:
        cur.execute("""
            CREATE TABLE IF NOT EXISTS accounts (
                account_no    INTEGER PRIMARY KEY,
                holder_name   TEXT NOT NULL,
                account_type  TEXT NOT NULL,
                balance       NUMERIC NOT NULL,
                interest_rate NUMERIC DEFAULT 0.00
            )
        """)

        cur.executemany(
            "INSERT OR REPLACE INTO accounts (account_no, holder_name, account_type, balance) VALUES (?, ?, ?, ?)",
            [
                (1001, "Rahim Uddin",   "SAVINGS",  80000.00),
                (1002, "Karima Begum",  "SAVINGS", 250000.00),
                (1003, "Belal Hossain", "FDR",     500000.00),
                (1004, "Rony Traders",  "CURRENT", 300000.00),
            ],
        )

        # Apply bank interest tiers inside a single transaction
        cur.execute("""
            UPDATE accounts
            SET interest_rate = CASE
                WHEN account_type = 'FDR' THEN 8.50
                WHEN account_type = 'SAVINGS' AND balance >= 100000 THEN 6.00
                WHEN account_type = 'SAVINGS' THEN 4.50
                ELSE 0.00
            END
        """)
        conn.commit()

        # Fetch and print exact Decimal report
        cur.execute("""
            SELECT account_no, holder_name, account_type, balance, interest_rate
            FROM accounts
            ORDER BY account_no
        """)

        print(f"{'Acc No':<8} {'Holder':<16} {'Type':<9} {'Balance':>12} {'Rate(%)':>8} {'Annual Int':>12}")
        print("-" * 70)
        for acc_no, name, acc_type, bal, rate in cur.fetchall():
            bal_d = Decimal(str(bal))
            rate_d = Decimal(str(rate))
            interest = (bal_d * rate_d / Decimal("100")).quantize(
                Decimal("0.01"), rounding=ROUND_HALF_UP
            )
            print(f"{acc_no:<8} {name:<16} {acc_type:<9} {bal_d:>12.2f} {rate_d:>8.2f} {interest:>12.2f}")

    except sqlite3.Error as err:
        conn.rollback()
        print(f"Batch aborted & rolled back: {err}")
    finally:
        conn.close()

if __name__ == "__main__":
    run_interest_batch()
```

### D. Row-by-Row Verified Dry-Run

| `account_no` | Holder | Type | Balance | Which `CASE` Branch Matches? | Rate | Exact Math (`Balance * Rate / 100`) |
|---|---|---|---|---|---|---|
| `1001` | Rahim Uddin | `SAVINGS` | `80,000.00` | `SAVINGS` (`< 100,000`) | `4.50%` | $80,000 \times 0.045 = \mathbf{3,600.00}$ |
| `1002` | Karima Begum | `SAVINGS` | `250,000.00` | `SAVINGS` (`>= 100,000`) | `6.00%` | $250,000 \times 0.060 = \mathbf{15,000.00}$ |
| `1003` | Belal Hossain | `FDR` | `500,000.00` | `FDR` | `8.50%` | $500,000 \times 0.085 = \mathbf{42,500.00}$ |
| `1004` | Rony Traders | `CURRENT` | `300,000.00` | `ELSE` | `0.00%` | $300,000 \times 0.000 = \mathbf{0.00}$ |

### E. Why This Works & Why Not Alternative Approaches

- **Why `DECIMAL(12, 2)` and NOT `FLOAT`?** Computers store `FLOAT` in binary, where `0.1 + 0.2 = 0.30000000000000004`. Across millions of bank accounts, binary rounding errors break ledger reconciliation! `DECIMAL` stores exact base-10 digits.
- **Why Set-Based SQL `UPDATE` and NOT Row-by-Row Loops?** Updating 50,000 rows in one SQL statement is orders of magnitude faster than issuing 50,000 separate `UPDATE` calls from Python.
- **Production Tip:** In real banks, put rate slabs inside a separate `interest_slabs` lookup table joined by `account_type` so changing `6.0%` to `6.5%` is a 1-row config update instead of a code deployment.

## 4. Written Exam Blueprint & Common Traps

1. Declare the `accounts` table explicitly with `DECIMAL(12, 2)` and `CHECK (balance >= 0)`.
2. Write the crisp `CASE WHEN` SQL query/update (plus mention the $R = (I \times 100) / \text{NULLIF}(P \times T, 0)$ formula in case `interest_earned` is given).
3. Show the host-language wrapper (`connect -> execute -> commit/rollback -> close`) and the verified 4-row dry-run output.
