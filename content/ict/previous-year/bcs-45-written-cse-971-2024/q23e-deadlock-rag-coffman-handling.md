---
id: bcs45-cse-q23e
title: Deadlock in OS -- Resource Allocation Graph, 4 Coffman Conditions & Prevention/Avoidance
track: ict
trackLabel: ICT & Computer
subject: operating-systems
subjectLabel: Operating Systems
topic: Process Synchronization & Deadlocks
itemType: written
category: previous-year
examSlug: bcs-45-written-cse-971-2024
examInstitute: 45th BCS (BPSC)
examPost: Written Technical (CSE-971)
examYear: 2024
examDate: "2024-01-31"
examAuthority: BPSC
questionOrder: 24
hasErrata: false
inMistakeVault: true
quickSummary: "1. Deadlock = a set of processes permanently blocked because each holds a resource needed by another in a circular chain.\n2. Four Coffman Necessary Conditions (ALL 4 must hold simultaneously): Mutual Exclusion, Hold and Wait, No Preemption, Circular Wait.\n3. Resource Allocation Graph (RAG): a cycle guarantees deadlock ONLY for single-instance resources (necessary but NOT sufficient for multi-instance). Handling: Prevention (break 1 Coffman rule), Avoidance (Banker's Algorithm / Safe State), Detection & Recovery, or Ignorance (Ostrich)."
memoryHook: "Two stubborn trucks nose-to-nose on a twin-span single-lane bridge freeze forever only when ALL 4 locks click together (Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait) -- break just ONE rule to prevent it, or hire a Banker to keep traffic in a Safe State."
version: 2
tags:
  - operating-systems
  - deadlock
  - coffman-conditions
  - resource-allocation-graph
  - bankers-algorithm
  - bcs-45
  - bpsc
  - written
---

## Problem Statement

Define **deadlock** in an operating system. Draw a proper **diagram** to show a deadlock situation and discuss it in brief (including necessary conditions and handling mechanisms).

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine a narrow canal crossed by a **twin-span single-lane bridge** made of two narrow steel sections joined in the middle: the **West Span** and the **East Span**. Each span is barely wide enough for **one single truck at a time** -- two trucks can never sit side by side on the same span. To cross completely to the other bank, a truck needs **both** spans.

**Scene 1 -- The Permanent Standstill:**
One rainy morning, **Truck One** drives from the left bank onto the **West Span** and stops right at the midpoint, honking because it needs the **East Span** to finish crossing. At the exact same moment, **Truck Two** drives from the right bank onto the **East Span** and stops right at the midpoint, honking because it needs the **West Span** to finish crossing! Now look at their standoff:
- Truck One is occupying the West Span and refuses to budge until Truck Two frees the East Span.
- Truck Two is occupying the East Span and refuses to budge until Truck One frees the West Span.
- Neither truck can drive forward, neither driver will back off voluntarily, and there is no giant crane overhead to yank a truck off the bridge. Both engines idle forever -- **zero traffic moves!**

**Scene 2 -- The Four Stubborn Rules That Caused the Freeze:**
Pause and notice something amazing: this permanent traffic freeze can happen **ONLY if ALL FOUR** stubborn rules hold at the exact same moment!
1. **One-at-a-Time Space:** Each bridge span can hold only one truck at a time (two trucks cannot share the same narrow span).
2. **Sitting While Waiting:** Each driver stays parked on the span they already grabbed while waiting for the next span to open up.
3. **No Forced Removal:** Nobody is allowed to lift a truck off the bridge by force -- a driver gives up a span only when they finish crossing voluntarily.
4. **Closed Blocking Ring:** Truck One waits for Truck Two, and Truck Two waits right back for Truck One (closing a circular chain!).

*(Notice what happens if a second parallel lane existed on the East Span: even if Truck One and Truck Two stare at each other, a third truck finishing up on the extra lane could drive off and free a spot! So a circular stare-down guarantees a total freeze **only** when each span has just ONE single lane!)*

**Scene 3 -- Four Ways the Bridge Authority Can Deal With It:**
The town council meets to fix the bridge crisis and weighs four distinct strategies:
1. **Change the Rules Upfront (Make a Freeze Impossible):** Break **at least ONE** of the four stubborn rules! You cannot magically make a narrow steel span fit two trucks at once, so the cleanest rule change is **numbering the spans**: *"Every truck MUST enter West Span (#1) before East Span (#2) -- never #2 before #1!"* Instantly, a circular face-off becomes mathematically impossible! (Alternatively, force a truck to reserve *both* spans before rolling onto the first, or allow a marshal to order a waiting truck to reverse completely off the bridge.)
2. **Hire a Cautious Bridge Dispatcher (Check Before Saying Yes):** Before waving any truck onto a span, a sharp dispatcher checks every truck's full journey plan and asks: *"If I let this truck onto the West Span right now, will there still exist at least ONE safe sequence in which every truck can finish crossing and leave?"* If yes, wave it through; if no, make it wait at the toll gate even if the span looks empty!
3. **Let Traffic Roll, Send a Tow Truck When Stuck:** Don't slow traffic down with strict rules or dispatchers; simply glance at the bridge camera every few minutes. If trucks ever lock nose-to-nose, dispatch a tow truck to drag one truck back to the entrance so the rest can flow again.
4. **Do Nothing Unless It Happens:** If this rural bridge only sees two trucks a week, installing expensive sensors and hiring full-time dispatchers wastes huge money -- just leave it alone and let drivers sort out a rare jam manually once a year!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Two trucks permanently frozen nose-to-nose, neither moving | **Deadlock** -- circular blocking state where no process in the waiting set can ever proceed |
| Truck One & Truck Two needing bridge spans | **Processes `P1` and `P2`** competing for finite OS resources |
| West Span & East Span (1 lane each) | **Single-Instance Resource Types `R1` and `R2`** (1 dot inside each rectangle in a RAG) |
| Map showing which truck sits on which span and waits for which span | **Resource Allocation Graph (RAG)** -- directed graph with Assignment (`R -> P`) and Request (`P -> R`) edges |
| One-at-a-Time Space rule | **1. Mutual Exclusion** (Coffman Condition 1 -- non-shareable resource mode) |
| Sitting on one span while waiting for the second | **2. Hold and Wait** (Coffman Condition 2) |
| No giant crane can yank a truck off the bridge | **3. No Preemption** (Coffman Condition 3 -- voluntary release only) |
| Truck One waits on Truck Two, Truck Two waits on Truck One | **4. Circular Wait** (Coffman Condition 4 -- closed wait cycle) |
| Numbering spans (`#1` before `#2`) so a ring can never form | **Deadlock Prevention** -- structurally invalidates at least 1 Coffman condition (resource ordering breaks Circular Wait) |
| Cautious dispatcher verifying a safe exit order before granting entry | **Deadlock Avoidance (Banker's Algorithm / Safe State)** -- grants requests only if the system remains in a Safe State |
| Checking bridge cameras periodically & towing one stuck truck | **Deadlock Detection & Recovery** -- Wait-For Graph / matrix check + process termination or resource preemption/rollback |
| Skipping expensive traffic lights on a quiet rural bridge | **Deadlock Ignorance (Ostrich Algorithm)** -- used by Linux, Windows, and macOS for everyday user processes |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Formal Definition

A **Deadlock** is a permanent state in a multiprogramming operating system where a set of two or more processes are blocked indefinitely because **every process in the set is waiting for an event (the release of a held resource) that can only be triggered by another process in the exact same blocked set**.

### Deadlock Diagram: Resource Allocation Graph (RAG)

A **Resource Allocation Graph** $G = (V, E)$ models resource ownership and waiting relationships:
- **Vertices $V = P \cup R$:**
  - **Circles `(P1)`, `(P2)`** = Active **Processes**
  - **Rectangles `[R1]`, `[R2]`** = **Resource Types** (each dot `o` inside denotes 1 available hardware/software instance)
- **Directed Edges $E$:**
  - **Assignment Edge (`R -> P`):** An instance of resource `R` is currently **allocated to** process `P`.
  - **Request Edge (`P -> R`):** Process `P` has **requested** an instance of resource `R` and is waiting for it.

```text
          Assigned to (R1 -> P1)
        +------------------------+
        |                        v
   +---------+              +--------+
   | R1  (o) |              |  (P1)  |
   +---------+              +--------+
        ^                        |
        |                        | Requests (P1 -> R2)
        | Requests (P2 -> R1)    v
   +--------+              +---------+
   |  (P2)  |              | R2  (o) |
   +--------+              +---------+
        ^                        |
        +------------------------+
          Assigned to (R2 -> P2)

Closed Cycle: P1 -> R2 -> P2 -> R1 -> P1   ==>   DEADLOCK!
```

**Step-by-Step Diagram Walkthrough:**
1. Resource `R1` (1 instance) is assigned to `P1` (`R1 -> P1`), and `P1` requests `R2` (`P1 -> R2`).
2. Resource `R2` (1 instance) is assigned to `P2` (`R2 -> P2`), and `P2` requests `R1` (`P2 -> R1`).
3. Neither `R1` nor `R2` has any free second instance. The closed directed cycle **`P1 -> R2 -> P2 -> R1 -> P1`** leaves both processes waiting forever.

**Exact RAG Cycle Theorem (Crucial Exam Rule):**
- **No cycle in RAG** $\implies$ System is **definitely NOT deadlocked**.
- **Cycle exists AND every resource in the cycle has only 1 instance** $\implies$ Deadlock is **GUARANTEED** (cycle is both *necessary and sufficient*).
- **Cycle exists AND resources have multiple instances ($\ge 2$ dots)** $\implies$ Deadlock is **POSSIBLE, NOT guaranteed** (cycle is *necessary but NOT sufficient*, because an outside process holding another instance of that resource may finish and release it, breaking the wait!).

### The Four Necessary Coffman Conditions

A deadlock can occur **if and only if ALL FOUR** conditions hold **simultaneously**:

1. **Mutual Exclusion:** At least one resource must be held in a **non-shareable mode** (only one process can use it at a time, e.g., printer, mutex write-lock, tape drive).
2. **Hold and Wait:** A process must be **holding at least one resource** while simultaneously **waiting to acquire additional resources** currently held by other processes.
3. **No Preemption:** Resources **cannot be forcibly taken away** from a process; a resource is released only voluntarily by the process after it finishes its task.
4. **Circular Wait:** There exists a closed chain of waiting processes $\{P_0, P_1, \dots, P_{n-1}\}$ such that $P_0$ waits for a resource held by $P_1$, $P_1$ waits for a resource held by $P_2$, $\dots$, and $P_{n-1}$ waits for a resource held by $P_0$.

### Four Deadlock Handling Strategies

| Strategy | Core Principle | Specific Mechanism / Algorithm | Main Trade-Off |
|---|---|---|---|
| **1. Deadlock Prevention** | Structurally ensure at least **one** of the 4 Coffman conditions can **never** hold. | Break *Hold & Wait* (request all resources upfront before starting); break *No Preemption* (release held resources if a new request fails); break *Circular Wait* (impose strict **global numeric ordering** on all resources so every process requests $R_i$ before $R_j$ for $i < j$). | Low device utilization and possible starvation (except resource ordering, which is widely used in kernel locks!). |
| **2. Deadlock Avoidance** | Inspect every allocation dynamically and grant it **only if the system stays in a Safe State**. | **Banker's Algorithm** (multi-instance resources, $O(m \cdot n^2)$) and **RAG Algorithm with Claim Edges** (single-instance). A **Safe State** guarantees at least one **Safe Sequence** $\langle P_{i_1}, \dots, P_{i_n} \rangle$ letting all processes complete. | Requires declaring each process's exact **Maximum Need** upfront and incurs runtime check overhead. |
| **3. Detection & Recovery** | Permit deadlocks to occur, periodically detect them, and recover cleanly. | Single-instance: collapse RAG into a **Wait-For Graph** and run cycle detection ($O(n^2)$). Multi-instance: run the **Deadlock Detection Matrix Algorithm**. Recover by **process termination** (abort all or one-by-one by lowest cost) or **resource preemption + checkpoint rollback**. | Periodic detection CPU cost plus lost work when rolling back or aborting victim processes. |
| **4. Ignorance (Ostrich Algorithm)** | Ignore the deadlock problem altogether ("bury head in the sand"). | Adopted by **Linux, Windows, and macOS** for general user applications because deadlocks are rare relative to the severe performance tax of prevention/avoidance. Users or admins manually kill frozen processes. | Best normal-case throughput; requires manual intervention if deadlock strikes. |

### Why This Works & Why Not Other Approaches

- **Why Operating Systems Prefer Resource Ordering (Inside Kernels) and Ostrich (For User Apps) Over Banker's Algorithm:**
  - **Why NOT break Mutual Exclusion?** Inherently non-shareable devices (like a printer or a bank-account write lock) *must* enforce mutual exclusion -- letting two processes write simultaneously corrupts output! (Only read-only files or spooled virtual printers can bypass it.)
  - **Why NOT use Banker's Algorithm in general-purpose OSs?** Real interactive programs rarely know in advance the exact maximum number of files, sockets, or locks they will ever open, and processes arrive/exit constantly -- violating Banker's static assumptions!
  - **Why Resource Ordering shines inside OS kernels & databases:** Assigning every lock a strict lock-hierarchy rank (e.g., always lock `Table_A` before `Table_B`) mathematically eliminates Circular Wait with **zero runtime overhead**!
  - **Why Ostrich wins for desktop/server OSs:** Paying a heavy performance penalty on every single syscall to stop a bug that occurs once a year is worse than letting the user press `Ctrl+C` or `kill -9`.

## 4. Written Exam Blueprint & Common Traps

- **Full-Marks Written Structure:**
  1. Write a crisp 2-line formal definition of **Deadlock**.
  2. Draw a neat, clearly labeled **Resource Allocation Graph (RAG)** showing `P1, P2` (circles), `R1, R2` (rectangles with 1 instance dot each), and arrows clearly labeled **`Assigned (R -> P)`** and **`Requested (P -> R)`**, explicitly noting the closed cycle `P1 -> R2 -> P2 -> R1 -> P1`.
  3. List all **4 Coffman Necessary Conditions** (Mutual Exclusion, Hold and Wait, No Preemption, Circular Wait) and explicitly emphasize that **all four must hold simultaneously**.
  4. Summarize the **4 handling mechanisms** (Prevention, Avoidance / Banker's Algorithm, Detection & Recovery, Ostrich) in a crisp table or bulleted summary.
- **Common Trap 1 (Reversing RAG Arrow Directions):** `P -> R` ALWAYS means **Request** (process wants resource); `R -> P` ALWAYS means **Assignment** (resource is held by process). Drawing arrows backward invalidates the cycle!
- **Common Trap 2 (Claiming Every RAG Cycle Means Deadlock):** Only true for **single-instance resources**! For **multi-instance resources**, a cycle is *necessary* for deadlock, **not sufficient**.
- **Common Trap 3 (Equating "Unsafe State" With "Deadlock"):** Every Safe State is deadlock-free and every Deadlock is an Unsafe State, **BUT an Unsafe State is NOT automatically deadlocked** -- it merely means the OS can no longer *guarantee* avoiding deadlock if processes ask for their maximum needs.
- **Common Trap 4 (Confusing Deadlock With Starvation):** In **Deadlock**, processes block each other permanently (zero progress); in **Starvation (Indefinite Blocking)**, a low-priority process is continually bypassed by higher-priority jobs (fixed via **Aging**).
