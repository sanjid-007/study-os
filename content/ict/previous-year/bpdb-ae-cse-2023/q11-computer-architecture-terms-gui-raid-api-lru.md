---
id: bpdb-2023-q11
title: Core Computer Architecture & Systems Concepts — GUI, RAID, API, and LRU
track: ict
trackLabel: ICT & Computer
subject: computer-architecture
subjectLabel: Computer Architecture
topic: Core Systems Concepts (GUI, RAID, API, LRU)
itemType: written
category: previous-year
examSlug: bpdb-ae-cse-2023
examInstitute: BPDB
examPost: Assistant Engineer (CSE)
examYear: 2023
examDate: "2023-02-24"
examAuthority: BUET
questionOrder: 11
hasErrata: false
inMistakeVault: false
quickSummary: "1. GUI (Graphical User Interface) lets humans control software visually with windows, icons, menus, and buttons instead of text commands.\n2. RAID (Redundant Array of Independent Disks) combines multiple physical drives into one logical unit to boost storage speed (striping) and/or fault tolerance (mirroring/parity).\n3. API (Application Programming Interface) is a defined contract letting two software components talk to each other; LRU (Least Recently Used) is a cache/page replacement policy that evicts the item untouched for the longest time."
memoryHook: "Picture a Modern Office: GUI is the easy touchscreen dashboard on the wall, RAID is keeping photocopied backup cabinets so one broken drawer never loses files, API is the standard order form between departments, and LRU throws out the dustiest unused file when your desk gets full!"
version: 1
tags:
  - gui
  - raid
  - api
  - lru
  - computer-architecture
  - bpdb
  - buet
  - written
---

## Problem Statement

Explain the following four core concepts in computer architecture and systems, and identify how each best serves its specific domain:

- **GUI**
- **RAID**
- **API**
- **LRU**

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Four Completely Different Helpers Inside One Smart Library:** Imagine walking into a modern digital library and meeting four completely different tools—each brilliant at its own specific job:
1. **The Touchscreen Directory Kiosk (GUI):** Instead of forcing visitors to memorize secret librarian codes, a colorful screen shows clear buttons, pictures, and menus anyone can tap right away.
2. **The Multi-Drawer Safe Archive (RAID):** Instead of storing every rare book on one fragile shelf that could collapse and destroy everything, the library spreads chapters across several shelves for fast fetching *and* keeps mirror/parity copies so even if one shelf breaks completely, zero books are lost!
3. **The Standard Inter-Library Request Form (API):** When a mobile app wants to check if a book is in stock, it doesn't rummage blindly through the basement—it submits a neat, standardized request slip at the service window and gets a clean, predictable answer back!
4. **The "Drop the Dustiest Book" Desk Rule (LRU):** A study desk only holds `4` books at once. When you bring a `5th` book and must put one back on the shelf, which one do you return? The book you haven't opened for the **longest time**—because the books you just read a minute ago are the ones you'll probably need again right now!

Notice why asking *"Which of these four is the single best?"* makes no sense unless you name the job—each one solves a totally different layer of computing!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & Primary Domain |
|---|---|
| Colorful touchscreen kiosk with icons & buttons | **GUI (Graphical User Interface)** — Human-Computer Interaction / User Experience. |
| Multi-shelf archive boosting speed & surviving shelf failure | **RAID (Redundant Array of Independent Disks)** — Storage Performance & Fault Tolerance. |
| Standard request slip connecting two separate systems | **API (Application Programming Interface)** — Software Integration & Modularity. |
| Putting back the book untouched for the longest time | **LRU (Least Recently Used)** — Cache & Virtual Memory Page Replacement Algorithm. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Complete Concept Matching & Explanation Table

| Term | Full Form | Core Technical Definition & How It Works | Primary Domain / Best Fit | Concrete Examples |
|---|---|---|---|---|
| **GUI** | **Graphical User Interface** | Visual interface layer enabling users to interact with hardware/software through **WIMP** elements (Windows, Icons, Menus, Pointers/Touch) rather than memorizing command-line syntax. | Human-computer interaction, accessibility, desktop/mobile usability. | Windows Desktop, macOS, Android UI, web dashboards. |
| **RAID** | **Redundant Array of Independent (or Inexpensive) Disks** | Storage virtualization technology combining multiple physical drives into a single logical volume using **striping** (speed), **mirroring** (redundancy), and/or **parity** (fault tolerance). | Server/database storage reliability, high I/O throughput, uptime. | RAID 0 (striping), RAID 1 (mirroring), RAID 5 (distributed parity), RAID 10 (stripe of mirrors). |
| **API** | **Application Programming Interface** | Formal set of protocols, endpoints, functions, and data contracts defining how separate software modules, OS services, or web applications communicate cleanly without exposing internal code. | Software development, OS syscalls, microservices, banking/payment integration. | REST/GraphQL APIs, POSIX OS API, Java Standard Library, bKash/SSLCommerz Payment APIs. |
| **LRU** | **Least Recently Used** | Cache and OS page-replacement policy that evicts the cache line or memory frame that has gone **unused for the longest time**, exploiting **temporal locality** (recently used data is likely to be reused soon). | CPU hardware caches, OS virtual memory, database buffer pools, Redis caches. | 4-way set-associative CPU L1/L2 cache replacement, OS paging, web CDN caching. |

### Why This Works & Why Not

- **Why LRU belongs most directly to core Computer Architecture hardware (and RAID to Storage Architecture):**
  - If a matching-table question asks *"Fill in the idea that describes each description best"*, match **visual user interaction -> GUI**, **multi-disk storage speed/reliability -> RAID**, **software-to-software communication -> API**, and **cache/memory replacement -> LRU**.
  - Notice none of the four replaces any other: a modern web server uses **LRU** inside its CPU cache, **RAID** for its disks, **APIs** to serve mobile clients, and a **GUI** for its admin dashboard!
- **Why LRU is approximated (Pseudo-LRU / Clock) in large real hardware:** Maintaining exact timestamps or moving nodes in a linked list on every single CPU memory access is expensive for high-associativity caches (e.g., 16-way L3 cache), so real CPUs often use fast **Pseudo-LRU (tree-PLRU)** or **Clock/Second-Chance** approximations!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Present a crisp **4-row table** (`Term | Full Form | Explanation & Best Use Case`) covering **GUI**, **RAID**, **API**, and **LRU**.
2. Mention concrete examples for each (`RAID 0/1/5/10`, `REST/OS API`, `CPU Cache/OS Paging for LRU`, `Windows/Icons/Menus for GUI`).
3. Close with a clear 1-sentence synthesis showing how each concept excels in its own specific architectural layer (UI, Storage, Software Integration, Cache/Memory).

### High-Yield Exam Traps
1. **Wrong Acronym Expansion:** Double-check exact expansions: **Graphical** (not General) User Interface; **Redundant Array of Independent/Inexpensive Disks**; **Application Programming Interface**; **Least Recently Used** (not Least *Frequently* Used—that is LFU!).
2. **Confusing LRU With FIFO:** **FIFO** evicts the item that *entered first* (oldest arrival), even if it was just used 1 millisecond ago! **LRU** evicts the item that was *accessed least recently*.
3. **Thinking RAID Is a Substitute for Backups:** RAID protects against **hardware disk failure**, NOT accidental `DELETE`, ransomware, or fire—you still need off-site backups!
