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
quickSummary: "1. File systems split implementation across On-Disk structures (Boot Control Block, Superblock/VCB, Directory Structure, FCB/Inode, Data Blocks, Free-Space Bitmap/List) for persistent storage and In-Memory structures (Mount Table, Directory Cache, System-Wide & Per-Process Open-File Tables) for fast active access.\n2. In Unix-style file systems, the Directory maps filename -> inode number, while the Inode stores metadata (permissions, size, timestamps) and block pointers -- enabling hard links without duplicating data.\n3. Two open-file tables prevent reader collisions: the System-Wide table caches the shared FCB and open count, while each Per-Process table holds that process's private read/write file offset."
memoryHook: "In the giant city archive, the Superblock is the entrance inventory board, the Directory maps titles to catalog cards, the Inode is the catalog card holding shelf numbers, and each visitor gets a private Per-Process bookmark slip!"
version: 2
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

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- The Permanent Archive Ledgers:** Imagine running a gigantic city archive containing a hundred thousand loose-leaf binders spread across thousands of wooden shelves. If clerks stacked loose pages randomly, nobody could ever reassemble a single document. Instead, the archive maintains six permanent records inside the building itself. First, an opening plaque at the main entrance gives startup instructions for waking up the central office each morning. Beside it hangs a master inventory board listing total shelves, shelf capacity, and how many vacant shelves remain. An alphabetical title index maps every document's everyday name to a unique catalog card number. That catalog card never even prints the document's name -- instead it records the owner, viewing rules, length, last-edited date, and the exact shelf numbers holding the document's actual loose pages. Finally, a wall grid of empty and filled checkboxes lets clerks immediately spot free shelves for newly arriving binders.

**Scene 2 -- The Front Desk's Active Workbooks:** Walking to the back shelves every time a visitor flips a single page would be unbearably slow. So the front desk keeps four live workbooks right on its counter: a roster showing which annex wings are currently unlocked and attached, a quick notepad caching recently looked-up titles, a shared master clipboard holding one active copy of every open catalog card along with a headcount of current readers, and a personal bookmark slip handed to each individual visitor showing their own exact current page so two people can read different chapters of the exact same binder at the same time.

**Scene 3 -- Why Separating Title From Catalog Card Matters:** Because the document's everyday name lives only in the title index and not on the catalog card, two different departments can list the same report under two different titles pointing to the exact same catalog card -- without wasting shelf space copying a single page.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Main-entrance startup plaque waking up the central office | **Boot Control Block (Boot Sector)** -- first block of a bootable volume holding bootloader instructions to load the OS. |
| Master inventory board (total shelves, capacity, free count) | **Volume Control Block (VCB) / Superblock** -- partition-wide metadata (block size, total/free blocks, free inodes). |
| Alphabetical title index mapping everyday name -> card number | **Directory Structure** -- maps human-readable filenames to their **Inode number** (Unix) or FCB pointer. |
| Catalog card (owner, rules, size, dates, exact shelf list) | **File Control Block (FCB) / Inode** -- per-file metadata plus direct and indirect pointers to disk blocks. |
| Actual loose-leaf pages sitting on numbered wooden shelves | **Data Blocks** -- fixed-size storage blocks (typically `4 KB`) holding raw file and directory contents. |
| Wall grid of empty/filled checkboxes tracking vacant shelves | **Free-Space Management Structure** -- tracks unallocated blocks via a **Bitmap (Bit Vector)**, Free List, Grouping, or Counting. |
| Roster of currently unlocked and attached annex wings | **Mount Table** -- in-memory list of all mounted file systems, mount points (e.g., `/mnt/usb`), and FS types. |
| Quick front-desk notepad of recently looked-up titles | **Directory-Structure Cache** -- caches recent path lookups in RAM to avoid repeated disk seeks. |
| Shared master clipboard holding active card + reader headcount | **System-Wide Open-File Table** -- holds one shared in-memory FCB/Inode copy per open file plus its `open_count`. |
| Personal bookmark slip tracking each visitor's exact page | **Per-Process Open-File Table** -- inside each PCB; maps file descriptor (`fd`) to the system-wide entry plus private read/write offset. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

Operating system file systems organize data across **two complementary layers**: **On-Disk (Persistent)** structures that survive power loss, and **In-Memory (Volatile RAM)** structures that accelerate active file operations.

### Part 1: On-Disk Data Structures (Persistent Storage)

| Data Structure | Detailed Role & Stored Contents |
|---|---|
| **Boot Control Block (Boot Block / Partition Boot Sector)** | Contains bootstrap code required to load the OS kernel from that volume (empty if the partition does not hold an OS). |
| **Volume Control Block / Superblock** | Stores volume-wide layout metadata: total block count, block size, free-block count, free-FCB/inode count, and pointers to free-space structures (called **Superblock** in Unix/ext4, **Master File Table** metadata in NTFS). |
| **Directory Structure** | Provides hierarchical naming by storing `(filename, inode_number)` pairs (or FCB references), organized as linear lists, hash tables, or B-trees for fast lookup. |
| **File Control Block (FCB) / Inode** | Stores all per-file attributes except the Unix filename: file type, owner UID/GID, access permissions (`rwx`), byte size, timestamps (`atime`, `mtime`, `ctime`), hard-link count, and **block allocation pointers** (direct, single-indirect, double-indirect, and triple-indirect pointers). |
| **Data Blocks** | Fixed-size contiguous disk units (commonly `4 KB`) holding the actual binary data of regular files and directory tables. |
| **Free-Space Management Structures** | Tracks available blocks for fast allocation using a **Bit Vector / Bitmap** (`0` = free, `1` = allocated), **Linked Free List**, **Grouping**, or **Counting (Extents)**. |

### Part 2: In-Memory Data Structures (RAM -- Active Access)

1. **Mount Table:** Records every mounted volume, its mount-point path in the global tree, file-system type (`ext4`, `NTFS`, `FAT32`), and a pointer to its in-memory Superblock.
2. **Directory-Structure Cache:** Stores recently traversed directory entries in RAM so repeated lookups like `/usr/bin/python` complete in nanoseconds without touching disk.
3. **System-Wide Open-File Table:** Contains one shared copy of the **Inode / FCB** for every currently open file across the OS, along with the **open reference count** (`open_count`) and lock state.
4. **Per-Process Open-File Table:** Stored inside each process's Process Control Block (PCB). Indexed by an integer **File Descriptor (`fd`)** (e.g., `0=stdin`, `1=stdout`, `2=stderr`, `3=user file`), each slot holds a pointer to the System-Wide table entry, the process's access mode (`R`/`W`), and its private **current read/write file offset**.

### Step-by-Step Walkthrough: What Happens During `open("/docs/cv.pdf")` & `read()`?

```text
Per-Process Table (PID 105)     System-Wide Table          On-Disk File System
+-----------------------+      +------------------+      +---------------------------+
| fd=3                  |      | Slot #7:         |      | Superblock (FS layout)    |
|  mode: O_RDONLY       |----->|  Inode #42 copy  |<-----| Directory "/docs":        |
|  offset: 1024 bytes   |      |  open_count = 2  |      |   "cv.pdf" -> Inode #42   |
+-----------------------+      +------------------+      | Inode #42:                |
                                       ^                 |   size, rwx, links=1      |
Per-Process Table (PID 210)            |                 |   ptr[0] -----------------+--> [Block 19]
+-----------------------+              |                 |   ptr[1] -----------------+--> [Block 84]
| fd=4                  |--------------+                 +---------------------------+
|  mode: O_RDONLY       |
|  offset: 0 bytes      |
+-----------------------+
```

1. **Path Resolution:** The OS checks the **Mount Table** and **Directory Cache** (falling back to on-disk **Directory** blocks) to map `"/docs/cv.pdf"` $\to$ `Inode #42`.
2. **Metadata Load:** The OS copies `Inode #42` from disk into the **System-Wide Open-File Table** (or increments `open_count` if another process already opened it).
3. **Descriptor Creation:** The OS allocates an entry (`fd=3`) in the calling process's **Per-Process Open-File Table** with `offset = 0` pointing to the system-wide slot.
4. **Fast Subsequent `read()`:** When `read(fd=3, buf, 1024)` runs, the OS skips the directory completely -- following `fd=3 -> System-Wide Inode #42 -> ptr[0] -> Data Block 19`, then advancing `PID 105`'s private offset to `1024` while `PID 210`'s offset stays untouched at `0`!

### Why This Works & Why Not

- **Why Separate On-Disk and In-Memory Structures?** Disk seeks are thousands of times slower than RAM lookups. Caching the Superblock, Directory paths, and open Inodes in RAM avoids re-traversing disk paths on every `read()`/`write()` call.
- **Why Two Open-File Tables Instead of One?** If the OS kept only a single System-Wide table with one shared offset, two independent processes reading the same log file simultaneously would constantly overwrite each other's reading position. Conversely, if there were only Per-Process tables with no System-Wide table, the OS could not track `open_count` or synchronize shared metadata cleanly.
- **Why Separating Directory Names From Inodes Works:** Storing filenames solely in Directory entries lets multiple hard links share one Inode (`link_count = 2`) with zero data duplication, and allows instant `rename()` operations by editing directory entries without touching data blocks.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Writing Checklist
1. Explicitly divide your answer into **two clear sections**: **On-Disk Structures** (6 items: Boot Control Block, Superblock, Directory, FCB/Inode, Data Blocks, Free-Space Bitmap/List) and **In-Memory Structures** (4 items: Mount Table, Directory Cache, System-Wide Open-File Table, Per-Process Open-File Table).
2. Draw the compact **`Per-Process fd -> System-Wide Table -> Directory -> Inode -> Data Blocks`** flow diagram.
3. Explicitly note that in Unix/Linux, the **filename lives in the Directory, while metadata + block pointers live in the Inode**.

### High-Yield Exam Traps
- **Trap 1 -- Putting the Filename Inside the Unix Inode:** Classic MCQ trap! In Unix/Linux (`ext4`, `UFS`), the **filename is NOT stored inside the Inode** -- it is stored in the Directory entry mapping `filename -> inode_number`.
- **Trap 2 -- Misplacing the Current File Offset:** The **read/write offset** belongs in the **Per-Process Open-File Table**, whereas the shared FCB copy and `open_count` belong in the **System-Wide Open-File Table**.
- **Trap 3 -- When Is a Deleted File's Space Actually Freed?** Removing a filename (`unlink`) decrements `link_count`, but the OS frees the Inode and Data Blocks **only when BOTH `link_count == 0` AND `open_count == 0`** (no running process still holds it open).
