---
id: bpsc-ap-cse-2023-q4a
title: How a Compiler Handles Comments in Source Code
track: ict
trackLabel: ICT & Computer
subject: compiler-design
subjectLabel: Compiler Design
topic: Lexical Analysis & Comment Stripping
itemType: written
category: previous-year
difficulty: easy
examSlug: bpsc-ap-cse-2023
examInstitute: "BPSC (Multiple Ministry)"
examPost: "Assistant Programmer (CSE)"
examYear: 2023
examDate: "2023-07-19"
examAuthority: "BPSC"
questionOrder: 7
hasErrata: false
inMistakeVault: false
quickSummary: "1. Comments are human-only notes that a compiler completely strips out during the very first stage (Preprocessing / Lexical Analysis), emitting zero tokens to the parser.\n2. Crucially, the compiler replaces each comment with a single whitespace separator (so 'int/*note*/x;' becomes 'int x;', not 'intx;') while still counting newlines inside multi-line comments for accurate error line numbers.\n3. Because comments disappear before Parsing, Semantic Analysis, Optimization, and Code Generation, they produce zero machine instructions and zero runtime performance or memory overhead."
memoryHook: "Comments are yellow sticky notes stuck onto an architect's blueprint: the front-desk clerk peels every sticky note off right at the entrance (Lexical Analysis) so the builders only see clean structural lines — adding zero extra bricks or weight to the final house!"
version: 1
tags:
  - compiler-design
  - lexical-analysis
  - comments
  - preprocessing
  - tokenization
  - bpsc-ap-cse
  - bpsc
  - written
---

## Problem Statement

How does a **compiler handle comments** in source code? *(5 marks)*

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 — Sticky Notes on a House Blueprint:** Imagine an architect drawing detailed blueprints for a new two-story house. To help her junior colleagues understand *why* she placed a support pillar in the kitchen, she sticks bright yellow sticky notes all over the blueprint: *"Note to team: strong beam here to hold the upstairs water tank!"*

**Scene 2 — Peeling Off the Notes at the Construction Gate:** When the blueprint arrives at the construction company's intake desk, the intake clerk's very first job is to peel off every single yellow sticky note and toss them in the recycling bin before passing the clean drawings to the structural engineer, electrician, and builders. The clerk is careful about two tiny details:
- If a sticky note was sitting right between two words (`brick` + `[sticky note]` + `wall`), peeling it off leaves a tiny gap (`brick wall`) rather than accidentally gluing them together into one gibberish word (`brickwall`).
- If a tall sticky note covered 5 lines on the page, the clerk keeps the original line numbers intact so if the structural engineer spots a mistake on Line 42 later, the error report still points to the exact Line 42 the architect wrote!

**Scene 3 — Zero Extra Weight in the Finished Building:** Neither the structural engineer, nor the cost optimizer, nor the bricklayers ever see a single yellow sticky note. You could stick 500 helpful sticky notes on your blueprint and the finished house would be the exact same size, weight, and strength as a house built with zero sticky notes!

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
|---|---|
| Yellow sticky notes explaining design choices to teammates | **Source Code Comments** (`// single-line`, `/* multi-line */`, `# ...`). |
| Intake clerk peeling off notes before passing drawings onward | **Preprocessing & Lexical Analysis (Scanner / Lexer)** stripping comments. |
| Leaving a small gap between two adjacent words | **Replacing Comments with a Single Whitespace** (prevents accidental token pasting). |
| Keeping line numbers accurate across tall sticky notes | **Line-Counter Tracking** for accurate syntax/semantic error messages. |
| Engineers and builders never seeing sticky notes | **Parser, Semantic Analyzer, IR Generator, Optimizer & Code Generator** receive zero comment tokens. |
| Finished house weighing the exact same | **Zero Machine Code & Zero Runtime Overhead** in the compiled executable. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Where Comments Are Handled Across All Compiler Phases

A compiler transforms source code through a multi-phase pipeline. Comments are **eliminated at the very front** and never reach any later phase:

```text
  Source Code (with // and /* */ comments)
         |
         v
  [ 1. Preprocessor / Lexical Analyzer (Scanner) ]  <--- COMMENTS STRIPPED HERE!
         |  (Replaces each comment with 1 space;         (Tracks \n for line numbers;
         |   emits NO tokens for comments)                flags unclosed /* error!)
         v
  [ 2. Syntax Analyzer (Parser) ]                   <--- Never sees comments
         |
         v
  [ 3. Semantic Analyzer ]                          <--- Never sees comments
         |
         v
  [ 4. Intermediate Code Generator ]                <--- Never sees comments
         |
         v
  [ 5. Code Optimizer ]                             <--- Never sees comments
         |
         v
  [ 6. Target Code Generator ]                      <--- Produces identical machine code!
```

### Exact Mechanics Inside the Lexer / Preprocessor

1. **Recognizing Comment Delimiters:**
   - The scanner watches character by character for language-specific markers such as `// ... \n` (single-line) or `/* ... */` (multi-line in C/C++/Java).
   - **String Literal Protection:** Delimiters *inside* quoted strings (e.g., `printf("http://example.com /* not a comment */");`) are **NOT** treated as comments because the lexer is already inside a string-literal state!
2. **Whitespace Substitution (Subtle Standard Rule):**
   - In languages like C and C++ (Translation Phase 3), every comment is replaced by a **single whitespace character** rather than literally deleting it to nothing.
   - Example: `int/*type*/count = 5;` becomes `int count = 5;` (valid!), NOT `intcount = 5;` (syntax error!).
3. **Discarding Without Token Emission:**
   - After skipping to the closing delimiter (`\n` or `*/`), the lexer emits **no token** to the parser and resumes scanning the next real token.
4. **Line-Number Preservation & Error Checking:**
   - For multi-line `/* ... */` comments, the lexer still increments its internal line counter on every `\n` so later syntax/semantic errors report exact original source line numbers.
   - If the file ends (`EOF`) before a `/*` comment is closed by `*/`, the lexer raises a **lexical error** (*"unterminated comment"*).
5. **Passing Clean Tokens Downstream:**
   - **Parsing, Semantic Analysis, Intermediate Code Generation, Optimization, and Machine Code Generation** completely ignore comments because no comment tokens exist in the token stream.

### Concrete Code Walkthrough

Original C source code:
```c
/* Calculate total price */
int total = price + tax; // add VAT
```

Token stream emitted by the Lexical Analyzer to the Parser:
```text
<KEYWORD, int>  <IDENT, total>  <OP, =>  <IDENT, price>  <OP, +>  <IDENT, tax>  <PUNCT, ;>
```
Both `/* Calculate total price */` and `// add VAT` vanish completely!

*(Side note: Specialized external tools — not core code generation — may inspect specially formatted comments, such as **Javadoc / Doxygen** `/** ... */` for API docs, or compiler/linter annotations like `/* fallthrough */`.)*

### Why This Works & Why Not

- **Why stripping comments during Lexical Analysis works:** Keeping comments out of the grammar keeps the **Parser** clean and fast — otherwise every single grammar rule (between any two keywords, operators, or expressions!) would have to allow optional comment nodes everywhere!
- **Why developers can write thorough comments freely:** Because comments generate zero machine instructions and occupy zero bytes in the final executable, clear documentation never slows down a compiled program by even a single nanosecond.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. State the core rule in the very first sentence: **Comments are human-readable annotations ignored and stripped by the compiler during Preprocessing / Lexical Analysis, generating zero machine code.**
2. Walk cleanly through all compiler phases (**Lexical Analysis** $\to$ **Parsing** $\to$ **Semantic Analysis** $\to$ **IR Generation** $\to$ **Optimization** $\to$ **Code Generation**) showing that comments are discarded in Phase 1 and unseen by Phases 2–6.
3. Add 2 bonus technical gems that impress graders: (a) comments are replaced by a **single whitespace** (`int/*x*/a` $\to$ `int a`), and (b) multi-line comment newlines are still counted for accurate error line numbers, while unclosed `/*` causes a lexical error.

### High-Yield Exam Traps
- **Trap 1 — Saying comments slow down the compiled program:** False! Comments may add negligible microseconds to *compile time*, but they add **zero runtime CPU or memory cost** to the compiled binary.
- **Trap 2 — Thinking `//` inside `"..."` starts a comment:** Inside a string literal like `"https://example.com"`, the lexer is in string mode and preserves `//` verbatim as string characters.
