---
id: bapex-2023-q3
title: ER Diagram and SQL Query for Employee Who Borrowed the Maximum Equipment
track: ict
trackLabel: ICT & Computer
subject: dbms
subjectLabel: DBMS & SQL
topic: ER Modeling & SQL Aggregation
itemType: written
category: previous-year
examSlug: bapex-agm-ict-2023
examInstitute: BAPEX
examPost: Assistant General Manager (ICT)
examYear: 2023
examDate: "2023-01-20"
examAuthority: BUET
questionOrder: 3
hasErrata: false
inMistakeVault: true
quickSummary: "1. ER Diagram: Two strong entities — Employee(id [PK], name, salary) and Equipment(id [PK], name, price) — linked by a many-to-many (M:N) diamond relationship Hire (implemented by hire(employee_id, equipment_id)).\n2. To find the employee who borrowed the MOST equipment, you MUST GROUP BY employee_id (e.id, e.name) — NEVER group by equipment_id (which would find the most-borrowed item instead!).\n3. Use HAVING COUNT(h.equipment_id) = (SELECT MAX(cnt) FROM (SELECT COUNT(equipment_id) AS cnt FROM hire GROUP BY employee_id) t) so ties are preserved cleanly."
memoryHook: "Count how many borrowing slips carry EACH EMPLOYEE's name (GROUP BY employee_id), not each tool's barcode—otherwise you accidentally crown the most popular drill instead of the busiest worker!"
version: 1
tags:
  - dbms
  - er-diagram
  - sql
  - group-by
  - having
  - aggregation
  - bapex
  - buet
  - written
---

## Problem Statement

Consider the relational schema:
- `employee(id, name, salary)`
- `equipment(id, name, price)`
- `hire(employee_id, equipment_id)`

1. **(i)** Draw the **ER diagram** for the relation.
2. **(ii)** Write the **SQL query** to show the **name of the employee who borrowed the maximum equipment**.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- A Construction Company's Tool Store:** Imagine a busy engineering site with a tool room. There are two main catalogs:
- The **Staff Roster (`Employee`)**, recording every worker's `id`, `name`, and `salary`.
- The **Tool Inventory (`Equipment`)**, recording every tool's `id`, `name`, and `price`.

Whenever a worker borrows a tool, the storekeeper writes one line in the **Borrowing Log (`Hire`)**: `which worker borrowed which tool`. One worker can borrow *many* tools (a drill, a multimeter, a helmet), and over time the same tool can be borrowed by *many* different workers—so it is a **many-to-many** connection!

**Scene 2 -- Finding Who Borrowed the Most Tools:** At the end of the month, the manager asks: *"Give me the name of the employee who borrowed the maximum number of tools."*
Think carefully about how the storekeeper counts!
- Should you stack the borrowing slips by **tool name** (e.g., "Hammer borrowed 5 times")? **NO!** That tells you the most popular *tool*, NOT the employee who borrowed the most tools!
- Instead, you MUST stack the slips by **employee** (e.g., "Rahim: 4 tools, Karim: 2 tools, Nadia: 4 tools"), find the highest stack height (`4`), and return the names of every employee whose stack hits `4` (`Rahim` and `Nadia`)!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| `Employee` and `Equipment` catalogs | **Strong Entity Sets** (drawn as rectangles) with Primary Keys (`id`, underlined). |
| Each worker's `id, name, salary` and tool's `id, name, price` | **Attributes** (drawn as ovals connected to their parent entity). |
| `Hire` borrowing action linking many workers to many tools | **Many-to-Many ($M:N$) Relationship** (drawn as a diamond) resolved in SQL by the junction table `hire(employee_id, equipment_id)`. |
| Stacking borrowing slips per employee | **`GROUP BY e.id, e.name`** and counting with `COUNT(h.equipment_id)`. |
| Keeping only employees whose count equals the highest count | **`HAVING COUNT(...) = (SELECT MAX(...) ...)`** (handles ties cleanly!). |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### (i) Entity-Relationship (ER) Diagram

```text
   (id [PK])     (name)    (salary)           (id [PK])     (name)    (price)
       \           |          /                   \           |          /
        +----------+---------+                     +----------+---------+
                   |                                          |
             +------------+        M    /    \    N     +-----------+
             |  Employee  |------------< Hire >---------| Equipment |
             +------------+             \    /          +-----------+
```

- **Entity 1:** `Employee` with attributes `id` (**Primary Key**), `name`, `salary`.
- **Entity 2:** `Equipment` with attributes `id` (**Primary Key**), `name`, `price`.
- **Relationship:** `Hire` (`M:N` cardinality), represented relationally by the bridge/junction table `hire(employee_id, equipment_id)` where `employee_id` references `employee(id)` and `equipment_id` references `equipment(id)`.

### (ii) SQL Query — Employee(s) Who Borrowed the Maximum Equipment

#### Recommended Standard SQL (Handles Ties & Works Across All SQL Engines)

```sql
SELECT e.name
FROM employee e
JOIN hire h
    ON e.id = h.employee_id
GROUP BY e.id, e.name
HAVING COUNT(h.equipment_id) = (
    SELECT MAX(eq_count)
    FROM (
        SELECT COUNT(equipment_id) AS eq_count
        FROM hire
        GROUP BY employee_id
    ) AS emp_counts
);
```

#### Concise Alternative (Single Top Winner in MySQL / PostgreSQL)

```sql
SELECT e.name
FROM employee e
JOIN hire h
    ON e.id = h.employee_id
GROUP BY e.id, e.name
ORDER BY COUNT(h.equipment_id) DESC
LIMIT 1;
```

*(Note: If the same employee can borrow the same tool twice and you want distinct tools, use `COUNT(DISTINCT h.equipment_id)`.)*

### Dry-Run Walkthrough on Sample Data

**`employee`:** `(1, 'Rahim', 50000)`, `(2, 'Karim', 45000)`, `(3, 'Nadia', 55000)`  
**`hire`:** `(1, 101)`, `(1, 102)`, `(1, 103)`, `(2, 101)`, `(3, 102)`, `(3, 104)`

1. Inner `GROUP BY employee_id` counts: `emp 1 -> 3`, `emp 2 -> 1`, `emp 3 -> 2`.
2. `MAX(eq_count)` returns **`3`**.
3. Outer query groups joined rows by `(e.id, e.name)` and keeps groups where `COUNT(h.equipment_id) = 3`.
4. Result: **`Rahim`**!

### Why This Works & Why Not

- **Why grouping by `equipment_id` is COMPLETELY WRONG:** If you write `GROUP BY equipment_id ORDER BY COUNT(*) DESC LIMIT 1` and join back to `employee`, you find the *single most frequently borrowed piece of equipment* and list whoever happened to borrow it—even if they borrowed only 1 item! Always group by **`employee_id`** when counting *per employee*.
- **Why we write `GROUP BY e.id, e.name` instead of `GROUP BY e.name`:** Two different employees might both be named `"Rahim"`. Grouping by `e.id, e.name` keeps their borrowing counts separate while safely allowing `e.name` in `SELECT`.
- **Why `HAVING` is used instead of `WHERE`:** `WHERE` filters individual rows *before* grouping; `HAVING` filters groups *after* `COUNT()` is computed.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. For **(i) ER Diagram:** Draw two rectangles (`Employee`, `Equipment`), one diamond (`Hire`), `M` and `N` cardinality labels on the connecting lines, ovals for EVERY attribute in the prompt (`id, name, salary` and `id, name, price`), and **underline** both `id` primary keys.
2. For **(ii) SQL Query:** Join `employee e` and `hire h` on `e.id = h.employee_id`, `GROUP BY e.id, e.name`, and filter for the maximum `COUNT(h.equipment_id)` using `HAVING` (or `ORDER BY ... DESC LIMIT 1`).

### High-Yield Exam Traps
1. **Grouping by `equipment_id` Instead of `employee_id`:** The #1 fatal logic bug—re-read the target entity ("employee who borrowed the maximum equipment" $\implies$ `GROUP BY employee_id`)!
2. **Inventing Wrong Attributes in the ER Diagram:** Stick strictly to the given schema (`id, name, salary` for `employee`—never substitute `city` or forget `salary`!).
3. **Putting Foreign Keys (`employee_id`, `equipment_id`) as Ovals on the Relationship Diamond:** In pure ER notation, foreign keys are generated *when mapping* the `M:N` diamond to a relational table; the diamond itself connects the two entities cleanly.
