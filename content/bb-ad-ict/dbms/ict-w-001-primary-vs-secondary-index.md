---
id: ict-w-001
title: Primary (Clustering) Index vs. Secondary Index
track: bb-ad-ict
trackLabel: Bangladesh Bank AD (ICT)
subject: dbms
subjectLabel: DBMS & SQL
topic: Database Indexing & Storage
itemType: written
hasErrata: false
memoryHook: One table can only be physically sorted on disk in ONE order (1 Primary/Clustering index), but you can hang unlimited separate lookup directories off it (many Secondary indexes).
version: 1
tags:
  - dbms
  - indexing
  - b-tree
  - written-model
---

## Problem Statement

Explain why a relational database table can have **at most one** Primary (Clustering) index, while it can have **multiple** Secondary (Non-Clustering) indexes. Compare both index types in a table and summarize in a concise written-exam model answer.

## Core Mechanism

A database table's data pages can only be physically arranged on disk according to **one** sort order at a time. That physical arrangement is governed by the **Primary (Clustering) Index**. By contrast, a **Secondary (Non-Clustering) Index** lives in a separate B+Tree structure whose leaf nodes store indexed column values alongside pointers (Row IDs or primary keys) back to the actual rows.

## Side-by-Side Comparison

| Dimension | Primary / Clustering Index | Secondary / Non-Clustering Index |
|---|---|---|
| **Max per table** | **At most 1** (rows can only be physically sorted one way) | **Unlimited** (constrained only by storage and write overhead) |
| **Disk layout** | Directly dictates physical row ordering on data pages | Stored separately from data pages; leaves hold pointers/RIDs |
| **Range scan speed** | Very fast (contiguous sequential disk reads) | Slower for wide ranges (random I/O lookups via pointers) |
| **Write overhead** | Expensive if inserting out of order (page splits) | Moderate per index (each extra index must be updated on `INSERT`/`UPDATE`/`DELETE`) |
| **Typical key** | Primary key (`account_id`, `employee_id`) | Frequently filtered attributes (`email`, `branch_code`, `created_at`) |

## Model Written Exam Answer (BIBM / DU Format)

A relational table can have **at most one Primary (Clustering) index** because a clustering index physically sorts and stores the table's actual data rows on disk in the order of the index key, and a single set of rows can only occupy one physical order at a time. In contrast, a table can have **multiple Secondary (Non-Clustering) indexes** because each secondary index is maintained as an independent lookup structure containing key values and pointers (row addresses or primary keys) to the underlying data pages. Therefore, primary indexes excel at sequential range queries while secondary indexes accelerate lookups on non-key columns at the cost of extra storage and write maintenance overhead.
