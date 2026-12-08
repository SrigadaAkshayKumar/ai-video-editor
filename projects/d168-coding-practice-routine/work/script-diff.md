# Script alignment (spoken vs written)

- script: 735 words · spoken: 728 words · matched: 696 (95% of the script)
- **Extra spoken runs** are where the narrator departed from the script: re-reads, false starts,
  stumbles, ad-libs. Each is a cut candidate. For a line read twice the LATER take is matched and the
  earlier one listed here — confirm the later take is the complete, clean one before cutting.

## Extra spoken runs (not in the script)

- w0–w1 [00:00.10] "Solve 200"
- w57–w57 [00:15.45] "three-step"
- w312–w312 [01:35.92] "25"
- w344–w344 [01:47.22] "25"
- w563–w564 [02:51.85] "a 25"
- w621–w621 [03:08.45] "autocomplete"
- w633–w633 [03:11.95] "300"

## Script passages never spoken (skipped or misread — tell the user)

- "solved two hundred"
- "three step"
- "one practise"
- "twenty five"
- "twenty five"
- "the twenty five"
- "auto complete"
- "three hundred"

## Suggested caption textFixes (ASR misspelling → script spelling)

```json
{
  "w25": "practise.",
  "w83": "practise",
  "w116": "recognising.",
  "w132": "Recognising",
  "w175": "one.",
  "w176": "Practise",
  "w212": "queues.",
  "w298": "two.",
  "w397": "thirty",
  "w402": "thirty",
  "w427": "Freshers",
  "w440": "Two",
  "w451": "three",
  "w483": "practise",
  "w491": "aloud",
  "w529": "three,",
  "w537": "One",
  "w542": "six",
  "w577": "three",
  "w586": "eight",
  "w601": "practise",
  "w644": "sixty",
  "w659": "Practise"
}
```
