---
title: Credit Decision Simulator
summary: Helps a lender choose where to draw the approval line, and shows what growth costs in defaults and safety margin.
category: Fintech decision lab
status: Simulation complete
date: "2026-12-20"
order: 11
featured: false
cover: /images/projects/credit.png
coverAlt: Cut-off policy view with approval rate, default rate and profit at each threshold
tags: [Python, Streamlit, Logistic regression, Pandas]
demo: https://credit-decision-simulator-6k4qxqq7jw5nzzwgab5nug.streamlit.app/
demoNote: Hosted on a free plan, so it can take up to a minute to wake.
github: https://github.com/Avilash1212/credit-decision-simulator
takeaway: The model was the easy part. The product decision was how much safety margin to trade for growth.
---

> A teaching simulator on a public US dataset. The profit and loss figures are assumptions, and it makes no real credit decisions.

## Problem

Where should a lender draw the line between approve and decline, and how does it explain a decline?

## Target users

A risk lead who owns losses, a growth lead who wants more customers, and an applicant who deserves a clear reason.

## Product objective

Turn a model score into a policy that people with different goals can discuss.

## Solution

A readable model scores each applicant. A slider shows approvals, defaults, good customers rejected and profit at every cut-off, with stress tests for a bad year.

## Key product decisions

| Decision | Why |
| --- | --- |
| Recommend a 12% cut-off, not the profit-maximising 10% | It rejects 27% fewer good customers for about 1% less profit. |
| Leave out age | It added only 0.004 to model quality, which doesn't justify a sensitive input. |
| Use logistic regression | Each decision can be explained. |
| Pair the looser cut-off with a trigger | Tighten to 10% if defaults among approved customers go above 3.6%. |

## Main features

- A cut-off slider with approvals, defaults and profit
- Stress tests for higher losses or a bad year
- The top three reasons behind each applicant's risk
- A test of how well a lender can score someone with no credit history

![Comparison of scoring with and without credit history](/images/projects/credit-ntc.png "Without credit history, scoring is barely better than a coin flip")

## Evaluation and results

| Measure | Result |
| --- | --- |
| Model quality (AUC) | 0.848 validation, 0.851 test |
| Approved at the 12% cut-off | 89.5% |
| Default rate among approved | 3.3% |
| Model quality with no credit history | 0.59 |

The last row matters most for India. A lender relying on bureau data can't tell good first-time borrowers from bad ones. Reaching them takes different data, not a looser cut-off.

One of my own hypotheses was wrong: I expected borrowers over 50 to default more, and they defaulted less.

## Limitations and next steps

- At 12%, the default ceiling breaks once defaults rise by about 20%. At 10%, it holds until about 35%.
- US borrowers differ from Indian ones.
- Lenders see outcomes only for people they approved, which biases any model.
- Next: compare with a tree-based model, then add drift monitoring and a fairness review.
