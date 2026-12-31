---
id: milkvita-2023-q8
title: Essential Linux Commands — Hidden Files, Recursive Delete, Tail Lines, and File Download
track: ict
trackLabel: ICT & Computer
subject: operating-systems
subjectLabel: Operating Systems
topic: Linux Command Line & File Management
itemType: written
category: previous-year
examSlug: milk-vita-am-cse-2023
examInstitute: Milk Vita
examPost: Assistant Manager (CSE/MIS)
examYear: 2023
questionOrder: 8
hasErrata: false
inMistakeVault: false
quickSummary: "1. Show hidden files and directories: ls -a (hidden names start with a dot '.' in Linux, like .bashrc or .git).\n2. Delete a directory and all its contents: rm -r directory_name (or rm -rf directory_name to force without confirmation prompts).\n3. Print the last 5 lines of a text file: tail -n 5 filename.txt; Download a file from a URL: wget <URL> (or curl -O <URL>)."
memoryHook: "Remember four everyday Linux tools: 'ls -a' shows ALL (even secret dot-files), 'rm -r' removes Recursively, 'tail -n 5' reads the last 5 lines at the animal's Tail, and 'wget' is Web-Get!"
version: 1
tags:
  - operating-systems
  - linux
  - bash
  - cli-commands
  - milk-vita
  - written
---

## Problem Statement

Write the appropriate **Linux command** for each of the following tasks:
1. Show hidden files and directories
2. Delete a directory and its files
3. Print the last five lines of a text file
4. Download a file from a URL

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Four Everyday Office Desk Tasks on a Linux Server:** Imagine managing a big filing cabinet purely by typing short, crisp voice commands instead of clicking a mouse:
1. **Revealing Secret Folders:** Normally, asking *"List what's in this drawer"* hides secret configuration folders whose names start with a tiny dot (like `.env` or `.ssh`) so you don't mess them up by accident. Adding the **"all"** flag makes every single hidden folder appear!
2. **Shredding a Full Folder Box:** The plain "delete empty box" command refuses to throw away a folder that still has files inside—to protect you from accidents! Adding the **"recursive"** flag tells it: *"Empty every file and subfolder inside, then shred the folder itself."*
3. **Peeking at the Bottom of a 10,000-Line Log Book:** When a server crashes, the newest error message sits at the very **bottom (tail)** of a huge log book. Instead of flipping through 10,000 lines from the top, you just ask for the **last 5 lines**!
4. **Fetching a File Straight from the Web:** Instead of opening a web browser and clicking Save, you type a single "web-get" command followed by the web link, and the file lands directly in your current folder!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact Linux Command & Flag |
|---|---|
| List everything in the drawer including secret dot-files | **`ls -a`** (`-a` = `--all`, includes dotfiles starting with `.`). |
| Recursively delete a folder along with all nested files | **`rm -r directory_name`** (`-r` = recursive; `-f` = force without prompts). |
| Show only the last 5 lines at the bottom of a file | **`tail -n 5 filename.txt`** (`-n 5` specifies exact line count). |
| Download a remote file directly from a web address | **`wget <URL>`** (or **`curl -O <URL>`**). |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Exact Command Reference Table

| Task | Primary Linux Command | Useful Variant / Explanation |
|---|---|---|
| **1. Show hidden files and directories** | `ls -a` | `ls -la` adds detailed permissions, owner, size, and timestamps. In Linux, any file/folder starting with `.` (e.g., `.bashrc`, `.gitignore`) is hidden from plain `ls`. |
| **2. Delete a directory and its files** | `rm -r directory_name` | `-r` (recursive) removes the directory and everything inside it. Add `-f` (`rm -rf directory_name`) to force deletion without interactive prompts (use carefully—there is no Recycle Bin!). |
| **3. Print the last five lines of a text file** | `tail -n 5 filename.txt` | Default `tail filename.txt` prints the last **10** lines; `-n 5` (or shorthand `tail -5 filename.txt`) prints strictly the last **5** lines. |
| **4. Download a file from a URL** | `wget http://example.com/file.txt` | Saves `file.txt` in the current directory. Use `wget -P /path/to/dir <URL>` to pick a target folder, or `curl -O <URL>` if `wget` is not installed. |

### Quick Practical Usage Examples

```bash
# 1. List all files including hidden dotfiles (.bashrc, .config, etc.)
ls -a

# 2. Delete folder 'old_logs' and every file/subfolder inside it
rm -r old_logs

# 3. Print the last 5 lines of 'server.log'
tail -n 5 server.log

# 4. Download 'report.pdf' from a web URL
wget https://example.com/report.pdf
```

### Why This Works & Why Not

- **Why `rmdir directory_name` FAILS for Task 2:** `rmdir` ONLY removes **completely empty** directories! If even one file sits inside the folder, `rmdir` throws `Directory not empty`—you MUST use `rm -r directory_name` to delete a directory together with its files.
- **Why `head -n 5` is the opposite of `tail -n 5`:** `head -n 5` prints the **first** 5 lines from the top of the file, while `tail -n 5` prints the **last** 5 lines from the bottom!
- **Why Linux commands are case-sensitive:** Typing `LS -A` or `RM -R` will fail with `command not found`—Linux commands and flags are strictly case-sensitive (`ls -a` includes `.` and `..`; `ls -A` hides `.` and `..` while still showing all other hidden files!).

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
Draw a clean 2-column table matching the question exactly:
1. Show hidden files and directories $\rightarrow$ **`ls -a`**
2. Delete a directory and its files $\rightarrow$ **`rm -r directory_name`**
3. Print the last five lines of a text file $\rightarrow$ **`tail -n 5 filename.txt`**
4. Download a file from a URL $\rightarrow$ **`wget <URL>`** (e.g., `wget https://example.com/file.txt`)

### High-Yield Exam Traps
1. **Writing `rmdir` for Deleting a Non-Empty Directory:** `rmdir` only deletes empty directories—always write **`rm -r directory_name`** when the prompt says "directory **and its files**"!.
2. **Writing Plain `tail filename.txt` Without `-n 5`:** Plain `tail` prints the last **10** lines by default, NOT 5! You MUST include **`-n 5`**.
3. **Writing Windows Commands (`dir /a`, `del`) Instead of Linux Commands:** Read carefully—this asks specifically for **Linux** commands (`ls -a`, `rm -r`, `tail -n 5`, `wget`).
