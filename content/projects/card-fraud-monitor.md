---
title: Card Fraud Monitor
summary: Decides when a suspicious card payment should trigger an alert, a verification code or a block, based on what each mistake costs.
category: Fintech decision lab
status: Simulation complete
date: "2026-12-20"
order: 12
featured: false
cover: /images/projects/fraud.png
coverAlt: Comparison of alert, verify and block actions by net savings for each fraud rule
tags: [Python, Streamlit, Rules engine, Cost modelling]
demo: null
demoNote: There is no hosted demo. The repository includes the data extract needed to run it locally.
github: https://github.com/Avilash1212/card-fraud-monitor
takeaway: I gave up about $10k in simulated savings to avoid blocking genuine customers.
---

> Built on a public dataset of simulated card transactions. All costs are assumptions, and an alert is a prompt for review, not proof of fraud.

## Problem

How do you catch card fraud without blocking real customers?

## Target users

A fraud analyst who reviews alerts, a cardholder who hates false alarms, and a risk head who owns the loss figure.

## Product objective

Choose the right response for each rule by putting a cost on every kind of mistake.

## Solution

The app replays 555,719 transactions in time order, tests four rules and compares three responses: alert an analyst, ask for a one-time code, or block the payment.

## Key product decisions

| Decision | Why, and what it cost |
| --- | --- |
| Ask for a code instead of blocking | Blocking under the night rule saved about $10k more, but would have stopped about 1,230 genuine customers. |
| Turn off the "impossible travel" rule | Only 1.3% of its alerts were fraud. The data has the merchant's location, not the cardholder's. |
| Keep the velocity rule that never fired | It caught 43% of bursts injected as a test, with one false alarm. |
| Start in shadow mode | Two weeks of alerts only, to measure before customers feel anything. |

## Main features

- Precision and recall for each rule
- Net savings for alert, verify and block
- Adjustable cost assumptions
- Threshold comparison with a customer-friction guardrail

![Rule performance view with precision and recall](/images/projects/fraud-rules.png "Rules were tuned on June to September and reported on October to December")

## Evaluation and results

Results on three held-out months of simulated data:

| Measure | Result |
| --- | --- |
| Net saved | $404k of $490k fraud |
| Fraud value stopped | 84% |
| Genuine payments asked for a code | 2.3% |
| Precision of the best rule | 30%, down from 37% on the tuning months |

## Limitations and next steps

- The data is simulated, so the night-time pattern may come from the simulator.
- The night rule could repeatedly affect night-shift workers.
- It doesn't cover UPI or social engineering, which make up most Indian payment fraud.
- Next: combine the rules into one score, then add device and location signals.
