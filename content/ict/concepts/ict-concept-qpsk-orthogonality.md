---
id: ict-concept-qpsk-orthogonality
title: Why BPSK & QPSK Share the Exact Same BER Curve (Orthogonality)
track: ict
trackLabel: ICT & Computer
subject: concepts
subjectLabel: Concepts
topic: Data Communications
itemType: concept
category: concept-note
hasErrata: false
inMistakeVault: false
quickSummary: "BPSK uses a clock hand pointing Left or Right (1 bit/flash); QPSK uses 4 corners (2 bits/flash = 2x speed), which is literally TWO independent questions asked together: Left/Right (Bit 1) + Up/Down (Bit 2).\nBecause horizontal and vertical are 90 degrees apart (orthogonal), they never interfere -- so BPSK and QPSK share the exact same BER vs. Eb/N0 waterfall curve."
memoryHook: "QPSK = Left/Right + Up/Down (two non-interfering BPSK lanes at 90 degrees) -> identical BER vs. Eb/N0 with 2x speed (shifts +3 dB right only vs. symbol SNR Es/N0)."
version: 1
tags:
  - concepts
  - data-comm
  - bpsk
  - qpsk
  - orthogonality
---

## The Real-Life Story

Imagine signaling a friend across a **noisy coffee shop (AWGN)** using a giant **clock hand**:
- **BPSK (1 bit per flash):** Only 2 positions ($180^\circ$ apart) -- Right = `1`, Left = `0`. Your friend answers **1 question**: *"Left or Right?"*
- **QPSK (2 bits per flash -- 2x faster):** 4 compass corners ($90^\circ$ apart) -- `00`, `01`, `11`, `10`. Your friend answers **2 completely independent questions at once**:
  - Bit 1: *"Left or Right?"* (Horizontal / In-phase $I$)
  - Bit 2: *"Up or Down?"* (Vertical / Quadrature $Q$)

Because horizontal and vertical are **$90^\circ$ apart (orthogonal)**, moving Up/Down never messes up Left/Right! For the same energy **per bit** ($E_b/N_0$), every single QPSK bit faces the exact same decision margin as BPSK:

$$P_{b,\text{BPSK}} = P_{b,\text{QPSK}} = Q\!\left(\sqrt{\frac{2E_b}{N_0}}\right)$$

## Exam Traps

- **Vs. $E_b/N_0$ (per bit):** BPSK and QPSK **overlap 100%** -- neither has better BER.
- **Vs. $E_s/N_0$ (per symbol):** QPSK shifts **$+3\text{ dB}$ right** because each symbol packs 2 bits ($E_s = 2E_b$).
- **BER vs. SER:** Bit Error Rate is identical, but **Symbol Error Rate (SER)** is slightly higher for QPSK because either Bit 1 *or* Bit 2 failing ruins the 2-bit symbol.
