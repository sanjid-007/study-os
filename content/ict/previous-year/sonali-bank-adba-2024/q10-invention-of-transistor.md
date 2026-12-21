---
id: sb-adba-2024-q10
title: Justify 'Invention of the Transistor Changed the World'
track: ict
trackLabel: ICT & Computer
subject: computer-architecture
subjectLabel: Computer Architecture
topic: Semiconductor Revolution & Microelectronics Impact
itemType: written
category: previous-year
examSlug: sonali-bank-adba-2024
examInstitute: Sonali Bank PLC
examPost: Assistant Database Administrator
examYear: 2024
examDate: "2024-02-23"
questionOrder: 10
hasErrata: false
inMistakeVault: false
quickSummary: "1. Before transistors (1947, Bell Labs), early computers relied on room-sized glass vacuum tubes that ran scorching hot, drew massive power, and burned out every few hours.\n2. Replacing glowing glass tubes with solid-state silicon switches (which both switch 0/1 digitally and amplify signals) enabled Integrated Circuits, microprocessors, smartphones, the Internet, and AI.\n3. Justify across 5 structured pillars: Miniaturization & Electronics, Information Age & Computing, Global Economy & Industry, Science/Medicine/Space, and Social Connectivity."
memoryHook: "From grandfather's sweltering gymnasium of 18,000 fragile glass light bulbs to granddaughter Sara's pocket slab holding billions of invisible crystal switches etched onto a fingernail -- that single 1947 leap built the modern world."
version: 2
tags:
  - computer-architecture
  - transistor
  - hardware-history
  - sonali-bank
  - written
---

## Problem Statement

Justify the statement: **"Invention of the Transistor changed the world."**

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine **Grandfather Hasan** taking a tour of a giant government calculation hall back in **1946**, and compare that afternoon to his granddaughter **Sara** sitting quietly on a bus today tapping a slim glass rectangle in her palm.

**Scene 1: The Wall That Giant Glass Bulbs Hit**
In 1946, building a fast automatic calculating machine meant wiring together **eighteen thousand fragile glass bulbs**, each roughly the size of a salt shaker. To switch an electrical current on or off, each glass bulb had to heat an inner metal wire until it glowed bright orange, just like an old household light bulb. Because of that, a single machine filled an entire school gymnasium, roared with giant cooling fans, drank enough electricity to dim the lights in nearby houses, and suffered burned-out bulbs every few hours. Technicians literally jogged down ladders carrying baskets of spare glass bulbs just to finish one afternoon's math! Worse still, you could never shrink a glowing hot glass bottle down to the size of a speck of dust -- it would melt or shatter. Computing looked doomed to remain a rare, building-sized luxury for only a handful of governments.

**Scene 2: The Tiny Solid Crystal Miracle (1947)**
Then, in December 1947, three laboratory scientists made a quiet breakthrough that rewrote human history. Instead of hollow glass and a burning wire, they used a tiny solid sliver of specially treated crystal with three thin metal wires attached. With a tiny nudge of electricity on the middle control wire, this solid crystal could perform **two magical jobs**:
1. **An ultra-fast switch with zero moving parts:** Snap a main electrical stream completely **ON** or completely **OFF** millions (and eventually billions) of times every second -- silently, coolly, and without wearing out.
2. **A miniature megaphone:** Take a tiny, faint electrical whisper (like a weak radio wave from across the ocean) and boost it into a strong, clear voice.

Because nothing glowed red-hot and no glass could shatter, the device shrank from the size of a light bulb to a pea, then a grain of sand, and finally something thousands of times narrower than a single human hair!

**Scene 3: Packing a Gymnasium onto a Fingernail**
Once engineers learned how to print millions and then **billions** of these invisible solid switches together onto a single flat sliver of purified sand the size of a fingernail, everything exploded outward in a chain reaction:
- Room-sized calculators shrank into desk machines, laptops, and Sara's silent pocket phone -- millions of times faster than the 1946 gymnasium monster while running on a tiny battery.
- Pocket radios, televisions, satellites, and undersea communication cables connected every continent instantly.
- Hospitals gained brain scanners and tiny heartbeat regulators placed safely inside a patient's chest.
- Banks moved from paper ledgers and weeks-long mail transfers to instant nationwide payments, factories automated with precision robots, and huge halls of modern chips began running artificial intelligence and climate forecasts.

Without that single 1947 solid switch, there would be no personal computers, no mobile phones, no Internet, no GPS, and no digital economy.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| **18,000 hot, fragile salt-shaker glass bulbs (1946 hall)** | **Vacuum Tubes (1st-Generation Computers, e.g., ENIAC)** -- Thermionic valves used for early electronic switching; huge, hot, power-hungry, and unreliable. |
| **Three laboratory scientists in December 1947** | **John Bardeen, Walter Brattain, and William Shockley (Bell Labs)** -- Inventors of the first working point-contact transistor (1956 Nobel Prize in Physics). |
| **Tiny solid crystal with three wires** | **Semiconductor Transistor (BJT / MOSFET)** -- Solid-state device made from doped germanium or silicon with 3 terminals (Base-Collector-Emitter or Gate-Drain-Source). |
| **Ultra-fast ON/OFF switch with no moving parts** | **Digital Logic Switching (`0` / `1`)** -- Building block of every logic gate (AND, OR, NOT, NAND), CPU ALU, and memory cell. |
| **Miniature megaphone boosting faint whispers** | **Electronic Signal Amplification** -- Analog role powering radios, audio gear, hearing aids, and telecom receivers. |
| **Billions of invisible switches etched on purified sand** | **Integrated Circuit (IC), Microprocessor & VLSI (Moore's Law)** -- Packing billions of nanometer-scale CMOS transistors onto one silicon die. |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### A. What a Transistor Is & Its Two Fundamental Roles

A **transistor** (*transfer resistor*) is a three-terminal **semiconductor** device fabricated primarily from doped **silicon** (originally germanium). Applying a tiny input voltage or current to its control terminal (**Gate** in a MOSFET, or **Base** in a BJT) governs a much larger current flowing between its other two terminals (**Source -> Drain** in a MOSFET, or **Emitter -> Collector** in a BJT):

1. **As a Digital Electronic Switch:** Operates in two sharp regions -- **Cutoff** (`OFF` = binary `0`) and **Saturation** (`ON` = binary `1`). Combining transistors builds NAND/NOR logic gates, registers, SRAM/DRAM memory, and entire CPUs/GPUs operating at gigahertz ($10^9$ cycles/sec) frequencies.
2. **As an Analog Signal Amplifier:** Operates in its **Active/Linear** region so tiny voltage/current fluctuations (microphone audio, radio RF signals, sensor readings) produce a faithful, scaled-up output waveform.

### B. Quantifying the Technological Leap (Vacuum Tube vs. Modern Transistor)

```text
[1st Gen: 1940s]        [2nd Gen: 1950s]       [3rd Gen: 1960s]         [4th Gen -> Today]
Vacuum Tubes      --->  Discrete Transistors -> Integrated Circuits ---> Microprocessors / VLSI
(ENIAC: 18,000          (Compact, cooler,       (Thousands on one        (100+ BILLION 3nm
 tubes, 150 kW,          solid-state,            silicon wafer,           transistors on one
 167 sq. meters)         no warm-up time)        minicomputers)           fingernail-sized chip)
```

| Metric | 1946 Vacuum-Tube Computer (ENIAC) | Modern Transistor-Based Processor |
|---|---|---|
| **Switching Element Size** | ~5-10 cm glass tube | ~3-5 nanometers (tens of atoms wide) |
| **Switch Count** | ~18,000 vacuum tubes | **100+ billion** transistors per chip |
| **Power Consumption** | ~150,000 Watts (150 kW) | ~5-15 Watts (smartphone) to ~150 W (desktop) |
| **Switching Speed** | ~5,000 additions/sec (kHz range) | **Billions** of operations/sec (GHz range) |
| **Reliability (MTBF)** | Failed every few hours (burnt filaments) | Runs reliably for **years** continuously |

### C. Five Pillars Justifying Why the Transistor Changed the World

1. **Electronics Miniaturization & Portability:** Replacing bulky glass tubes with solid-state transistors shrank electronics by more than a billion-fold in volume and energy per operation, birthing transistor radios, hearing aids, laptops, smartphones, and billions of embedded IoT sensors.
2. **Integrated Circuits, Microprocessors & the Information Age:** Transistors made **planar photolithography** and **Integrated Circuits (ICs)** possible. Driven by **Moore's Law** (transistor density roughly doubling every ~2 years for decades), raw computing power became cheap enough for every home, school, and business -- unlocking personal computing, the global Internet, and cloud data centers.
3. **Global Economic, Banking & Industrial Transformation:** Built the multi-trillion-dollar semiconductor, telecom, and software industries. Automated manufacturing robotics, barcode/RFID supply chains, real-time stock exchanges, core banking databases, ATMs, and mobile financial services all run on transistor logic.
4. **Breakthroughs in Science, Medicine, Space & AI:** Enabled lightweight onboard guidance computers for the Apollo Moon landings, GPS navigation satellites, MRI/CT medical imaging, implantable cardiac pacemakers, rapid DNA genome sequencing, and modern GPU/TPU clusters driving Artificial Intelligence.
5. **Global Human Connectivity & Access to Knowledge:** Powered fiber-optic switches, 4G/5G cellular base stations, and affordable smartphones -- democratizing education, remote work, digital governance, and instant global communication across billions of people.

### D. Why This Works & Why Not Other Approaches

- **Why not Mechanical Relays?** Early electromechanical computers (like Harvard Mark I) used physical metal switches moved by electromagnets. Moving physical parts are painfully slow (milliseconds per click), noisy, bulky, and mechanically wear out. Transistors move only **electrons** inside solid crystal -- switching billions of times faster with zero mechanical friction.
- **Why not keep shrinking Vacuum Tubes?** A vacuum tube relies on **thermionic emission** (boiling electrons off a hot filament inside an evacuated glass envelope). Heating filaments wastes huge energy as heat, requires warm-up time, and hits hard physical limits on miniaturization and lifespan.
- **Why Silicon CMOS Transistors Won:** Silicon is abundant (from sand), forms a natural high-quality insulating oxide ($\text{SiO}_2$) ideal for photolithographic mass printing, and **CMOS** (Complementary Metal-Oxide-Semiconductor) circuits draw almost zero static power when idle -- making battery-powered pocket supercomputers and giant data centers possible.

## 4. Written Exam Blueprint & Common Traps

### High-Scoring Written Exam Structure
1. **Crisp Historical Introduction (3 lines):** Cite **December 1947, Bell Labs** (John Bardeen, Walter Brattain, William Shockley; 1956 Nobel Prize in Physics) and state the transistor's **two core roles** (ultra-fast electronic switch + signal amplifier).
2. **Before vs. After Contrast:** Contrast **1st-generation Vacuum Tubes** (huge, hot, fragile, power-hungry) against **Solid-State Transistors** -> **ICs** -> **Microprocessors (VLSI)**.
3. **Five Structured Justification Headings:** (1) Miniaturization & Consumer Electronics, (2) Information Age, Computing & Internet, (3) Economy, Industry & Digital Banking, (4) Science, Medicine, Space & AI, (5) Global Connectivity & Society.
4. **Strong Concluding Sentence:** Summarize how virtually every modern digital infrastructure depends on billions of microscopic transistor switches.

### Common Exam Traps to Avoid
- **Forgetting the Analog Role:** Don't claim a transistor is *only* a computer `0`/`1` switch -- always mention **both switching AND amplification**.
- **Confusing Generations:** Keep the exact sequence straight: **1st Gen = Vacuum Tubes**, **2nd Gen = Transistors**, **3rd Gen = Integrated Circuits (ICs)**, **4th Gen = Microprocessors (VLSI)**.
- **Vague Essay Without Concrete Anchors:** Writing generic praise (*"technology improved"*) scores average marks; naming **1947 Bell Labs**, **ENIAC's 18,000 tubes**, **Moore's Law**, **ICs/VLSI**, and concrete examples (**pacemakers, GPS, core banking, AI**) earns full marks.
