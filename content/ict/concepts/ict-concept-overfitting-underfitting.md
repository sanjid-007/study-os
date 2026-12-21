---
id: ict-concept-overfitting-underfitting
title: Overfitting vs. Underfitting (Bias-Variance Tradeoff)
track: ict
trackLabel: ICT & Computer
subject: concepts
subjectLabel: Concepts
topic: AI & Machine Learning
itemType: concept
category: concept-note
hasErrata: false
inMistakeVault: true
quickSummary: "Overfitting is a student who memorizes 20 practice questions word-for-word (99% on training data, 45% on the real test = Low Bias, High Variance). Fix with Regularization (L1/L2), Dropout, Early Stopping, Cross-Validation, or more data.\nUnderfitting is a student who barely studied (45% on training AND 45% on real test = High Bias, Low Variance). Fix by increasing model complexity, engineering richer features, or training longer."
memoryHook: "Overfitting = Memorizer (Low Train Error, High Test Error, High Variance); Underfitting = Skimmer (High Train Error, High Test Error, High Bias)."
version: 1
tags:
  - concepts
  - overfitting
  - underfitting
  - bias-variance
  - machine-learning
  - ai-ml
---

## The Real-Life Story

Picture two students preparing for a national exam:
- **Overfitting (The Rote Memorizer):** Memorizes every number, typo, and margin doodle on the practice sheet without learning the underlying formulas. She scores **99% on the practice sheet** (tiny training error) and **45% on the real unseen exam** (huge test error) -- wildly sensitive to slight wording changes (**High Variance**).
- **Underfitting (The 10-Minute Skimmer):** Barely opens the textbook and tries to answer every question with one crude guess. He scores **45% on the practice sheet** AND **45% on the real exam** -- his mental model is far too simplistic to capture the real pattern (**High Bias**).
- **Good Generalization (The Sweet Spot):** Learns the true rules deeply, scoring **91% on practice** and **89% on the real exam**!

## Instant Diagnostic & Fix Guide

| Signal / Remedy | Overfitting | Underfitting |
|---|---|---|
| **Training Error** | Very Low (`~1%`) | **High (`~40%`)** |
| **Test / Validation Error** | **High (`~35%`)** | **High (`~42%`)** |
| **Bias & Variance** | Low Bias, **High Variance** | **High Bias**, Low Variance |
| **How to Fix It** | L1/L2 Regularization, Dropout, Early Stopping, Pruning, Cross-Validation, More Data | More Complex Model, Better Feature Engineering, More Training Epochs, Weaker Regularization |

## Classic MCQ Traps

1. **Does Adding More Training Data Fix Underfitting?** **NO!** Feeding 10 million extra points into a straight line trying to fit a circle still produces a terrible straight line -- you must increase **model capacity or feature richness**.
2. **Bias vs. Variance Swap:** **Underfitting = High Bias** (oversimplified rigid assumptions); **Overfitting = High Variance** (chasing training noise).
3. **Too Much Regularization ($\lambda$):** Cranking up L1/L2 penalty too aggressively shrinks weights toward zero and pushes an overfitting model straight into **Underfitting**!
