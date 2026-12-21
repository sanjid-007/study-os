---
id: bcs45-ict281-q29a
title: Data Structures Used in Operating System File System Implementation
track: ict
trackLabel: ICT & Computer
subject: operating-systems
subjectLabel: Operating Systems
topic: File System Implementation & Inodes
itemType: written
category: previous-year
examSlug: bcs-45-written-ict-281-2024
examInstitute: 45th BCS (BPSC)
examPost: Written Technical Cadre (ICT-281)
examYear: 2024
examDate: "2024-01-31"
examAuthority: BPSC
questionOrder: 17
hasErrata: false
inMistakeVault: false
quickSummary: "File systems rely on two layers of data structures: On-Disk structures (Boot Control Block, Superblock, Directory Structure, FCB/Inode, Data Blocks, Free-Space Bitmap/List) for permanent organization, and In-Memory structures (Mount Table, Directory Cache, System-Wide & Per-Process Open-File Tables) for fast active access.\nNotice the separation: a Directory maps filename -> inode number, while the Inode stores metadata (permissions, size, timestamps) and pointers to actual Data Blocks."
memoryHook: "Opening a file is like using a library: Superblock = building directory map, Directory = name-to-catalog-ID index, Inode/FCB = catalog card holding shelf pointers, Data Blocks = actual book pages."
version: 1
tags:
  - operating-systems
  - file-system
  - inode
  - superblock
  - fcb
  - bcs-45
  - bpsc
  - written
---

## Problem Statement

What **data structures** are used in **operating system file system implementation**? Describe each clearly.

## Real-Life Story Analogy (Zero Prerequisites)

Imagine managing a giant 100,000-book library on a disk platter. If you dumped all book pages randomly without catalogs, finding `notes.pdf` would take hours! Instead, the OS maintains two sets of records:

1. **Permanent Bookshelves & Ledgers (On-Disk Structures):**
   - **Superblock** = The master plaque at the front door (*"5,000 shelves total, 4 KB per shelf, 1,200 shelves empty"*).
   - **Directory** = An alphabetical sheet mapping human names (`notes.pdf`) to a catalog card number (`Inode #42`).
   - **Inode / FCB (File Control Block)** = Catalog Card #42 listing author/owner, permissions, size, timestamps, and the exact shelf numbers holding the pages (**block pointers**). Notice the filename itself is NOT on the Unix inode — it lives in the directory!
   - **Data Blocks** = The actual pages of the book.
   - **Free-Space Bitmap** = A checklist of `0`s and `1`s showing which shelves are empty for new books.
2. **Librarian's Active Desk Sheets (In-Memory Structures):**
   - When two students open `notes.pdf` at once, the OS caches the catalog card in RAM (**System-Wide Open-File Table**) and gives each student their own bookmark (**Per-Process Open-File Table** storing each reader's current read/write offset!).

## Part 1: On-Disk Data Structures (Persistent Storage)

| Structure | Role & Contents |
|---|---|
| **Boot Control Block (Boot Sector)** | First block of a bootable partition; holds bootloader info needed to load the OS kernel (empty if partition has no OS). |
| **Volume Control Block / Superblock** | Master metadata for the entire partition: total blocks, block size, free-block count, free-inode count, and pointers to free lists (called **Superblock** in Unix/ext4, **Master File Table** header in NTFS). |
| **Directory Structure** | Organizes files hierarchically by mapping human-readable **filenames** to their corresponding **Inode number** (Unix) or FCB pointer (FAT/NTFS). |
| **FCB (File Control Block) / Inode** | Per-file metadata record: file type, owner UID, permissions (`rwx`), size, creation/modification/access timestamps, reference link count, and **direct / indirect pointers** to the file's disk data blocks. |
| **Data Blocks** | Fixed-size disk blocks (commonly `4 KB`) storing the actual binary payload of files and directory entries. |
| **Free-Space Management Structures** | Tracks unallocated disk blocks via a **Bit Vector (Bitmap)** (`0` = free, `1` = used), **Linked Free List**, **Grouping**, or **Counting** (extents). |

## Part 2: In-Memory Data Structures (RAM — Active Access)

1. **Mount Table:** Lists every currently mounted file system, its mount point path (e.g., `/mnt/usb`), and file-system type.
2. **Directory-Structure Cache:** Keeps recently looked-up directory path entries in RAM so repeated path traversals skip slow disk reads.
3. **System-Wide Open-File Table:** Contains one shared copy of the **FCB/Inode** for each currently open file plus an **open count** (how many processes have it open).
4. **Per-Process Open-File Table:** Maintained inside each process's PCB; maps the process's **file descriptor (`fd`)** to an entry in the system-wide table, along with that process's private **current file pointer (read/write offset)** and access mode (`R`/`W`).

## End-to-End File Lookup Flow (`open("/docs/cv.pdf")`)

```text
Process fd table        System-Wide Table          On-Disk Structures
+--------------+       +-----------------+        +-------------------------+
| fd=3 -> ptr  |------>| Inode #42 copy  |<-------| Superblock (FS layout)  |
| offset: 1024 |       | open_count = 1  |        | Directory:              |
+--------------+       +-----------------+        |   "cv.pdf" -> Inode #42 |
                                                  | Inode #42:              |
                                                  |   size, rwx, ptrs ------+--> [Data Block 19]
                                                  |                         +--> [Data Block 84]
                                                  +-------------------------+
```

## Written Exam Angle & MCQ Traps

- **Full-Marks Blueprint:** Explicitly split your answer into **On-Disk Structures** (Superblock, Directory, Inode/FCB, Data Blocks, Free-Space Bitmap) and **In-Memory Structures** (Mount Table, System-Wide & Per-Process Open-File Tables), plus the short `Directory -> Inode -> Data Block` lookup diagram.
- **Classic MCQ Trap #1 (Where Is the Filename Stored in Unix?):** In Unix/Linux file systems (`ext4`, `UFS`), the **filename is stored in the Directory entry, NOT inside the Inode**! That is why **hard links** allow two different filenames in different directories to point to the exact same Inode number.
- **Classic MCQ Trap #2 (Two Open-File Tables):** The **current read/write offset** lives in the **Per-Process** Open-File Table (so Process A and Process B can independently read different positions of the same file), while the file's shared **FCB copy & open count** live in the **System-Wide** Open-File Table.
