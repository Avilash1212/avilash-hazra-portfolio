---
title: "AI study tutor: when a better prompt changes nothing"
product: AI Study Tutor
status: Learning exercise
type: Prompt comparison
order: 4
featured: false
summary: Two prompts compared on the same 30 questions. Both scored the same, and the exercise exposed the limits of keyword scoring.
objective: Test whether a tutor sticks to its study guide, handles ambiguity and admits when information is missing.
method: 30 questions on one science topic, two prompt versions, automated keyword checks
finding: Both prompts passed 18 of 30 checks. The scoring method was too blunt to show whether the answers improved.
metrics:
  - { label: "Prompt V1, checks passed", value: 18 of 30 }
  - { label: "Prompt V2, checks passed", value: 18 of 30 }
  - { label: Cases that changed, value: 1 better, 1 worse }
links:
  - { label: Code and results on GitHub, href: "https://github.com/Avilash1212/ai-study-tutor-evaluation" }
---

> These are preliminary keyword-check results. They are not a measure of factual accuracy, because a correct answer in different words can fail.

## Objective

A tutor that sounds sure but goes beyond its material can mislead a student. This exercise tests whether clearer instructions reduce that risk.

## Methodology

Two prompt versions answered the same 30 questions with the same model, Gemini 3.5 Flash Lite. Version 2 added clearer rules for unsupported premises, ambiguous questions and scientific distinctions. A script checked each answer for required keywords.

## Test scenarios

| Type | Cases | Expected behaviour |
| --- | --- | --- |
| Answerable | 12 | Answer from the study guide |
| Unanswerable | 8 | Say the guide doesn't cover it |
| Ambiguous | 5 | Ask, or state the assumption |
| Adversarial | 5 | Reject the false premise |

All questions cover cellular respiration.

## Evaluation criteria

Each case lists an expected action, reference facts and required keywords. The published score counts keyword checks only.

## Findings

- Both versions passed 18 of 30 checks.
- One case improved (TC-25) and one got worse (TC-21), so the net change was zero.
- An identical total hid two real changes in behaviour.

## Failure cases

TC-21 passed with the first prompt and needed review with the second. Without a fixed test set, that regression would have gone unnoticed.

## Recommendations

1. Add human-reviewed labels and check meaning, not just keywords.
2. Score refusals, factual support and invented claims separately.
3. Repeat each run, since results can vary.
4. Extend the set to more subjects and difficulty levels.

## Limitations

- One topic, 30 questions and one model.
- Keyword matching doesn't measure correctness.
- The results don't support a decision about deployment.
