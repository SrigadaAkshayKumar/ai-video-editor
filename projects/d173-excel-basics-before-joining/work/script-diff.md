# Script alignment (spoken vs written)

- script: 777 words · spoken: 767 words · matched: 740 (95% of the script)
- **Extra spoken runs** are where the narrator departed from the script: re-reads, false starts,
  stumbles, ad-libs. Each is a cut candidate. For a line read twice the LATER take is matched and the
  earlier one listed here — confirm the later take is the complete, clean one before cutting.

## Extra spoken runs (not in the script)

- w7–w7 [00:01.68] "5000"
- w324–w324 [01:36.15] "IDs"
- w332–w332 [01:38.38] "IDs"
- w349–w349 [01:42.69] "5000"
- w368–w368 [01:49.22] "VLOOKUP."
- w374–w374 [01:51.83] "XLOOKUP."
- w387–w387 [01:56.00] "ID,"
- w532–w532 [02:40.84] "5000"

## Script passages never spoken (skipped or misread — tell the user)

- "five thousand"
- "i d s"
- "i d s"
- "five thousand"
- "vee lookup"
- "x lookup"
- "i d"
- "five thousand"

## Suggested caption textFixes (ASR misspelling → script spelling)

```json
{
  "w44": "five",
  "w51": "five",
  "w163": "five",
  "w175": "one,",
  "w183": "equals",
  "w185": "Equals",
  "w213": "min",
  "w222": "two,",
  "w259": "Sorting",
  "w317": "three,",
  "w444": "four,",
  "w463": "summarises",
  "w504": "ten",
  "w548": "five",
  "w667": "the",
  "w701": "Practise",
  "w735": "practise",
  "w740": "one",
  "w742": "five."
}
```
