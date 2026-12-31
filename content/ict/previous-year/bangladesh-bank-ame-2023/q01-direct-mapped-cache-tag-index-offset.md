---
id: bb-ame-2023-q1
title: Direct-Mapped Cache Tag, Index & Offset Bits (16 KB Cache, 4-Word Blocks, 32-Bit Architecture)
track: ict
trackLabel: ICT & Computer
subject: computer-architecture
subjectLabel: Computer Architecture
topic: Cache Memory Address Mapping
itemType: written
category: previous-year
examSlug: bangladesh-bank-ame-2023
examInstitute: Bangladesh Bank
examPost: Assistant Maintenance Engineer
examYear: 2023
examDate: "2023-02-04"
examAuthority: BIBM
questionOrder: 1
hasErrata: false
inMistakeVault: true
quickSummary: "1. In a 32-bit byte-addressable CPU, 1 word = 4 bytes, so a 4-word block = 16 bytes = 2^4 bytes -> Offset = 4 bits.\n2. Total cache data = 16 KB = 2^14 bytes, giving 2^14 / 2^4 = 2^10 = 1024 blocks -> Index = 10 bits.\n3. Remaining address bits form the Tag = 32 - (10 + 4) = 18 bits (check: 18 + 10 + 4 = 32)."
memoryHook: "In the 1024-Shelf Speed Library, 4 bits pick which of the 16 pages inside a folder you want (Offset), 10 bits pick which of the 1024 shelves to walk to (Index), and the leftover 18 bits check the Sticker Label on the folder (Tag)!"
version: 1
tags:
  - cache-memory
  - direct-mapped-cache
  - tag-index-offset
  - computer-architecture
  - bangladesh-bank
  - bibm
  - written
---

## Problem Statement

Suppose we have a **16 KB** data cache using **direct-mapped** organization with **4-word blocks**. Determine the size (in bits) of the **tag**, **index**, and **offset** fields if we are using a **32-bit architecture**.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- A Fast Front Desk Serving a Giant Warehouse:** Imagine a massive warehouse holding `4 billion` numbered pages (`32`-bit page numbers), and a tiny fast desk right beside the manager that can hold only `16,384` pages at a time. Pages are never moved one by one—they are always bundled in **16-page folders** (`4` four-page booklets per folder).

**Scene 2 -- Slicing Every 32-Digit Page Ticket Into Three Clues:** To store `16,384` pages in `16`-page folders, the front desk has `16,384 / 16 = 1,024` numbered slots (`Slot 0` to `Slot 1023`). When the manager hands the clerk a `32`-bit ticket number for a page, the clerk slices those `32` bits from right to left into three clear parts:
1. **Rightmost `4` bits (Which page inside the 16-page folder?):** Since `2^4 = 16`, four bits pinpoint the exact page (`0..15`) inside the folder!
2. **Middle `10` bits (Which of the 1,024 desk slots to look in?):** Since `2^10 = 1,024`, ten bits send the clerk straight to the single assigned desk slot!
3. **Leftmost `18` bits (Is it actually the right folder?):** Because thousands of warehouse folders share that exact same desk slot, every folder wears an `18`-bit ID sticker on its cover (`32 - 10 - 4 = 18`). If the sticker matches, it's an instant find! If not, the clerk runs to the warehouse to fetch the right folder.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Tiny fast desk beside the manager (`16 KB`) | **Direct-Mapped Cache** (each memory block maps to exactly one fixed cache line). |
| `4` four-page booklets = `16`-page folder | **Cache Block / Line Size** $= 4\text{ words} \times 4\text{ bytes/word} = 16\text{ bytes} = 2^4\text{ bytes}$. |
| `1,024` numbered desk slots | **Number of Cache Blocks (Lines)** $= 16\text{ KB} / 16\text{ B} = 2^{10} = 1024$. |
| Rightmost `4` bits (exact page inside folder) | **Byte Offset Field** $= \log_2(16) = 4\text{ bits}$ (`2`-bit word offset + `2`-bit byte offset). |
| Middle `10` bits (exact desk slot) | **Index Field** $= \log_2(1024) = 10\text{ bits}$. |
| Leftmost `18` bits (ID sticker on folder cover) | **Tag Field** $= 32 - 10 - 4 = 18\text{ bits}$. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Step-by-Step Calculation

Given parameters for a standard **32-bit byte-addressable architecture**:
- **Memory address width:** $32\text{ bits}$
- **Word size:** $32\text{ bits} = 4\text{ bytes}$
- **Cache data size:** $16\text{ KB} = 16 \times 1024\text{ bytes} = 2^4 \times 2^{10} = 2^{14}\text{ bytes}$
- **Block size:** $4\text{ words} = 4 \times 4\text{ bytes} = 16\text{ bytes} = 2^4\text{ bytes}$

#### Step 1: Offset Field Size
The offset identifies a specific byte inside a $16$-byte block:
$$\text{Offset bits} = \log_2(\text{Block size in bytes}) = \log_2(16) = \log_2(2^4) = \mathbf{4\text{ bits}}$$
*(Breakdown: $\log_2(4) = 2\text{ bits}$ for the word within the block + $\log_2(4) = 2\text{ bits}$ for the byte within the word $= 4\text{ bits}$.)*

#### Step 2: Number of Cache Blocks & Index Field Size
$$\text{Number of blocks} = \frac{\text{Cache data size}}{\text{Block size}} = \frac{2^{14}\text{ bytes}}{2^4\text{ bytes/block}} = 2^{10} = 1024\text{ blocks}$$

The index selects one of the $1024$ cache lines:
$$\text{Index bits} = \log_2(\text{Number of blocks}) = \log_2(2^{10}) = \mathbf{10\text{ bits}}$$

#### Step 3: Tag Field Size
The remaining bits of the 32-bit address form the tag:
$$\text{Tag bits} = 32 - (\text{Index bits} + \text{Offset bits}) = 32 - (10 + 4) = \mathbf{18\text{ bits}}$$

### 32-Bit Address Layout Diagram

```text
  Bit 31                   Bit 14  Bit 13         Bit 4  Bit 3      Bit 0
 +-------------------------------+----------------------+----------------+
 |          TAG (18 bits)        |    INDEX (10 bits)   | OFFSET (4 bits)|
 +-------------------------------+----------------------+----------------+
                                                         |Word(2)|Byte(2)|
```

**Verification:** $18 + 10 + 4 = 32\text{ bits}$. Exact match!

### Why This Works & Why Not

- **Why the Index sits in the middle bits instead of the leftmost bits:** Adjacent memory blocks differ in their middle (index) bits, so consecutive blocks map to **different** cache slots instead of constantly kicking each other out—taking full advantage of **spatial locality**!
- **Why you MUST convert "4-word blocks" to bytes before taking $\log_2$:** In a 32-bit byte-addressable CPU, addresses point to **bytes**, not words. Taking $\log_2(4) = 2$ bits directly would miss the 2 byte-within-word bits and produce a wrong Tag (`20` instead of `18`)!
- **What changes if the cache becomes 2-way set-associative instead of direct-mapped?** The number of sets drops by half ($1024 / 2 = 512 = 2^9$), so Index shrinks by $1$ bit (from $10$ to $9$) and Tag grows by $1$ bit (from $18$ to $19$), while Offset stays $4$ bits.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. State assumptions clearly: *"In a 32-bit byte-addressable architecture, 1 word = 4 bytes."*
2. Show powers of 2 cleanly: Cache $= 16\text{ KB} = 2^{14}\text{ B}$; Block $= 4 \times 4 = 16\text{ B} = 2^4\text{ B}$; Blocks $= 2^{14}/2^4 = 2^{10}$.
3. Compute all three fields explicitly: **Offset = 4 bits**, **Index = 10 bits**, **Tag = 18 bits**, and verify $18 + 10 + 4 = 32$.
4. Draw the 3-box 32-bit address division bar (`Tag 18 | Index 10 | Offset 4`).

### High-Yield Exam Traps
1. **Forgetting `1 word = 4 bytes`:** Writing `Block size = 4 bytes` gives `Offset = 2, Index = 12, Tag = 18`—wrong Offset and Index!
2. **Mixing Up Kilobyte Powers:** $1\text{ KB} = 2^{10}$ bytes, so $16\text{ KB} = 2^4 \times 2^{10} = 2^{14}$ bytes (never $16,000$!).
3. **Thinking Cache Size Includes Tag/Valid Bits:** Unless explicitly stated otherwise, *"16 KB of data"* means strictly the **data storage** area (`16 KB`), NOT tag RAM overhead.
