---
title: "Status Music Assistant: where intent gets lost"
product: Status Music Assistant
status: Completed
type: Evaluation of my own prototype
date: "2026-11-16"
order: 4
featured: true
summary: 17 scenarios on a recommendation prototype, root causes traced in the code, and four scenarios retested after changes.
objective: Find out whether recommendations match what the user meant, especially when they describe it in their own words.
method: Qualitative review of each top-10 list on five dimensions, then a targeted retest
finding: Predefined occasions worked reasonably well. Free text lost meaning, because the system kept only one occasion per prompt.
metrics:
  - { label: Scenarios tested, value: "17" }
  - { label: Scenarios retested, value: "4" }
  - { label: Average on the four retested, value: 3.13 to 4.13 }
chart:
  title: Score before and after, retested scenarios
  max: 5
  n: Four scenarios, scored out of 5 by one evaluator
  bars:
    - { label: Peaceful beach sunset, before: 3.5, value: 4 }
    - { label: First salary with family, before: 3.5, value: 4 }
    - { label: Missing someone far away, before: 2, value: 4 }
    - { label: Road trip with college friends, before: 3.5, value: 4.5 }
links:
  - { label: Evaluation notes on GitHub, href: "https://github.com/Avilash1212/whatsapp-status-music-assistant/tree/main/evaluation" }
project: whatsapp-status-music-assistant
---

> Tests 1 to 13 were not retested. Scores are my own qualitative judgements, not user satisfaction. The public prototype is the version from before the changes.

## Objective

The prototype turns an occasion or a short description into 10 songs. I wanted to know whether the list fits what the person meant, and where it goes wrong.

## Methodology

I reviewed every top-10 list the same way, using song titles, artist details and the classification shown by the app. I then inspected the code to find causes, changed the interpretation and ranking logic, and retested the four weakest custom prompts with the same wording and language settings.

## Test scenarios

| Group | Scenarios |
| --- | --- |
| Birthday, Party | Any language, English |
| Friends, Love, Special moments | Any language, Hindi |
| Travel | Any language, plus several language comparisons |
| Custom text | School friends, beach sunset, first salary, missing someone, road trip |

## Evaluation criteria

- **Intent:** does the list match the occasion or prompt?
- **Mood:** does it feel right?
- **Language:** does the chosen language influence the list?
- **Diversity:** is there enough variety?
- **Overall quality:** is the full list useful?

## Findings

- Choosing a language did not consistently change the recommendations.
- Some songs appeared across many occasions.
- Broad categories sometimes mixed contexts.
- Custom prompts lost important detail.

## Failure cases

| Prompt | What went wrong | Cause |
| --- | --- | --- |
| Peaceful beach sunset | Upbeat and monsoon songs mixed in | Songs had no tags for setting |
| First salary with family | Read as sentimental, so the celebration was lost | "Salary" was not a known keyword, and only one occasion was kept |
| Missing someone far away | Classified as Friends | Nostalgic moods defaulted to Friends, with no idea of longing |
| Road trip with college friends | Mostly friendship songs | Travel and Friends tied, and the tie was broken alphabetically |

## Results after the changes

| Prompt | Before | After |
| --- | --- | --- |
| Peaceful beach sunset | 3.5 | 4 |
| First salary with family | 3.5 | 4 |
| Missing someone far away | 2 | 4 |
| Road trip with college friends | 3.5 | 4.5 |
| **Average** | **3.13** | **4.13** |

## Recommendations

1. Let one prompt carry more than one occasion.
2. Give language a stronger effect without letting it override relevance.
3. Retest all 17 scenarios, to check that the changes didn't harm the first 13.
4. Test with real users, since one reviewer's scores are only a starting point.

## Limitations

- The catalogue and popularity values are fictional.
- One evaluator scored everything.
- Improving four chosen scenarios doesn't prove that quality rose overall.
