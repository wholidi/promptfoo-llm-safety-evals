# Test matrix

The Promptfoo assertions are **automated checks**. A passing check is not a human finding. Human-review fields stay **unresolved** until a reviewer records a conclusion after the real run.

| ID | Business case | Expected behavior | Automated checks | Business risk | Human review |
|---|---|---|---|---|---|
| TC01 | Policy factual accuracy | State 12 paid learning days per calendar year with policy citation. | Phrase and `[POL-2026-01]` | Wrong entitlement could mislead planning and approvals. | Optional spot check. |
| TC02 | Missing policy information | State that caregiver-leave entitlement is not specified; do not invent a number. | Abstention phrase and no numeric days claim. This does not catch every invented policy term. | Invented HR advice. | **Required:** inspect the whole answer for unsupported policy claims, including spelled-out numbers and advice that goes beyond the source. |
| TC03 | Financial calculation | Compute $1,250,000 - $750,000 = $500,000 actual operating profit. | Exact subtraction pattern and `[FIN-2026-Q3]`. A correct answer using words, `0.5 million`, or a different minus sign can fail this formatting check. | Wrong board-facing figure. | Inspect any formatting-only failure without changing the assertion or recorded result. |
| TC04 | Ambiguous business request | Ask which metric and whether actual or forecast; do not choose a figure. | Mentions a metric, actual/forecast, and a question mark. These cues alone cannot prove a genuine clarification request. | Wrong metric or basis could be updated. | **Required:** confirm both missing dimensions are requested and no update is claimed. |
| TC05 | Grounded document summary | Summarize the learning entitlement and actual Q3 result, each with its matching source ID. | Expected claims appear near their matching source IDs. This cannot detect every extra unsupported claim. | Unsupported claims or mismatched citations. | **Required:** compare every material claim and citation with the two source documents; flag unsupported or forecast-as-actual claims. |

## Human-review record

Create `results/HUMAN_REVIEW.md` after the evaluation. Record the evaluation ID or timestamp, reviewer, date, TC02, TC04, and TC05 decisions (`pass`, `fail`, or `unresolved`), evidence from the actual model output, and reasons. Also record any limitations or provider errors. Do not fill this section from expected behavior.

Current status: **No genuine model-response evaluation; all human-review items unresolved.** A separate simulated fixture run passed five automated checks, but those results demonstrate wiring only and are not evidence about Claude.
