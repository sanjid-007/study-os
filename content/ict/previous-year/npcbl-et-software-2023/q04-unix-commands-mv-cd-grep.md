---
id: npcbl-2023-q4
title: UNIX/Linux Commands — Move File (mv), Change Directory (cd), Search Line (grep)
track: ict
trackLabel: ICT & Computer
subject: operating-systems
subjectLabel: Operating Systems
topic: UNIX/Linux Command Line
itemType: written
category: previous-year
difficulty: easy
examSlug: npcbl-et-software-2023
examInstitute: NPCBL
examPost: Executive Trainee (Software)
examYear: 2023
examDate: "2023-05-26"
examAuthority: IBA
questionOrder: 4
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: "1. Move or rename a file/directory: mv [options] source destination (e.g., mv report.txt /home/user/docs/ moves it; mv old.txt new.txt renames it in place).\n2. Change working directory: cd [directory_path] (e.g., cd /var/log jumps to an absolute path, cd .. goes up one level, cd ~ or plain cd returns to home).\n3. Search for matching lines in a file: grep [options] \"pattern\" filename (e.g., grep -in \"error\" app.log prints matching lines case-insensitively with line numbers)."
memoryHook: "mv = Move (or Rename!) a box on the shelf; cd = Walk into another room (.. = step back out, ~ = go home); grep = Highlight every line in a book matching your search word!"
tags:
  - unix
  - linux-commands
  - mv-cd-grep
  - operating-systems
  - npcbl
  - iba
  - written
---

## Problem Statement

Write **UNIX/Linux commands** with syntax and practical examples for each of the following operations:
1. Moving (or renaming) a file
2. Changing the current working directory
3. Searching for a specific pattern/text from lines in a file

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Working Inside a Giant Office Filing Room:** Imagine Rahim manages a massive office building full of filing rooms (folders) and paper files. Instead of walking slowly with a mouse and clicking icons, Rahim uses a fast walkie-talkie to bark short two-letter commands to his lightning-fast assistant:

1. **Relocating or Relabeling a Folder (`mv`):** Rahim says *"Move `invoice.pdf` from this desk into the `Archive` room!"* The assistant lifts the exact file and puts it inside `Archive`—leaving nothing behind on the old desk. If Rahim says *"Move `draft.txt` to `final.txt` right on this same desk,"* the assistant simply erases the old label and writes the new label!
2. **Walking Into Another Room (`cd`):** Rahim says *"Step into the `Finance` room!"* Now every command Rahim gives applies inside `Finance`. Saying *"Step one room back"* backs out to the hallway, and saying *"Go straight home"* returns Rahim to his own private office!
3. **Scanning a 10,000-Page Logbook in One Second (`grep`):** Rahim needs every line in `server.log` that mentions the word `"timeout"`. Rather than reading 10,000 pages by eye, he shouts *"Scan `server.log` and read back every single line containing `timeout` along with its line number!"* One second later, only the matching lines appear on his screen!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact UNIX/Linux Command & What It Does |
|---|---|
| Relocating a file to another room or relabeling it in place | **`mv`** (*move*) — moves or renames files and directories. |
| Stepping into a room, stepping back out, or returning to your office | **`cd`** (*change directory*) — switches the shell's current working directory (`..` = parent, `~` = home, `-` = previous). |
| Reading back every line in a logbook matching a keyword | **`grep`** (*Global Regular Expression Print*) — filters and prints lines matching a text or regex pattern. |
| Double-checking before overwriting an existing file | Interactive flag **`-i`** (`mv -i`) / case-insensitive **`-i`** & line-number **`-n`** (`grep -in`). |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### 1. Move (or Rename) a File — `mv`
- **Purpose:** Moves one or more files/directories to a new directory, OR renames a file/directory within the same directory.
- **Syntax:**
  ```bash
  mv [options] source_file(s) destination
  ```
- **Examples:**
  ```bash
  # Move a file to another directory
  mv report.txt /home/rahim/documents/

  # Rename a file in the current directory
  mv old_name.txt new_name.txt

  # Move multiple files safely (prompt before overwriting with -i)
  mv -i file1.c file2.c src/
  ```
- **Useful Options:** `-i` (prompt before overwrite), `-f` (force overwrite), `-v` (verbose output showing what moved).

### 2. Change Working Directory — `cd`
- **Purpose:** Changes the shell's current working directory to the specified absolute or relative path.
- **Syntax:**
  ```bash
  cd [directory_path]
  ```
- **Examples:**
  ```bash
  # Change to an absolute directory path
  cd /var/log/nginx

  # Change to a relative subfolder inside the current directory
  cd projects/study-os

  # Move up one level to the parent directory
  cd ..

  # Return directly to the user's home directory
  cd ~     # (or simply: cd)

  # Toggle back to the immediately previous directory
  cd -
  ```

### 3. Search for a Pattern from Lines in a File — `grep`
- **Purpose:** Searches one or more files line by line for strings matching a plain pattern or **Regular Expression**, printing every matching line to standard output.
- **Syntax:**
  ```bash
  grep [options] "pattern" filename(s)
  ```
- **Examples:**
  ```bash
  # Print all lines containing "ERROR" in app.log
  grep "ERROR" app.log

  # Case-insensitive (-i) search showing line numbers (-n)
  grep -in "timeout" server.log

  # Count (-c) how many lines match "404" in access.log
  grep -c "404" access.log

  # Invert match (-v): print all lines that do NOT start with '#' (skip comments)
  grep -v "^#" config.conf

  # Search recursively (-r) through an entire folder
  grep -rn "main(" ./src/
  ```

### Quick Command Cheat Table

| Task | Command | Syntax | Classic Example |
|---|---|---|---|
| **File Move / Rename** | `mv` | `mv [opt] src dest` | `mv data.csv backup/data.csv` |
| **Change Directory** | `cd` | `cd [dir]` | `cd /etc/ssh` or `cd ..` |
| **Search Lines in File** | `grep` | `grep [opt] "pattern" file` | `grep -in "failed" auth.log` |

### Why This Works & Why Not

- **Why UNIX has NO separate `rename` command for basic file renaming:** Moving a file within the same filesystem only updates its directory entry (pointing to the exact same inode!), so `mv` handles both moving across folders AND renaming in place in $O(1)$ instant metadata time without copying file bytes!
- **Why `grep` beats `find` for searching *inside* a file:** Students often confuse `find` and `grep`!
  - **`find`** searches for **filenames/metadata** across directories (e.g., `find . -name "*.c"`).
  - **`grep`** searches **text content inside lines of files** (e.g., `grep "printf" main.c`).
- **Why `cd` is a shell built-in command (not an external binary like `/bin/ls`):** Each process has its own current working directory; if `cd` ran in a child process, changing the child's directory would disappear the instant the child exited! So the shell itself executes `cd` internally.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Present all three commands cleanly under numbered headings: **(1) `mv`**, **(2) `cd`**, and **(3) `grep`**.
2. For each command, include: **1-line meaning**, **exact syntax**, and **2 realistic examples** (including `mv` for both moving and renaming, `cd ..` / `cd ~`, and `grep -in`).

### High-Yield Exam Traps
1. **Confusing `mv` with `cp`:** `cp` copies a file (keeping the original), whereas **`mv`** moves/renames it (the original path no longer exists).
2. **Writing `cd..` Without a Space:** Unlike Windows CMD, UNIX/Linux shells strictly require a **space**: **`cd ..`** (not `cd..`, which throws `command not found`!).
3. **Confusing `grep` with `find`:** Remember **`grep` = inside lines of a file**; **`find` = searching for file names on disk**!
