---
title: Status Music Assistant
summary: A concept that helps people find a song for a WhatsApp Status by describing the moment, with rankings they can inspect.
category: Rule-based product
status: Concept prototype
order: 9
featured: false
cover: /images/projects/music.png
coverAlt: Status Music Assistant prototype showing ranked song recommendations
tags: [JavaScript, HTML and CSS, Explainable ranking]
demo: https://avilash1212.github.io/whatsapp-status-music-assistant/
github: https://github.com/Avilash1212/whatsapp-status-music-assistant
takeaway: Testing showed where intent was lost, which mattered more than the average score.
evaluation: status-music-recommendations
teardown: whatsapp-status-music-prd
---

> An independent concept. It is not affiliated with WhatsApp or Meta, posts nothing, plays no audio, and uses 60 fictional songs with illustrative popularity.

## Problem

Choosing a song for a Status can take longer than taking the photo. There is no quick way to say "this is about X" and get a sensible shortlist.

## Target users

People who post Status updates often and sometimes get stuck on the music. People who already know their song should never be slowed down.

## Product objective

Help someone pick a fitting track with less effort, while keeping manual search and "no music" one tap away.

## Solution

Pick an occasion or describe the moment, get 10 ranked songs, choose a 15 or 30-second segment and preview the Status.

## Key product decisions

| Decision | Why |
| --- | --- |
| Recommendations are optional at every step | The assistant should help, not get in the way. |
| Six one-tap occasions before free text | Common cases need no typing. |
| Explainable scoring | Each song has a "why?" with its breakdown: occasion 45%, mood 20%, popularity 20%, language 15%. |
| Never guess a language | If none is chosen, that weight is dropped. |
| Say what is simulated | Previews, trends and publishing are labelled in the interface. |

## Main features

- Occasion picker and free-text description
- Ten ranked recommendations with score breakdowns
- A segment picker and Status preview
- Designed failure states, with a switch to simulate them

![Occasion picker in the prototype](/images/projects/music-occasion.png "Common occasions need no typing")

## How it works

This prototype does not use a language model. A keyword-based interpreter turns text into an occasion, moods and an energy level, and a fixed formula ranks the songs. The PRD describes a later version with a language model and this logic as the fallback.

## Evaluation and results

I tested 17 scenarios, improved the logic and retested the four weakest custom prompts. Their average rose from 3.13 to 4.13 out of 5. The other 13 were not retested, and the scores are my own qualitative judgements.

The public prototype is the version from before the improvements.

## Limitations and next steps

- One occasion per prompt loses detail in mixed situations.
- The catalogue and popularity values are fictional.
- Next, I would publish the improved version and run small usability sessions.
