---
id: nwpgcl-2024-q5
title: Bit Error Rate (BER) vs. SNR Curve of BPSK and QPSK
track: bb-ad-ict
trackLabel: Bangladesh Bank AD (ICT)
subject: data-comm
subjectLabel: Data Communications
topic: Digital Modulation & AWGN BER Performance
itemType: written
category: previous-year
examSlug: nwpgcl-am-ict-2024
examInstitute: NWPGCL
examPost: Assistant Manager (ICT)
examYear: 2024
examDate: "2024-01-12"
examAuthority: BUET
questionOrder: 5
hasErrata: false
inMistakeVault: true
memoryHook: "In AWGN, coherent BPSK and QPSK have IDENTICAL BER vs. Eb/N0 because QPSK is two orthogonal BPSK channels; plotted vs. symbol SNR (Es/N0), QPSK shifts 3 dB right while doubling data rate."
version: 2
tags:
  - data-comm
  - modulation
  - bpsk
  - qpsk
  - ber-snr
  - nwpgcl
  - buet
  - written
---

## Problem Statement

Draw and explain the Bit Error Rate (BER) vs. Signal-to-Noise Ratio (SNR) curve for **BPSK** and **QPSK** modulation over an AWGN channel.

## Plain-English Intuition

Think of **QPSK** as running **two completely independent BPSK channels side by side** on perpendicular waves (cosine for the In-phase $I$ bit, sine for the Quadrature $Q$ bit). Because cosine and sine are orthogonal, they do not interfere with each other:
- **Per-bit energy ($E_b/N_0$):** Each individual bit in QPSK experiences the exact same noise margin as a bit in BPSK, so **their BER vs. $E_b/N_0$ curves lie directly on top of each other**.
- **Per-symbol SNR ($E_s/N_0$):** Because each QPSK symbol packs **2 bits** instead of 1 ($E_s = 2 E_b$), QPSK needs $2\times$ the total symbol power ($10\log_{10} 2 \approx 3\text{ dB}$) to give each bit the same energy as BPSK -- shifting the QPSK curve **$3\text{ dB}$ to the right** on an $E_s/N_0$ plot.

## Step-by-Step Theoretical Formulas

In an Additive White Gaussian Noise (AWGN) channel with Gray coding:

$$P_{b,\text{BPSK}} = P_{b,\text{QPSK}} = Q\!\left(\sqrt{\frac{2 E_b}{N_0}}\right) = \frac{1}{2}\operatorname{erfc}\!\left(\sqrt{\frac{E_b}{N_0}}\right)$$

Expressed in terms of total **symbol SNR** $\gamma_s = E_s / N_0$:

$$P_{b,\text{BPSK}} = Q\!\left(\sqrt{2\gamma_s}\right), \qquad P_{b,\text{QPSK}} = Q\!\left(\sqrt{\gamma_s}\right)$$

## Reference Anchor Points (For Accurate Sketching)

| $E_b/N_0$ (dB) | Linear $E_b/N_0$ | Coherent BPSK & QPSK BER ($P_b$) | Equivalent QPSK $E_s/N_0$ (dB) |
|---|---|---|---|
| `0 dB` | `1.00` | $7.86 \times 10^{-2}$ | `3 dB` |
| `2 dB` | `1.58` | $3.75 \times 10^{-2}$ | `5 dB` |
| `4 dB` | `2.51` | $1.25 \times 10^{-2}$ | `7 dB` |
| `6 dB` | `3.98` | $2.39 \times 10^{-3}$ | `9 dB` |
| `8 dB` | `6.31` | $1.91 \times 10^{-4}$ | `11 dB` |
| `10 dB` | `10.00` | $3.87 \times 10^{-6}$ | `13 dB` |

## Waterfall Curve Sketch (Log-Y BER vs. SNR in dB)

```
BER (log scale)
10^0  | *
      |  \  *  (vs Eb/N0: BPSK and QPSK coincide identically;
10^-1 |   \  \  vs Es/N0: QPSK shifts +3 dB to the right)
      |    \  \
10^-2 |     *  \
      |      \  *
10^-3 |       \  \
      |        *  \  <-- BPSK (left)
10^-4 |         \  * <-- QPSK vs Es/N0 (+3 dB)
      |          \  \
10^-5 |           *  \
      +----+----+----+----+----+----+----> SNR (dB)
      0    2    4    6    8   10   12
```

## Exam Tips & Common Traps

1. **Always Label the X-Axis Clearly:** State whether your horizontal axis is **$E_b/N_0$ (dB)** (curves coincide) or **Symbol SNR $E_s/N_0$ (dB)** (QPSK is $3\text{ dB}$ to the right). Mentioning both earns full marks immediately.
2. **Use a Realistic Log Y-Axis:** Label the vertical axis from $10^0$ down to $10^{-5}$ or $10^{-6}$, with BPSK/QPSK crossing $10^{-4}$ around $E_b/N_0 \approx 8.4\text{ dB}$ and $10^{-5}$ around $9.6\text{ dB}$.
3. **Highlight the Trade-Off:** QPSK delivers **2x spectral efficiency** ($2\text{ bits/s/Hz}$ vs. $1\text{ bit/s/Hz}$) at the exact same per-bit power efficiency as BPSK.
