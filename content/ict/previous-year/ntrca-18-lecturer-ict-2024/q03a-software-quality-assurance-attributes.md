---
id: ntrca18-lec-2024-q3a
title: Software Quality Assurance (SQA) -- Definition, Core Activities & Quality Attributes
track: ict
trackLabel: ICT & Computer
subject: software-engineering
subjectLabel: Software Engineering
topic: Software Quality Assurance (SQA)
itemType: written
category: previous-year
examSlug: ntrca-18-lecturer-ict-2024
examInstitute: 18th NTRCA
examPost: College Lecturer (ICT)
examYear: 2024
examDate: "2024-07-13"
questionOrder: 5
hasErrata: false
inMistakeVault: false
quickSummary: "1. Software Quality Assurance (SQA) is a systematic, process-oriented set of planned activities applied across the entire SDLC to ensure software meets user requirements, engineering standards, and defect-prevention goals.\n2. Core SQA quality attributes (ISO/IEC 25010 & McCall's model) include: Correctness (Functionality), Reliability, Efficiency (Performance), Usability, Maintainability, Portability, Security (Integrity), and Reusability/Testability.\n3. Key distinction: SQA is proactive and process-focused (preventing defects before they occur), whereas Software Testing / QC is reactive and product-focused (finding defects in finished code)."
memoryHook: "A bakery's food-safety checklist that keeps kitchens spotless, ovens calibrated, and recipes exact BEFORE baking (SQA) -- rather than merely tasting finished cakes at the end to throw away burnt ones (Testing)!"
version: 1
tags:
  - sqa
  - software-quality
  - quality-attributes
  - software-engineering
  - ntrca
  - written
---

## Problem Statement

What is meant by **Software Quality Assurance (SQA)**? Discuss the key **Software Quality Attributes** that SQA aims to achieve.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: Two Neighboring Bakeries With Very Different Results.**
Imagine two bakeries on the same street selling birthday cakes:
- **Bakery A** never writes down recipes, never calibrates its oven temperature, and lets cooks guess sugar measurements. Only after a cake comes out of the oven does someone poke it with a toothpick — throwing away half the burnt cakes and accidentally delivering salty ones to angry customers!
- **Bakery B** sets up a smart **Quality System** across the *entire* kitchen: fresh ingredients are verified on arrival, exact written recipes are followed, oven thermometers are checked every morning, a second baker double-checks every wedding cake's spelling, and customer feedback improves next week's checklist.

**Scene 2: What Makes a Cake (or Software) Truly "High Quality"?**
Customers judge Bakery B's cakes on clear everyday qualities:
- Does it taste right and match the exact order? (**Correctness**)
- Does it arrive intact without collapsing during delivery? (**Reliability**)
- Is it baked swiftly without wasting electricity? (**Efficiency**)
- Is it easy to slice and enjoy? (**Usability**)
- Is it baked hygienically so nobody gets sick? (**Security / Integrity**)
- Can the recipe be easily tweaked for sugar-free orders next month? (**Maintainability**)

**Scene 3: That Kitchen-Wide Discipline Is SQA.**
In software engineering, **SQA (Software Quality Assurance)** is Bakery B's proactive discipline applied across every phase of the SDLC so bugs are **prevented from being born in the first place**, not merely patched after angry users complain!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact Software Engineering Term & What It Does |
|---|---|
| Kitchen-wide recipe checklists, thermometer checks & peer reviews | **SQA (Software Quality Assurance):** Planned, systematic, **process-oriented** activities throughout the SDLC to prevent defects |
| Poking finished cakes at the end to throw away burnt ones | **Quality Control (QC) / Testing:** **Product-oriented** inspection to detect bugs in already-built software |
| Exact taste matching the customer's order | **Correctness / Functional Suitability:** Software fulfills all specified SRS requirements accurately |
| Cake arriving intact every single time without collapsing | **Reliability:** Software runs consistently without crashing over extended operation |
| Fast baking without wasting oven fuel | **Efficiency (Performance):** Minimal CPU time, RAM, bandwidth, and fast response latency |
| Hygienic kitchen preventing contamination | **Security / Integrity:** Protects data and system access against unauthorized users or attacks |
| Easy to tweak recipe later without ruining the kitchen | **Maintainability:** Easy to locate bugs, update features, and adapt to new rules |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Definition of SQA

**Software Quality Assurance (SQA)** is an umbrella set of planned, systematic engineering and management activities carried out across the **entire SDLC** (from requirements through maintenance) to guarantee that software processes follow defined standards (such as ISO 9001, IEEE, CMMI) and that the resulting software product meets both explicit functional requirements and implicit user expectations.

**Key SQA Activities:** Creating an SQA Plan, conducting technical peer reviews and walkthroughs, enforcing coding & documentation standards, performing process audits, managing software configuration/change control, and tracking defect metrics.

---

### Eight Core Software Quality Attributes (McCall / ISO/IEC 25010)

| # | Quality Attribute | Clear Plain-English Meaning | Practical Example |
|---|---|---|---|
| **1** | **Correctness (Functionality)** | Degree to which software accurately satisfies all specified user requirements (SRS) and produces right outputs. | A payroll app computes every employee's net tax and salary to the exact penny. |
| **2** | **Reliability** | Ability of the system to perform consistently without crashes or failures under normal conditions over time (measured by **MTBF**). | An online banking portal stays up `99.99%` of the year without dropping transactions. |
| **3** | **Efficiency (Performance)** | How effectively the software uses CPU, RAM, storage, and network resources while responding fast under load. | Search results load in `< 200 ms` even with 10,000 simultaneous users. |
| **4** | **Usability** | How intuitive, learnable, accessible, and pleasant the interface is for end users. | A new student registers for courses in 2 minutes without reading a 50-page manual. |
| **5** | **Maintainability** | How easily developers can diagnose bugs, refactor code, or add new features without breaking existing parts. | Clean modular code allows changing a VAT rate in one config file in 5 minutes. |
| **6** | **Security (Integrity)** | Resistance against unauthorized access, data tampering, injection attacks, and privacy leaks. | Passwords stored with salted hashing, HTTPS/TLS encryption, and strict role permissions. |
| **7** | **Portability** | Ease with which software can be moved across different OSes, browsers, cloud providers, or hardware platforms. | A web app works smoothly on Windows, macOS, Linux, Android, and iOS. |
| **8** | **Testability & Reusability** | Ease of writing automated tests to verify behavior, and ease of reusing clean modules in future projects. | Decoupled payment module verified by 100% unit tests and reused across two apps. |

### Why This Works & Why Not

- **Why SQA is NOT the same thing as Software Testing:**
  - **SQA** focuses on **improving the development *process*** (reviews, standards, audits, training) to **prevent defects** before code is even written.
  - **Testing (QC)** focuses on **executing the built *product*** to **find existing defects**.
  - You cannot "test quality into" badly designed software at the last minute — you must *build* quality in from Day 1 via SQA!
- **Why Quality Attributes Sometimes Trade Off Against Each Other:** Maximizing **Security** (extra encryption + multi-factor checks) can slightly reduce **Usability** or **Performance**; maximizing **Portability** (cross-platform virtual machines) can slightly reduce bare-metal **Efficiency**. Good SQA balances attributes explicitly based on the domain (a hospital ventilator prioritizes Reliability/Safety; a casual game prioritizes Usability/Efficiency).

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Checklist (4 Marks)
1. **Define SQA cleanly** (1 Mark): Process-oriented, umbrella SDLC discipline ensuring standards compliance and defect prevention.
2. **List & explain 6–8 Software Quality Attributes** (2.5 Marks): Correctness, Reliability, Efficiency, Usability, Maintainability, Security/Integrity, Portability, Testability (1–2 crisp lines each).
3. **Add a 2-line SQA vs. Testing distinction** (0.5 Mark) to prove deep software engineering understanding!

### High-Yield Exam Traps
1. **Defining SQA as "Only Running Tests at the End":** SQA starts in **Requirement Analysis** and runs across *every* SDLC phase (preventive), NOT just during Phase 5 Testing!
2. **Confusing Reliability vs. Correctness:** **Correctness** = does it compute the right answer according to specs? **Reliability** = does it keep running stably without crashing over time?
3. **Forgetting Maintainability & Security:** Modern exams specifically look for **Maintainability** (long-term cost) and **Security/Integrity** alongside classic Reliability and Usability.
