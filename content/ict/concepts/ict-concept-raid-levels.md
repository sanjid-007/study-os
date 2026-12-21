---
id: ict-concept-raid-levels
title: RAID Levels Explained (0, 1, 5, 6 & 10 — Speed vs. Fault Tolerance)
track: ict
trackLabel: ICT & Computer
subject: concepts
subjectLabel: Concepts
topic: Infrastructure
itemType: concept
category: concept-note
hasErrata: false
inMistakeVault: false
quickSummary: "RAID combines multiple physical disks into one logical drive like hiring a team of clerks: RAID 0 stripes data like a seatbelt-free race car (blazing fast, zero safety), RAID 1 keeps an identical twin mirror (50% capacity), and RAID 5/6 use clever parity math to survive 1 or 2 dead drives.\nFor banking databases, RAID 10 (striped mirrors) is king -- blending striping speed and mirror safety with zero parity write penalty, though remember RAID is NEVER a backup!"
memoryHook: "RAID 0 = 0 safety (pure speed); RAID 1 = twin mirror; RAID 5/6 = 1 or 2 parity spare tires; RAID 10 = armored bank truck (speed + safety, min 4 disks) -- and RAID is NEVER a backup!"
version: 1
tags:
  - concepts
  - infrastructure
  - raid
  - storage
  - fault-tolerance
---

## The Real-Life Story

Imagine storing your shop's daily receipts across multiple notebooks presented as **one unified filing cabinet** (**RAID -- Redundant Array of Independent Disks**):

- **RAID 0 (Striping = Race Car With No Seatbelt):** You tear every receipt in half and write halves simultaneously in Notebook A and Notebook B. Twice as fast! **Catch:** lose *either* notebook and **100% of every receipt becomes unreadable garbage**. Only for temporary scratch/video editing!
- **RAID 1 (Mirroring = Identical Twin Notebooks):** Every entry is written identically into Notebook A and Notebook B. If Notebook A burns, Notebook B keeps the shop open instantly -- at the cost of half your shelf space (`50%`).
- **RAID 5 & RAID 6 (Distributed Parity = Smart Row-Sum Math):** Suppose you write numbers `4` and `7` in two notebooks and their sum `11` (**parity**) in a third. If Notebook 1 disappears (`? + 7 = 11`), simple math instantly recovers `4`! **RAID 5** survives **1** dead drive (min 3 disks); **RAID 6** stores two independent check equations to survive **2 simultaneous** dead drives (min 4 disks). Great for read-heavy storage, slower on heavy random writes due to parity recalculation.
- **RAID 10 / 1+0 (Striped Mirrors = Armored Twin-Engine Bank Truck):** First pair disks into safe mirrors (RAID 1), then stripe across those pairs (RAID 0). You get **blistering database write speed**, **zero parity penalty**, and **fast rebuilds** (min 4 disks, `50%` usable space) -- the gold standard for banking OLTP databases!

| Level | Technique | Min Disks | Survives Failures | Usable Space | Sweet Spot |
|---|---|---|---|---|---|
| **RAID 0** | Striping | `2` | **`0` (None!)** | `100%` | Scratch / temp cache only |
| **RAID 1** | Mirroring | `2` | `1` disk | `50%` | OS boot volume, tiny critical DB |
| **RAID 5** | Striping + 1 Parity | `3` | `1` disk | $(N-1)/N$ | Read-heavy file/web servers |
| **RAID 6** | Striping + 2 Parities | `4` | `2` disks | $(N-2)/N$ | Large capacity archives / NAS |
| **RAID 10** | Mirrors then Striped | `4` | `1` per pair | `50%` | **Banking & OLTP Databases** |

## Quick Real-Life Traps

- **RAID Is NOT a Backup!** If an admin accidentally runs `DROP TABLE accounts;` or ransomware encrypts your files, RAID faithfully mirrors that destruction across every drive in milliseconds. RAID protects against **hardware disk death** (uptime), NOT human error or fire!
- **RAID 10 (1+0) vs. RAID 01 (0+1):** Always prefer **RAID 10** (stripe of mirrors) over RAID 01 (mirror of stripes) -- in RAID 10, losing two disks in *different* mirrored pairs still keeps the array alive, whereas losing one disk in each stripe of RAID 01 destroys the entire array!
- **Minimum Disks Speed Check:** `RAID 0 -> 2`, `RAID 1 -> 2`, `RAID 5 -> 3`, `RAID 6 -> 4`, `RAID 10 -> 4`.
