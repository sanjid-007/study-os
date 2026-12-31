---
id: titas-2024-q4
title: Linux Command to Continuously Display the Last 10 Lines of a Live Log File (tail -f)
track: ict
trackLabel: ICT & Computer
subject: operating-systems
subjectLabel: Operating Systems
topic: Linux Log Monitoring Commands
itemType: written
category: previous-year
examSlug: titas-gas-ae-cse-2024
examInstitute: Titas Gas
examPost: Assistant Engineer (CSE)
examYear: 2024
examDate: "2024-05-24"
examAuthority: BUET
questionOrder: 6
hasErrata: false
inMistakeVault: false
quickSummary: "1. The exact Linux command to show the last 10 lines of a continuously updating log file in real time is: tail -f logfile.log (or explicitly tail -n 10 -f logfile.log).\n2. By default, tail displays the last 10 lines of a file; the -f (--follow) option keeps the file open and immediately prints every new line appended to it until stopped with Ctrl+C.\n3. Pro upgrade for production servers: use tail -F logfile.log (capital -F = --follow=name --retry) so live monitoring survives automatic log rotation (e.g., when logrotate renames logfile.log -> logfile.log.1 and creates a fresh file)."
memoryHook: "Watching a live sports ticker tape at the bottom ('tail') of the screen: 'tail' prints the final 10 lines by default, and '-f' means 'follow live' so every fresh play pops onto your screen the instant it's written!"
version: 1
tags:
  - linux
  - tail
  - log-monitoring
  - cli
  - operating-systems
  - titas-gas
  - buet
  - written
---

## Problem Statement

Write the **Linux command** to display the **last 10 lines** of a **continuously updating log file** in real time, and explain how each flag works.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: Reading a Giant 50,000-Page Security Guard Logbook.**
Imagine a server room security guard keeps a massive continuous logbook of every visitor who walks through the door. By December, the book has 50,000 lines! If you open the entire book from Page 1 (`cat`), 50,000 lines fly past your eyes in a blur — and worse, 2 seconds later a new visitor walks in, and you don't even see it unless you re-open the book again and again!

**Scene 2: Flipping Straight to the Last 10 Lines and Staying Glued There.**
Instead, you tell your assistant two crisp words:
1. **"Tail"** — flip straight to the very **bottom 10 lines** of the logbook (ignoring the first 49,990 old lines!).
2. **"-f (Follow)"** — don't close the book! Keep standing right beside the guard's pen so the very millisecond a fresh line is written onto the bottom of the page, read it aloud to me live!

When you're done watching, tap **Stop (`Ctrl + C`)** and walk away!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact Linux CLI Term & What It Does |
|---|---|
| Flipping straight to the bottom 10 lines of a huge logbook | **`tail` Command:** Displays the final lines of a file (**default = `10` lines** when `-n` is omitted) |
| Staying glued to the page & reading every new line live | **`-f` (`--follow`) Option:** Keeps monitoring the file descriptor and prints newly appended lines in real time |
| Explicitly asking for `N` lines (e.g., `10` or `50`) | **`-n 10` (or `-n 50`) Option:** Sets the exact number of trailing lines to show initially |
| Handling a guard who swaps in a brand-new notebook at midnight | **`-F` (Capital F: `--follow=name --retry`):** Automatically re-opens the log file if `logrotate` renames/recreates it |
| Stopping live monitoring cleanly | **`Ctrl + C` (`SIGINT`):** Terminates the `tail -f` process cleanly |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Exact Answer Command

```bash
tail -f logfile.log
```

*(Equivalently, stating the 10-line count explicitly:)*

```bash
tail -n 10 -f logfile.log
```

### How It Works Under the Hood
1. **`tail`** reads from the end of `logfile.log` and prints the **last 10 lines** (its built-in POSIX default).
2. **`-f` (`--follow`)** prevents `tail` from exiting at EOF (End-of-File). Instead, modern GNU `tail` uses the Linux kernel's **`inotify`** event API (falling back to sleep polling on network filesystems) to wake up instantly whenever another process appends new bytes to `logfile.log` and prints them to `stdout`.
3. Press **`Ctrl + C`** to stop following and return to the shell prompt.

### Useful Real-World Variants & Related Linux Commands

| Command | Exact Behavior |
|---|---|
| **`tail -f /var/log/syslog`** | Shows last **10 lines** (default) and follows new lines live (by file descriptor/inode). |
| **`tail -n 10 -f logfile.log`** | Identical to `tail -f`, explicitly documenting `10` lines. |
| **`tail -n 50 -f logfile.log`** | Shows last **50 lines** first, then follows live updates. |
| **`tail -F logfile.log`** | Follows by **filename** + retries — survives **log rotation** (`logrotate`)! |
| **`tail -f logfile.log \| grep "ERROR"`** | Streams live log lines and displays **only** lines containing `"ERROR"`. |
| **`head -n 10 logfile.log`** | Shows the **first** 10 lines (opposite of `tail`; does not follow live). |
| **`less +F logfile.log`** | Opens log in interactive live-follow mode (`Ctrl+C` pauses to scroll/search, `F` resumes!). |

### Concrete Live Dry-Run Example

Suppose `app.log` currently has 12 lines (`Line 1` through `Line 12`). Running `tail -f app.log`:
1. Immediately prints **`Line 3` through `Line 12`** (the exact last 10 lines) and keeps the cursor waiting.
2. Two seconds later, the web server appends `Line 13: [ERROR] DB timeout` -> immediately appears on your terminal!
3. Pressing `Ctrl + C` returns to the `$` prompt.

### Why This Works & Why Not

- **Why `tail -f` beats `cat logfile.log` for huge production logs:** A production web server log can easily be `5 GB`! Running `cat` reads all 5 gigabytes sequentially from byte 0 (slow, floods your terminal, and exits immediately without showing new entries). `tail` seeks directly near the **end of the file** in **$O(1)$ seek time** and prints only the last 10 lines before streaming new lines live!
- **Why `-f` (lowercase) breaks during midnight log rotation while `-F` (uppercase) survives:** Lowercase `-f` watches the file's **inode (file descriptor)**. When Linux `logrotate` renames `app.log` to `app.log.1` and creates a brand-new `app.log` (with a new inode), `tail -f` keeps staring silently at the old frozen `app.log.1`! Capital **`tail -F`** tracks the **filename** and seamlessly switches to the newly created `app.log`!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Checklist
1. **Write the exact command prominently on Line 1:** **`tail -f logfile.log`** (and note **`tail -n 10 -f logfile.log`** as the explicit equivalent).
2. **Explain both parts clearly:** `tail` outputs the **last 10 lines by default**; `-f` (`--follow`) keeps listening and displays newly appended lines in real time (exit with `Ctrl + C`).
3. **Add a 1-line bonus note on `tail -F`** (survives log rotation) for extra systems-engineering polish!

### High-Yield Exam Traps
1. **Using `head -f` Instead of `tail -f`:** `head` shows the **first** 10 lines (and has NO `-f` follow option!). Always use **`tail`** for the **last** lines!
2. **Forgetting That `10` Is Already `tail`'s Default:** Both `tail -f logfile.log` and `tail -n 10 -f logfile.log` are 100% correct — mentioning that `10` is the built-in default shows true Linux familiarity.
3. **Writing `tail -10f` vs. POSIX `tail -n 10 -f`:** Always use the clean POSIX flag syntax **`tail -f logfile.log`** or **`tail -n 10 -f logfile.log`** in written exams!
