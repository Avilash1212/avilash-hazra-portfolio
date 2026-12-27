---
title: AI Interview Coach
summary: Mock interviews built from a candidate's résumé and target job, with feedback that is not allowed to invent achievements.
category: AI product
status: Working prototype
order: 6
featured: false
cover: /images/projects/coach.png
coverAlt: AI Interview Coach landing page
tags: [React, TypeScript, Groq, Vercel Functions]
demo: null
demoNote: The deployment is private, so there is no public demo at the moment.
github: null
takeaway: Good feedback should improve an answer without making up a better career.
---

## Problem

Candidates can find endless sample questions but rarely get useful feedback on their own answers. They don't know which questions matter for the role, and they can't easily judge how good an answer was.

## Target users

Students, fresh graduates and career switchers preparing for a specific role, including product, analytics, consulting and engineering interviews.

## Product objective

Move candidates from passive preparation to structured practice they can repeat and compare.

The proposed North Star is completed mock interviews per active user per week.

## Solution

The candidate adds a résumé and a job description, picks an interview type and answers questions with relevant follow-ups. The report scores each answer, explains the score and shows a stronger version.

## Key product decisions

| Decision | Why |
| --- | --- |
| Replace invented numbers with a placeholder | If an example answer contains a figure the candidate never gave, the server swaps it for "[your number]". |
| Calculate the overall score in code | It always agrees with the scores of the individual questions. |
| Reject reports that skip required criteria | Behavioural and product interviews need different standards, and the server enforces them. |
| Explain why each question was asked | The candidate learns what interviewers look for. |
| Keep product analytics out of the candidate's view | The dashboard is about their practice, not the maker's metrics. |

## Main features

- Questions planned from the résumé and job description
- Live follow-up questions
- Role-specific scoring and feedback
- Progress over time and interview history
- Example answers based only on supplied facts

## AI architecture

A larger model handles planning and evaluation, and a smaller one handles live follow-ups to keep the conversation quick. Outputs are requested as structured data and validated on the server, with automatic fallback between models.

## Evaluation and results

I checked the scoring against four categories of answer quality. The detailed log is not published, so I'm not quoting scores here.

## Limitations and next steps

- Practice is text only.
- Scores are guidance for practice. They don't predict an interview result.
- Next, I would publish the scoring evaluation and open a public demo.
