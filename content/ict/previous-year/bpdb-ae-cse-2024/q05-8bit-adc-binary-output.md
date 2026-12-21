---
id: bpdb-2024-q5
title: 8-Bit ADC Binary Output Calculation for 1.7V Input (Vref = 2.56V)
track: ict
trackLabel: ICT & Computer
subject: digital-logic
subjectLabel: Digital Logic Design
topic: Analog-to-Digital Conversion (ADC)
itemType: written
category: previous-year
examSlug: bpdb-ae-cse-2024
examInstitute: BPDB
examPost: Assistant Engineer (CSE)
examYear: 2024
examDate: "2024-05-10"
examAuthority: BUET
questionOrder: 5
hasErrata: false
inMistakeVault: true
quickSummary: "An 8-bit ADC has 2^8 = 256 discrete levels. With Vref = 2.56V and Vmin = 0V, step size (LSB) = (2.56 - 0) / 256 = 0.01 V per step.\nFor Vin = 1.7V, digital level D = 1.7 / 0.01 = 170.\nConverting 170_10 to 8-bit binary (128 + 32 + 8 + 2) gives 10101010_2 (0xAA)."
memoryHook: "Notice why Vref is 2.56V: 2.56 / 256 = 0.01V per step! Divide 1.7V by 0.01V to get 170, then convert 170 to 8-bit binary -> 10101010."
version: 1
tags:
  - adc
  - digital-logic
  - quantization
  - binary-conversion
  - bpdb
  - buet
  - written
---

## Problem Statement

An **8-bit Analog-to-Digital Converter (ADC)** has a reference voltage $V_{\text{ref}} = 2.56\text{ V}$ and a minimum analog voltage $V_{\min} = 0\text{ V}$. Calculate the **8-bit binary digital output** for an analog input voltage of $V_{\text{in}} = 1.7\text{ V}$.

## Real-Life Story Analogy

Think of an **8-bit ADC** like a digital staircase climbing from ground floor (`0.00 V`) up to the roof (`2.56 V`) with **`256` identical steps** ($2^8 = 256$):
- How tall is each single step (**1 LSB / Resolution**)? Divide the total height `2.56 V` by `256` steps $\Rightarrow$ **`0.01 V` per step**!
- Now your thermometer reads **`1.70 V`**. Which step number are you standing on? Divide `1.70 V` by `0.01 V/step` $\Rightarrow$ **Step `#170`**!
- Finally, write `170` in 8-bit binary (`10101010`) so a microcontroller can read it straight off its 8 digital pins!

## Step-by-Step Verified Solution

### Step 1: Determine Total Discrete Levels

For an $n = 8$-bit ADC:

$$\text{Number of levels} = 2^n = 2^8 = 256 \quad (\text{codes } 0 \text{ to } 255)$$

### Step 2: Calculate Step Size (Quantization Interval / 1 LSB)

$$\text{Step Size (LSB)} = \frac{V_{\text{ref}} - V_{\min}}{2^n} = \frac{2.56\text{ V} - 0\text{ V}}{256} = 0.01\text{ V} = 10\text{ mV}$$

*(Notice why the exam specifically picked $V_{\text{ref}} = 2.56\text{ V}$ -- because $256$ divides $2.56$ cleanly to give exactly $10\text{ mV/LSB}$!)*

### Step 3: Compute the Decimal Digital Code

$$D = \frac{V_{\text{in}} - V_{\min}}{\text{LSB}} = \frac{1.7\text{ V} - 0\text{ V}}{0.01\text{ V}} = 170_{10}$$

### Step 4: Convert $(170)_{10}$ to 8-Bit Binary

Decompose `170` into powers of `2`:

$$170 = 128 + 32 + 8 + 2 = 2^7 + 2^5 + 2^3 + 2^1$$

| Bit Position | $2^7$ (`128`) | $2^6$ (`64`) | $2^5$ (`32`) | $2^4$ (`16`) | $2^3$ (`8`) | $2^2$ (`4`) | $2^1$ (`2`) | $2^0$ (`1`) |
|---|---|---|---|---|---|---|---|---|
| **Binary Bit** | `1` | `0` | `1` | `0` | `1` | `0` | `1` | `0` |

**Cross-Check:** $128 + 32 + 8 + 2 = 170 \Rightarrow 170 \times 0.01\text{ V} = 1.70\text{ V}$. Exact!

**Final Answer:** **`10101010`** (or `(10101010)_2`, equivalent to `0xAA`).

## Written Exam Angle

- Write all four labeled steps clearly: **(1) $2^n = 256$ levels**, **(2) $\text{LSB} = \frac{V_{\text{ref}}}{2^n} = 0.01\text{ V}$**, **(3) $D = \frac{1.7}{0.01} = 170$**, **(4) 8-bit binary conversion = `10101010`**.
- Always pad the output to the exact **8 bits** (e.g., if the decimal value were `42`, write `00101010`, never drop leading zeros!).

## Exam-Ready MCQ Traps

1. **`2^n` vs. `2^n - 1` Formula Nuance:** Standard ADC datasheets (TI, Analog Devices, AVR/STM32) and BUET problems define $\text{LSB} = \frac{V_{\text{ref}}}{2^n}$ (where max code `255` represents $V_{\text{ref}} - 1\text{ LSB} = 2.55\text{ V}$), giving exact `170 = 10101010`. A few older textbooks use $\frac{V_{\text{ref}}}{2^n - 1} = \frac{2.56}{255} \approx 0.010039\text{ V}$ (yielding `169.34 -> 169 = 10101001`). Whenever $V_{\text{ref}}$ is an exact clean multiple of $2^n$ (like `2.56 V`, `5.12 V`, `10.24 V`), `2^n` is unmistakably intended!
2. **Maximum Quantization Error:** For an ideal $n$-bit ADC with rounding, max quantization error is $\pm \frac{1}{2}\text{ LSB} = \pm 0.005\text{ V}$ ($\pm 5\text{ mV}$).
3. **Bit-Order Slip:** Read binary from **MSB (left, $2^7$) to LSB (right, $2^0$)** -- `10101010` happens to alternate cleanly (`AA` in hex), making it super easy to verify!
