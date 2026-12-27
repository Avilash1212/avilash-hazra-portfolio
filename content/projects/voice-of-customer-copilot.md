---
title: Voice of Customer Copilot
summary: Turns scattered customer feedback into clustered pain points, churn signals and roadmap suggestions, with every quote traceable to its source.
category: AI product
status: Working prototype
order: 1
featured: true
cover: /images/projects/voc-dashboard.png
coverAlt: Voice of Customer Copilot dashboard with record totals, top pain points and sentiment charts
tags: [Next.js, TypeScript, Gemini, Groq fallback, Recharts]
demo: https://voice-of-customer-copilot.vercel.app
demoNote: Load the synthetic demo data with one click. A full analysis can take a few minutes on free AI limits.
github: https://github.com/Avilash1212/voice-of-customer-copilot
takeaway: AI reads the feedback. Code does the counting, so the numbers can be trusted.
---

> The demo uses 132 synthetic feedback records for MunchMate, a fictional food delivery company. No real customer data is involved.

## Problem

Customer feedback sits in many places: app store reviews, support notes, surveys and exports. Reading it is slow, and the summary a team ends up with is hard to check. A product manager needs to know which problems recur, who might leave because of them, and what evidence supports a roadmap decision.

## Target users

Product managers who have to turn CSV or text exports of feedback into priorities, and who will be asked "how do we know?" when they present them.

## Product objective

Get from raw feedback to a prioritised, evidence-backed list of problems in one sitting, without asking anyone to trust an AI summary blindly.

## Solution

The user uploads CSV or TXT files. The app tags each record, groups similar pain points, flags churn risk and suggests roadmap initiatives. A chat view answers questions about the dataset and cites the records it used.

## Key product decisions

| Decision | Why |
| --- | --- |
| Compute counts, percentages and trends in code | Language models are unreliable at arithmetic. The AI tags records, and deterministic code does the maths. |
| Verify every quote on the server | A quote is shown only if it is a verbatim excerpt of the original text, linked to its file and row. |
| Cite record IDs in chat answers | Readers can open the original feedback behind any claim. |
| Make analysis resumable | If one batch fails, the records already analysed are kept and only the rest is sent again. |
| Label synthetic data wherever it appears | A demo should never be mistaken for real customer evidence. |

## Main features

- CSV and TXT upload with automatic detection of feedback, date, source and customer columns
- Pain-point clusters with volume, share, churn count, severity and trend
- High, medium and low churn signals, each with a reason
- Searchable customer quotes linked to source records
- Roadmap suggestions with evidence, expected impact and success metrics
- A chat view grounded in the analysed dataset

![Pain points view listing clusters with volume, severity and trend](/images/projects/voc-pain-points.png "Clusters are ranked by figures calculated in code")

## AI architecture

1. The browser parses files into numbered records and sends them in batches of 20, three at a time.
2. The model returns structured tags for each record: pain point, category, sentiment, severity, churn risk and a quote.
3. The server checks that each quote is verbatim.
4. A second step groups pain points, and code makes sure every item lands in exactly one cluster.
5. Code calculates the metrics. The model then writes recommendations from those figures and the linked evidence.

Gemini is tried first. If it is overloaded, rate-limited or slow, the same request falls back to Groq.

## Evaluation and results

There is no formal accuracy evaluation of the tagging yet. The checks that exist are structural: quote verification, single-cluster assignment and code-computed figures.

A run on the demo data produced 12 clusters from 132 records. Cluster names and counts can differ slightly between runs, because the grouping step uses a language model.

## Limitations and next steps

- Results stay in the browser. There is no shared workspace or database.
- Analysis is limited to 500 records and 5 MB per file.
- On free AI limits, the roadmap step can fail for the full demo dataset. Retrying later usually means waiting for the limit to reset.
- Clustering can vary between runs.
- Next, I would hand-label a sample of records and measure how often the tags agree with a person.
