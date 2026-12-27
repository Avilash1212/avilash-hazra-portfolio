---
title: EvalForge AI
summary: A tool for testing deployed AI apps against their intended behaviour, combining fixed checks with a model judge that must show evidence.
category: AI tooling
status: In development
order: 8
featured: false
cover: /images/projects/evalforge.png
coverAlt: EvalForge AI overview explaining how to register an app, approve tests and run an evaluation
tags: [Next.js, TypeScript, Playwright, Groq, Zod]
demo: https://evalforge-ai-fawn.vercel.app
demoNote: You can browse the dashboard. Running tests needs a local worker.
github: null
takeaway: A model grading another model needs rules of its own.
---

## Problem

It is easy to ship an AI prototype and hard to know whether it still behaves as intended. Manual testing is not repeatable, and asking a model to grade answers brings its own errors.

## Target users

Individual builders who ship several AI apps and want a consistent way to check them.

## Product objective

Turn "it seemed fine when I tried it" into a repeatable test run with a report.

## Solution

The user registers an app and describes how it should behave. EvalForge drafts test cases, the user approves them, and the tests run against the live app in a real browser or through its API. Fixed checks and a model judge produce the result.

## Key product decisions

| Decision | Why |
| --- | --- |
| Nothing runs until a person approves the tests | Generated tests can miss the point. |
| A pass must quote real evidence | If the quote isn't in the output, the result becomes inconclusive. |
| Four outcomes, not two | Error and inconclusive are kept apart from fail, so a network problem isn't counted as a bad answer. |
| Generated tests can't run scripts | Browser steps are limited to a short list, such as click and fill. |

## Main features

- Test generation by category, with review and editing
- Browser-based and API-based execution
- Rule checks for errors, format, keywords and response time
- Run history, comparison and export to PDF, CSV or JSON

## AI architecture

A Next.js app handles analysis, test generation and judging through Groq. A separate worker on the user's own computer drives a browser with Playwright. Code reviews the judge's verdict: low scores override a pass, and unsupported passes are downgraded.

## Evaluation and results

EvalForge is unfinished as an evaluation programme. The unit tests cover its fixed logic, but I haven't yet completed a full graded run worth reporting. No results are shown for that reason.

## Limitations and next steps

- Data stays in one browser.
- Sites with logins or complex flows need manual setup.
- Judge scores are opinions and still need human review.
- Next, I would complete graded runs on my own apps and compare the judge with my own ratings.
