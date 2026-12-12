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
errataNote: "The printed table on p.290 lists 10% for the 250,001-500,000 slab (plus typos '5000000' and '100000'), while the book's C code multiplies by 0.05 (5%) and adds 12,500 base tax. Below we show the exact progressive slab calculation matching the 10% table and flag the book's 5% discrepancy."
inMistakeVault: true
memoryHook: "In progressive tax slabs, tax ONLY the slice inside each bracket -- never multiply the entire salary by the top bracket's rate."
version: 1
tags:
  - c-programming
  - nwpgcl
  - buet
  - written
  - tax-slabs
---

## Problem Statement

An organization computes annual income tax using a progressive slab table based on each employee's annual salary (in BDT):

- **(a)** Write a C function `calculateTax(double salary)` that calculates the exact annual income tax according to the progressive slab schedule below.
- **(b)** Write a C program that reads the names and annual salaries of **3 employees**, computes each employee's tax, and prints the name and tax of the **highest tax-paying employee**.

## Progressive Tax Slab Breakdown

| Annual Salary Range (BDT) | Taxable Slice Width | Marginal Rate | Cumulative Base Tax Entering Slab |
|---|---|---|---|
| `0` to `250,000` | `250,000` | `0%` | `0` |
| `250,001` to `500,000` | `250,000` | `10%` *(book code erroneously uses 5%)* | `0` |
| `500,001` to `1,000,000` | `500,000` | `15%` | `25,000` *(250,000 x 10%)* |
| Above `1,000,000` | `salary - 1,000,000` | `20%` | `100,000` *(25,000 + 500,000 x 15%)* |

> **Book Discrepancy Note (p.290-291):** Because the book's printed solution uses `0.05` on the second slab (`250,000 x 0.05 = 12,500`), its base taxes shift to `12,500` and `87,500`. Always match the rate printed in the actual exam question sheet on exam day.

## Clean C Solution (Parts a & b)

```c
#include <stdio.h>

typedef struct {
    char name[64];
    double salary;
    double tax;
} Employee;

/* Part (a): Progressive slab tax matching the 0% / 10% / 15% / 20% table */
double calculateTax(double salary) {
    if (salary <= 250000.0) {
        return 0.0;
    } else if (salary <= 500000.0) {
        return (salary - 250000.0) * 0.10;
    } else if (salary <= 1000000.0) {
        return 25000.0 + (salary - 500000.0) * 0.15;
    } else {
        return 100000.0 + (salary - 1000000.0) * 0.20;
    }
}

/* Part (b): Read 3 employees and find the highest taxpayer */
int main(void) {
    Employee emp[3];
    int maxIdx = 0;

    for (int i = 0; i < 3; i++) {
        printf("Enter employee %d name (single word) and annual salary: ", i + 1);
        scanf("%63s %lf", emp[i].name, &emp[i].salary);
        emp[i].tax = calculateTax(emp[i].salary);

        if (emp[i].tax > emp[maxIdx].tax) {
            maxIdx = i;
        }
    }

    printf("\nHighest Taxpayer: %s\n", emp[maxIdx].name);
    printf("Annual Salary   : %.2f\n", emp[maxIdx].salary);
    printf("Total Tax Due   : %.2f\n", emp[maxIdx].tax);

    return 0;
}
```

## Exam Trap: Progressive vs. Flat Taxation

A very common written-exam mistake is writing `return salary * 0.15;` for salaries between `500,001` and `1,000,000`. That applies a **flat tax** to the entire income instead of a **progressive slab tax**, producing a discontinuous jump at `500,001`. Always accumulate the maximum tax from every lower slab and apply the current rate strictly to `(salary - slabLowerBound)`.
