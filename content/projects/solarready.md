---
title: SolarReady
summary: Shows solar project managers which missing material will delay a project, and by how many days, before installers arrive on site.
category: Rule-based product
status: Working product
order: 2
featured: true
cover: /images/projects/solarready.png
coverAlt: SolarReady dashboard with active projects, projects at risk, open shortages and projected delay days
tags: [Next.js, TypeScript, Tailwind CSS, Recharts]
demo: https://solarready-project-management.vercel.app
github: https://github.com/Avilash1212/solarready-project-management
takeaway: A transparent formula was the right tool here. Not every useful product needs a model.
---

> All project names, suppliers and figures in the public demo are fictional.

## Problem

Solar installation projects slip when a crew arrives and a component is missing. The shortage is often known to someone, but its effect on the finish date is not visible until the delay has already happened.

I saw this kind of coordination problem first-hand while working in operations and customer support at a solar company.

## Target users

- **Project managers** who own the completion date
- **Site engineers** who notice missing material first
- **Purchasing staff** who hear about supplier delays

## Product objective

Turn "we are missing some modules" into "this project will finish six days late unless the delivery moves", early enough to act.

## Solution

Anyone on the project reports a shortage. SolarReady calculates the missing quantity and the likely delay, updates the project's risk status, and recalculates whenever a supplier changes an arrival date.

## Key product decisions

| Decision | Why |
| --- | --- |
| A visible formula instead of a machine learning model | A project manager can check the logic and explain it to a client. |
| Count the critical path, not the sum of delays | Two late parts often overlap. Adding them up would overstate the delay. |
| Show the delay while the form is being filled in | The person reporting sees the consequence straight away. |
| Keep a history of every arrival-date change | It records who changed a date, when and why. |
| Compare past projects without claiming cause | Differences between projects have many explanations. |

The core calculation:

```
Estimated delay = max(0, delivery days + remaining installation days - schedule buffer)
```

## Main features

- Portfolio view with on-track, at-risk, delayed and completed projects
- Shortage reporting with validation and a live delay preview
- Arrival-date updates that recalculate risk across the app
- Partial and full material receipts
- Historical comparison of similar-sized projects
- In-app notifications linked to the affected project

![Material shortages view with missing quantities and estimated delays](/images/projects/solarready-shortages.png "Each shortage carries its own delay estimate")

## Evaluation and results

SolarReady has not been through a controlled study.

My résumé records that it was built at Guna Solar and later used by project managers on live projects. One comparable 1 MW project finished in 4 to 4.5 months, against a historical benchmark of about 6 months. That is a single observation. Weather, crew and scope also affect completion time, so I don't claim the tool caused the difference.

## Limitations and next steps

- The estimate covers material delays only. Crane schedules, weather and labour are outside the formula.
- Data is stored in the browser, so the public version has no shared accounts.
- Notifications are simulated inside the app.
- Next, I would track predicted against actual delay for each shortage. That would show whether the buffer assumption holds.
