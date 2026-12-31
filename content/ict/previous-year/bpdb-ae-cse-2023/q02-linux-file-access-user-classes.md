---
id: bpdb-2023-q2
title: Three User Classes Who Can Access a File or Directory on Linux (Owner, Group, Others)
track: ict
trackLabel: ICT & Computer
subject: operating-systems
subjectLabel: Operating Systems
topic: Linux File Permissions & Access Control
itemType: written
category: previous-year
examSlug: bpdb-ae-cse-2023
examInstitute: BPDB
examPost: Assistant Engineer (CSE)
examYear: 2023
examDate: "2023-02-24"
examAuthority: BUET
questionOrder: 2
hasErrata: false
inMistakeVault: false
quickSummary: "1. Linux categorizes file and directory access into three user classes: Owner (u / User), Group (g), and Others (o / World).\n2. Each class has its own 3-bit permission triad: Read (r = 4), Write (w = 2), and Execute (x = 1) — shown by ls -l as 9 characters like rwxr-xr--.\n3. Permissions are modified via chmod (e.g., chmod 754 report.txt gives rwx to Owner, r-x to Group, and r-- to Others)."
memoryHook: "Think of a Shared University Project Folder: Owner (Me, 'u'), Group (My Project Team, 'g'), and Others (Everyone Else on Campus, 'o')—each gets their own 3-letter r-w-x keycard!"
version: 1
tags:
  - linux
  - file-permissions
  - chmod
  - access-control
  - operating-systems
  - bpdb
  - buet
  - written
---

## Problem Statement

Write down the names of the **three user classes** who can access a **file or directory on Linux**, and briefly explain each.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- A Shared Office Filing Cabinet With Three Access Tiers:** Imagine Rahim works at BPDB and creates a new project folder inside a shared office filing room. Instead of writing a separate rule for every single employee in the building, the office security manager uses a clean three-tier keycard system on every folder:
1. **The Creator / Owner (`u`):** Rahim himself—the person who created and owns the folder. Usually he has full keys to read, edit, and run things inside it.
2. **The Team / Group (`g`):** Rahim's specific engineering team (say, the `grid-ops` team). Teammates might be allowed to read and open the folder, or edit shared files together.
3. **Everyone Else / Others (`o`):** Every other employee in the building who is *neither* Rahim *nor* a member of his team. They might get read-only access—or zero access at all!

Whenever someone walks up to Rahim's folder, the security guard checks in strict order: *"Are you the Owner? -> use Owner rules. Else are you in the Team? -> use Group rules. Else -> use Others rules!"*

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Creator who owns the folder | **Owner / User (`u`)** — the single Linux user account owning the file or directory (changed via `chown`). |
| Engineering teammates sharing access | **Group (`g`)** — the owning Linux group whose members share group-level permissions (changed via `chgrp` / `chown`). |
| Everyone else in the building | **Others / World (`o`)** — all remaining system users who are neither the owner nor in the file's group. |
| 3 permissions per tier (`Read`, `Write`, `Execute`) | **Permission Triad (`rwx`)** — octal weights `r = 4`, `w = 2`, `x = 1`. |
| Security guard changing keys on a folder | **`chmod` Command** — updates symbolic (`u+x`, `g-w`) or numeric (`chmod 750`) permissions. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### The Three Linux User Classes

| # | User Class | `chmod` Symbol | Who It Applies To |
|---|---|---|---|
| **1** | **Owner (User)** | `u` | The individual user who owns the file or directory (typically its creator). |
| **2** | **Group** | `g` | All users belonging to the specific group assigned to that file or directory. |
| **3** | **Others (World)** | `o` | Every other user on the Linux system who is neither the owner nor a member of the assigned group. |

*(Note: In `chmod`, the shorthand `a` stands for **all** three classes combined: `u + g + o`.)*

### Reading a Real `ls -l` Permission String

```text
  -  rwx  r-x  r--   1 rahim gridops 4096 Feb 24 10:00 report.sh
  ^  ^^^  ^^^  ^^^
  |   |    |    |
  |   |    |    +-- Others (o): r-- (4) = Read only
  |   |    +------- Group  (g): r-x (5) = Read + Execute
  |   +------------ Owner  (u): rwx (7) = Read + Write + Execute
  +---------------- File Type: '-' = regular file, 'd' = directory, 'l' = symlink
```

### Meaning of `r`, `w`, `x` on Files vs. Directories

| Bit (Octal) | On a Regular File | On a Directory |
|---|---|---|
| **`r` (4)** | View/read file contents | List filenames inside the directory (`ls`) |
| **`w` (2)** | Modify or overwrite file contents | Create, rename, or delete files inside the directory |
| **`x` (1)** | Run the file as an executable program/script | Enter/traverse the directory (`cd`) and access files inside it |

### Why This Works & Why Not

- **Why Linux checks classes in strict order (`Owner -> Group -> Others`, NOT most-permissive union!):** Suppose a file has permissions `---rwxrwx` (`077`) owned by `rahim`. Even though `Group` and `Others` have `rwx`, if `rahim` tries to read the file, Linux matches **Owner first (`---`)** and **denies** `rahim` access! It stops at the first matching class rather than falling through to Group or Others.
- **Why the `root` superuser (`UID 0`) bypasses normal `u/g/o` checks:** Standard `u/g/o` Discretionary Access Control (DAC) restricts regular users, while `root` holds administrative override privileges (and modern Linux adds fine-grained **ACLs** via `setfacl`/`getfacl` when 3 classes aren't granular enough).

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Name all three user classes prominently with their `chmod` symbols:
   - **Owner (User, `u`)**
   - **Group (`g`)**
   - **Others (`o`)**
2. Write a crisp 1–2 sentence explanation for each class.
3. Add the compact `ls -l` permission breakdown diagram (`- rwx r-x r--` = `754`) and mention `chmod` / `chown` to demonstrate complete mastery.

### High-Yield Exam Traps
1. **Listing `root` or `admin` as One of the Three Classes:** The three POSIX/Linux permission classes are strictly **Owner (User), Group, and Others**—`root` is the superuser account, NOT one of the three file permission slots!
2. **Listing `Read, Write, Execute` Instead of User Classes:** `r, w, x` are the three **permission types**, whereas `Owner, Group, Others` are the three **user classes**!
3. **Forgetting What `x` Means on a Directory:** On a directory, `x` does NOT mean "run the directory"—it grants permission to **`cd` into / traverse** the directory!
