---
id: bcc-ap-2023-q36
title: Email Receiving Protocols — POP3 and IMAP (vs. SMTP)
track: ict
trackLabel: ICT & Computer
subject: networking
subjectLabel: Computer Networks
topic: Email Protocols (POP3, IMAP, SMTP)
category: previous-year
itemType: written
difficulty: easy
examSlug: bcc-ap-2023
examInstitute: BCC
examPost: Assistant Programmer
examYear: 2023
examDate: "2023-11-11"
examAuthority: BCC
questionOrder: 36
version: 1
hasErrata: false
inMistakeVault: true
quickSummary: |-
  POP3 (Post Office Protocol v3) and IMAP (Internet Message Access Protocol) are the protocols used to RECEIVE (retrieve) emails from a mail server.
  SMTP (Simple Mail Transfer Protocol) is ONLY for SENDING and relaying emails — never confuse it as an email-receiving protocol!
memoryHook: "SMTP = Send Mail To People; POP3 = Pull Out Post (downloads locally); IMAP = Inspect Mail At Post-office (syncs across devices)."
tags:
  - email-protocols
  - pop3
  - imap
  - smtp
  - networking
---

## Problem Statement

Which protocol is used for receiving email?

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine Rahim sends a birthday card to his friend Karim across the country using the postal system. Two completely different jobs happen behind the scenes:

Job 1 is **dropping off and delivering** the card — a mail truck picks it up from Rahim's postbox and carries it all the way to Karim's local post office. That truck only *pushes* outgoing mail forward; it never helps Karim read his inbox.

Job 2 is **Karim picking up his mail** from his local post office locker. Karim has two choices:
- **Choice A (Take Home & Empty Locker):** Karim walks to the post office, grabs all his letters, brings them home to his desk, and leaves the post-office locker empty. If he later checks from his office, those letters aren't at the post office anymore.
- **Choice B (Read Inside a Shared Cloud Locker):** Karim reads his letters right inside a synced glass locker. If he marks one as "read" or puts it in a folder on his phone, it instantly looks the same on his laptop and tablet too!

## 2. Connecting the Story to Real IT Terms

| In Our Real-Life Story | Real IT / Exam Term |
| --- | --- |
| Mail truck pushing outgoing letters to the destination post office | **SMTP** (Simple Mail Transfer Protocol — **Sending** only, Port 25 / 587) |
| Grabbing letters home & emptying the post-office locker | **POP3** (Post Office Protocol v3 — **Receiving**, Port 110 / 995) |
| Reading & syncing letters across phone and laptop inside the locker | **IMAP** (Internet Message Access Protocol — **Receiving**, Port 143 / 993) |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

| Protocol | Direction | Default Ports (Plain / TLS) | How It Works |
| --- | --- | --- | --- |
| **POP3** | **Receive** (Pull) | `110` / `995` | Downloads emails to one local device and typically deletes them from the server |
| **IMAP** | **Receive** (Pull & Sync) | `143` / `993` | Keeps emails on the server and synchronizes folders/read status across all devices |
| **SMTP** | **Send / Relay** (Push) | `25` / `587` / `465` | Sends email from client to mail server and transfers mail between mail servers |

```text
Sender Client --[ SMTP ]--> Sender Mail Server --[ SMTP ]--> Receiver Mail Server
                                                                     |
                                                          [ POP3 or IMAP ]
                                                                     v
                                                             Receiver Client
```

### Why This Works & Why Not
- **Why SMTP cannot receive email into a user's inbox client:** SMTP is a **push** protocol built for servers that stay online 24/7. Your phone or laptop goes offline frequently, so it needs a **pull** protocol (**POP3** or **IMAP**) to fetch waiting mail whenever you reconnect.
- **Why IMAP beat POP3 in modern life:** People now check the same inbox on phones, laptops, and browsers simultaneously — IMAP keeps everything synced everywhere.

## 4. Written Exam Blueprint & Common Traps

1. **Exact Answer:** **POP3** (Post Office Protocol v3) and **IMAP** (Internet Message Access Protocol).
2. **Classic Exam Trap:** Listing **SMTP** as an email-receiving protocol! SMTP is strictly for **sending** (pushing) email; POP3 and IMAP are for **receiving** (pulling) email.
