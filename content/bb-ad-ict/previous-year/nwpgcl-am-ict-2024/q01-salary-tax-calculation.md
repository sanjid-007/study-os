---
id: nwpgcl-2024-q1
title: Progressive Salary Tax & Highest Taxpayer in C
track: bb-ad-ict
trackLabel: Bangladesh Bank AD (ICT)
subject: programming-c
subjectLabel: C Programming
topic: Conditional Slabs & Array Max Tracking
itemType: written
category: previous-year
examSlug: nwpgcl-am-ict-2024
examInstitute: NWPGCL
examPost: Assistant Manager (ICT)
examYear: 2024
examDate: "2024-01-12"
examAuthority: BUET
questionOrder: 1
hasErrata: false
inMistakeVault: true
memoryHook: "In progressive tax slabs (0% / 10% / 20% / 30%), tax ONLY the slice inside each bracket -- cumulative base taxes entering the 20% and 30% slabs are 25,000 and 125,000."
version: 3
tags:
  - c-programming
  - nwpgcl
  - buet
  - written
  - tax-slabs
---

## Problem Statement

An organization computes annual income tax using a progressive slab schedule:
- `0` to `250,000`: `0%`
- `250,001` to `500,000`: `10%`
- `500,001` to `1,000,000`: `20%`
- Above `1,000,000`: `30%`

1. **(a)** Write a C function to calculate the total annual income tax of an employee.
2. **(b)** Read the annual salaries of **3 employees**, compute each employee's tax, and print the **highest tax-paying employee**.

## Plain-English Intuition

Think of progressive tax like filling stacked water buckets of fixed sizes:
- The first bucket (`250,000`) is **tax-free** (`0%`).
- Only the overflow that spills into the second bucket (`250,000` wide) is taxed at `10%` (max tax = `25,000`).
- Only the overflow into the third bucket (`500,000` wide) is taxed at `20%` (max tax = `100,000`, bringing total base tax to `125,000`).
- Only the amount **above `1,000,000`** is taxed at `30%`.

You never retroactively tax the lower buckets at the higher rate.

## Step-by-Step Slab Table & Worked Example

| Annual Salary Range (BDT) | Bucket Width | Marginal Rate | Base Tax Entering Bracket |
|---|---|---|---|
| `0` to `250,000` | `250,000` | `0%` | `0` |
| `250,001` to `500,000` | `250,000` | `10%` | `0` |
| `500,001` to `1,000,000` | `500,000` | `20%` | `25,000` ($250{,}000 \times 10\%$) |
| Above `1,000,000` | `income - 1,000,000` | `30%` | `125,000` ($25{,}000 + 500{,}000 \times 20\%$) |

**Worked Check (`income = 1,500,000`):**

$$\text{Tax} = 0 + (250{,}000 \times 0.10) + (500{,}000 \times 0.20) + (500{,}000 \times 0.30) = 25{,}000 + 100{,}000 + 150{,}000 = 275{,}000.00$$

## Clean C Solution (Parts a & b)

```c
#include <stdio.h>

/* Part (a): Progressive slab tax calculation */
double calculateTax(double income) {
    if (income <= 250000.0) {
        return 0.0;
    } else if (income <= 500000.0) {
        return (income - 250000.0) * 0.10;
    } else if (income <= 1000000.0) {
        return 25000.0 + (income - 500000.0) * 0.20;
    } else {
        return 125000.0 + (income - 1000000.0) * 0.30;
    }
}

/* Part (b): Read 3 employee salaries and find the highest taxpayer */
int main(void) {
    double salary[3], tax[3];
    int maxTaxIndex = 0;

    for (int i = 0; i < 3; i++) {
        printf("Enter salary for employee %d (Taka): ", i + 1);
        scanf("%lf", &salary[i]);
        tax[i] = calculateTax(salary[i]);

        if (tax[i] > tax[maxTaxIndex]) {
            maxTaxIndex = i;
        }
    }

    printf("\nEmployee with the highest tax:\n");
    printf("Employee Number: %d\n", maxTaxIndex + 1);
    printf("Salary: Taka %.2f\n", salary[maxTaxIndex]);
    printf("Tax Paid: Taka %.2f\n", tax[maxTaxIndex]);

    return 0;
}
```

### Quick Dry Run (3 Employees)
- Employee 1 (`250,000`) -> Tax = `0.00`
- Employee 2 (`1,200,000`) -> Tax = `125,000 + 200,000 * 0.30` = **`185,000.00`** *(Highest)*
- Employee 3 (`1,010,101`) -> Tax = `125,000 + 10,101 * 0.30` = `128,030.30`

## Exam Tips & Common Traps

1. **Flat-Tax Trap:** Never write `return income * 0.20;` for the 20% bracket -- that taxes the entire income at 20% and causes a discontinuous jump at `500,001`.
2. **Reuse `calculateTax()` in Part (b):** Always call your Part (a) progressive function inside Part (b)'s loop rather than hardcoding a single flat rate.
3. **Boundary Sanity Check:** Plugging `income = 500,000` into both the 10% branch and the 20% branch must give the exact same value (`25,000`). That 5-second boundary check guarantees your cumulative base taxes are right.
