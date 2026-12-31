---
id: bcc-ap-2023-q23
title: "What Is Data About Data? (Metadata)"
track: ict
trackLabel: ICT & Computer
subject: database
subjectLabel: Database & Information Systems
topic: Metadata & Data Dictionaries
category: previous-year
itemType: written
difficulty: easy
examSlug: bcc-ap-2023
examInstitute: "BCC"
examPost: "Assistant Programmer"
examYear: 2023
examDate: "2023-11-11"
examAuthority: "BCC"
questionOrder: 23
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: "1. 'Data about data' is called Metadata -- structured information that describes, explains, locates, or makes it easier to retrieve and manage other data.\n2. Examples include a DBMS Data Dictionary/System Catalog (table names, column types, primary/foreign keys), a digital photo's EXIF tags (camera model, date, GPS), and HTML `<meta>` tags.\n3. Three classic categories are Descriptive metadata (title, author), Structural metadata (table/chapter layout), and Administrative metadata (file permissions, creation date)."
memoryHook: "The book's story is the Data; the library catalog card telling you the book's author, page count, ISBN, and shelf location is the Metadata!"
tags:
  - metadata
  - data-dictionary
  - dbms
  - database
  - bcc
  - written
---

## Problem Statement

What is **"data about data"** called?

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- The Shipping Label on a Sealed Box:** Imagine a giant warehouse holding 50,000 brown cardboard boxes. Inside each box is the actual merchandise (shoes, books, medicine). Stuck neatly on the *outside* of every box is a printed shipping label stating: *Contents: Shoes, Weight: 4 kg, Packed Date: 11 Nov, Fragile: No, Shelf: Row B-12*. That outside label is NOT the shoes themselves -- it is **information describing the shoes** so workers can find, sort, and protect the right box in seconds without ripping open 50,000 cartons!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Actual items packed inside the cardboard box | **Data** (raw records, rows, images, text files). |
| Outside shipping label describing weight, date, shelf | **Metadata** ("data about data" describing structure, meaning, and properties). |
| Master binder listing every box label in the warehouse | **Data Dictionary / System Catalog** (in DBMS). |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Direct Answer
**"Data about data"** is called **Metadata**.

### Concrete Real-World Examples of Metadata
- **In DBMS (Data Dictionary / Catalog):** Table names, column names, data types (`INT`, `VARCHAR`), constraints (`PRIMARY KEY`, `NOT NULL`), indexes, and user permissions.
- **In Digital Files / Photos (EXIF):** File size, creation date, author, resolution (`1920x1080`), camera model, and GPS coordinates.
- **In Web Pages (HTML):** `<meta name="description" content="...">`, character encoding (`charset="UTF-8"`), and HTTP headers (`Content-Type`, `Content-Length`).

### Three Standard Types of Metadata
1. **Descriptive Metadata:** Helps discover/identify resources (title, author, keywords).
2. **Structural Metadata:** Describes how compound objects fit together (table schemas, page order, foreign-key relationships).
3. **Administrative Metadata:** Helps manage resources (file format, access permissions, timestamps, retention rules).

### Why This Works & Why Not
- **Why DBMS engines depend on Metadata for every single query:** Before running `SELECT name FROM employees`, the database engine reads its metadata catalog to verify that `employees` exists, check that you have `SELECT` privilege, inspect column types, and choose the fastest index!

## 4. Written Exam Blueprint & Common Traps

### Full-Mark Answer Structure
1. **Bold direct answer:** **Metadata**.
2. **1-line definition:** Information that describes the structure, properties, context, or management details of underlying data.
3. **2-3 concise examples:** DBMS Data Dictionary (schema, column types, constraints), file properties (size, author, date), photo EXIF data.

### Common Exam Traps
- **Confusing Metadata with Big Data or Raw Data:** Metadata is specifically *descriptive/structural information describing data*, regardless of whether the dataset is tiny or massive.
