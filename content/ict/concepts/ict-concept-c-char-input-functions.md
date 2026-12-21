---
id: ict-concept-c-char-input-functions
title: C Character Input Family -- getc(), getchar(), getch() & getche()
track: ict
trackLabel: ICT & Computer
subject: concepts
subjectLabel: Concepts
topic: C Programming
itemType: concept
category: concept-note
hasErrata: false
inMistakeVault: true
quickSummary: "Think of the 4 C character input functions as two pairs: the portable ISO C <stdio.h> pair (getc from any stream, getchar from stdin) are BUFFERED (wait for Enter), echo on screen, and return int (to fit EOF = -1).\nThe non-standard DOS/Windows <conio.h> pair (getch, getche) are UNBUFFERED (grab a single keypress instantly without Enter): getch() stays silent for passwords, while getche() ends in 'e' for ECHO!"
memoryHook: "stdio (getc / getchar) = waits for Enter + portable + returns int (for EOF); conio (getch / getche) = instant keypress with no Enter (trailing 'e' = echo on screen!)."
version: 1
tags:
  - concepts
  - c-programming
  - stdio
  - conio
  - character-io
  - eof
---

## The Real-Life Story

Imagine four ticket clerks taking a single letter from you:

- **`getc(fp)` & `getchar()` (`<stdio.h>`, ISO C):** Polite standard clerks. They let you type and backspace until you press **Enter** (**line-buffered**) and show every letter on screen (**echo**). `getc(fp)` can read from a file OR the keyboard (`stdin`), while `getchar()` is literally a fixed shortcut for `getc(stdin)`.
- **`getch()` (`<conio.h>`, Windows/DOS):** An **ATM PIN pad**. The instant your finger touches one key, it captures it immediately (**unbuffered, no Enter needed**) and prints **nothing** on screen so nobody spies your password!
- **`getche()` (`<conio.h>`, Windows/DOS):** An **arcade quiz buzzer** with a big scoreboard — captures your single keypress immediately (**no Enter needed**) AND immediately flashes it on screen (**`e` = echo**)!

## 4-Column Exam Lookup Table

| Function | Header | Standard? | Waits for Enter? | Echoes? | Stream |
|---|---|---|---|---|---|
| `getc(fp)` | `<stdio.h>` | ISO C | Yes (on `stdin`) | Yes | Any `FILE *` |
| `getchar()` | `<stdio.h>` | ISO C | Yes | Yes | `stdin` only |
| `getch()` | `<conio.h>` | Non-standard | **No** | **No** | Console only |
| `getche()` | `<conio.h>` | Non-standard | **No** | **Yes** | Console only |

## Classic Exam Traps

- **`int` vs. `char` Trap:** `getc()` and `getchar()` return **`int`** (NOT `char`) so they can distinguish all 256 byte values (`0..255`) from **`EOF` (`-1`)**.
- **`printf("%c", getche())` Output Trap:** Pressing `A` displays **`AA`** — the first `A` is echoed immediately by `getche()`, and the second `A` is printed by `printf()`! With `getch()`, pressing `A` displays only a single **`A`**.
