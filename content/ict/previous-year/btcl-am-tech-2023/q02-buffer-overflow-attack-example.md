---
id: btcl-am-2023-q2
title: Buffer Overflow Attack Explained with Vulnerable C gets() Example
track: ict
trackLabel: ICT & Computer
subject: cybersecurity
subjectLabel: Cybersecurity
topic: Memory Corruption & Buffer Overflow Attacks
category: previous-year
itemType: written
difficulty: medium
examSlug: btcl-am-tech-2023
examInstitute: BTCL
examPost: Assistant Manager (Technical)
examYear: 2023
examAuthority: BUET
questionOrder: 2
version: 1
hasErrata: false
inMistakeVault: true
quickSummary: |-
  A Buffer Overflow occurs when a program writes more data into a fixed-size memory buffer than it can hold, spilling into adjacent stack/heap memory to corrupt variables, crash the program, or overwrite the return address to run attacker shellcode.
  Classic C example: char username[10]; gets(username); (unsafe — zero bounds checking!). Fix with bounded fgets(username, sizeof(username), stdin) plus compiler protections (ASLR, DEP/NX, Stack Canaries).
memoryHook: "Pouring 2 liters of water into a 10-byte cup spills straight onto the neighboring return-address card — letting hackers hijack where the CPU jumps next!"
tags:
  - buffer-overflow
  - c-programming
  - gets-vulnerability
  - cybersecurity
---

## Problem Statement

Explain a **Buffer Overflow Attack** with a concrete C programming example, and mention how to prevent it.

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine an office desk with two small paper trays sitting tightly touching each other on the stack:
- **Tray 1** holds a **10-letter guest name**.
- **Tray 2**, sitting right beside Tray 1, holds the **secret return address card** telling the clerk which door to walk to next!

Now suppose a careless clerk never checks how long a guest's name is. A hacker hands over a **50-letter fake name**! The first 10 letters fill Tray 1 — and the remaining 40 letters **spill right across into Tray 2**, completely overwriting the clerk's return-address card with the hacker's own secret room!

The moment the clerk finishes greeting the guest and reads Tray 2 to know where to go next, the clerk walks straight into the hacker's trap and executes whatever malicious instructions the hacker planted there!

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
| --- | --- |
| Fixed 10-letter paper tray | **Fixed-Size Stack Buffer** (`char username[10]`) |
| Careless clerk copying without checking length | **Unbounded C Functions** (`gets()`, `strcpy()`, `sprintf()`) |
| Extra 40 letters spilling into Tray 2 | **Stack Buffer Overflow** |
| Overwriting the clerk's return-address card | **Overwriting Saved Return Address (`RIP`/`EIP`)** -> **Remote Code Execution (RCE)** |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Vulnerable C Example (Using Unsafe `gets()`)
```c
#include <stdio.h>

int main(void) {
    char username[10]; // Holds at most 9 chars + '\0'
    printf("Enter your username: ");
    gets(username);    // DANGEROUS: performs ZERO bounds checking!
    printf("Hello, %s!\n", username);
    return 0;
}
```

### Stack Layout Visualizing the Overflow
```text
Low Memory                                            High Memory
+--------------------+---------------+---------------------------+
|  username[0..9]    |  Saved Frame  |   Saved Return Address    |
|   (10 bytes)       |   Pointer     |   (Where CPU jumps next)  |
+--------------------+---------------+---------------------------+
  ==================> Overflow spills past 10 bytes & hijacks Return Address!
```
If an attacker enters 40+ crafted bytes (padding + shellcode address), `gets()` blindly writes past `username[9]`, corrupting adjacent local variables and the **saved return address** so `return 0;` jumps straight to malicious code (or crashes with a **Segmentation Fault / DoS**).

### Safe Fixed Code & Modern Defenses
```c
// SAFE: limits input strictly to sizeof(username) - 1 chars + '\0'
fgets(username, sizeof(username), stdin);
```
1. **Use Bounded Functions:** Replace `gets`/`strcpy`/`strcat` with **`fgets`**, **`strncpy`/`snprintf`**, or memory-safe languages (**Rust, Java, Python**).
2. **Compiler & OS Protections:** **Stack Canaries** (detect return-address tampering), **DEP / NX Bit** (marks stack non-executable), and **ASLR** (randomizes memory addresses).

### Why This Works & Why Not
- **Why `gets()` was officially removed from the C standard (C11):** Because `gets()` takes NO buffer-size parameter, it is literally *impossible* to use safely on untrusted input!

## 4. Written Exam Blueprint & Common Traps

1. **Define Buffer Overflow**, write the short `char username[10]; gets(username);` C snippet, draw the 3-box stack layout, and show the safe **`fgets()`** fix + ASLR/DEP/Stack Canaries.
2. **Common Trap:** Thinking `char username[10]` holds 10 characters — it holds at most **9 characters + 1 null terminator `'\0'`**!
