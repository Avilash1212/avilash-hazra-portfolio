---
title: AI Model Routing Simulator
summary: Shows how much an AI product could save by sending simple requests to a cheaper model, and what that costs in quality.
category: AI tooling
status: Working simulator
order: 7
featured: false
cover: /images/projects/routing-experiment.png
coverAlt: Routing simulator comparing an all-premium baseline with intelligent routing for cost, latency and quality
tags: [React, TypeScript, Vite, Recharts]
demo: https://ai-model-routing-simulater.vercel.app/
github: null
takeaway: A cost saving only counts if quality stays above the bar you set beforehand.
---

> This is a simulation. No model is called, and the prices, latency and quality scores are illustrative assumptions that you can change.

## Problem

Many AI products send every request to their most capable model. Short summaries and simple classification could go to a cheaper one, but teams struggle to see the trade-off between cost and quality before they commit.

## Target users

Product managers and founders who own the unit economics of an AI feature.

## Product objective

Make the routing decision concrete: how much traffic can move, how much it saves, and when quality drops too far.

## Solution

The user sets two models, a workload and a minimum quality. The simulator routes each request by rule, compares the result with a baseline that uses the premium model for everything, and warns when quality falls below the threshold.

## Key product decisions

| Decision | Why |
| --- | --- |
| Rules instead of an AI router | Every choice can be explained, and the same input always gives the same result. |
| Unknown tasks go to the stronger model | When unsure, protect quality. |
| Warn when savings break the quality bar | A cheaper system that disappoints users is not an improvement. |
| Label exports as simulated | Nobody should mistake these figures for real measurements. |

## Main features

- A single-request simulator that shows which rule fired
- Experiments with a chosen mix of complexity and quality needs
- A cost calculator with projections at larger volumes
- A cost-versus-quality comparison with a threshold warning

![Cost comparison view with a quality threshold and savings](/images/projects/routing-compare.png "With these assumptions, a 50/50 split saves 45% and lands exactly on the quality bar")

## Evaluation and results

In the default 1,000-request experiment, routing cuts the simulated cost from $7.06 to $3.60, a saving of 49.1%. The weighted quality score falls from 94.0 to 87.4, which is **below** the default minimum of 88. The tool flags this as a trade-off, not a win.

These results describe the assumptions, not real models.

## Limitations and next steps

- Quality is a fixed score per model. In reality it varies by task.
- Only two models are compared.
- Next, I would replace the assumed quality scores with measured ones from a small evaluation per task type.
