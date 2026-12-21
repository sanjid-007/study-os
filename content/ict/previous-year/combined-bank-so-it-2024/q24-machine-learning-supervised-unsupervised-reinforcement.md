---
id: cb-so-it-2024-q24
title: Machine Learning & Supervised vs. Unsupervised vs. Reinforcement Learning
track: ict
trackLabel: ICT & Computer
subject: ai-ml
subjectLabel: AI & Machine Learning
topic: Machine Learning Paradigms & Core Algorithms
itemType: written
category: previous-year
examSlug: combined-bank-so-it-2024
examInstitute: Combined Bank
examPost: Senior Officer (IT)
examYear: 2024
examDate: "2024-05-17"
examAuthority: BIBM
questionOrder: 24
hasErrata: false
inMistakeVault: true
quickSummary: "1. Machine Learning (ML) is a subset of AI where algorithms learn patterns automatically from data to make predictions or decisions without being explicitly hard-coded with if-else rules.\n2. Three paradigms: Supervised Learning learns from LABELED input-output pairs (Classification & Regression: Linear/Logistic Regression, SVM, Decision Trees, KNN); Unsupervised Learning discovers hidden structure in UNLABELED data (Clustering & Association: K-Means, PCA, Apriori); Reinforcement Learning learns sequential actions via trial-and-error Rewards & Penalties in an environment (Q-Learning, SARSA, Deep RL).\n3. Top MCQ trap: KNN (K-Nearest Neighbors) is SUPERVISED, while K-Means is UNSUPERVISED!"
memoryHook: "Supervised = Flashcards WITH answer key (predict labels/numbers); Unsupervised = Unlabeled basket of fruits sorted by shape/color (find clusters); Reinforcement = Training a puppy with treats & timeouts (maximize long-term reward)."
version: 1
tags:
  - ai-ml
  - machine-learning
  - supervised-learning
  - unsupervised-learning
  - reinforcement-learning
  - combined-bank
  - written
---

## Problem Statement

**What is machine learning? Differentiate among supervised learning, unsupervised learning, and reinforcement learning.**

## Story Analogy: Three Ways a Child (or Puppy) Learns

Imagine teaching a computer the way living beings learn in real life:
1. **Traditional Programming (NOT ML):** You hand a robot a rigid 500-line rulebook: *"IF email contains 'FREE LOTTERY' -> Spam"*. The moment a scammer spells it `'FR33 L0TTERY'`, your rulebook fails!
2. **Supervised Learning (Teacher With Flashcards):** You show a child 1,000 flashcards that **have the correct answer written on the back** (`[Photo of Mango] -> "Mango"`, `[Photo of Apple] -> "Apple"`). After studying the labeled examples, the child accurately names brand-new fruits they have never seen before!
3. **Unsupervised Learning (Sorting an Unlabeled Basket):** You dump a mystery basket of 500 strange fruits on the table with **NO names and NO teacher**. The child examines them carefully and groups them naturally into piles by color, size, and texture (*"these round red ones belong together, these long yellow ones belong together"*) -- discovering hidden structure on their own!
4. **Reinforcement Learning (Training a Puppy / Playing Mario):** Nobody hands the puppy flashcards or fruit piles. Instead, the puppy explores the room (**Environment**), tries actions (**Agent Actions**), gets a tasty biscuit (**Positive Reward**) when it sits on command, and gets no biscuit (**Penalty**) when it chews a shoe -- gradually discovering the best strategy (**Policy**) to maximize total biscuits over time!

## What Is Machine Learning (ML)?

**Machine Learning (ML)** is a core subfield of **Artificial Intelligence (AI)** that enables computer systems to **automatically learn patterns and relationships from historical data or experience** and improve their performance on a specific task over time -- **without being explicitly programmed with hard-coded rules**.

Formally, a computer program learns from experience $E$ with respect to a class of tasks $T$ and performance measure $P$ if its performance at $T$, as measured by $P$, improves with experience $E$.

```
  Traditional Programming:  [ Data ] + [ Hard-Coded Rules ]  ---> [ Output ]
  Machine Learning:         [ Data ] + [ Desired Outputs ]   ---> [ Learned Model / Rules ]
```

## Detailed Breakdown of the Three ML Paradigms

### 1. Supervised Learning
- Learns a mapping function $y = f(x)$ from a **labeled training dataset** containing `(input feature x, known target label y)` pairs.
- Two primary tasks:
  - **Classification** (predicting a discrete category: Spam vs. Not Spam, Fraudulent vs. Legitimate transaction, Loan Default Yes/No).
  - **Regression** (predicting a continuous numeric value: house price, credit risk score, next month's sales forecast).

### 2. Unsupervised Learning
- Works on **unlabeled data** (only inputs $x$, zero target labels $y$) to uncover hidden groupings, patterns, anomalies, or compact representations.
- Three primary tasks:
  - **Clustering** (grouping similar items, e.g., customer segmentation in banking).
  - **Association Rule Mining** (market basket analysis: *"customers who buy bread often buy butter"*).
  - **Dimensionality Reduction & Anomaly Detection** (compressing features with PCA, spotting weird network traffic spikes).

### 3. Reinforcement Learning (RL)
- An **Agent** interacts step-by-step with an **Environment**: observes **State ($S_t$)**, takes an **Action ($A_t$)**, receives a numeric **Reward ($R_t$)**, and transitions to **Next State ($S_{t+1}$)**.
- Learns an optimal **Policy ($\pi$)** balancing **Exploration** (trying new actions) vs. **Exploitation** (using known high-reward actions) to maximize cumulative long-term reward.

```
         +---------+     Action (A_t)      +---------------+
         |  Agent  | --------------------> |  Environment  |
         | (Model) | <-------------------- |    (World)    |
         +---------+  State (S_t+1) +      +---------------+
                      Reward (R_t)
```

## Comprehensive Comparison Table

| Dimension | Supervised Learning | Unsupervised Learning | Reinforcement Learning |
|---|---|---|---|
| **Training Data** | **Labeled data** `(Input X, Output Y)` | **Unlabeled data** `(Input X only)` | **No static predefined dataset** -- generated dynamically via environment interaction |
| **Supervision / Feedback** | **Direct supervision** (ground-truth answer key checks every prediction) | **No supervision** (no answer key or feedback signal) | **Delayed evaluative feedback** (scalar rewards & penalties after actions) |
| **Primary Goal** | **Predict accurate outcomes/labels** for unseen inputs | **Discover hidden patterns, clusters, or structure** in data | **Learn optimal sequence of actions (Policy)** maximizing cumulative reward |
| **Core Problem Types** | **Classification** & **Regression** | **Clustering**, **Association**, **Dimensionality Reduction**, Anomaly Detection | **Sequential Decision Making** (Exploration vs. Exploitation) |
| **Key Algorithms** | Linear Regression, Logistic Regression, Decision Trees, Random Forest, **SVM**, **KNN**, Naive Bayes | **K-Means**, Hierarchical Clustering, DBSCAN, **Apriori**, **PCA** | **Q-Learning**, **SARSA**, Deep Q-Networks (DQN), PPO, Policy Gradients |
| **Banking & Real-World Applications** | Credit card fraud classification, loan default prediction, spam filtering, sales forecasting | Customer segmentation, market-basket recommendations, unusual transaction anomaly detection | Game AI (AlphaGo/Chess), autonomous driving, robotics control, dynamic algorithmic trading |

## Written Exam Angle (Full-Marks Structure)

1. **Define Machine Learning** concisely in 2–3 lines (subset of AI learning patterns from data without explicit hard-coded rules) + 2-line ASCII contrast with traditional programming.
2. **Briefly summarize each of the 3 paradigms** (Supervised, Unsupervised, Reinforcement) in 2 lines each.
3. **Draw the 6-row Master Comparison Table** (Data Type, Supervision/Feedback, Goal, Problem Types, Key Algorithms, Applications) -- cleanly hits every rubric point!

## Exam Tips & Common MCQ Traps

- **KNN vs. K-Means (Most Famous ML Exam Trap!):**
  - **KNN (K-Nearest Neighbors)** = **Supervised Learning** (classifies a point using the labels of its $K$ nearest neighbors).
  - **K-Means** = **Unsupervised Learning** (clusters unlabeled data into $K$ groups around centroids).
- **Logistic Regression Is Classification, NOT Regression!** Despite the word *"Regression"* in its name, Logistic Regression outputs probabilities mapped to **discrete classes** (e.g., Fraud = `1` / Legit = `0`), making it a **Supervised Classification** algorithm!
- **Exploration vs. Exploitation Dilemma:** Exclusively a hallmark of **Reinforcement Learning** (deciding whether to repeat a known good action or test an unknown action that might yield an even higher reward).
