---
id: sgfl-2023-q2
title: Total Number of Pages for 4 KB Page Size and 32-Bit Address Space
track: ict
trackLabel: ICT & Computer
subject: operating-systems
subjectLabel: Operating Systems
topic: Virtual Memory & Paging Calculations
category: previous-year
itemType: written
difficulty: medium
examSlug: sgfl-ae-it-2023
examInstitute: SGFL
examPost: Assistant Engineer (IT)
examYear: 2023
examAuthority: BUET
questionOrder: 2
version: 1
hasErrata: false
inMistakeVault: true
quickSummary: |-
  A standard 32-bit byte-addressable virtual address space holds 2^32 bytes (4 GB).
  With a 4 KB page size (= 4 * 1024 = 2^12 bytes -> 12 offset bits), the page number takes 32 - 12 = 20 bits, giving 2^32 / 2^12 = 2^20 = 1,048,576 pages (1M pages)!
  NEVER multiply 4 KB by 8 into bits — standard OS address spaces count BYTES, not bits!
memoryHook: "4 KB = 2^12 bytes (12 offset bits); 32 - 12 = 20 page bits -> 2^20 = 1,048,576 (1 Million) pages — keep BOTH numerator and denominator in BYTES!"
tags:
  - paging
  - virtual-memory
  - operating-systems
  - memory-addressing
---

## Problem Statement

Find out the **total number of pages** when the page size is **$4\text{ KB}$** and the logical (virtual) address space is **$32\text{ bits}$** (byte-addressable).

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine printing a gigantic reference encyclopedia that holds exactly **$2^{32}$ letters (bytes)** in total — about **4 billion bytes (4 GB)**.

Every single printed page of the book fits exactly **$4\text{ KB} = 4{,}096$ bytes ($2^{12}$ bytes)** neatly on it.

How many pages are in the entire encyclopedia? Just divide total bytes by bytes per page!
$$\text{Total Pages} = \frac{2^{32}\text{ bytes}}{2^{12}\text{ bytes per page}} = 2^{32 - 12} = 2^{20} = \mathbf{1{,}048{,}576\text{ pages!}}$$

Every 32-bit address ticket splits cleanly into two parts: the **last 12 bits** pick the exact byte inside a page (`0` to `4,095`), and the **first 20 bits** pick which of the **`1,048,576` pages** to open!

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
| --- | --- |
| Total letters in the encyclopedia ($2^{32}$ bytes = 4 GB) | **32-Bit Byte-Addressable Virtual Address Space** |
| Bytes fitting on one page ($4\text{ KB} = 2^{12}$ bytes) | **Page Size** -> **$d = 12$ Page Offset Bits** |
| Leftover bits picking which page ($32 - 12 = 20$ bits) | **Page Number ($p = 20$ bits)** |
| Total pages in the encyclopedia ($2^{20}$) | **Total Pages / Page Table Entries $= 1{,}048{,}576$ (1M)** |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Exact Step-by-Step Derivation
1. **Virtual Address Space Size (32-bit byte-addressable):**
   $$\text{Address Space} = 2^{32}\text{ bytes} = 4\text{ GB}$$
2. **Page Size in Bytes:**
   $$\text{Page Size} = 4\text{ KB} = 4 \times 1024\text{ bytes} = 2^2 \times 2^{10}\text{ bytes} = \mathbf{2^{12}\text{ bytes}}$$
   So the **page offset** uses **$d = 12\text{ bits}$**.
3. **Page Number Bits:**
   $$p = 32 - 12 = \mathbf{20\text{ bits}}$$
4. **Total Number of Pages:**
   $$\text{Total Pages} = \frac{\text{Virtual Address Space}}{\text{Page Size}} = \frac{2^{32}\text{ bytes}}{2^{12}\text{ bytes}} = 2^{20} = \mathbf{1{,}048{,}576\text{ pages}} \quad (1\text{ M pages})$$

### Logical Address Split Diagram
```text
+-----------------------------------+------------------------+
|       Page Number (p = 20 bits)   |  Page Offset (12 bits) |
|      2^20 = 1,048,576 pages       |  2^12 = 4,096 bytes    |
+-----------------------------------+------------------------+
 <---------------------- 32 bits --------------------------->
```

### Why This Works & Why Not
- **CRITICAL Unit Trap (Why $131{,}072$ is WRONG!):** Multiplying $4\text{ KB} \times 8 = 32{,}768\text{ bits} = 2^{15}$ and then dividing $2^{32} / 2^{15} = 2^{17} = 131{,}072$ mixes **bytes** in the numerator ($2^{32}$ byte addresses) with **bits** in the denominator! Modern CPUs (x86, ARM, MIPS, RISC-V) are **byte-addressable**, so BOTH address space and page size MUST stay in **bytes**: $2^{32}\text{ B} / 2^{12}\text{ B} = \mathbf{2^{20} = 1{,}048{,}576}$!

## 4. Written Exam Blueprint & Common Traps

1. **Write all 4 crisp steps:** Address space = $2^{32}\text{ B}$, Page size = $4\text{ KB} = 2^{12}\text{ B}$, Page bits = $32 - 12 = 20$, Total pages = $2^{20} = \mathbf{1{,}048{,}576}$.
2. **Draw the 20-bit | 12-bit address split box** — instant full marks on BUET OS questions!
3. **Classic Trap:** Converting KB into bits (`× 8`) — NEVER multiply by 8 unless a question explicitly says "bit-addressable memory"!
