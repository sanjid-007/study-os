---
id: c2b-oit-2024-q6
title: Total Bits Required for a 16 KB Direct-Mapped Cache (4-Word Blocks, 32-Bit Address)
track: ict
trackLabel: ICT & Computer
subject: computer-architecture
subjectLabel: Computer Architecture
topic: Cache Memory Organization & Bit Overhead Calculation
itemType: written
category: previous-year
examSlug: combined-2-bank-officer-it-2024
examInstitute: Combined 2 Bank (Sonali & Janata)
examPost: Officer (IT)
examYear: 2024
examDate: "2024-10-04"
examAuthority: BIBM
questionOrder: 6
hasErrata: false
inMistakeVault: true
quickSummary: "1. 16 KB cache with 4-word (16-byte) blocks holds 16,384 / 16 = 1,024 blocks -> 4 offset bits, 10 index bits, and 32 - 10 - 4 = 18 tag bits.\n2. Every cache block stores 128 data bits (16 bytes) + 18 tag bits + 1 valid bit = 147 bits per block.\n3. Total cache bits = 1,024 blocks x 147 bits/block = 150,528 bits (131,072 data + 18,432 tag + 1,024 valid)."
memoryHook: "Every shelf slot in a 1,024-slot quick-grab cupboard holds 128 bits of goods PLUS an 18-bit barcode sticker (Tag) PLUS a 1-bit Occupied flag (Valid) = 147 bits x 1,024 = 150,528 bits!"
version: 1
tags:
  - computer-architecture
  - cache-memory
  - direct-mapped-cache
  - tag-index-offset
  - combined-2-bank
  - bibm
  - written
---

## Problem Statement

How many **total bits** are required for a **direct-mapped cache** with **16 KB of data** and **4-word blocks**, assuming a **32-bit address**?

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: The Giant Warehouse and the Quick-Grab Cupboard.** Imagine a massive city warehouse where every tiny item has a **32-digit location code**. Walking all the way to the warehouse takes too long, so a shopkeeper builds a small **quick-grab cupboard** right behind the counter that holds `16,384` items (16 KB) of actual merchandise.

**Scene 2: Packing Boxes Into Numbered Shelves.** The shopkeeper never fetches one tiny item at a time -- he always grabs a **sealed 16-item box** (4 bundles of 4 items each). Dividing `16,384` items by `16` items per box tells him the cupboard has exactly **`1,024` shelves** (numbered `0` to `1,023`).

**Scene 3: Splitting the 32-Digit Location Code.** Look at how the 32-digit warehouse code guides the shopkeeper's eyes in three effortless steps:
- The **last 4 digits** point to which exact item sits inside the 16-item box ($2^4 = 16$).
- The **middle 10 digits** point to which of the `1,024` cupboard shelves that box belongs on ($2^{10} = 1024$).
- The **first 18 digits** (`32 - 10 - 4 = 18`) tell the shopkeeper *which warehouse aisle* that box actually came from, because millions of warehouse boxes all share the same shelf number!

**Scene 4: Counting the Real Space Inside the Cupboard.** Here is the big secret! Each shelf cannot just store the `16` items of merchandise (`128` bits of goods). The shopkeeper must ALSO tape two tiny labels onto every single shelf:
1. An **18-bit barcode sticker** so he knows which warehouse box is currently sitting there, and
2. A **1-bit "Occupied?" green/red switch** so he knows whether the shelf holds real goods or leftover power-on junk.

Add them up on one shelf: `128 + 18 + 1 = 147` bits per shelf. Multiply by all `1,024` shelves, and the cupboard physically requires **`150,528` total bits**!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & Value |
|---|---|
| 32-digit warehouse location code | **32-Bit Byte-Addressable Memory Address** |
| 16-item sealed box (4 bundles $\times$ 4 items) | **Cache Block / Line Size** ($4\text{ words} \times 4\text{ bytes/word} = 16\text{ bytes} = 128\text{ bits}$) |
| 1,024 numbered cupboard shelves | **Number of Cache Blocks** ($16\text{ KB} / 16\text{ B} = 1024 = 2^{10}$ blocks) |
| Last 4 digits picking item inside box | **Byte Offset Field** ($\log_2 16 = 4$ bits) |
| Middle 10 digits picking shelf number | **Index Field** ($\log_2 1024 = 10$ bits) |
| First 18-bit barcode sticker taped to shelf | **Tag Field** ($32 - 10 - 4 = 18$ bits stored per block) |
| 1-bit "Occupied?" green/red switch | **Valid Bit** ($1$ bit stored per block to mark valid data vs. cold/empty line) |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Standard Assumptions (32-Bit Architecture)
- Memory is **byte-addressable**, and $1\text{ word} = 32\text{ bits} = 4\text{ bytes}$.
- $1\text{ KB} = 2^{10}\text{ bytes} = 1024\text{ bytes}$.
- Standard direct-mapped cache metadata per block includes **Tag bits + 1 Valid bit** (write-through policy; no dirty bit).

### Step 1: Calculate Block Size and Number of Blocks

$$\text{Cache Data Size} = 16\text{ KB} = 16 \times 1024\text{ bytes} = 16{,}384\text{ bytes} = 2^{14}\text{ bytes}$$

$$\text{Block Size} = 4\text{ words} \times 4\text{ bytes/word} = 16\text{ bytes} = 2^4\text{ bytes}$$

$$\text{Number of Blocks} = \frac{\text{Cache Data Size}}{\text{Block Size}} = \frac{16{,}384\text{ bytes}}{16\text{ bytes/block}} = \frac{2^{14}}{2^4} = 2^{10} = \mathbf{1{,}024\text{ blocks}}$$

### Step 2: Split the 32-Bit Address into Tag, Index, and Offset

```text
|<-------- 18 bits -------->|<--- 10 bits --->|<- 4 bits ->|
+---------------------------+-----------------+------------+
|            Tag            |      Index      |   Offset   |
+---------------------------+-----------------+------------+
  31                     14  13              4 3          0
                                               [2b word | 2b byte]
```

- **Offset bits:** $\log_2(\text{Block Size in bytes}) = \log_2(16) = \mathbf{4\text{ bits}}$ (2-bit word offset + 2-bit byte offset).
- **Index bits:** $\log_2(\text{Number of Blocks}) = \log_2(1024) = \mathbf{10\text{ bits}}$.
- **Tag bits:** $32 - (\text{Index} + \text{Offset}) = 32 - 10 - 4 = \mathbf{18\text{ bits}}$.

### Step 3: Calculate Total SRAM Bits Stored in the Cache

Each of the $1{,}024$ cache lines physically stores:

| Component | Per-Block Bits | Across All $1{,}024$ Blocks |
|---|---|---|
| **Data** ($16\text{ bytes} \times 8\text{ bits}$) | $128\text{ bits}$ | $1{,}024 \times 128 = 131{,}072\text{ bits}$ |
| **Tag** | $18\text{ bits}$ | $1{,}024 \times 18 = 18{,}432\text{ bits}$ |
| **Valid Bit** | $1\text{ bit}$ | $1{,}024 \times 1 = 1{,}024\text{ bits}$ |
| **Total** | **$147\text{ bits/block}$** | **$1{,}024 \times 147 = \mathbf{150{,}528\text{ bits}}$** |

$$\text{Total Bits} = 131{,}072 + 18{,}432 + 1{,}024 = \mathbf{150{,}528\text{ bits}} \text{ (or } 147\text{ Kbits} = 18.375\text{ KB)}$$

### Why This Works & Why Not

- **Why Index and Offset bits are NOT stored inside the cache:** The **Index** simply selects *which row* of the SRAM array to read (like a row number in an array -- you don't store the index inside the cell itself), and the **Offset** just drives the output multiplexer to pick the requested byte/word inside that block. Only the **Tag**, **Valid bit**, and **Data** must be physically stored!
- **Why overhead is ~14.8% here:** Notice that a "16 KB cache" actually consumes $18.375\text{ KB}$ of physical SRAM transistors because tag + valid metadata adds $19 / 128 \approx 14.8\%$ overhead.
- **What if the cache uses Write-Back policy?** A write-back cache adds `1` **Dirty bit** per block, increasing each line to $148\text{ bits}$ and total size to $1{,}024 \times 148 = 151{,}552\text{ bits}$. Unless "write-back" is explicitly specified, standard exam problems assume write-through ($150{,}528\text{ bits}$).

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Checklist
1. Explicitly state the 32-bit word assumption ($1\text{ word} = 4\text{ bytes}$) and compute $\text{Block Size} = 16\text{ bytes}$ and $\text{Blocks} = 1{,}024$.
2. Draw the **32-bit address layout box** showing `Tag = 18`, `Index = 10`, `Offset = 4`.
3. Compute each storage component separately (`Data = 131,072`, `Tag = 18,432`, `Valid = 1,024`) and sum to **`150,528 bits`**.

### High-Yield Traps to Avoid
1. **Forgetting the 1 Valid Bit per Block:** Skipping the valid bit gives $146 \times 1024 = 149{,}504\text{ bits}$ -- missing $1{,}024$ bits! Always include the Valid bit.
2. **Using Word Offset (2 bits) Instead of Byte Offset (4 bits):** In a 32-bit byte-addressable CPU, a 4-word block holds $16$ bytes, so the full byte offset is $\log_2(16) = 4$ bits (NOT $\log_2(4) = 2$ bits!). Using 2 bits inflates the tag wrongly to 20 bits.
3. **Confusing Bytes and Bits:** Remember to multiply $16\text{ bytes}$ by $8$ to get $128\text{ bits}$ of data per block before adding Tag (18 bits) and Valid (1 bit)!
