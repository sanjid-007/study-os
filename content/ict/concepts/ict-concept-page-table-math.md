---
id: ict-concept-page-table-math
title: Virtual Memory Page Table Size Math (Rows vs. Entry Width)
track: ict
trackLabel: ICT & Computer
subject: concepts
subjectLabel: Concepts
topic: Operating Systems
itemType: concept
category: concept-note
hasErrata: false
inMistakeVault: true
quickSummary: "Think of a Page Table like a hotel ledger: VIRTUAL address space divided by page size tells you how many ROWS exist (e.g., 2^32 / 2^12 = 2^20 rows), while PHYSICAL RAM divided by page size tells you how many bits wide each row needs to write a room number (e.g., 64 MB / 4 KB = 2^14 frames -> 14 bits -> 2 bytes tight or 4 bytes word-aligned).\nMultiply Rows x Bytes-per-Entry to get total Page Table Size (2^20 * 2 B = 2 MB tight, or 4 MB standard 32-bit OS) -- NEVER divide physical RAM to count table rows!"
memoryHook: "Virtual Address Space decides the NUMBER OF ROWS (entries); Physical RAM decides only the WIDTH OF EACH ROW (frame bits + flags)!"
version: 1
tags:
  - concepts
  - operating-systems
  - virtual-memory
  - page-table
  - paging
---

## The Real-Life Story

Imagine a hotel booking ledger that maps **virtual room blueprints** to **real physical hotel rooms**:
- Your software catalog lists **1,048,576 virtual blueprints** (`32-bit virtual space / 4 KB page = 2^20` virtual pages). Even if your actual hotel building only has **16,384 physical rooms** (`64 MB RAM / 4 KB frame = 2^14` frames), your single-level ledger MUST still have **1,048,576 rows** — one row for every virtual page a process could possibly ask for!
- How wide is each row? Wide enough to write down any physical room number `0..16,383` (**14 bits**) plus small checkboxes (`Valid`, `Dirty`, `Read/Write`). Rounded cleanly to whole bytes, that is **2 bytes (16 bits)** minimum or **4 bytes (32 bits)** word-aligned.
- **Total Ledger Size** = `2^20 rows × 2 B = 2 MB` (tight) or `2^20 × 4 B = 4 MB` (standard 32-bit PTE)!

## Three-Line Exam Formula Sheet

1. **Page Offset Bits:** $p = \log_2(\text{Page Size})$ *(e.g., $4\text{ KB} = 2^{12} \implies 12\text{ bits}$)*
2. **Page Table Rows (Entries):** $N_{\text{PTE}} = \dfrac{2^{\text{Virtual Bits}}}{\text{Page Size}} = 2^{V - p}$
3. **Frame Bits per Entry:** $f = \log_2\!\left(\dfrac{\text{Physical RAM}}{\text{Page Size}}\right) \implies \text{PTE Size} = \lceil (f + \text{flags}) / 8 \rceil \text{ bytes}$

## Classic Exam Traps

- **The #1 Trap (Rows From Physical RAM):** Students often divide `Physical RAM / Page Size` to count Page Table entries — **WRONG!** That gives the number of *physical frames* (used only for entry width, or for an *Inverted* Page Table). A standard Page Table ALWAYS has one row per **Virtual Page**!
- **Per-Process Trap:** Every running process gets its **own** Page Table — that is why 2–4 MB per flat page table explodes in multi-process systems and motivates **Multi-Level Page Tables**.
