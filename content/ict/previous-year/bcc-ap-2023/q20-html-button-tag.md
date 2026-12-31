---
id: bcc-ap-2023-q20
title: "HTML Tag Used for Creating a Clickable Button: `<button>`"
track: ict
trackLabel: ICT & Computer
subject: web-tech
subjectLabel: Web Technologies
topic: HTML Form & Interactive Elements
category: previous-year
itemType: written
difficulty: easy
examSlug: bcc-ap-2023
examInstitute: "BCC"
examPost: "Assistant Programmer"
examYear: 2023
examDate: "2023-11-11"
examAuthority: "BCC"
questionOrder: 20
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: "1. The `<button>` tag (`<button type=\"button\">Click Me</button>`) is the standard HTML element used to create a clickable button.\n2. It supports three `type` values: `submit` (default inside forms), `button` (plain clickable action), and `reset` (clears form inputs).\n3. Unlike `<input type=\"button\">`, `<button>` can contain rich inner content such as icons, images, and formatted text."
memoryHook: "Need a button in HTML? Use `<button>` -- and set `type=\"button\"` inside forms so clicking it doesn't accidentally submit the form!"
tags:
  - html
  - button-tag
  - html-forms
  - web-tech
  - bcc
  - written
---

## Problem Statement

Which **tag** is used for **creating a button in HTML**?

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- A Plain Rubber Stamp vs. A Customizable Push-Button Switch:** Imagine designing a kiosk panel where visitors press a switch to print a ticket. You could install an old fixed switch that only accepts plain stamped text, OR install a modern push-button switch with a clear snap-on cover where you can place both a tiny printer icon and bold colored words right inside the button face. HTML gives you a clean dedicated switch element designed specifically for that!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Modern customizable push-button switch | **`<button>...</button>`** HTML element (accepts text, icons, SVGs, nested HTML). |
| Older plain-text-only switch | **`<input type="button" value="...">`** (self-closing void element; plain text only). |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Direct Answer
The **`<button>`** tag is used to create a clickable button in HTML (alternatively, `<input type="button">`, `<input type="submit">`, or `<input type="reset">` inside forms).

### Syntax & Common `type` Attributes
```html
<!-- Standard action button -->
<button type="button" onclick="saveData()">Save Record</button>

<!-- Submit button inside a form -->
<button type="submit">Submit Form</button>

<!-- Alternative self-closing input button -->
<input type="button" value="Click Me">
```

| `type` Value | Behavior |
|---|---|
| `type="submit"` | Submits the enclosing `<form>` (**default** if `type` is omitted inside a form!) |
| `type="button"` | General clickable button with no default submit action (controlled via JavaScript) |
| `type="reset"` | Resets all controls in the enclosing `<form>` to initial values |

### Why This Works & Why Not
- **Why `<button>` is preferred over `<input type="button">` in modern HTML:** `<button>` is a paired container element, so it easily wraps icons, `<span>`, `<strong>`, or `<img>` elements and works cleanly with CSS and accessibility screen readers.
- **Why `<a>` should NOT be used for JavaScript actions:** Links (`<a>`) are for *navigation* to a URL; buttons (`<button>`) are for *actions* (submitting, opening modals, toggling states).

## 4. Written Exam Blueprint & Common Traps

### Full-Mark Answer Structure
1. **Bold direct answer:** The **`<button>`** tag (`<button type="button">Label</button>`).
2. **1-line mention of `<input type="button">`:** Shows full HTML knowledge while highlighting `<button>` as the primary modern tag.

### Common Exam Traps
- **Forgetting `type="button"` inside `<form>`:** A bare `<button>` inside a `<form>` defaults to `type="submit"`, accidentally reloading the page when clicked!
