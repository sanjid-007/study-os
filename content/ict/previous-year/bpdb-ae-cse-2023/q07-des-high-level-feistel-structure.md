---
id: bpdb-2023-q7
title: High-Level Structure & Working of DES (Data Encryption Standard — 16-Round Feistel Cipher)
track: ict
trackLabel: ICT & Computer
subject: cybersecurity
subjectLabel: Cybersecurity
topic: Symmetric Block Ciphers (DES & Feistel Structure)
itemType: written
category: previous-year
examSlug: bpdb-ae-cse-2023
examInstitute: BPDB
examPost: Assistant Engineer (CSE)
examYear: 2023
examDate: "2023-02-24"
examAuthority: BUET
questionOrder: 7
hasErrata: false
inMistakeVault: false
quickSummary: "1. DES (Data Encryption Standard) is a symmetric-key block cipher using a 16-round Feistel structure on 64-bit plaintext blocks to produce 64-bit ciphertext blocks.\n2. Although its input key is 64 bits long, 8 bits are parity/check bits, leaving an effective key length of 56 bits; the Key Schedule derives sixteen 48-bit round subkeys (K1..K16).\n3. High-level pipeline: 64-bit Plaintext -> Initial Permutation (IP) -> 16 Feistel Rounds (split into 32-bit L & R, R passes through F(R, Ki) and XORs with L, then swap) -> 32-bit Final Swap -> Final Permutation (IP^-1) -> 64-bit Ciphertext."
memoryHook: "DES is a 16-Round Secret Card Shuffler: take a 64-bit deck, shuffle once (IP), split into Left and Right 32-bit halves, scramble Right with a 48-bit round key and XOR into Left 16 times, then un-shuffle (IP^-1)—and to decrypt, just deal the exact same 16 keys in REVERSE!"
version: 1
tags:
  - des
  - feistel-cipher
  - symmetric-encryption
  - cryptography
  - cybersecurity
  - bpdb
  - buet
  - written
---

## Problem Statement

Explain the **high-level working method of DES (Data Encryption Standard)** with a neat block diagram, specifying its block size, key length, and Feistel structure components.

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1 -- A 16-Step Secret Card-Shuffling Machine:** Imagine locking a 64-card message deck inside a mechanical cipher machine using a secret 56-pin master key (originally stored on a 64-pin metal card where 8 pins are simple error-checking notches).

**Scene 2 -- How the Machine Scrambles the Deck:**
1. **Opening Shuffle:** First, the machine rearranges all 64 cards in a fixed starter pattern and splits the deck cleanly in half: a **32-card Left half** and a **32-card Right half**.
2. **16 Mixing Rounds:** Next, the master key cranks a gear wheel that produces `16` different **48-pin round keys** (`Round Key 1` through `Round Key 16`). In every single round:
   - Take the current Right half and mix it through a gnarly one-way scrambler using this round's 48-pin key.
   - Blend (XOR) that scrambled mess into the Left half.
   - Swap the Left and Right halves so the other half gets scrambled next!
3. **Closing Un-Shuffle:** After all `16` rounds finish, the machine reverses the opening shuffle pattern and spits out `64` completely unrecognizable locked cards!

**Scene 3 -- The Magic Beauty of Reversing It:** Why did engineers love this split-and-swap design? Because even though the internal scrambler is a crazy one-way blender that *cannot* be run backward, **decryption uses the EXACT SAME machine and wiring**—you simply feed the 16 round keys in **reverse order** (`Round Key 16` down to `Round Key 1`), and every blend cancels itself cleanly back to the original message!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| 64-card message deck | **64-Bit Plaintext / Ciphertext Block**. |
| 64-pin key card with 8 error-check notches | **64-Bit Input Key -> 56-Bit Effective Cipher Key** (`8` parity bits discarded via PC-1). |
| Gear wheel producing 16 separate 48-pin keys | **Key Schedule (Round-Key Generator)** generating sixteen **48-bit subkeys** $K_1, K_2, \dots, K_{16}$. |
| Opening shuffle & closing un-shuffle | **Initial Permutation ($IP$)** and **Inverse/Final Permutation ($IP^{-1}$)**. |
| Split into 32-bit halves, scramble Right, XOR with Left, swap | **16-Round Feistel Cipher Structure** ($L_i = R_{i-1}$, $R_i = L_{i-1} \oplus F(R_{i-1}, K_i)$). |
| Internal gnarly one-way scrambler | **DES Round Function $F(R, K_i)$** (Expansion `32->48` -> XOR with $K_i$ -> 8 **S-Boxes** `48->32` -> P-Box permutation). |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Core Specifications of DES

| Parameter | Exact Value |
|---|---|
| **Cipher Type** | Symmetric-key block cipher (16-round **Feistel Cipher**), standardized by NIST (1977) |
| **Block Size** | **64 bits** (plaintext input = 64 bits; ciphertext output = 64 bits) |
| **Key Size** | **64 bits** raw input -> **56 bits effective key** (8 bits used strictly as parity/check bits) |
| **Number of Rounds** | **16 rounds** |
| **Round Subkey Size** | **48 bits** per round ($K_1, K_2, \dots, K_{16}$) |

### High-Level DES Block Diagram

```text
                       64-bit Plaintext
                              |
                              v
                  +-----------------------+
                  |  Initial Permutation  |  (IP)
                  +-----------------------+
                              |
                    Split: L0 (32) | R0 (32)
                              v
                  +-----------------------+       48-bit K1     +-------------------+
                  |        Round 1        |<--------------------|                   |
                  +-----------------------+                     |                   |
                              |                                 |     Round-Key     |
                              v                                 |     Generator     |<--- 56-bit Effective Key
                  +-----------------------+       48-bit K2     |   (Key Schedule)  |     (from 64-bit key
                  |        Round 2        |<--------------------|                   |      minus 8 parity bits)
                  +-----------------------+                     |                   |
                              :                                 |                   |
                              v                                 |                   |
                  +-----------------------+       48-bit K16    |                   |
                  |       Round 16        |<--------------------|                   |
                  +-----------------------+                     +-------------------+
                              |
                       32-bit Final Swap
                              v
                  +-----------------------+
                  |   Final Permutation   |  (IP^-1)
                  +-----------------------+
                              |
                              v
                      64-bit Ciphertext
```

### Three Core Components Required to Specify DES

1. **Initial & Final Permutations ($IP$ and $IP^{-1}$):** Bitwise fixed transpositions at the start and end ($IP^{-1}$ is the exact mathematical inverse of $IP$).
2. **Feistel Round Function $F(R_{i-1}, K_i)$:**
   In each round $i = 1, 2, \dots, 16$:
   $$L_i = R_{i-1}$$
   $$R_i = L_{i-1} \oplus F(R_{i-1}, K_i)$$
   Inside $F$: (i) **Expansion (`E-Box`)** expands 32-bit $R_{i-1}$ to 48 bits -> (ii) **XOR** with 48-bit subkey $K_i$ -> (iii) **8 S-Boxes** nonlinearly substitute 48 bits down to 32 bits (providing **confusion**) -> (iv) **P-Box Permutation** spreads bits across positions (providing **diffusion**).
3. **Key Schedule:** Drops 8 parity bits (`64 -> 56` bits via PC-1), splits into two 28-bit halves ($C_i, D_i$), performs circular left shifts (`1` bit in rounds 1, 2, 9, 16; `2` bits in all other rounds), and compresses `56 -> 48` bits (via PC-2) to emit $K_i$.

### Why Decryption Works With Identical Hardware

Because $A \oplus B \oplus B = A$, feeding $(R_{16}, L_{16})$ backward using keys $K_{16}, K_{15}, \dots, K_1$ recovers $L_{i-1} = R_i \oplus F(L_i, K_i)$ cleanly **even though the S-boxes inside $F$ are non-invertible**!

### Why This Works & Why Not

- **Why the 16-round Feistel structure was a breakthrough:** Using the exact same circuit for both encryption and decryption halved hardware chip area in 1970s silicon, while 16 rounds achieved a strong **Avalanche Effect** (flipping 1 plaintext bit flips ~50% of ciphertext bits).
- **Why single DES is NO LONGER considered secure today:** Its **56-bit effective key space** ($2^{56} \approx 7.2 \times 10^{16}$ keys) is small enough to be brute-forced in hours by modern hardware! That is why industry migrated first to **3DES (Triple DES)** and now universally to **AES (Advanced Encryption Standard — 128/192/256-bit keys, 128-bit blocks)**, which uses a Substitution-Permutation Network (SPN) instead of a Feistel network.

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Sheet Checklist
1. Open with DES's exact parameters: **Symmetric block cipher**, **64-bit block**, **64-bit key (56 effective bits + 8 parity bits)**, **16 Feistel rounds**, **48-bit round keys**.
2. Draw the clean **DES High-Level Block Diagram** (`64-bit Plaintext -> IP -> Round 1..Round 16 fed by 48-bit K1..K16 from Round-Key Generator <- 56-bit Key -> Final Permutation IP^-1 -> 64-bit Ciphertext`).
3. Write the two Feistel equations ($L_i = R_{i-1}$, $R_i = L_{i-1} \oplus F(R_{i-1}, K_i)$) and name the 3 pillars specifying DES (**Round Function**, **Key Schedule**, **IP / Final Permutation**).
4. Add 1 closing sentence on **Decryption** (same structure with reversed subkeys $K_{16}..K_1$) and why AES replaced DES (56-bit key vulnerable to brute force).

### High-Yield Exam Traps
1. **Saying DES Key Size Is 64 Bits Without Mentioning 56 Effective Bits:** Always state BOTH—`64-bit` input key, **`56-bit` effective key** (8 parity bits dropped), and **`48-bit` round subkeys**!
2. **Mixing Up Block Size and Key Size:** Block size = **`64 bits`**; effective key = **`56 bits`**; round subkey = **`48 bits`**.
3. **Saying S-Boxes Must Be Invertible for Decryption:** False! A Feistel cipher works with *any* function $F$ (even non-invertible S-boxes) because XOR cancels $F$ out on decryption!
