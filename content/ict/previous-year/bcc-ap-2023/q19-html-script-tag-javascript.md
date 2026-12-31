---
id: bcc-ap-2023-q19
title: "HTML Tag Used to Embed or Link JavaScript: `<script>`"
track: ict
trackLabel: ICT & Computer
subject: web-tech
subjectLabel: Web Technologies
topic: HTML & JavaScript Integration
category: previous-year
itemType: written
difficulty: easy
examSlug: bcc-ap-2023
examInstitute: "BCC"
examPost: "Assistant Programmer"
examYear: 2023
examDate: "2023-11-11"
examAuthority: "BCC"
questionOrder: 19
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: "1. The `<script>` HTML tag (`<script> ... </script>`) is used to write inline JavaScript or link an external JavaScript file (`<script src=\"app.js\"></script>`).\n2. It can be placed inside `<head>` (preferably with `defer` or `async`) or at the bottom of `<body>` so HTML rendering is not blocked.\n3. In HTML5, `type=\"text/javascript\"` is optional because JavaScript is the default script language."
memoryHook: "A stage play needs a `<script>` to tell actors how to move -- in HTML, `<script>` tells the web page how to behave interactively!"
tags:
  - html
  - javascript
  - script-tag
  - web-tech
  - bcc
  - written
---

## Problem Statement

Which **tag** is used to **write JavaScript in HTML**?

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- Giving a Stage Set Its Actor Instructions:** Imagine building a school theater stage. The wooden scenery and painted walls give the stage its structure, and the colored curtains give it style. Yet nothing moves or reacts when the audience claps until you hand the actors a **play script** telling them exactly what to say and do when cues happen. Inside a web page blueprint, one special labeled folder holds those interactive action instructions (or points straight to the separate script booklet backstage).

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Wooden scenery & painted walls | **HTML** (structure of the web page). |
| Colored curtains & lighting style | **CSS (`<style>` / `<link>`)** (visual styling). |
| Play script giving interactive action cues | **`<script>` Tag** embedding or referencing **JavaScript** code. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Direct Answer
The **`<script>`** tag (`<script>...</script>`) is used to write or include JavaScript inside an HTML document.

### Two Standard Ways to Use `<script>`
```html
<!-- 1. Inline JavaScript directly inside the HTML page -->
<script>
  console.log("Hello from BCC!");
</script>

<!-- 2. External JavaScript file (recommended for clean projects) -->
<script src="app.js" defer></script>
```
- **Placement:** Inside `<head>` (with `defer` so it runs after HTML parsing without blocking paint) or right before the closing `</body>` tag.
- **Note:** A `<script src="...">` tag must still have a closing `</script>` tag (HTML does not allow self-closing `<script src="app.js" />`).

### Why This Works & Why Not
- **Why `<js>` or `<javascript>` is WRONG:** HTML never defined `<js>` or `<javascript>` tags -- browsers ignore them completely as unknown elements! Only **`<script>`** invokes the browser's JavaScript engine.
- **Why `defer` beats blocking `<head>` scripts:** Without `defer` or `async`, a `<script>` in `<head>` pauses HTML parsing while downloading and executing, slowing down page display.

## 4. Written Exam Blueprint & Common Traps

### Full-Mark Answer Structure
1. **Bold direct answer:** The **`<script>`** tag.
2. **2 quick examples:** Show both inline (`<script>...</script>`) and external (`<script src="app.js"></script>`).

### Common Exam Traps
- **Writing `<javascript>` or `<scripting>`:** Neither tag exists in HTML -- always write **`<script>`**!
- **Putting inline code inside `<script src="app.js">`:** When `src` is present, browsers **ignore** any inline code placed between `<script src="...">` and `</script>`.
