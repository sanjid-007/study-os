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
sourcePage: Compact IT p.293-294
hasErrata: true
errataNote: "The book on pp.293-294 pastes three unrelated graphs: an unrealistic QPSK plot down to 10^-70 (flat at 10^0 until 10 dB), a separate BPSK vs Eb/N0 plot, and an unrequested DBPSK plot -- without explaining that coherent BPSK and QPSK share the exact same BER vs Eb/N0 curve while QPSK shifts 3 dB right against total symbol SNR (Es/N0)."
inMistakeVault: true
memoryHook: "In AWGN, coherent BPSK and QPSK have IDENTICAL BER vs. Eb/N0 = Q(sqrt(2*Eb/N0)), because QPSK is just two orthogonal BPSK channels; plotted vs. symbol SNR (Es/N0), QPSK shifts 3 dB right."
version: 1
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

## Exact Theoretical BER Formulas (AWGN Channel)

Because Gray-coded coherent QPSK consists of **two orthogonal, independent BPSK streams** (In-phase $I$ and Quadrature $Q$), each bit experiences the exact same bit-error probability as coherent BPSK:

$$P_{b,\text{BPSK}} = P_{b,\text{QPSK}} = Q\!\left(\sqrt{\frac{2 E_b}{N_0}}\right) = \frac{1}{2}\operatorname{erfc}\!\left(\sqrt{\frac{E_b}{N_0}}\right)$$

However, since QPSK transmits $k = 2$ bits per symbol ($E_s = 2 E_b$), when plotted against **symbol SNR** $\gamma_s = E_s / N_0$ (dB):

$$P_{b,\text{BPSK}} = Q\!\left(\sqrt{2\gamma_s}\right), \qquad P_{b,\text{QPSK}} = Q\!\left(\sqrt{\gamma_s}\right)$$

Thus QPSK requires $10\log_{10}(2) \approx 3.01\text{ dB}$ more total symbol SNR ($\gamma_s$) than BPSK for the same BER, while delivering **twice the spectral efficiency** ($2\text{ bits/s/Hz}$ vs. $1\text{ bit/s/Hz}$).

## Reference BER Values (Coherent BPSK & QPSK vs. $E_b/N_0$)

| $E_b/N_0$ (dB) | Linear $E_b/N_0$ | Coherent BPSK & QPSK BER ($P_b$) | Required QPSK $E_s/N_0$ (dB) |
|---|---|---|---|
| `0 dB` | `1.00` | $7.86 \times 10^{-2}$ | `3 dB` |
| `2 dB` | `1.58` | $3.75 \times 10^{-2}$ | `5 dB` |
| `4 dB` | `2.51` | $1.25 \times 10^{-2}$ | `7 dB` |
| `6 dB` | `3.98` | $2.39 \times 10^{-3}$ | `9 dB` |
| `8 dB` | `6.31` | $1.91 \times 10^{-4}$ | `11 dB` |
| `10 dB` | `10.00` | $3.87 \times 10^{-6}$ | `13 dB` |

## Waterfall Curve Sketch (BER vs. SNR on Log-Y Scale)

```
BER (log scale)
10^0  | *
      |  \  *  (Both curves coincide vs Eb/N0;
10^-1 |   \  \  vs Es/N0, QPSK sits +3 dB to the right)
      |    \  \
10^-2 |     *  \
      |      \  *
10^-3 |       \  \
      |        *  \  <-- BPSK (left)
10^-4 |         \  * <-- QPSK vs Es/N0 (+3 dB shift)
      |          \  \
10^-5 |           *  \
      +----+----+----+----+----+----+----> SNR (dB)
      0    2    4    6    8   10   12
```

## Key Exam Points to State Under Your Sketch

1. **Waterfall shape:** BER decreases monotonically and sharply (steeply on a log scale) as SNR increases.
2. **$E_b/N_0$ axis:** BPSK and QPSK curves overlap identically (same power efficiency per bit).
3. **$E_s/N_0$ (total SNR) axis:** QPSK lies $3\text{ dB}$ to the right of BPSK, trading $3\text{ dB}$ total power for $2\times$ bandwidth efficiency.
