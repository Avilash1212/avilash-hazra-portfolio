---
title: AI Property Manager
summary: Rental management for small landlords in India, where AI can draft and propose but money decisions always need a person.
category: AI product
status: MVP
order: 5
featured: false
cover: /images/projects/property.png
coverAlt: AI Property Manager landing page introducing the landlord and tenant portals
tags: [Next.js, Supabase, Gemini function calling, Row-level security]
demo: https://ai-property-manager-peach.vercel.app
demoNote: The landing page is public. The landlord and tenant portals need an account.
github: https://github.com/Avilash1212/ai-property-manager
takeaway: Give an AI agent a way to ask for approval, not the power to act.
---

## Problem

Independent landlords with a handful of flats track rent, repairs and tenant messages by hand. Tenants repeat the same questions, repair requests get lost, and nobody has a clear record.

## Target users

- **Landlords** in India with 2 to 20 rental units
- **Their tenants**, who need quick answers and a simple way to report problems

## Product objective

Reduce routine coordination while keeping the landlord in control of anything that involves money.

## Solution

Landlords manage properties, tenants, rent and maintenance. Tenants get their own portal with an assistant that answers from verified records and can raise a repair ticket. Any spending goes to an approval centre.

## Key product decisions

| Decision | Why |
| --- | --- |
| AI proposes, the landlord approves | Repair spend, rent changes and refunds go to an approval centre. The AI never executes them. |
| Approval is tied to the exact proposal | If an estimate changes, the old request is replaced. A landlord can't approve one figure and trigger another. |
| Emergencies skip the queue | Gas, fire, sparking or flooding are detected by fixed rules and alert the landlord at once. |
| Access is enforced in the database | The assistant can read only what the signed-in person can read, whatever the prompt says. |
| No online payments in the first version | Rent is recorded, not collected. This keeps the scope and risk small. |

## Main features

- Properties, units, tenancies and tenant invitations
- Rent schedules, manual payment records and reminders
- Maintenance tickets with priority, estimates and timelines
- Separate landlord and tenant assistants
- A daily summary built from live figures
- House rules and documents that tenants can search

## AI architecture

Each message is checked for access and rate limits, classified by intent and given the matching guidance. The model may then call a fixed set of tools. Tool inputs are validated, and each query runs with the signed-in user's own permissions. The model never supplies the account ID.

## Evaluation and results

65 scenario checks passed against a local Postgres engine. They covered separation between accounts, repeat payments, approval integrity, emergency handling and reminder scheduling.

These checks test the database rules, not the quality of the assistant's answers. A complete live run against the hosted database and model had not been done when the project was documented.

## Limitations and next steps

- Document search is keyword-based, so it is less forgiving of paraphrases.
- Reminders appear only inside the app.
- There is no password reset yet.
- Next, I would run the full live flow and evaluate assistant answers on a fixed set of tenant questions.
