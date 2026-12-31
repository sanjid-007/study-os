---
id: btcl-am-2023-q1
title: Essential Linux Commands — pwd, sed (Lines 11–15), and Permissions
track: ict
trackLabel: ICT & Computer
subject: operating-systems
subjectLabel: Operating Systems
topic: Linux Shell Commands
category: previous-year
itemType: written
difficulty: easy
examSlug: btcl-am-tech-2023
examInstitute: BTCL
examPost: Assistant Manager (Technical)
examYear: 2023
examAuthority: BUET
questionOrder: 1
version: 1
hasErrata: false
inMistakeVault: true
quickSummary: |-
  (a) Current working directory: pwd
  (b) Print lines 11 through 15 of myfile: sed -n '11,15p' myfile (NOT '13,15p'!) — or head -n 15 myfile | tail -n 5
  (c) View permissions of myfile: ls -l myfile (or grant full rwx permissions: chmod 777 myfile — note both clearly!).
memoryHook: "pwd = where am I; sed -n '11,15p' = quiet (-n) then print lines 11..15; ls -l = SHOW permissions, chmod 777 = SET rwx permissions!"
tags:
  - linux
  - pwd
  - sed
  - chmod
  - ls
---

## Problem Statement

Write Linux commands to perform each of the following tasks:
**(a)** Show the current working directory.  
**(b)** Show the **11th to 15th** lines from a file named `myfile`.  
**(c)** Show (and/or set) read, write, and execute permissions for a file named `myfile`.

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine Rahim is navigating a huge digital warehouse using only a keyboard walkie-talkie with three quick voice orders:
1. **"Where am I standing right now?"** -> Warehouse replies with the full corridor path (e.g., `/home/rahim/projects`).
2. **"Open ledger `myfile`, stay quiet about every other page, and read out ONLY lines 11 through 15!"** -> You get exact lines 11, 12, 13, 14, and 15 — nothing extra!
3. **"Check the access badge on `myfile`"** (to *inspect* who can read, write, and run it) — OR **"Stamp full read/write/run access on `myfile`"** (to *grant* those permissions)!

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
| --- | --- |
| "Where am I standing right now?" | **`pwd`** (*Print Working Directory*) |
| Stay quiet (`-n`), print strictly lines 11 to 15 (`11,15p`) | **`sed -n '11,15p' myfile`** |
| Inspect who currently has `r`, `w`, `x` on `myfile` | **`ls -l myfile`** (or `stat myfile`) |
| Grant full `rwx` to owner, group, and others (`4+2+1 = 7`) | **`chmod 777 myfile`** (or `chmod a+rwx myfile`) |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### (a) Show Current Working Directory
```bash
pwd
```
Outputs the absolute path of the current directory (e.g., `/home/user/docs`).

### (b) Show Lines 11 to 15 from `myfile`
```bash
sed -n '11,15p' myfile
```
- `-n` suppresses `sed`'s default behavior of printing every line.
- `'11,15p'` prints strictly lines **11, 12, 13, 14, and 15** inclusive.
- *Equivalent pipeline alternative:* `head -n 15 myfile | tail -n 5` (or `awk 'NR>=11 && NR<=15' myfile`).

### (c) File Permissions (`r`, `w`, `x`) for `myfile`
Because exam phrasing ("show permission for read, write and execution") can mean either *displaying* or *assigning* permissions, state **both** cleanly:
- **To VIEW (show) read/write/execute permissions of `myfile`:**
  ```bash
  ls -l myfile
  ```
  *(Outputs e.g. `-rwxr-xr-- 1 user group 512 Jan 10 10:00 myfile`, showing `rwx` for owner, `r-x` for group, `r--` for others.)*
- **To GRANT (set) full read, write, and execute (`rwx`) permissions to all users:**
  ```bash
  chmod 777 myfile
  ```
  *(Octal `7 = 4(r) + 2(w) + 1(x)` for User, Group, and Others; symbolic form: `chmod a+rwx myfile`.)*

### Why This Works & Why Not
- **Why `-n` in `sed -n '11,15p'` is mandatory:** Without `-n`, `sed '11,15p'` prints the *entire* file AND prints lines 11–15 **twice**!
- **Watch the exact line numbers:** Always double-check `'11,15p'` matches the prompt's `11th to 15th` (not `13,15p`!).

## 4. Written Exam Blueprint & Common Traps

1. **Box all 3 exact commands:** `(a) pwd`, `(b) sed -n '11,15p' myfile`, `(c) ls -l myfile` (to view) / `chmod 777 myfile` (to grant full `rwx`).
2. **Classic Trap:** Writing `sed '11,15p'` without `-n`, or mistyping the range as `'13,15p'`.
