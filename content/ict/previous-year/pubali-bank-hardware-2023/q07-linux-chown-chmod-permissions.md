---
id: pubali-hw-2023-q7
title: Linux Commands for File Ownership and Group Permissions (chown & chmod)
track: ict
trackLabel: ICT & Computer
subject: operating-systems
subjectLabel: Operating Systems
topic: Linux File Permissions & Ownership
category: previous-year
itemType: written
difficulty: medium
examSlug: pubali-bank-hardware-2023
examInstitute: Pubali Bank PLC
examPost: Hardware Engineer
examYear: 2023
examDate: "2023-03-18"
examAuthority: Pubali Bank
questionOrder: 7
version: 1
hasErrata: false
inMistakeVault: true
quickSummary: |-
  In Linux, chown changes file/directory ownership (chown user:group file) and chgrp changes group ownership alone, while chmod changes read/write/execute permissions using either symbolic mode (chmod g+rw file) or octal numbers (r=4, w=2, x=1, e.g., chmod 750 file).
  Add -R for recursive changes across directories; remember r=4, w=2, x=1 for Owner (u), Group (g), and Others (o).
memoryHook: "chown = WHO owns the locker (user:group); chmod = WHAT they can do (r=4, w=2, x=1 for User-Group-Others)."
tags:
  - linux
  - chown
  - chmod
  - file-permissions
  - operating-systems
---

## Problem Statement

Explain the Linux commands used to manage file ownership and group permissions (`chown`, `chgrp`, and `chmod`) with syntax and examples.

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine a bank office has a shared steel cabinet filled with project files. Every folder inside has **two separate nametags** clipped to its cover:

1. **The Ownership Tag ("Who is in charge?"):** Lists two names — the **Primary Owner** (say, Rahim) and the **Department Team** (say, `it_team`). If Rahim gets promoted and hands the folder to Karim in the `audit` team, the office manager uses the **Ownership Stamp** to rewrite the owner and team names on the tag!
2. **The Access-Rules Tag ("What can each circle do?"):** Lists three simple checkboxes — **Read** (look inside), **Write** (edit/delete), and **Run** (operate it) — separately for **three circles of people**: the Owner (`u`), the Department Team (`g`), and Everyone Else in the building (`o`). Whenever the manager wants to give the team edit access or lock strangers out completely, they update those checkboxes using the **Permission Stamp**!

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
| --- | --- |
| Ownership Stamp changing owner and/or department team | **`chown`** (Change Owner) & **`chgrp`** (Change Group) |
| Permission Stamp changing Read / Write / Run checkboxes | **`chmod`** (Change Mode) |
| Owner / Department Team / Everyone Else | **`u`** (User/Owner), **`g`** (Group), **`o`** (Others), **`a`** (All) |
| Read (`4`), Write (`2`), Execute (`1`) values | **Octal Permission Bits** (`r=4, w=2, x=1`) |
| Applying the stamp to every subfolder inside | **`-R` (Recursive Flag)** |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### 1. Changing Ownership: `chown` (and `chgrp`)
**General Syntax:**
```bash
chown [OPTIONS] new_owner[:new_group] file_or_directory
```
- **Change owner only:** `sudo chown rahim report.txt`
- **Change group only:** `sudo chown :it_team report.txt` *(or `sudo chgrp it_team report.txt`)*
- **Change BOTH owner and group:** `sudo chown rahim:it_team report.txt`
- **Recursive on a directory:** `sudo chown -R rahim:it_team /var/www/app`

### 2. Changing Permissions: `chmod`
Every Linux file has a 9-bit permission string split into 3 groups (`u | g | o`), each with `r` (read = `4`), `w` (write = `2`), `x` (execute = `1`):

#### A. Symbolic Mode (`u/g/o/a` + `+/-/=` + `r/w/x`)
```bash
chmod g+w report.txt       # Add write permission for Group
chmod o-rwx report.txt     # Remove all permissions for Others
chmod u=rwx,g=rx,o= script.sh  # Exact assignment
```

#### B. Numeric (Octal) Mode (Sum of `r=4, w=2, x=1` per triad)
| Octal Digit | Binary | Permissions | Meaning |
| :---: | :---: | :---: | --- |
| `7` | `111` | `rwx` | Read + Write + Execute |
| `6` | `110` | `rw-` | Read + Write |
| `5` | `101` | `r-x` | Read + Execute |
| `4` | `100` | `r--` | Read only |
| `0` | `000` | `---` | No access |

**Common Real-World Examples:**
```bash
chmod 750 deploy.sh        # Owner: rwx (7), Group: r-x (5), Others: --- (0)
chmod 640 config.env       # Owner: rw- (6), Group: r-- (4), Others: --- (0)
chmod -R 755 /var/www/html # Recursively set rwxr-xr-x on web directory
```

### Why This Works & Why Not
- **Why `chown` usually requires `sudo` (root):** Letting regular users hand file ownership to someone else could let attackers bypass disk quotas or plant trojans under another user's identity.
- **Why `chmod 777` is a huge security mistake on servers:** `777` (`rwxrwxrwx`) lets *any* account on the machine edit or execute sensitive files — always follow **Least Privilege** (`750` for scripts/dirs, `640`/`600` for secrets).

## 4. Written Exam Blueprint & Common Traps

1. **Cover BOTH commands clearly:** `chown user:group file` (and `chgrp`) for ownership; `chmod` (both symbolic `g+rw` and octal `750`) for permissions.
2. **Always show the octal math (`r=4, w=2, x=1`)** and mention `-R` for directories.
3. **Classic Trap:** Writing `chown rahim.it_team` (deprecated dot syntax breaks usernames containing dots) — always use the modern **colon** syntax `chown rahim:it_team`!
