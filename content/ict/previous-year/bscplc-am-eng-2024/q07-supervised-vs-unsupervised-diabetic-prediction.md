---
id: bscplc-2024-q7
title: Supervised vs. Unsupervised Learning for Labeled Diabetic Patient Prediction
track: ict
trackLabel: ICT & Computer
subject: ai-ml
subjectLabel: AI & Machine Learning
topic: Machine Learning Paradigms -- Supervised Binary Classification
itemType: written
category: previous-year
examSlug: bscplc-am-eng-2024
examInstitute: Bangladesh Submarine Cables PLC (BSCPLC)
examPost: Assistant Manager (Engineering)
examYear: 2024
examDate: "2024-12-13"
examAuthority: BUET
questionOrder: 7
hasErrata: false
inMistakeVault: false
quickSummary: "1. Answer: Supervised Learning (specifically, Binary Classification).\n2. One-sentence justification: This is a supervised learning problem because the training dataset includes labeled ground-truth outcomes (diabetic vs. non-diabetic) that guide the model to learn a mapping from patient features to that target label.\n3. Pro note: If a dataset combines a small labeled set with a large unlabeled set during training, it is specifically called Semi-Supervised Learning, but in a strict supervised-vs-unsupervised exam choice, labeled prediction is always Supervised Learning."
memoryHook: "Studying past medical charts where the doctor already wrote 'Diabetic' or 'Not Diabetic' at the bottom is like learning with an answer key -- answer key present ALWAYS means Supervised Learning!"
version: 1
tags:
  - ai-ml
  - supervised-learning
  - classification
  - machine-learning
  - bscplc
  - buet
  - written
---

## Problem Statement

Given some features of a **diabetic patient dataset with some labeled data**, from which we can **predict whether a patient is diabetic or not**: is this a **supervised learning** or **unsupervised learning** problem? **Explain in one sentence.**

## 1. The Full Real-Life Story First (Zero IT Jargon)

**Scene 1: Studying With an Answer Key vs. Sorting Without One.** Imagine a medical intern named Dr. Farhana learning how to spot diabetes from patient test reports (blood sugar, BMI, age, blood pressure).
- **Method A (With a Senior Doctor's Answer Key):** A senior doctor hands her `500` past patient charts where every single chart ALREADY has a red stamp at the bottom: **`DIABETIC`** or **`NOT DIABETIC`**. Farhana studies the features alongside those stamps until she learns the exact patterns -- so when a brand-new patient walks in tomorrow, she can predict `Diabetic` or `Not Diabetic`! That is **Supervised Learning**.
- **Method B (No Answer Key at All):** Now imagine someone dumps `500` blank charts with ZERO diagnosis stamps on her desk and says, *"I won't tell you who is sick -- just group similar-looking charts into natural piles!"* That is **Unsupervised Learning**.

**Scene 2: Instant Verdict.** Look back at our question: we have patient features **with labeled data**, and our goal is to **predict whether a patient is diabetic or not**. Answer key present + predicting a target category = **Supervised Learning**!

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact AI / ML Term |
|---|---|
| Blood sugar, BMI, age, blood pressure on each chart | **Input Features ($X$)** |
| Senior doctor's red stamp (`Diabetic` / `Not Diabetic`) | **Target Labels / Ground Truth ($y \in \{0, 1\}$)** |
| Learning from stamped charts to predict new patients | **Supervised Learning** (specifically **Binary Classification**) |
| Grouping unstamped charts with zero answer key | **Unsupervised Learning** (e.g., Clustering like K-Means) |
| Small stack of stamped charts + huge stack of unstamped charts | **Semi-Supervised Learning** (hybrid paradigm) |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Exact One-Sentence Exam Answer

> **This is a supervised learning problem** (specifically binary classification) because the dataset contains **labeled data** indicating whether each patient is diabetic or not, enabling the model to learn a mapping from input features to those known target labels for predicting unseen patients.

### Supervised vs. Unsupervised Learning Comparison

| Dimension | Supervised Learning (This Problem) | Unsupervised Learning |
|---|---|---|
| **Training Data** | **Labeled pairs** $(X_i, y_i)$ (features + known outcome) | **Unlabeled inputs** $(X_i)$ only (no target $y$) |
| **Core Objective** | Learn mapping $f: X \to y$ to **predict** labels on new data | Discover hidden structure, clusters, or reduced dimensions |
| **Task Subtypes** | **Classification** (Yes/No, Diabetic/Non-Diabetic) & **Regression** (numeric price/blood-sugar value) | **Clustering** (K-Means, DBSCAN), Dimensionality Reduction (PCA), Association Rules |
| **Typical Algorithms Here** | Logistic Regression, Decision Tree, Random Forest, SVM, Neural Networks | K-Means, Hierarchical Clustering, PCA |
| **Evaluation Metrics** | Accuracy, Precision, Recall, F1-Score, ROC-AUC | Silhouette Score, Inertia / Reconstruction Error |

### Mini Dataset Illustration

| Age | Glucose (mg/dL) | BMI | **Label (`Diabetic?`)** |
|---|---|---|---|
| `52` | `185` | `31.4` | **`1` (Diabetic)** |
| `28` | `92` | `22.1` | **`0` (Not Diabetic)** |
| `61` | `164` | `29.8` | **`1` (Diabetic)** |
| `45` | `172` | `30.5` | **`?` $\to$ Model predicts `1` (Diabetic)** |

Because the fourth column (**`Diabetic?`**) provides explicit teacher supervision during training, the problem is **Supervised Learning**.

### Why This Works & Why Not

- **Why "Binary Classification" is a great precision bonus:** Because the target label has exactly two discrete classes (`Diabetic = 1` vs. `Not Diabetic = 0`), this is specifically **supervised binary classification** (whereas predicting a continuous glucose level like `164.5 mg/dL` would be **supervised regression**).
- **Subtle wording check -- "with *some* labeled data":** In real ML research, if a dataset has *a small fraction* of labeled rows plus a *large pool* of unlabeled rows used together in training, engineers call that **Semi-Supervised Learning**. However, the exam explicitly gives a binary choice -- *"supervised learning or unsupervised learning?"* -- so you MUST answer **Supervised Learning** clearly in one sentence!

## 4. Written Exam Blueprint & Common Traps

### Full-Marks Exam Checklist
1. Obey the **"Explain in one sentence"** instruction strictly!
2. Include all three grading keywords inside that single crisp sentence:
   - **"Supervised learning"** (binary classification),
   - **"labeled data"** (known diabetic / non-diabetic ground truth), and
   - **"predict"** (training a model to predict that target label for new patients).

### High-Yield Traps to Avoid
1. **Writing a Whole Paragraph When Asked for "One Sentence":** BUET written exams often enforce strict brevity -- deliver one crystal-clear, complete sentence!
2. **Guessing Unsupervised Because of "Some Features":** Both supervised and unsupervised datasets have input features; the deciding trigger is the presence of **labeled data + target prediction**.
3. **Confusing Classification With Regression:** Predicting `Diabetic` vs. `Not Diabetic` is **Classification** (discrete label), NOT Regression (continuous number).
