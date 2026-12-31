---
id: bpdb-2023-q3
title: Linux Command to Count Total .c and .h Files in the Current Directory
track: ict
trackLabel: ICT & Computer
subject: operating-systems
subjectLabel: Operating Systems
topic: Linux Shell Commands & Pipelines
itemType: written
category: previous-year
examSlug: bpdb-ae-cse-2023
examInstitute: BPDB
examPost: Assistant Engineer (CSE)
examYear: 2023
examDate: "2023-02-24"
examAuthority: BUET
questionOrder: 3
hasErrata: false
inMistakeVault: false
quickSummary: "1. Classic exam one-liner: ls -1 *.c *.h | wc -l (lists all matching .c and .h entries one per line and pipes them to wc -l to count lines).\n2. Safer production alternative: use find with -maxdepth 1 and -type f matching *.c or *.h piped to wc -l (handles missing extensions cleanly without stderr warnings and skips directories).\n3. Remember: wildcard '*' matches any prefix, pipe '|' sends stdout of left command into stdin of right command, and 'wc -l' counts lines."
memoryHook: "List the files on separate lines (ls -1 *.c *.h), feed that paper list down a conveyor belt (|), and let the line-counter machine (wc -l) stamp the final total!"
version: 1
tags:
  - linux
  - bash
  - shell-pipeline
  - wc
  - find
  - operating-systems
  - bpdb
  - buet
  - written
---

## Problem Statement

Write the **Linux command** to find the **total number of `.c` and `.h` files** in the **current directory**.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Two Simple Desk Workers Connected by a Paper Chute:** Imagine a cluttered office desk stacked with hundreds of mixed files—`.txt`, `.pdf`, `.c`, `.h`, `.jpg`—and your boss asks: *"Quick, how many `.c` and `.h` files are sitting right on top of this desk?"*

Instead of hiring one giant specialized machine, Linux loves connecting **two tiny, super-simple helpers** with a conveyor belt:
1. **Helper 1 (The Lister):** Looks at the desk, grabs ONLY papers whose names end in `.c` or `.h`, and writes one filename per line on a fresh sheet of paper.
2. **The Conveyor Belt (Pipe `|`):** Feeds that written list straight from Helper 1's hands into Helper 2's hands.
3. **Helper 2 (The Line Counter):** Doesn't care what the filenames say—it simply counts how many lines are printed on the sheet and shouts out the total number!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Helper 1 listing matching filenames one per line | **`ls -1 *.c *.h`** (lists matching entries, `-1` enforces one entry per line). |
| Wildcard pattern "ends in `.c`" / "ends in `.h`" | **Shell Globbing (`*.c *.h`)** — `*` matches zero or more characters. |
| Conveyor belt feeding list to the next helper | **Pipe Operator (`|`)** — connects `stdout` of the left command to `stdin` of the right command. |
| Helper 2 counting total lines | **`wc -l`** (Word Count with `-l` flag to count **lines**). |
| Stricter helper that checks only regular files in current folder | **`find . -maxdepth 1 -type f \( -name "*.c" -o -name "*.h" \) | wc -l`**. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Primary Exam Command (Classic Concise Pipeline)

```bash
ls -1 *.c *.h | wc -l
```

*(Note: `ls *.c *.h | wc -l` produces the exact same output when piped because `ls` automatically switches to single-column output when its `stdout` is not a terminal; adding `-1` makes the single-column behavior explicit and clear for examiners!)*

### Token-by-Token Dissection

| Component | Exact Role |
|---|---|
| `ls -1` | Lists directory entries with **one entry per line** (`-1` is the digit one, NOT the letter `l`!). |
| `*.c *.h` | Shell globs expanding to every non-hidden entry in the current directory ending in `.c` or `.h`. |
| `\|` | Pipe redirecting `ls`'s standard output (`stdout`) into `wc`'s standard input (`stdin`). |
| `wc -l` | Counts the number of newline-delimited lines (i.e., total matched filenames). |

### Concrete Example Walkthrough

Suppose the current directory contains:
`main.c`, `utils.c`, `utils.h`, `config.h`, `README.md`, `notes.txt`

1. `ls -1 *.c *.h` outputs 4 lines:
   ```text
   config.h
   main.c
   utils.c
   utils.h
   ```
2. `| wc -l` counts the 4 lines and prints:
   ```text
   4
   ```

### Robust Production Alternative (`find`)

```bash
find . -maxdepth 1 -type f \( -name "*.c" -o -name "*.h" \) | wc -l
```

- `.`: search current directory.
- `-maxdepth 1`: stay strictly in the current directory (do not recurse into subdirectories).
- `-type f`: count **regular files only** (excludes subdirectories weirdly named `backup.c/`).
- `\( -name "*.c" -o -name "*.h" \)`: match `.c` OR (`-o`) `.h` files cleanly, even if zero `.h` files exist!

### Why This Works & Why Not

- **Why `ls -1` (digit one) beats `ls -l` (lowercase L) here:** `ls -l` works for `ls -l *.c *.h` only because shell globbing passes explicit filenames (so no `"total N"` header line is printed), *but* if a subdirectory named `foo.c/` exists, `ls -l` lists its *contents* and prints a `total` line—throwing off the count! Adding `-d` (`ls -1d`) or using `find ... -type f` prevents that completely.
- **Why `ls *.c *.h` prints an error if one extension is missing:** If your folder has three `.c` files and **zero** `.h` files, `ls` prints `ls: cannot access '*.h': No such file or directory` to `stderr` (though `wc -l` still counts `3` from `stdout`, you can silence stderr with `2>/dev/null`: `ls -1 *.c *.h 2>/dev/null | wc -l`). `find` handles zero matches cleanly with no errors at all!
- **Why `find` WITHOUT `-maxdepth 1` is wrong for this question:** The question specifies *"in the **current directory**"*; omitting `-maxdepth 1` recursively counts `.c` and `.h` files inside all nested subfolders!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Write the clean standard command boldly:
   `ls -1 *.c *.h | wc -l` (or `ls -1 *.c *.h 2>/dev/null | wc -l`).
2. Explain each part in 3 quick bullets (`ls -1`, `*.c *.h`, `|`, `wc -l`).
3. Add the robust `find` alternative as a bonus line:
   `find . -maxdepth 1 -type f \( -name "*.c" -o -name "*.h" \) | wc -l`.

### High-Yield Exam Traps
1. **Confusing `-1` (digit one) vs. `-l` (letter L):** `ls -1` means *one file per line*; `wc -l` (lowercase L) means *count lines*!
2. **Writing `ls *.c && *.h` or `ls *.c, *.h`:** Shell arguments are separated by **spaces** (`*.c *.h`), never commas or `&&`!
3. **Forgetting `-maxdepth 1` in `find`:** Without `-maxdepth 1`, `find` counts every subfolder too, violating *"in the current directory"*.
