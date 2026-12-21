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
quickSummary: "1. Virtual Address Space (2^32 B) / Page Size (4 KB = 2^12 B) = 2^20 (1,048,576) virtual pages, so a flat page table MUST have 2^20 Page Table Entries (PTEs).\n2. Physical RAM (64 MB = 2^26 B) / Frame Size (2^12 B) = 2^14 (16,384) physical frames, requiring 14 bits per Physical Frame Number (PFN).\n3. Adding control flags and byte/word alignment gives 2 bytes/PTE (16 bits -> 2^20 * 2 B = 2 MB compact minimum) or 4 bytes/PTE (32-bit word-aligned standard -> 2^20 * 4 B = 4 MB)."
memoryHook: "In the hotel ledger: brochure suites set the ROWS (2^32 / 2^12 = 2^20 rows), real resort rooms set each row's WIDTH (14 room bits + checkboxes -> 2 bytes = 2 MB compact, or 4 bytes = 4 MB standard)."
version: 2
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

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Giant Brochure, Modest Building:** Imagine a nationwide hotel reservation network managing a mid-sized physical resort. The booking brochure lets travel agents refer to over a million numbered luxury suites so every tour group gets its own huge, clean numbering plan on paper -- even though the actual brick-and-mortar resort contains only 16,384 real rooms. Every brochure suite and every real resort room shares the exact same floor plan containing 4,096 numbered seat positions inside.

**Scene 2 -- Sizing the Front-Desk Master Ledger:** Whenever a guest walks up with a brochure suite number and an exact seat position, the receptionist keeps the seat position untouched and flips open a front-desk lookup ledger to translate the brochure suite number into a real building room number. Two completely separate quantities determine how thick and heavy that ledger becomes:
- First, **how many rows** must the ledger hold? One dedicated row for every possible *brochure suite* -- not merely for the real rooms -- so the clerk can jump directly to any brochure suite's row in a single step without hunting.
- Second, **how wide** must each row be? Wide enough to write down any of the 16,384 *real building room numbers*, plus a few tiny status checkboxes (such as "currently loaded" or "recently edited"). Because ledger sheets are printed in standard column sizes, the clerk rounds that room-number space plus checkboxes up to the neatest compact column width -- or to a full standard office column width for extra security and tracking stamps.

**Scene 3 -- Why Flat Ledgers Overflow the Lobby:** Multiplying over a million rows by each row's column width creates a bulky binder for just one tour group. If a hundred tour groups each kept their own flat binder on the counter simultaneously, the ledgers alone would overflow the entire hotel lobby!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Giant brochure catalog of over a million numbered suites | **32-Bit Virtual Address Space** ($2^{32}\text{ B} = 4\text{ GB}$ addressable per process). |
| Actual brick-and-mortar resort with 16,384 real rooms | **64 MB Physical Memory (RAM)** ($2^{26}\text{ B}$, split into $2^{14} = 16,384$ physical frames). |
| Identical 4,096 seat positions inside every suite and room | **Page / Frame Size ($4\text{ KB} = 2^{12}\text{ B}$)** -- lower `12 bits` form the unchanged Page Offset. |
| Front-desk master translation ledger | **Single-Level (Flat) Page Table** -- translates Virtual Page Number (VPN) $\to$ Physical Frame Number (PFN). |
| One dedicated row for every brochure suite | **Number of Page Table Entries (PTEs)** -- $2^{32} / 2^{12} = 2^{20} = 1,048,576$ entries. |
| Real room number written inside each row | **Physical Frame Number (PFN)** -- $\log_2(2^{14}) = 14\text{ bits}$ wide. |
| Tiny status checkboxes ("loaded", "edited", "access rule") | **PTE Control / Flag Bits** -- Valid/Present, Dirty/Modified, Protection (`R/W/X`), Reference bits. |
| Compact column width vs. standard full office column width | **Byte-Aligned PTE (2 B = 16 b $\to$ 2 MB)** vs. **32-Bit Word-Aligned PTE (4 B = 32 b $\to$ 4 MB)**. |
| 100 tour-group binders overflowing the hotel lobby | **Per-Process Page Table Overhead** -- motivates Multi-Level or Inverted Page Tables. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Given Parameters (Converted to Powers of 2)
- **Physical Memory Size:** $64\text{ MB} = 2^6 \times 2^{20}\text{ B} = 2^{26}\text{ bytes}$
- **Virtual Address Space:** $32\text{-bit address} \implies 2^{32}\text{ bytes} = 4\text{ GB}$
- **Page Size (= Frame Size):** $4\text{ KB} = 2^2 \times 2^{10}\text{ B} = 2^{12}\text{ bytes}$ (`12` page-offset bits)

### Address Translation & Bit-Split Diagram

```text
32-bit Virtual Address:
+-------------------------------------+------------------------+
|   Virtual Page Number (VPN): 20 b   |   Page Offset: 12 b    |
+-------------------------------------+------------------------+
              |                                   |
              v  (indexes 2^20 rows directly)     |
+-----------------------------------------------+ |
| Page Table [0 .. 2^20 - 1]:                   | |
|   Each PTE = [ PFN: 14 bits | Control Flags ] | |
+-----------------------------------------------+ |
              |                                   |
              v                                   v
26-bit Physical Address:
+--------------------------+------------------------+
| Physical Frame (PFN): 14b|   Page Offset: 12 b    |
+--------------------------+------------------------+
```

### Step-by-Step Mathematical Proof

#### Step 1: Calculate the Number of Page Table Entries (Rows)
A single-level page table holds **one entry per virtual page**:

$$\text{Number of Virtual Pages (PTEs)} = \frac{\text{Virtual Address Space}}{\text{Page Size}} = \frac{2^{32}\text{ bytes}}{2^{12}\text{ bytes}} = 2^{20} = 1,048,576\text{ PTEs}$$

#### Step 2: Calculate the Physical Frame Number (PFN) Width
Physical memory is partitioned into frames of the exact same size (`4 KB`):

$$\text{Number of Physical Frames} = \frac{\text{Physical Memory Size}}{\text{Frame Size}} = \frac{2^{26}\text{ bytes}}{2^{12}\text{ bytes}} = 2^{14} = 16,384\text{ frames}$$

Therefore, uniquely identifying any physical frame requires:

$$\text{PFN Bits} = \log_2(2^{14}) = 14\text{ bits}$$

#### Step 3: Determine Each PTE Width and Total Page Table Size
Because modern hardware addresses memory in whole bytes (and typically power-of-2 word sizes) and every PTE also stores mandatory control flags (Valid/Present, Dirty/Modified, Protection `R/W/X`, Referenced, Cache-Disable):

1. **Compact Byte-Aligned Minimum (2 Bytes = 16 Bits per PTE):**
   - `14` PFN bits + `2` control bits (e.g., Valid + Dirty) = `16 bits` = **2 bytes/entry**.
   $$\text{Page Table Size} = 2^{20}\text{ entries} \times 2\text{ bytes} = 2^{21}\text{ bytes} = \mathbf{2\text{ MB}}$$

2. **Standard 32-Bit Word-Aligned Architecture (4 Bytes = 32 Bits per PTE -- e.g., x86 32-bit OS):**
   - `14` PFN bits + rich protection/reference/user-supervisor/caching flags aligned to a 32-bit machine word = **4 bytes/entry**.
   $$\text{Page Table Size} = 2^{20}\text{ entries} \times 4\text{ bytes} = 2^{22}\text{ bytes} = \mathbf{4\text{ MB}}$$

3. **Raw Theoretical Lower Bound (No Flags, No Byte Alignment -- Reference Only):**
   - $2^{20}\text{ entries} \times 14\text{ bits} = 14\text{ Mbits} = \frac{14}{8}\text{ MB} = 1.75\text{ MB}$ *(impractical on byte-addressed hardware)*.

### Comparison Summary Table

| PTE Assumption | Bits / Bytes per PTE | Calculation | Resulting Page Table Size |
|---|---|---|---|
| **Raw PFN bits only** *(theoretical)* | 14 bits (1.75 B) | $2^{20} \times 14 / 8$ | `1.75 MB` *(not byte-aligned)* |
| **Compact byte-aligned** *(minimum practical)* | 16 bits (**2 B**) | $2^{20} \times 2\text{ B}$ | **`2 MB`** |
| **Standard 32-bit word-aligned** *(real OSes)* | 32 bits (**4 B**) | $2^{20} \times 4\text{ B}$ | **`4 MB`** |

### Why This Works & Why Not

- **Why Rows Depend ONLY on Virtual Space (Not Physical RAM):** The MMU indexes the page table directly as a flat array `PageTable[VPN]` in $O(1)$ hardware time. Because any of the $2^{20}$ virtual pages can be referenced by a process, every possible VPN must have a slot -- even if most slots are currently marked `Valid = 0`. Physical RAM determines *only* how many bits are needed to name a destination frame inside each slot.
- **Why Unpadded 14-Bit Entries Are Not Used:** CPUs fetch memory efficiently in whole bytes and aligned 16-bit/32-bit words; moreover, without at least a **Valid** bit and **Dirty/Protection** bits, the OS cannot detect page faults, enforce read-only memory, or know whether a swapped-out page needs writing back to disk.
- **Why Flat Page Tables Break Down at Scale:** Notice that `2 MB` to `4 MB` is required **per process**. With just 32 concurrent processes, flat page tables would consume `64–128 MB` -- matching or exceeding the entire `64 MB` of physical RAM! Real operating systems solve this with **Multi-Level Page Tables** (allocating second-level tables only for active virtual regions) or **Inverted Page Tables** (one entry per *physical frame*, $2^{14}$ entries globally, shared across all processes).

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Writing Checklist
1. Convert every given value cleanly to **powers of 2** first (`64 MB = 2^26 B`, `32-bit = 2^32 B`, `4 KB = 2^12 B`).
2. Compute **Step 1** ($\text{PTEs} = 2^{32} / 2^{12} = 2^{20} = 1,048,576$) and **Step 2** ($\text{Frames} = 2^{26} / 2^{12} = 2^{14} \implies 14\text{ PFN bits}$).
3. Show the **2 MB** result (16-bit = 2-byte byte-aligned PTE with 2 flag bits) **and** clearly mention the **4 MB** result (32-bit = 4-byte standard word-aligned PTE), so your answer matches both compact-minimum and real-OS grading keys.
4. Draw the 3-line bit-split diagram (`20b VPN + 12b Offset -> 14b PFN + 12b Offset`) for guaranteed full marks.

### High-Yield Exam Traps
- **Trap 1 -- Dividing Physical RAM Instead of Virtual Space for Row Count:** The #1 killer mistake! Computing $64\text{ MB} / 4\text{ KB} = 2^{14}$ gives the number of **physical frames** (determining entry *width*), NEVER the number of **page table entries** (unless the question specifically asks for an *Inverted* Page Table).
- **Trap 2 -- Reporting `1.75 MB` as the Final Practical Answer:** Always explain why 14 bits must be rounded up to at least **2 bytes (16 bits)** for byte alignment and mandatory Valid/Dirty control flags (`2 MB`), or **4 bytes (32 bits)** on standard 32-bit systems (`4 MB`).
- **Trap 3 -- Forgetting That Page Table Size Is Per Process:** A flat page table is allocated independently for **each running process**, which is why even `2–4 MB` quickly overwhelms `64 MB` of RAM without multi-level paging.
