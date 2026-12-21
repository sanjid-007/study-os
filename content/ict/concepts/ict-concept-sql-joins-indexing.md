---
id: ict-concept-sql-joins-indexing
title: SQL Joins (INNER/LEFT/RIGHT/FULL) & Why Database Indexing Has Trade-Offs
track: ict
trackLabel: ICT & Computer
subject: concepts
subjectLabel: Concepts
topic: DBMS & SQL
itemType: concept
category: concept-note
hasErrata: false
inMistakeVault: false
quickSummary: "SQL Joins match two clipboards -- wedding guests (Left) and gift envelopes (Right): INNER keeps only matched pairs, LEFT keeps ALL guests (NULL if no gift), RIGHT keeps ALL gifts (NULL if mystery sender), and FULL keeps every match plus loners from both sides.\nA Database Index works like the alphabetical index at the back of a textbook: it makes reading/searching O(log N) fast, but slows down INSERT/UPDATE/DELETE because every new page forces you to rewrite every index!"
memoryHook: "Joins = matched pairs (INNER) + left loners (LEFT) + right loners (RIGHT) + all loners (FULL = L + R - I). Indexes = fast book lookup, slow book editing (great for reads, tax on writes)!"
version: 1
tags:
  - concepts
  - dbms
  - sql-joins
  - indexing
  - b-tree
---

## The Real-Life Story

### 1. SQL Joins = Wedding Guest List vs. Gift Envelopes
Suppose you have **5 invited guests (`Left`)** and **5 gift envelopes (`Right`)**, and only **2 guests** match an envelope:
- **`INNER JOIN`** -> prints ONLY the **2 matched pairs**.
- **`LEFT JOIN`** -> prints **all 5 guests** (the 3 empty-handed guests show `NULL` for gift amount).
- **`RIGHT JOIN`** -> prints **all 5 envelopes** (the 3 mystery-sender envelopes show `NULL` for guest name).
- **`FULL OUTER JOIN`** -> prints **8 rows** (`2 matched + 3 left-only + 3 right-only`) -- handy checksum formula: $\text{FULL} = \text{LEFT} + \text{RIGHT} - \text{INNER}$!

### 2. Database Indexing = The Back-of-Book Index Trade-Off
Finding *"Normalization"* in a 1,000-page textbook without an index forces you to flip every single page (**Full Table Scan, $O(N)$**). With a **B+ Tree Index**, you jump straight to page 412 in 3 hops (**$O(\log N)$**)!

So why not put an index on **every** column? Imagine maintaining **15 separate indexes** at the back of a textbook where clerks insert 5,000 new lines every minute! Every single `INSERT`, `UPDATE`, or `DELETE` must also update and rebalance **all 15 indexes** (**Write Amplification**), gobbling disk space, squeezing hot pages out of RAM, and hurting write-heavy banking apps!

## Quick Real-Life Traps

- **Primary Key vs. Foreign Key Auto-Indexing:** A `PRIMARY KEY` **automatically creates a unique index**; a `FOREIGN KEY` does **not** automatically get indexed in PostgreSQL or Oracle (though adding an index on FKs massively speeds up `JOIN`s and parent `DELETE` checks!).
- **Low-Cardinality Columns Hate B-Tree Indexes:** Indexing a `gender` or `is_active` column (only 2 values) often makes queries *slower* than a sequential full table scan because random index jumps beat sequential disk reads only when selectivity is high!
- **`WHERE` on Right Table Breaks `LEFT JOIN`:** Writing `LEFT JOIN Orders o ON ... WHERE o.Amount > 100` discards every `NULL` unmatched row, silently turning your `LEFT JOIN` into an `INNER JOIN`!
