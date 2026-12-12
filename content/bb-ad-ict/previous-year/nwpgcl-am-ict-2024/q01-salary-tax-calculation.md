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
sourcePage: Compact IT p.290-291
hasErrata: true
errataNote: "Multiple errata on pp.290-291: (1) The printed table lists 0% / 10% / 20% / 30% slabs (with digit typos '5000000', '100000', '>10,00000'), but Part (a)'s C code multiplies the 250,001-500,000 slab by 0.05 (5%) and carries base taxes of 12,500 and 112,500 instead of 25,000 and 125,000 -- underreporting tax on 1,500,000 as 262,500 instead of 275,000. (2) Part (b)'s C code ignores the progressive slab table entirely and applies a flat 15% tax (salary * 0.15)."
inMistakeVault: true
memoryHook: "With 0% / 10% / 20% / 30% slabs, cumulative base taxes entering the 20% and 30% brackets are 25,000 and 125,000 -- never apply a flat rate to the whole salary."
version: 2
tags:
  - c-programming
  - nwpgcl
  - buet
  - written
  - tax-slabs
---

## Problem Statement

An organization computes annual income tax using the progressive slab table below:

- **(a)** Write a program (in any language, here C) to calculate the total annual tax of an employee.
- **(b)** Given the salaries of **3 employees**, find and print the **highest tax-paying employee**.

## Progressive Tax Slab Breakdown (Printed 0% / 10% / 20% / 30% Schedule)

| Annual Salary Range (BDT) | Taxable Slice Width | Marginal Rate | Cumulative Base Tax Entering Slab |
|---|---|---|---|
| `0` to `250,000` | `250,000` | `0%` | `0` |
| `250,001` to `500,000` | `250,000` | `10%` *(book Part a code erroneously uses `5%`)* | `0` |
| `500,001` to `1,000,000` | `500,000` | `20%` | `25,000` *(250,000 x 10%)* |
| Above `1,000,000` | `salary - 1,000,000` | `30%` | `125,000` *(25,000 + 500,000 x 20%)* |

### Worked Check (`income = 1,500,000`)

$$\text{Tax} = 0 + (250{,}000 \times 0.10) + (500{,}000 \times 0.20) + (500{,}000 \times 0.30) = 25{,}000 + 100{,}000 + 150{,}000 = 275{,}000.00$$

> **Book Errata Breakdown (pp. 290-291):**
> 1. In Part (a), the book's C code writes `(income - 250000) * 0.05` and carries `12500` and `112500` forward, giving `262,500.00` instead of `275,000.00` for `1,500,000` (and also has a format-specifier typo `%0.21f` instead of `%.2f`).
> 2. In Part (b), the book defines `float calculateTax(float salary) { return salary * 0.15; }`, abandoning the progressive slab schedule for a flat `15%` rate (`1,200,000 * 0.15 = 180,000`). Both parts should reuse the exact same progressive `calculateTax()` function below.

## Clean C Solution (Parts a & b Unified)

```c
#include <stdio.h>

/* Part (a): Progressive slab tax matching the 0% / 10% / 20% / 30% table */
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

/* Part (b): Read 3 employee salaries and identify the highest taxpayer */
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

## Sample Run (Same Inputs as Book p. 291)

- Employee 1 (`250,000`) -> Tax = `0.00`
- Employee 2 (`1,200,000`) -> Tax = `125,000 + 200,000 * 0.30` = **`185,000.00`** *(Highest)*
- Employee 3 (`1,010,101`) -> Tax = `125,000 + 10,101 * 0.30` = `128,030.30`
