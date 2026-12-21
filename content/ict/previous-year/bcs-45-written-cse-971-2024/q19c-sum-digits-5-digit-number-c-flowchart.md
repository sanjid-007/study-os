---
id: bcs45-cse-q19c
title: C Program & Flowchart to Sum All Digits of a 5-Digit Number
track: ict
trackLabel: ICT & Computer
subject: programming-c
subjectLabel: C Programming
topic: Loops, Modulo/Integer Division & Flowchart Design
itemType: written
category: previous-year
examSlug: bcs-45-written-cse-971-2024
examInstitute: 45th BCS (BPSC)
examPost: Written Technical (CSE-971)
examYear: 2024
examDate: "2024-01-31"
examAuthority: BPSC
questionOrder: 3
hasErrata: false
inMistakeVault: false
quickSummary: "1. Validate that the input lies strictly in [10000, 99999] so it is truly a 5-digit positive integer, and save a copy in temp before modifying it.\n2. Inside a while (temp > 0) loop, peel off the rightmost digit with digit = temp % 10, add it to sum, and chop it off with temp = temp / 10.\n3. Draw the flowchart with standard shapes (Oval Start/Stop, Parallelogram Input/Output, Diamond Decision, Rectangle Process) synced 100% with the C code."
memoryHook: "Peel off the rightmost stamp with % 10 (leftover candies after grouping by 10), drop it in the coin jar (sum += digit), and throw away the torn slot with / 10 -- repeat until the strip shrinks to 0."
version: 2
tags:
  - c-programming
  - flowchart
  - loops
  - modulo
  - bcs-45
  - bpsc
  - written
---

## Problem Statement

Write a C program to sum all digits of a 5-digit number. Draw the flowchart of this program.

## 1. The Full Real-Life Story First (Zero IT Jargon)

Imagine working at a fairground prize booth where players hand you a numbered raffle ticket -- say `12345` -- and win points equal to the **sum of all five individual digits** on their ticket (`1 + 2 + 3 + 4 + 5 = 15`).

**Scene 1 -- Checking the Ticket at the Gate:**
Before counting a single point, the booth clerk checks one strict rule: the ticket MUST be a genuine five-digit ticket, meaning anywhere from `10000` to `99999`. If someone hands over a 4-digit ticket like `4321` or a 6-digit ticket like `123456`, the clerk immediately declines it with a polite notice so nobody cheats or wastes time. Once the ticket `12345` passes inspection, the clerk does something very clever: she places the original ticket safely on the desk untouched and writes a **working copy** (`12345`) on her scratchpad, while placing an empty brass coin jar labeled `Total = 0` beside her.

**Scene 2 -- The Magic "Groups of Ten" Peeling Trick:**
Now imagine your mechanical counting desk cannot visually read printed digits off paper -- it can ONLY do ordinary whole-number sharing (division) and look at leftovers! How on earth can whole-number sharing pull off one individual digit at a time?

Think about piling `12345` marbles into neat bags of `10` marbles each!
- How many full bags of 10 can you tie up? Exactly **`1234`** full bags!
- And how many **leftover loose marbles** remain sitting on the table? Exactly **`5`** -- the very rightmost digit!

That works for *every* base-ten number ever written! Watch the clerk repeat the exact same three-beat rhythm until her scratchpad shrinks all the way to `0`:
1. **Round 1 (`12345`):** Group into tens -> leftover **`5`** drops into the brass jar (`0 + 5 = 5`). Cross out `12345` and keep the full-bag count **`1234`**.
2. **Round 2 (`1234`):** Group into tens -> leftover **`4`** drops into the jar (`5 + 4 = 9`). Keep **`123`**.
3. **Round 3 (`123`):** Group into tens -> leftover **`3`** drops into the jar (`9 + 3 = 12`). Keep **`12`**.
4. **Round 4 (`12`):** Group into tens -> leftover **`2`** drops into the jar (`12 + 2 = 14`). Keep **`1`**.
5. **Round 5 (`1`):** Try grouping `1` marble into a bag of ten -> `0` full bags, leftover **`1`** drops into the jar (`14 + 1 = 15`). Scratchpad now reads **`0`**!

The instant the scratchpad hits `0`, no digits remain! The clerk stops, glances back at the untouched original ticket sitting on the desk (`12345`), and announces proudly: *"The digits of 12345 add up to 15!"*

**Scene 3 -- Painting the Visual Wall Map for New Clerks:**
To train brand-new clerks in ten seconds without making them read a whole manual, the fairground manager draws a step-by-step wall map using four unmistakable shapes: **rounded pills** to mark where work begins and ends, **slanted boxes** whenever a clerk takes a ticket in or announces a result out, **diamonds** for every Yes/No checkpoint question (like *"Is this outside 10000 to 99999?"* and *"Is the scratchpad still above zero?"*), and **rectangles** for each arithmetic chore. Following the arrows guarantees every clerk gets the exact same right answer every single time.

## 2. Connecting the Story to Real IT Terms

| In the Story | Exact IT Term & What It Does |
|---|---|
| Gate check confirming the ticket is between `10000` and `99999` | **Input Validation (`if (number < 10000 \|\| number > 99999)`):** Rejects non-5-digit inputs cleanly before processing. |
| Leaving original ticket untouched and writing a scratchpad copy | **Preserving Input (`temp = number;`):** Keeps `number` intact for final printing while `temp` is reduced to `0`. |
| Empty brass coin jar starting at `0` | **Accumulator Initialization (`int sum = 0;`):** Prevents adding digits onto uninitialized stack garbage. |
| Leftover loose marbles after grouping into bags of `10` | **Modulo Operator (`digit = temp % 10;`):** Extracts the least significant (rightmost) decimal digit. |
| Keeping only the count of full bags of `10` | **Integer Division (`temp = temp / 10;`):** Truncates the fractional part, shifting out the rightmost digit. |
| Repeating until the scratchpad reaches `0` | **Condition-Controlled Loop (`while (temp > 0)`):** Runs once per digit (5 times for a 5-digit integer) and terminates cleanly. |
| Wall map using rounded pills, slanted boxes, diamonds, and rectangles | **Program Flowchart:** Standard graphical representation using Oval (Start/Stop), Parallelogram (I/O), Diamond (Decision), and Rectangle (Process). |

## 3. Full Technical Explanation, Proof, Walkthrough & Why / Why Not

### Mathematical Proof of the Digit-Extraction Algorithm

Any positive base-10 integer $n$ with digits $d_4 d_3 d_2 d_1 d_0$ satisfies:
$$n = d_4 \cdot 10^4 + d_3 \cdot 10^3 + d_2 \cdot 10^2 + d_1 \cdot 10^1 + d_0 = 10 \cdot \underbrace{(d_4 \cdot 10^3 + d_3 \cdot 10^2 + d_2 \cdot 10 + d_1)}_{q} + \underbrace{d_0}_{r}$$

Because $0 \le d_0 \le 9$, by the **Division Algorithm**:
- Remainder: $n \bmod 10 = d_0$ (exact rightmost digit).
- Integer quotient: $\lfloor n / 10 \rfloor = d_4 d_3 d_2 d_1$ (the remaining 4-digit prefix).

Repeating this step $k = 5$ times visits $d_0, d_1, d_2, d_3, d_4$ in exact order and reduces `temp` to $0$, proving termination and correctness with time complexity $O(d) = O(\log_{10} n)$ and auxiliary space complexity $O(1)$.

### Clean Standard C Program

```c
#include <stdio.h>

int main(void) {
    int number, temp, digit, sum = 0;

    printf("Enter a 5-digit positive integer: ");
    if (scanf("%d", &number) != 1) {
        printf("Error: Invalid numeric input.\n");
        return 1;
    }

    if (number < 10000 || number > 99999) {
        printf("Error: Input is not a 5-digit positive number.\n");
        return 1;
    }

    temp = number;
    while (temp > 0) {
        digit = temp % 10;   // Peel off the rightmost digit
        sum += digit;        // Add digit to running total
        temp /= 10;          // Chop off the rightmost digit
    }

    printf("Sum of digits of %d = %d\n", number, sum);
    return 0;
}
```

### Line-by-Line Dry Run (`number = 12345`)

| Iteration | `temp` (Before) | Condition `temp > 0` | `digit = temp % 10` | `sum = sum + digit` | `temp = temp / 10` |
|---|---|---|---|---|---|
| Init | `12345` | -- | -- | `0` | `12345` |
| 1 | `12345` | True (`12345 > 0`) | `12345 % 10 = 5` | `0 + 5 = 5` | `12345 / 10 = 1234` |
| 2 | `1234` | True (`1234 > 0`) | `1234 % 10 = 4` | `5 + 4 = 9` | `1234 / 10 = 123` |
| 3 | `123` | True (`123 > 0`) | `123 % 10 = 3` | `9 + 3 = 12` | `123 / 10 = 12` |
| 4 | `12` | True (`12 > 0`) | `12 % 10 = 2` | `12 + 2 = 14` | `12 / 10 = 1` |
| 5 | `1` | True (`1 > 0`) | `1 % 10 = 1` | `14 + 1 = 15` | `1 / 10 = 0` |
| Exit | `0` | **False (`0 > 0`)** | -- | **Final `sum = 15`** | `0` |

**Sample Program Output:**
```text
Enter a 5-digit positive integer: 12345
Sum of digits of 12345 = 15
```

### Flowchart of the Program

**Standard Flowchart Symbol Legend:**
- `( ... )` **Oval:** Start / Stop (Terminator)
- `/ ... /` **Parallelogram:** Input / Output
- `[ ... ]` **Rectangle:** Process / Assignment
- `< ... >` **Diamond:** Decision / Branch

```text
                    (   START   )
                          |
                          v
                 /  Input number  /
                          |
                          v
             < number < 10000 OR   >---- Yes ---> / Print "Error: Not  /
             < number > 99999 ?    >              /  a 5-digit number" /
                          |                                 |
                         No                                 |
                          v                                 |
               [ sum = 0, temp = number ]                   |
                          |                                 |
                          v                                 |
            +------> < temp > 0 ? >---- No ----+            |
            |             |                    |            |
            |            Yes                   v            |
            |             v             / Print sum /       |
            |   [ digit = temp % 10 ]          |            |
            |   [ sum = sum + digit ]          |            |
            |   [ temp = temp / 10  ]          |            |
            |             |                    |            |
            +-------------+                    |            |
                                               v            v
                                               (    STOP    )
```

### Why This Works & Why Not Other Approaches

- **Why a `while (temp > 0)` Loop Beats Unrolling 5 Separate Lines (`d1, d2, d3, d4, d5`):** Hardcoding 5 repetitive `% 10` and `/ 10` blocks duplicates code, makes mistakes harder to spot, and produces an ugly 15-box vertical flowchart. A `while` loop captures the exact logic in 3 clean lines and generalizes effortlessly to any $d$-digit integer.
- **Why Copy `number` into `temp` Instead of Modifying `number` Directly:** Dividing `number` repeatedly turns it into `0` by the end of the loop, destroying the original input if you want to print `"Sum of digits of 12345 = 15"`.
- **Why Not Read as a String (`char s[6]`) Without Care:** While summing `s[i] - '0'` works on validated character arrays, reading raw strings accepts leading zeros like `"00005"` (which is mathematically 1-digit `5`, not a 5-digit integer) or non-digit characters like `"12a45"` unless you add extra character-by-character validation.
- **Handling Negative 5-Digit Inputs (Optional Extension):** If inputs like `-12345` are allowed, check `(number >= 10000 && number <= 99999) || (number <= -10000 && number >= -99999)` and take `temp = (number < 0) ? -number : number;` BEFORE looping -- because in C99+, `-12345 % 10` evaluates to `-5`, which would wrongly yield `-15`!

## 4. Written Exam Blueprint & Common Traps

### How to Score Full Marks (10 Marks = 5 Code + 5 Flowchart)
1. **Include the `[10000, 99999]` range check** because the question explicitly specifies a *5-digit number*.
2. **Write clean, indented C code** with `sum = 0`, `temp = number`, `% 10`, and `/ 10`, plus a brief 5-row dry run (`12345 -> 15`).
3. **Keep Flowchart and Code 100% Synchronized:** Use exact standard shapes (Oval, Parallelogram, Diamond, Rectangle), label every diamond arrow `Yes` / `No`, and ensure the loop arrow points back *above* the `< temp > 0 ? >` diamond!

### High-Yield Exam Traps to Avoid
- **Trap #1 (Forgetting `sum = 0`):** Leaving `int sum;` uninitialized adds digits onto random stack memory garbage!
- **Trap #2 (Leading Zeros Are Not 5-Digit Integers):** Typing `01234` into `scanf("%d", &number)` stores decimal `1234` (4 digits), NOT `01234`. Valid 5-digit positive integers strictly satisfy $10000 \le n \le 99999$.
- **Trap #3 (Wrong Loop Return Arrow in Flowchart):** Returning the loop arrow *below* the `< temp > 0 ? >` diamond creates an infinite loop -- always return *above* the decision diamond so the condition is re-tested every iteration.
