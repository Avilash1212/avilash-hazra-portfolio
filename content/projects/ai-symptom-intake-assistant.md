---
title: AI Symptom Intake Assistant
summary: Helps patients describe symptoms before a consultation and gives doctors a structured summary, with emergency checks that run before any AI.
category: AI product
status: Working prototype
order: 4
featured: true
cover: /images/projects/symptom-doctor.png
coverAlt: Doctor dashboard listing submitted patient intakes with new, reviewed and urgent statuses
tags: [React, Express, PostgreSQL, Gemini, Voice input]
demo: https://ai-symptom-intake-assistant.vercel.app
demoNote: The patient flow is open. Please enter made-up symptoms only.
github: https://github.com/Avilash1212/ai-symptom-intake-assistant
takeaway: In a sensitive domain, decide first what the AI is not allowed to do.
---

> This is an experimental prototype. It is not a validated medical device, and it does not diagnose or recommend treatment. All records shown are synthetic.

## Problem

Doctors spend consultation time collecting basic information. Patients forget details or struggle to explain them, and what they say is not always easy to review.

## Target users

- **Patients** waiting for a consultation
- **Doctors** who want a clear picture before the patient walks in

## Product objective

Improve consultation preparation without replacing any clinical judgement.

## Solution

The patient describes symptoms by typing or speaking, answers four standard questions and a few AI-generated follow-ups, then reviews and confirms a summary. The doctor sees the summary next to the original answers.

## Key product decisions

| Decision | Why |
| --- | --- |
| Screen for emergencies with fixed rules, before any AI call | Chest pain or stroke signs must be caught even if the model is slow or wrong. |
| Stop the intake when something is urgent | The patient is told to alert staff or call emergency services, and no more questions are asked. |
| Fill in facts with code | Duration, severity and body area come straight from the patient's answers. The model writes only the neutral overview. |
| Separate "not applicable" from "don't know" | These mean different things to a doctor. |
| Require the patient to confirm | Editing an answer marks the summary as out of date until it is regenerated. |

![Urgent escalation screen showing that the routine intake was stopped](/images/projects/symptom-summary.png "An urgent case: the intake stops and the doctor sees the original words")

## Main features

- Text and voice input
- Up to two rounds of follow-up questions, with an option to finish early
- Patient review and editing before submission
- A doctor dashboard with new, reviewed and urgent statuses
- A metrics page for drop-off, completion and consultation time

## AI architecture

Gemini generates follow-up questions and extracts symptom phrases as structured data. The prompt forbids diagnosis, causes, treatment and reassurance. Patient text is passed as data, with instructions inside it ignored. If the model fails or times out, a rule-based engine takes over so the intake never gets stuck.

## Evaluation and results

I ran 10 test scenarios and 8 met the expected behaviour. I haven't published a detailed log, so treat this as a small functional check. It says nothing about clinical accuracy.

## Limitations and next steps

- It needs clinical, privacy and security review before any real patient use.
- English only.
- Voice input depends on the browser's speech service.
- Next, I would publish a scenario log and add clinician review of the summaries.
