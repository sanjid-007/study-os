---
id: bcs45-ict281-q30c
title: Virtual Memory Page Table Size Calculation (64 MB RAM, 32-Bit Virtual Address, 4 KB Page)
track: ict
trackLabel: ICT & Computer
subject: operating-systems
subjectLabel: Operating Systems
topic: Virtual Memory & Page Table Math
itemType: written
category: previous-year
examSlug: bcs-45-written-ict-281-2024
examInstitute: 45th BCS (BPSC)
examPost: Written Technical Cadre (ICT-281)
examYear: 2024
examDate: "2024-01-31"
examAuthority: BPSC
questionOrder: 21
hasErrata: false
inMistakeVault: true
quickSummary: "With a 32-bit virtual address (4 GB) and 4 KB (2^12 B) page size, a process needs 2^32 / 2^12 = 2^20 (1,048,576) Page Table Entries (PTEs).\nWith 64 MB (2^26 B) physical RAM, there are 2^26 / 2^12 = 2^14 frames (14 bits per frame number); rounding each PTE to 16 bits (2 bytes, leaving 2 bits for Valid/Dirty flags) gives 2^20 * 2 B = 2 MB (or 4 MB if word-aligned to 4 bytes/PTE on a 32-bit OS)."
memoryHook: "Page Table Size = (# Virtual Pages) x (Bytes per PTE). Virtual bits give the ROWS (2^32 / 2^12 = 2^20 rows); Physical RAM gives the WIDTH of each row (2^26 / 2^12 = 14 frame bits -> 2 B tight = 2 MB, or 4 B word-aligned = 4 MB)!"
version: 1
tags:
  - operating-systems
  - virtual-memory
  - paging
  - page-table
  - numerical
  - bcs-45
  - bpsc
  - written
---

## Problem Statement

Consider a machine with **64 MB of physical memory** and a **32-bit virtual address space**. If the **page size is 4 KB**, what is the **approximate size of the page table**?

## Real-Life Story Analogy (Zero Prerequisites)

Imagine a mega-hotel chain where **virtual reservations** can reference up to **1 million room blueprints** (`2^20` virtual pages), even though your actual hotel building only has **16,384 physical rooms** (`2^14` physical frames).

To map every virtual page to its real physical room, the front desk keeps a big lookup notebook — the **Page Table**:
- **How many rows are in the notebook?** One row for every possible **virtual page** = $2^{32} / 2^{12} = 2^{20}$ rows (~1 million rows!).
- **How wide is each row?** Wide enough to write down any **physical room number** (`0` to `16,383` needs **14 bits**) plus tiny status checkboxes (Valid/Dirty/Protection). Rounding 14 bits up to clean byte boundaries gives **2 bytes (16 bits)** minimum — or **4 bytes (32 bits)** on standard 32-bit CPUs.
- **Total notebook size** = `Rows × Width` = `2^20 × 2 bytes = 2 MB` (tight byte-aligned) or `2^20 × 4 bytes = 4 MB` (standard 32-bit word-aligned)!

## Step-by-Step Mathematical Derivation

### Given Parameters (Converted to Powers of 2)
- **Physical Memory Size:** $64\text{ MB} = 2^6 \times 2^{20}\text{ B} = 2^{26}\text{ bytes}$
- **Virtual Address Space:** $32\text{-bit address} \implies 2^{32}\text{ bytes} = 4\text{ GB}$
- **Page Size (= Frame Size):** $4\text{ KB} = 2^2 \times 2^{10}\text{ B} = 2^{12}\text{ bytes}$ (12 offset bits)

### Address Breakdown Diagram

```text
32-bit Virtual Address:
+-------------------------------------+------------------------+
|   Virtual Page Number (VPN): 20 b   |   Page Offset: 12 b    |
+-------------------------------------+------------------------+
              |
              v  (indexes 2^20 rows in Page Table)
+--------------------------------------------------------------+
| PTE [0 .. 2^20 - 1]:  [ Physical Frame Number: 14 b | Flags] |
+--------------------------------------------------------------+
              |
              v
26-bit Physical Address:
+--------------------------+------------------------+
| Physical Frame (PFN): 14b|   Page Offset: 12 b    |
+--------------------------+------------------------+
```

### Step 1: Number of Page Table Entries (Rows)

$$\text{Number of Virtual Pages (PTEs)} = \frac{\text{Virtual Address Space}}{\text{Page Size}} = \frac{2^{32}}{2^{12}} = 2^{20} = 1,048,576\text{ entries}$$

### Step 2: Bits Needed per Frame Number (Row Width)

$$\text{Number of Physical Frames} = \frac{\text{Physical Memory Size}}{\text{Frame Size}} = \frac{2^{26}}{2^{12}} = 2^{14} = 16,384\text{ frames}$$

Therefore, storing a Physical Frame Number (PFN) requires at least **$\log_2(2^{14}) = 14\text{ bits}$**.

### Step 3: Approximate Page Table Size

Because computers address memory in whole bytes (and typically power-of-2 word sizes) and every PTE also stores control bits (Valid/Present, Dirty/Modified, Protection R/W/X):

- **Tight Byte-Aligned PTE (Minimum Practical Size = 16 bits = 2 Bytes):**
  14 frame bits + 2 control bits (e.g., Valid + Dirty) = 16 bits = **2 bytes/entry**.
  $$\text{Page Table Size} = 2^{20}\text{ entries} \times 2\text{ bytes} = 2^{21}\text{ bytes} = \mathbf{2\text{ MB}}$$

- **Standard 32-Bit Word-Aligned PTE (4 Bytes/Entry — e.g., x86 32-bit OS):**
  14 frame bits + protection/reference/cache/user-supervisor flags padded to a 32-bit machine word = **4 bytes/entry**.
  $$\text{Page Table Size} = 2^{20}\text{ entries} \times 4\text{ bytes} = 2^{22}\text{ bytes} = \mathbf{4\text{ MB}}$$

*(Pure raw theoretical bit count without flags/byte-padding: $2^{20} \times 14\text{ bits} = 1.75\text{ MB}$.)*

## Written Exam Angle & MCQ Traps

- **Full-Marks Blueprint:** Always show all three steps clearly in powers of 2 ($2^{32}/2^{12} = 2^{20}$ entries; $2^{26}/2^{12} = 2^{14}$ frames $\implies 14\text{ bits}$), then conclude **2 MB** (16-bit byte-aligned PTE) and briefly note **4 MB** (32-bit word-aligned PTE). That covers both academic and OS-systems grading keys!
- **Deadly Trap #1 (Dividing Physical RAM Instead of Virtual Space for Entries):** A single-level page table ALWAYS has one row per **VIRTUAL page** ($2^{20}$), NOT per physical frame ($2^{14}$)! Physical memory size controls only the **width of each entry (PFN bits)**, never the number of entries!
- **Trap #2 (Why Multi-Level Page Tables Exist):** Notice that `2–4 MB` is required **per process** — with 100 running processes, flat page tables would eat `200–400 MB`, exceeding the machine's entire `64 MB` RAM! That is why real OSes use **Multi-Level Page Tables** or **Inverted Page Tables**.
