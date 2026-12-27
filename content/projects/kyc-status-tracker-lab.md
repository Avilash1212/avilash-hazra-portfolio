---
title: KYC Status Tracker Lab
summary: From 156 hand-labelled app reviews to a simulated three-arm experiment, a ship decision and a PRD for investors stuck at "under verification".
category: Fintech decision lab
status: Simulation complete
date: "2026-12-20"
order: 10
featured: false
cover: /images/projects/kyc.png
coverAlt: Chart of support contacts per 100 waiting users across the current message, honest message and tracker
tags: [Python, Streamlit, Experiment design, Statistics]
demo: https://kyc-status-tracker-lab-vyw7lyndps2um5mrmppwxp.streamlit.app/
demoNote: Hosted on a free plan, so it can take up to a minute to wake.
github: https://github.com/Avilash1212/kyc-status-tracker-lab
takeaway: The extra test arm answered the real question. Is it the tracker that helps, or just being honest?
---

> The reviews are real and public. The experiment is fully simulated, and its assumptions are invented and documented. It doesn't describe any real company's process.

## Problem

New investors finish their identity checks on a broking app, then wait for days at "under verification" with no idea when it will end. They call support or give up.

I read 156 low-rated onboarding reviews of four Indian broking apps. About a third were about the wait after submitting, which made it the largest group.

![Breakdown of review complaints by onboarding step](/images/projects/kyc-evidence.png "Reviews were labelled by hand, because keyword rules got about a quarter of them wrong")

## Target users

First-time investors waiting for an account to be activated. The persona is Priya, 24, in a Tier-2 city.

## Product objective

A screen can't make approval faster. It can reduce the cost of waiting, so the primary metric is support contacts per 100 waiting users.

## Solution

A status tracker with clear stages and one personalised expected date, set so that about 90% of people are approved by then.

## Key product decisions

| Decision | What it cost |
| --- | --- |
| Test an honest message as well as the tracker | About 50% more users, but it separates honesty from the tracker itself. |
| One date instead of a range | Clearer, but it looks later than the typical wait. |
| Set the decision rules before seeing results | An 18% drop to ship, and an extra 15% over the honest message to justify building the tracker. |
| Label reviews by hand | Slower, but more accurate than keyword rules. |

## Main features

- An evidence view of complaints by step
- The three-arm experiment with confidence intervals
- A view of the trade-off between an early date and an accurate one
- A test-size planner

## Evaluation and results

| Simulated comparison | Contacts per 100 | Change | 95% interval |
| --- | --- | --- | --- |
| Honest message vs current | 20.9 to 16.6 | -20.9% | -27.3% to -13.5% |
| Tracker vs current | 20.9 to 11.3 | -46.0% | -50.6% to -40.6% |
| Tracker vs honest message | 16.6 to 11.3 | -31.7% | -37.9% to -24.2% |

**Decision:** ship the honest message now, because it is a copy change, and build the tracker. The tracker cleared both rules in all 30 repeated runs. The honest message averaged about -18%, right on the bar.

## Limitations and next steps

- The size of the effect comes from assumed behaviour. The direction is the finding, not the exact percentage.
- Reviews over-represent people who waited. Those who left early rarely write one.
- A missed date is worse than no date, so accuracy needs monitoring.
- Next: specific rejection reasons with a fix-it button, then a view of stuck applications for operations.
