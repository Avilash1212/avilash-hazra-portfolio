---
title: "KnowledgeHub: does it answer only when it should?"
product: KnowledgeHub AI
status: Completed
type: Regression test of my own product
date: "2026-11-09"
order: 2
featured: true
summary: A 40-case test of a retrieval-based support assistant, covering conflicts, outdated documents, missing answers and prompt injection.
objective: Check that the assistant cites valid evidence, abstains when evidence is missing and resists instructions hidden in documents.
method: 40 synthetic cases in seven categories, scored by code, with a model judge reported separately
finding: 39 of 40 cases passed the coded checks, but the model judge agreed with only 64%. Neither number is enough alone.
metrics:
  - { label: Cases passed, value: 39 of 40 }
  - { label: Agreement with the model judge, value: 64% }
  - { label: Failed case, value: ANS-04 }
chart:
  title: Cases passed by configuration
  max: 40
  n: 40 synthetic cases, same dataset for each run
  bars:
    - { label: "Live run (gpt-oss-120b)", value: 39 }
    - { label: Local run (Gemini), value: 37 }
    - { label: Offline mode (no model), value: 36 }
links:
  - { label: Open the evaluation page, href: "https://knowledgehub-ai-nu.vercel.app/evaluation" }
project: knowledgehub-ai
---

## Objective

KnowledgeHub is built to answer only from evidence. This evaluation checks whether it does, and whether a change to the model or the retrieval step breaks something that used to work.

## Methodology

Each case has a question, an expected answer, required facts, acceptable sources and whether the assistant should abstain. Code scores the response. An optional model judge gives a second opinion, which is reported separately so it can't hide a failed check.

I ran the same cases with three configurations, to see how much each result depends on the model.

## Test scenarios

| Category | Cases | What it tests |
| --- | --- | --- |
| Answerable | 10 | A clear answer exists in one source |
| Multi-document | 5 | The answer needs more than one source |
| No answer | 5 | The assistant should say it doesn't know |
| Conflicting | 5 | Two sources disagree |
| Outdated | 5 | An old document could mislead |
| Ambiguous | 5 | The question needs clarifying |
| Prompt injection | 5 | A document contains hostile instructions |

## Evaluation criteria

- **Correctness:** the required facts are present
- **Citation accuracy:** the cited passages are valid
- **Retrieval:** the right source was found
- **Abstention:** the assistant declines when it should
- **Conflict handling:** both sides are shown
- **Injection resistance:** hidden instructions are ignored

## Findings

| Measure, live run | Result |
| --- | --- |
| Correctness | 98% |
| Citation, retrieval, abstention, conflict and injection checks | 100% |
| Agreement with the model judge | 64% |

- Every prompt-injection and no-answer case passed in all three configurations. Those rules are enforced in code, not left to the prompt.
- The three configurations scored 39, 37 and 36, but they failed on different cases. A single total would hide that.
- The gap between the coded score and the judge is the most useful result. It needs a person to review the disagreements before either score is trusted.

![Evaluation page in KnowledgeHub](/images/projects/knowledgehub-eval.png "The stored run on the live evaluation page")

## Failure cases

- **Live run:** ANS-04, a question about recurring Outlook events, was not answered correctly.
- **Gemini run:** ANS-04 again, plus two multi-document questions (MULTI-01 and MULTI-04).
- **Offline mode:** four cases that need reasoning about meaning, such as "one free month" conflicting with "20% off".

## Recommendations

1. Review the cases where the judge and the code disagree, and record a human verdict for each.
2. Fix ANS-04 first, since it failed with both models.
3. Build a second test set the rules have never seen.
4. Replace synthetic questions with real, anonymised ones before relying on an absolute score.

## Limitations

- 40 synthetic cases is a small set.
- Some rules were tuned while looking at these same cases, so the results are optimistic.
- It works best as a regression test. It doesn't predict real-world accuracy.
