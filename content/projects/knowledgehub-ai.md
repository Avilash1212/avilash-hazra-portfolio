---
title: KnowledgeHub AI
summary: An internal knowledge assistant for support teams that answers only from cited evidence, and says so when sources conflict or are missing.
category: AI product
status: Working prototype
order: 3
featured: true
cover: /images/projects/knowledgehub.png
coverAlt: KnowledgeHub AI answering a policy question with inline citations and a conflict warning
tags: [Next.js, RAG, Hybrid search, Groq, Gemini embeddings]
demo: https://knowledgehub-ai-nu.vercel.app/
github: null
takeaway: Trust comes from checks in code. An answer without a valid citation is thrown away.
evaluation: knowledgehub-rag
---

> All documents belong to Flowbase, a fictional company. The connectors to Drive, Notion, Slack and Jira are demos with synthetic data.

## Problem

Support agents look for answers across documents, chats and tickets. Policies change, old versions stay around, and two sources can disagree. A confident answer from an outdated document is worse than no answer.

## Target users

Customer support teams who answer policy and product questions, and the leads who need to know which topics are poorly documented.

## Product objective

Help an agent reach a supported answer quickly, and make it obvious when the evidence is missing, outdated or contradictory.

## Solution

Agents ask a question in plain language. The app retrieves evidence, answers only from it and attaches citations that open the exact passage. If sources conflict, it shows both sides instead of choosing one.

## Key product decisions

| Decision | Why |
| --- | --- |
| Validate citations in code | The prompt asks for citations, and the server checks them. An answer with no valid citation is discarded and counted as unsupported. |
| Show conflicts and don't settle them by date | The newest document isn't always the correct one. Versions and dates are shown so a person can judge. |
| Treat retrieved text as untrusted | Instruction-like sentences are flagged and removed, and credential-looking strings are redacted before they reach the model. |
| Apply access rules during retrieval | Restricted documents are filtered in the search itself and return "not found", so their existence isn't revealed. |
| Measure successful resolutions | The North Star counts questions answered with a valid citation and not rated unhelpful. Abstentions don't count as success. |

## Main features

- Question answering with inline citations and source previews
- Warnings for conflicting, stale or suspicious sources
- Uploads for PDF, DOCX and TXT with indexing status
- An evaluation page that runs a 40-case test set
- Usage analytics with a North Star metric and guardrails

## AI architecture

1. Refuse requests for prompts or credentials.
2. Check whether the question is ambiguous and, if so, offer options.
3. Retrieve with vector and keyword search combined, filtered by the user's access.
4. Check that the evidence covers the question.
5. Detect stale content, injected instructions and conflicting numbers.
6. Generate a structured answer from the evidence.
7. Validate citations, block secrets and downgrade unsupported answers.

Each external service has a fallback, and the interface states which one is active.

## Evaluation and results

The stored run on the live evaluation page passed 39 of 40 synthetic cases. The one failure was an answerable question about recurring calendar events. The test set is small, and some rules were tuned on the same cases, so the score is optimistic.

![KnowledgeHub evaluation page with scores by category](/images/projects/knowledgehub-eval.png "The evaluation runs inside the product, and failed cases can be inspected")

## Limitations and next steps

- The connectors are demos. Real ones need sign-in, incremental sync and permission mapping.
- Scanned PDFs are not supported.
- Demo identities stand in for single sign-on.
- Next, I would build a test set from real, anonymised questions before trusting any absolute score.
