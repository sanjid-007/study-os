---
id: sj-officer-it-2023-q5
title: Guided vs Unguided Transmission Media, STP vs UTP & Why Prefer UTP Over STP
track: ict
trackLabel: ICT & Computer
subject: data-comm
subjectLabel: Data Communications
topic: Transmission Media & Twisted-Pair Cabling (UTP vs STP)
category: previous-year
itemType: written
difficulty: easy
examSlug: sonali-janata-bank-officer-it-2023
examInstitute: "Sonali & Janata Bank"
examPost: "Officer (IT)"
examYear: 2023
examDate: "2023-10-14"
examAuthority: "MIST"
questionOrder: 5
version: 1
hasErrata: false
inMistakeVault: false
quickSummary: "1. Guided (wired/bounded) media sends signals along a physical path (Twisted Pair, Coaxial, Fiber Optic); Unguided (wireless/unbounded) media radiates electromagnetic waves through open air (Radio, Microwave, Infrared).\n2. STP wraps twisted copper pairs inside metallic foil/braid shielding to block strong electromagnetic interference (EMI); UTP relies purely on tightly twisted pairs without metal shielding.\n3. UTP is preferred in most offices/homes because it is much cheaper, thinner, more flexible, easier to terminate/maintain, and needs NO electrical grounding (improperly grounded STP can actually worsen interference!)."
memoryHook: "Guided = water inside a pipe; Unguided = sprinkler spraying the air; UTP = light flexible garden hose vs STP = heavy armor-wrapped industrial hose needing ground clamps."
tags:
  - guided-media
  - unguided-media
  - utp
  - stp
  - twisted-pair
  - data-communications
  - sonali-janata-bank
  - written
---

## Problem Statement

1. Differentiate between **Guided** and **Unguided** transmission media.
2. Differentiate between **STP** and **UTP** cables.
3. Why is it **beneficial to use UTP instead of STP**?

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine you need to send water from a tank on your roof to your kitchen sink — and compare two ways of doing it:
- **Water Through a Physical Pipe (Guided):** Every drop travels strictly inside a solid copper or plastic pipe straight to your tap. Nobody outside can easily splash into it, little water is wasted, and it goes in one exact direction — though you have to lay pipes through walls first!
- **A Lawn Sprinkler Spraying Through Open Air (Unguided):** Water spreads freely across the entire yard without laying pipes to every flower! Any plant in the yard can catch it and you can move pots around freely — **but** wind can blow the spray off course and neighbors can easily see or catch it too!

Now zoom in on **two versions of twisted copper cable** used inside office walls:
- **Armor-Wrapped Heavy Cable (STP):** Imagine wrapping a soft rope inside a thick metallic foil coat and heavy steel mesh jacket, plus attaching a special metal safety rod into the ground at both ends. It is super tough against nearby heavy factory machinery buzzing with electric noise — **but** it is expensive, thick, stiff, hard to bend around tight desk corners, and if an electrician forgets to hook up the ground wire properly, the loose metal jacket acts like a radio antenna and actually pulls *more* noise in!
- **Simple Light Twisted Cable (UTP):** No metal armor at all — just pairs of wires twisted carefully around each other (the twisting itself cancels out most everyday office electrical buzz!). It is **cheap, slim, super bendy**, slides easily through crowded office wall pipes, snaps into plugs in seconds, needs zero grounding rods, and works reliably for 95% of everyday homes and bank offices!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| **Water traveling strictly inside a pipe** | **Guided (Wired / Bounded) Media** -- Physical conductor guiding signals along a fixed path (Twisted Pair, Coaxial, Optical Fiber). |
| **Sprinkler spraying freely through open air** | **Unguided (Wireless / Unbounded) Media** -- Electromagnetic waves propagating through air/space via antennas (Radio, Microwave, Infrared). |
| **Armor-wrapped metallic foil/mesh cable + ground rod** | **STP (Shielded Twisted Pair)** -- Twisted copper pairs wrapped in conductive foil/braid shielding requiring proper electrical grounding. |
| **Slim, flexible unarmored twisted cable** | **UTP (Unshielded Twisted Pair)** -- Twisted copper pairs relying on twist geometry alone to cancel crosstalk and everyday EMI. |
| **Nearby factory electric buzz** | **EMI (Electromagnetic Interference) & Crosstalk** -- Unwanted electrical noise distorting signals in copper wires. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Part 1: Guided vs. Unguided Transmission Media

| Feature | Guided Media (Wired / Bounded) | Unguided Media (Wireless / Unbounded) |
|---|---|---|
| **Transmission Path** | Signals travel along a **physical solid path** (copper or glass) | Signals radiate through **open air, vacuum, or water** via antennas |
| **Directionality** | Strictly directed point-to-point along the cable | Omnidirectional (broadcast) or directional beam (microwave) |
| **Speed & Bandwidth** | Generally higher, more consistent bandwidth (especially fiber) | Lower/shared bandwidth affected by distance and congestion |
| **Interference & Weather** | Better shielded against external noise and weather | More susceptible to interference, walls, and rain/weather |
| **Security** | More secure (attacker needs physical access to tap cable) | Less secure by default (signals in open air require strong encryption) |
| **Mobility & Installation** | Fixed devices; higher cabling effort in rough terrain | **High mobility**; rapid deployment without laying cables |
| **Examples** | **Twisted Pair (UTP/STP), Coaxial Cable, Fiber-Optic Cable** | **Radio Waves (Wi-Fi/Cellular), Microwaves (Satellite), Infrared** |

### Part 2: STP vs. UTP Cables

```text
  UTP (Unshielded Twisted Pair)          STP (Shielded Twisted Pair)
  +-----------------------------+        +-----------------------------+
  | Outer Plastic Jacket        |        | Outer Plastic Jacket        |
  |  (pair 1) (pair 2)          |        |  [=== Metal Foil/Braid ===] | <-- Shield (Needs Ground!)
  |  (pair 3) (pair 4)          |        |   (pair 1) (pair 2)         |
  +-----------------------------+        |   (pair 3) (pair 4)         |
                                         +-----------------------------+
```

| Feature | UTP (Unshielded Twisted Pair) | STP (Shielded Twisted Pair) |
|---|---|---|
| **Metallic Shielding** | None (relies solely on pair twisting) | Foil and/or braided metallic mesh around pairs or entire bundle |
| **Cost** | **Low** (most economical LAN cable) | **Higher** (shielded cable + shielded connectors/patch panels) |
| **Size & Flexibility** | Thinner, lighter, very flexible (tight bend radius) | Thicker, heavier, stiffer (harder to route in conduits) |
| **Grounding Requirement** | **No grounding required** | **Must be properly grounded** at patch panels/switches |
| **EMI & Crosstalk Resistance** | Moderate (sufficient for standard office/home LANs) | **High** (designed for factories, power lines, heavy RF noise) |
| **Installation & Maintenance** | Fast, simple RJ-45 crimping; low maintenance | Complex termination; damaged/ungrounded shield degrades performance |

### Part 3: Why Is It Beneficial to Use UTP Instead of STP?

In standard office buildings, banks, schools, and homes, **UTP** is overwhelmingly chosen over STP for **six practical engineering reasons**:

1. **Significantly Lower Cost:** Both the cable per meter and standard RJ-45 plugs/jacks/patch panels cost much less than shielded STP hardware.
2. **Thinner & More Flexible:** Takes up far less space inside crowded cable trays and wall conduits and bends easily around corners without damaging internal geometry.
3. **No Grounding Headache:** STP requires end-to-end grounded jacks and racks. If an STP shield is broken or improperly grounded, it can create a **ground loop** or act as an **antenna** that *increases* electromagnetic noise instead of blocking it!
4. **Faster Installation & Easier Maintenance:** Terminating UTP takes half the time with simple tools and fewer failure points.
5. **Twist Geometry Already Cancels Everyday Noise:** Modern Cat5e/Cat6 UTP twists each wire pair at slightly different twist rates (and adds a plastic spline in Cat6), giving clean Gigabit/10-Gigabit Ethernet speeds in typical office environments.
6. **Universal Compatibility:** Works out of the box with virtually all consumer and enterprise Ethernet ports.

### Why This Works & Why Not

- **Why twisting wires cancels noise even without metal armor:** When an external magnetic wave hits a twisted pair, both wires receive nearly identical noise voltages because they continuously swap positions; the receiver reads the *voltage difference* between the two wires, so the equal noise cancels out (**common-mode rejection**)!
- **When SHOULD you choose STP (or Fiber) instead of UTP?** Inside heavy industrial factories, near high-voltage electric motors, elevator shafts, MRI rooms, or radio broadcast towers where intense EMI overwhelms unshielded copper (and for extreme noise or long runs beyond 100 m, **Fiber Optic** is completely immune to EMI!).

## 4. Written Exam Blueprint & Common Traps

### High-Scoring Written Exam Structure
1. **Guided vs Unguided Table (3 marks):** 5–6 clean rows (Path, Direction, Speed, Security, Mobility, Examples: Twisted Pair/Coax/Fiber vs Radio/Microwave/Infrared).
2. **STP vs UTP Table (4 marks):** 6 clean rows (Shielding, Cost, Flexibility, Grounding, EMI/Crosstalk protection, Installation/Maintenance).
3. **Benefits of UTP Over STP (3 marks):** 5 crisp bullet points (lower cost, thinner/flexible in tight conduits, no grounding/antenna failure risk, easy termination & maintenance, modern twist rates sufficient for normal LANs).

### Common Exam Traps
- **Trap 1:** Thinking UTP has "zero noise protection". False — the **twisting** of the wire pairs itself cancels crosstalk and mild EMI via balanced differential signaling!
- **Trap 2:** Forgetting **grounding** when contrasting STP and UTP. Proper grounding is the single biggest installation catch with STP.
- **Trap 3:** Putting **Fiber Optic** under Unguided media because it uses light. **NO!** Optical fiber guides light inside a physical glass core, so it is **Guided Media** (whereas open-air **Infrared** is Unguided).
