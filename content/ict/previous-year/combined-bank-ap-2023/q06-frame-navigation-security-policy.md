---
id: cb-ap-2023-q6
title: Cross-Origin Frame Navigation Security Policy (Display Area Containment)
track: ict
trackLabel: ICT & Computer
subject: cybersecurity
subjectLabel: Cybersecurity & Cryptography
topic: Browser Security & Same-Origin Policy
itemType: written
category: previous-year
difficulty: hard
examSlug: combined-bank-ap-2023
examInstitute: Combined Bank
examPost: Assistant Programmer
examYear: 2023
examDate: "2023-06-09"
examAuthority: BIBM
questionOrder: 6
version: 1
hasErrata: false
inMistakeVault: true
quickSummary: "1. Allowing frame A to navigate cross-origin frame B ONLY when A contains and controls B's display area (the Descendant Frame Navigation Policy) gives A zero extra power, because A already owns those pixels and could delete/replace frame B anyway.\n2. Blocking unrelated cross-origin frames (like another browser tab) from navigating B prevents Frame Hijacking, where a malicious tab swaps a bank's embedded login frame with a phishing page while the URL bar still shows the real bank.\n3. It balances usability (legitimate parent pages controlling embedded widgets) with strict Same-Origin isolation, though clickjacking still requires X-Frame-Options or CSP frame-ancestors."
memoryHook: "You are allowed to swap the poster inside a picture frame hanging on YOUR OWN wall (parent frame A controlling child B)—but a stranger across the street (another tab) must never swap the poster inside the bank's lobby!"
tags:
  - frame-navigation
  - same-origin-policy
  - browser-security
  - clickjacking
  - frame-hijacking
  - cybersecurity
  - combined-bank
  - bibm
  - written
---

## Problem Statement

`A` and `B` are two frames in a browser loaded from **different origins**. Why is it a reasonable security policy to allow `A` to navigate `B` to another origin based **only** on whether the display area of `A` contains the display area of `B` and `A` has control over that area?

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- The Bulletin Board Inside Your Own Shop:** Imagine Rahim owns a bookstore (`Shop A`). Inside his shop window, he reserves a small glass display box (`Box B`) showing a live weather forecast board supplied by the city weather office. Even though the weather board comes from a different organization, that glass box sits **inside Rahim's own shop window**—Rahim controls that space!

**Scene 2 -- Why Letting Rahim Change His Own Box Adds Zero New Risk:** Suppose Rahim decides to take down the weather board inside `Box B` and replace it with a bus schedule from another company. Does allowing Rahim to swap `Box B` give him any dangerous superpower? **No!** Because Rahim already owns the entire window of `Shop A`—he could already cover `Box B` with cardboard, rip `Box B` off the wall, or hang a brand-new display box in the exact same rectangle! Letting him swap what's inside his own box is completely natural and useful.

**Scene 3 -- Why a Stranger Across the Street Must Be Blocked:** Now imagine a crooked rival shopkeeper (`Shop X`) sitting across the street—not inside `Shop A` at all. Suppose `Shop B` is the official payment screen inside a trusted bank's lobby (`Bank Y`). If the city rules let `Shop X` reach across the street and secretly swap the bank's payment screen (`Box B`) with a fake payment screen—while the giant sign outside the building still reads **"TRUSTED NATIONAL BANK"**—customers standing inside the bank would happily hand their money to the crook! Therefore, the golden rule is crystal clear: **only the owner who already controls the screen space containing `B` may redirect `B`!**

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| `Shop A` and `Box B` coming from two different organizations | **Cross-Origin Frames** — two frames with different `(scheme, host, port)` origins under the **Same-Origin Policy (SOP)**. |
| `Box B` sitting inside `Shop A`'s window that `A` controls | **Descendant Frame Containment** — `B` is a child/descendant `<iframe>` inside parent `A`'s display viewport. |
| Rahim already being able to remove or paint over `Box B` | **Pixel-Ownership / No-New-Privilege Principle** — parent `A` can already remove/replace the `<iframe>` DOM node or overlay it via CSS. |
| Crooked `Shop X` swapping the payment screen inside `Bank Y` | **Cross-Origin Frame Hijacking / Phishing** — an attacker tab silently navigates a victim site's child frame to `evil.com` while the top URL bar still shows `bank.com`. |
| Allowing `A` to swap `B` without reading `B`'s private notes | **Descendant Frame Navigation Policy** — permits navigation (`B.location = url`) while still blocking DOM/cookie reads across origins! |
| Extra rule preventing `Bank Y` from being embedded inside a trick shop | **Clickjacking Defense** via `CSP: frame-ancestors` or `X-Frame-Options`. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### The Core Security Principle: Descendant Frame Navigation Policy

Modern web browsers enforce the **Same-Origin Policy (SOP)**, which normally isolates documents from different origins `(protocol, domain, port)`. However, browsers allow a controlled exception for **frame navigation** (changing `frame.location` to a new URL) based on **display-area containment**:

```text
+----------------------------------------------------+
|  Parent Frame A  (https://portal.example)          |
|                                                    |
|   +--------------------------------------------+   |
|   |  Child Frame B  (https://widget.other)     |   |
|   |  * A contains & controls B's pixels        |   |
|   |  * ALLOWED: A navigates B to another URL   |   |
|   |  * BLOCKED: A reads B's DOM or cookies     |   |
|   +--------------------------------------------+   |
+----------------------------------------------------+

+----------------------------------------------------+
|  Unrelated Tab X (https://evil.attacker)           |
|  * X does NOT contain B's display area             |
|  * BLOCKED: X cannot navigate B!                   |
+----------------------------------------------------+
```

### Four Reasons Why This Policy Is Reasonable & Sound

1. **No Additional Privilege Granted (Pixel Ownership):**
   - Because `A`'s viewport encloses and controls `B`'s display region, `A` *already* has full authority over those screen pixels: `A` could delete the `<iframe>` element from its DOM and insert a brand-new `<iframe>` pointing to any URL, or position an opaque `<div>` directly over `B`.
   - Allowing `A` to navigate `B` therefore introduces **no new attack capability** beyond what `A` already possesses.
2. **Prevents Cross-Origin Frame Hijacking (Phishing):**
   - If an *unrelated* cross-origin tab/window `X` could navigate `B` (say, a login iframe inside `bank.com`), `X` could redirect `B` to `evil-login.com`. The victim still sees `https://bank.com` with a valid padlock in the browser address bar and types their password straight into the attacker's frame!
   - Restricting navigation strictly to ancestors controlling `B`'s display area completely shuts down this attack.
3. **Preserves Confidentiality (SOP Still Protects `B`'s Data):**
   - Notice that navigating `B` is **write-only** regarding location—`A` still **cannot** read `B`'s DOM, JavaScript variables, form inputs, or cookies, nor read where `B` later navigates. Cross-origin data isolation remains intact.
4. **Supports Legitimate Web Architecture:**
   - Web portals, dashboards, mashups, embedded documentation, and payment/OAuth flows legitimately embed cross-origin child frames and need the parent container to load or switch the embedded URL cleanly.

### Why This Works & Why Not

- **Why "Permissive Policy" (letting ANY window navigate ANY named frame) failed historically:** Early browsers allowed any tab to call `window.open(evilUrl, "targetFrameName")` and hijack frames inside other open sites! Replacing that with the **Descendant Policy** (parent/ancestor containment) closed the vulnerability while keeping legitimate embedded frames working.
- **Why this policy ALONE does not stop Clickjacking (UI Redressing):** Because a malicious parent `A` *does* control its own display area, `A` could embed a legitimate site `B` inside an invisible (`opacity: 0`) iframe and trick the user into clicking `B`'s *"Confirm Transfer"* button. That is why sensitive sites must also send **`Content-Security-Policy: frame-ancestors 'none'`** (or **`X-Frame-Options: DENY`**) to forbid untrusted parents from framing `B` in the first place!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. State the policy name clearly: **Descendant Frame Navigation Policy** (part of the **Same-Origin Policy** security model).
2. Explain the **No-New-Privilege / Pixel-Ownership argument**: since `A` already contains and controls `B`'s display area, `A` could already delete/recreate or draw over `B`, so letting `A` navigate `B` gives `A` no extra power.
3. Explain the **Attack Prevented**: stops unrelated cross-origin tabs from **hijacking `B`** into a phishing page while the browser URL bar still displays a trusted parent domain.
4. Note the **Boundary**: navigation is allowed, NOT DOM/cookie reading—and **clickjacking** still requires `CSP frame-ancestors` / `X-Frame-Options`.

### High-Yield Exam Traps
1. **Confusing Navigation Permission with DOM Access:** Letting parent `A` navigate cross-origin child `B` does **NOT** let `A` read `B`'s HTML, passwords, or cookies—SOP still strictly blocks cross-origin reads!
2. **Claiming Containment Alone Stops Clickjacking:** Containment stops *outsiders* from hijacking `B`, whereas *clickjacking* is done by a malicious *parent* `A` framing `B`—so always mention `X-Frame-Options` / `CSP frame-ancestors` as the complementary defense.
