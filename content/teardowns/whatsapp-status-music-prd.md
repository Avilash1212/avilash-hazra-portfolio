---
title: 'WhatsApp Status music: find a song by describing the moment'
product: WhatsApp
category: Messaging
date: '2026-11-16'
order: 9
featured: false
cover: /images/projects/music-occasion.png
coverAlt: Prototype screen for choosing what a Status is about
summary: 'From a small daily friction to a PRD, a working prototype, an evaluation and one iteration.'
problem: Picking a song for a Status often takes longer than taking the photo.
insight: Keeping only one occasion per prompt loses meaning. A road trip with friends became just “friends” until the interpretation was reworked.
evidence: '17 test scenarios, 4 retested after changes'
---

> **Picking a song for a Status often takes longer than taking the photo itself.** This case study turns that small, everyday friction into a buildable MVP: tell the app what the Status is about (or skip it), get 10 ranked songs that fit, pick the best 15–30 seconds, and post. I wrote the PRD and built a working, clickable prototype from it.

> Independent concept prototype. Not affiliated with or endorsed by WhatsApp or Meta. The prototype does not connect to WhatsApp, does not post anything, plays no real audio, and uses a fictional song catalogue with illustrative popularity values.

## Project Overview

| Field | Details |
| --- | --- |
| Project type | Independent AI product project |
| Product | Occasion-based music recommendation assistant |
| Status | Prototype built and evaluated |
| Evaluation coverage | 17 test scenarios |
| Iteration | 4 targeted scenarios retested |
| Prototype | [Live prototype](https://avilash1212.github.io/whatsapp-status-music-assistant/) |
| GitHub | [Source code](https://github.com/Avilash1212/whatsapp-status-music-assistant) |

## Try the Prototype

[Open the live prototype](https://avilash1212.github.io/whatsapp-status-music-assistant/) · [View source on GitHub](https://github.com/Avilash1212/whatsapp-status-music-assistant)

Full flow: Updates screen → choose a photo/video → Add music → pick an occasion or describe it → 10 recommendations → choose a segment → Status preview → simulated publish.

## The Problem

When someone wants to add music to a Status, they usually have to search for a song themselves. Frequent posters often spend time scrolling or guessing which track fits the moment — a birthday, a trip, a night out with friends. There's no lightweight way to say *"this Status is about X"* and get a sensible shortlist back.

## Who This Is For

- **Mainly:** Frequent Status posters who sometimes spend time deciding which song fits a photo or video.
- **Also:** People who want a quick starting shortlist, but still want the choice to search manually or post with no music at all.

**Core job to be done:** *"When I'm preparing a Status and want to add music, I want to choose what the Status is about or describe it briefly, so I can quickly find tracks that fit the moment."*

## User Flow

1. Open the Updates screen and tap to create a Status.
2. Choose a photo/video from the device, or use a sample placeholder.
3. Tap **Add music** to open the assistant.
4. Pick one occasion, choose **Other** and type a short description, or skip and search manually.
5. See 10 ranked recommendations.
6. Preview (simulated), select a track and choose a 15s or 30s segment.
7. Review the Status preview.
8. Tap **Publish Status** and see a prototype-only confirmation.

## How the Recommendation System Works

- **Input:** 6 predefined occasion categories (Birthday wishes, Party & celebrations, Friends & get-together, Travel & vacation, Love & romance, Special moments) plus a custom-text option ("Other").
- **Catalogue:** 60 illustrative songs across 6 languages (Hindi, English, Tamil, Bengali, Punjabi, Telugu), each tagged with occasions, moods, energy level and illustrative popularity/trend scores.
- **Ranking:** a deterministic weighted score for every song:

| Signal | Weight |
| --- | --- |
| Occasion relevance | 45% |
| Mood / energy | 20% |
| Language preference | 15% |
| Popularity / trending (illustrative) | 20% |

- **Output:** the top 10 songs, with ties broken by track ID so the same input always gives the same list. If no language is chosen, the language weight is dropped and the other weights are re-normalised.

> **Intent interpretation is rule-based, not a live LLM.** Custom text is matched against keyword lists to pick one occasion, a set of moods and an energy level. If no occasion keyword is found, the first detected mood is mapped to the closest occasion. An LLM call is planned for a later version, with the rule-based approach kept as the fallback.

## What I Built — Key Design Decisions

### 1. Recommendations are optional, never forced

Every step has a way out: **Search music manually**, **No music**, **Change occasion**. The assistant should speed up the user who wants help without slowing down the user who already knows the song.

### 2. Occasion first, free text second

Six one-tap occasions (Birthday wishes, Party & celebrations, Friends & get-together, Travel & vacation, Love & romance, Special moments) cover the common cases with zero typing. **Other** opens a 160-character text box for everything else.

### 3. Understanding the custom text

The text is turned into a small structured intent: theme, mood, energy and an optional language hint. Example: *"A fun day out with college friends"* → theme **friendship**, mood **upbeat**. The prototype uses a keyword-based fallback so it works without any AI key, and shows the user how their text was interpreted.

### 4. Explainable, deterministic ranking

Score = **45%** occasion match + **20%** mood/energy match + **15%** language fit (only if known) + **20%** illustrative popularity/trend. If the user didn't pick a language, that part is dropped and the other weights are re-normalised — the app never guesses a language. Ties break on track ID so the same input always gives the same list. A **why?** link on each song shows its score breakdown.

### 5. Honest about what's simulated

Previews are labelled "Simulated preview — no audio", trend tags say "Trending (illustrative)", and the publish screen says clearly that nothing was posted.

### 6. Privacy by design

The selected photo/video stays in the browser and is never analysed or sent to an AI service. Only the user's typed description is used for interpretation.

## Edge Cases I Designed For

- **Empty description:** the text box rejects whitespace-only input with an inline message.
- **Vague description** (e.g. "hmm something"): the app asks for a bit more context and offers three likely occasions instead of guessing.
- **AI unavailable or times out:** a friendly error with Retry, an offline quick match, pick-an-occasion, or manual search. The prototype has a switch to simulate this failure.
- **Unknown language:** the language component is left out of the score instead of being made up.
- **Refresh:** shows a different but still repeatable mix, so results are stable for the same input.

## Evaluation Methodology

I tested the prototype across 17 scenarios using the same approach each time, judging each top-10 list from the song titles, artist information and the classifications the app displayed.

| Evaluation dimension | What I assessed |
| --- | --- |
| Intent relevance | Does the recommendation match the occasion or prompt? |
| Mood relevance | Does it fit the intended mood? |
| Language preference | Does the selected language influence results? |
| Diversity | Are the recommendations sufficiently varied? |
| Overall quality | How relevant is the complete recommendation list? |

## Test Scenarios

| Category | Test scenarios |
| --- | --- |
| Birthday wishes | Any, English |
| Party & celebrations | Any, English |
| Friends & get-together | Any, Hindi |
| Travel & vacation | Any and multiple language comparisons |
| Love & romance | Any, Hindi |
| Special moments | Any, Hindi |
| Custom prompt (Test 13) | Nostalgic evening with school friends |
| Custom prompt (Test 14) | Peaceful sunset by the beach |
| Custom prompt (Test 15) | First salary celebration with family |
| Custom prompt (Test 16) | Missing someone who lives far away |
| Custom prompt (Test 17) | Fun road trip with college friends |

### Initial top-10 output — predefined categories

*Regenerated from the initial (pre-iteration) version. Ranking is deterministic, so the same input returns the same list.*

**Birthday wishes — Any:** Candles & Confetti · Saalgirah Ki Raat · Pirandha Naal Paattu · Janamdin Di Boliyan · Puttina Roju Beat · Another Year Brighter · Make A Wish Tonight · Jashn-e-Dosti · Shubho Jonmodin · Maa Ki Muskaan

**Birthday wishes — English:** Candles & Confetti · Saalgirah Ki Raat (Hindi) · Another Year Brighter · Make A Wish Tonight · Pirandha Naal Paattu (Tamil) · Janamdin Di Boliyan (Punjabi) · Puttina Roju Beat (Telugu) · Jashn-e-Dosti (Hindi) · Shubho Jonmodin (Bengali) · Maa Ki Muskaan (Hindi)

**Party & celebrations — Any:** Dance Floor Diwali · Lights Out Loud · Weekend Mode On · Shimmer & Shake · Bhangra Weekend · Kuthu Machi · Mass Entry · Thalaivar Theme · Dhol Baaje Re · Puttina Roju Beat

**Party & celebrations — English:** Lights Out Loud · Shimmer & Shake · Dance Floor Diwali (Hindi) · Weekend Mode On (Hindi) · Candles & Confetti · Bhangra Weekend (Punjabi) · Kuthu Machi (Tamil) · Mass Entry (Telugu) · Thalaivar Theme (Tamil) · Dhol Baaje Re (Hindi)

**Friends & get-together — Any:** Yaari Wali Chai · Mitran Di Mehfil · Same Table, Same Jokes · Old Gang, New Town · Snehituda · Adda Forever · Nanbenda Vibe · Rangeela Safar · Jashn-e-Dosti · Open Road Summer

**Friends & get-together — Hindi:** Yaari Wali Chai · Rangeela Safar · Jashn-e-Dosti · Canteen Days · Mitran Di Mehfil (Punjabi) · Kitaab Wale Din · Same Table, Same Jokes (English) · Old Gang, New Town (English) · Snehituda (Telugu) · Adda Forever (Bengali)

**Travel & vacation — Any:** Safar Ki Dhoop · Window Seat · Malai Kaathu · Rangeela Safar · Goa Wali Lehar · Open Road Summer · Highway Kudi · Pahadon Mein · Chill Sunday Mix · Monsoon Postcards

**Love & romance — Any:** Tum Se Hi Shuru · Kaadhal Mazhai · Tumi Ele Tai · Golden Hour With You · Starlit Terrace · Barsaat Ki Dhun · Nuvve Naa Pranam · Slow Dance in Kitchen · Dil Ki Diary · Pahadon Mein

**Love & romance — Hindi:** Tum Se Hi Shuru · Barsaat Ki Dhun · Dil Ki Diary · Pahadon Mein · Kaadhal Mazhai (Tamil) · Pehli Baar · Tumi Ele Tai (Bengali) · Golden Hour With You (English) · Starlit Terrace (English) · Raat Baaki Hai

**Special moments — Any:** Maa Ki Muskaan · Ninaivugal · Graduation Skies · Pehli Baar · First Light · Canteen Days · Shagna Di Raat · Kalyanam Vibes · Milestone · Another Year Brighter

**Special moments — Hindi:** Maa Ki Muskaan · Pehli Baar · Canteen Days · Ninaivugal (Tamil) · Morning Chai Lo-Fi · Dil Ki Diary · Kitaab Wale Din · Graduation Skies (English) · Dhol Baaje Re · First Light (English)

### Initial top-10 output — custom prompts (Tests 13–17)

*Regenerated from the initial (pre-iteration) version, with the intent the rule-based interpreter produced.*

**Test 13 — Nostalgic evening with school friends** → Friends · nostalgic · medium  
Yaari Wali Chai · Old Gang, New Town · Snehituda · Adda Forever · Canteen Days · Kitaab Wale Din · Graduation Skies · Mitran Di Mehfil · Same Table, Same Jokes · Ninaivugal

**Test 14 — Peaceful sunset by the beach** → Travel · calm, dreamy · low  
Window Seat · Malai Kaathu · Safar Ki Dhoop · Pahadon Mein · Chill Sunday Mix · Monsoon Postcards · Pother Gaan · Barsaat Ki Dhun · Goa Wali Lehar · Open Road Summer

**Test 15 — First salary celebration with family** → Special moments · emotional, nostalgic, happy · low  
Maa Ki Muskaan · Ninaivugal · Graduation Skies · Pehli Baar · First Light · Canteen Days · Shagna Di Raat · Kalyanam Vibes · Milestone · Another Year Brighter

**Test 16 — Missing someone who lives far away** → Friends · nostalgic, emotional · medium  
Canteen Days · Yaari Wali Chai · Old Gang, New Town · Snehituda · Graduation Skies · Adda Forever · Mitran Di Mehfil · Kitaab Wale Din · Same Table, Same Jokes · Ninaivugal

**Test 17 — Fun road trip with college friends** → Friends · upbeat, nostalgic · high  
Nanbenda Vibe · Old Gang, New Town · Yaari Wali Chai · Mitran Di Mehfil · Lights Out Loud · Same Table, Same Jokes · Canteen Days · Weekend Mode On · Jashn-e-Dosti · Snehituda

## Initial Evaluation Findings

> **What the first round of testing exposed**
>
> - Language preference did not consistently change recommendation selection.
> - Some songs were repeatedly recommended across different occasions.
> - Broad categories sometimes returned mixed-context recommendations.
> - Custom prompts sometimes lost important contextual information.
> - Test 16 was classified as Friends despite describing long-distance longing.
> - Test 17 focused on friendship but underrepresented the road-trip context.

## Iteration and Improvements

**Why these four scenarios:** the custom prompts in Tests 14–17 scored lowest, and custom text is where the system has to infer intent rather than read it from a category. Test 16 at 2/5 was the clearest failure.

**Problems and root causes found during code inspection**

| Test | Problem | Root cause |
| --- | --- | --- |
| 14 — Peaceful beach sunset | Correct theme and mood, but the list mixed in upbeat beach and mountain/monsoon tracks | The interpreter only outputs a broad occasion (Travel). Songs have no setting-level tags such as beach or sunset, so any calm travel song qualifies |
| 15 — First salary with family | Read as a sentimental family moment; the celebration was lost | "Salary" isn't a keyword. "First" and "family" outvoted "celebration", and only one occasion is kept, so the celebratory side was dropped. With no mood keywords, it fell back to the default moods for Special moments |
| 16 — Missing someone far away | Classified as Friends | No occasion keyword matched. "Miss" mapped to nostalgic/emotional moods, and the fallback maps "nostalgic" to Friends. The system has no concept of longing or long distance |
| 17 — Road trip with college friends | Friendship songs dominated; little road-trip context | Travel ("road", "trip") and Friends ("friends", "college") tied 2–2. The tie was broken alphabetically, so Friends won, and only one occasion is passed to the ranker |

**Cross-cutting causes behind the other findings**

- **Language had limited effect:** language is a simple match / no-match signal worth 15%. Occasion relevance (45%) dominates, so matching-language songs move up only a few places.
- **Repeated songs:** songs tagged with several occasions, plus the 20% popularity weight, let the same high-scoring tracks appear across different occasions.

**What I changed:** I updated the intent interpretation and recommendation logic to address these root causes, then retested the same four prompts with the same language preferences.

## Before-and-After Results

| Test | Scenario | Before | After |
| --- | --- | --- | --- |
| 14 | Peaceful beach sunset | 3.5/5 | 4/5 |
| 15 | First salary with family | 3.5/5 | 4/5 |
| 16 | Missing someone far away | 2/5 | 4/5 |
| 17 | Road trip with college friends | 3.5/5 | 4.5/5 |
| **Average** |  | **3.13/5** | **4.13/5** |

Following the initial evaluation, four custom-prompt scenarios were selected for targeted improvements. The same prompts and language preferences were used for retesting. The average qualitative evaluation score increased from 3.13/5 to 4.13/5 across these four scenarios.

> Tests 1–13 were not retested after the changes. Scores are qualitative judgements from my own review, not user-satisfaction measurements.

## Limitations and Trade-offs

- Illustrative music catalogue rather than a live music database.
- Simulated popularity and trending information.
- Rule-based intent interpretation rather than a production LLM.
- No actual audio playback.
- No real WhatsApp integration or publishing.
- Qualitative evaluation rather than real-user satisfaction measurements.
- No evidence of production-level recommendation accuracy.

## Product Learnings

1. **A recommendation engine must capture multiple dimensions of user intent.** Keeping only one occasion per prompt is what lost the road trip in Test 17 and the celebration in Test 15.
2. **Language preference should influence recommendations without unnecessarily compromising relevance.** A small, binary language signal was too weak to change results noticeably.
3. **A high overall score can hide individual failure cases.** Most scenarios looked reasonable, but Test 16 was a clear misclassification.
4. **Custom prompts require more nuanced interpretation than predefined categories.** All four scenarios chosen for iteration were custom prompts.
5. **Evaluation should lead to prioritised improvements and subsequent validation.** I picked the weakest scenarios, fixed their root causes and retested them with the same inputs.

## What I'm Not Building Right Now

- Image or video understanding of any kind.
- Real WhatsApp integration, Status publishing or access to WhatsApp data.
- Licensed music playback or a live catalogue.
- Live trend data, city-level analytics, or personalisation across sessions.

## Open Questions

- Which LLM provider/model to use for interpreting "Other" descriptions.
- Whether the audio preview should stay visual-only or use short royalty-free clips (rights would need checking).
- Initial ranking weights are starting hypotheses — they need tuning against the evaluation set.

## Full PRD — WhatsApp AI Music Assistant (MVP, v1.0)

*Version 1.0 · 16 November 2026 · Independent concept prototype*

### 1. Document Purpose

This PRD defines the MVP requirements for a portfolio prototype of an occasion-based music recommendation experience for WhatsApp Status. It translates the approved product concept into buildable screens, behaviours, acceptance criteria and implementation boundaries.

This is not an official WhatsApp product specification. The prototype must not imply access to WhatsApp systems, internal data, real Status publishing or licensed music playback.

### 2. Product Objective

Help a user discover and select a suitable music track for a Status with less effort by using an optional occasion selector or a short custom description, then presenting 10 ranked recommendations.

**2.1 User outcome** — The user can provide context, review a relevant shortlist, choose a track and a segment, and reach a simulated Status preview without being forced to use recommendations.

**2.2 Non-goals**

- No image or video understanding, classification or analysis.
- No WhatsApp account connection, publishing integration or access to WhatsApp internal data.
- No live music catalogue, streaming or licensed audio playback integration.
- No production-grade personalisation or real-time trend ingestion.
- No evaluation dashboard or analytics backend in the MVP; evaluation will be conducted after the MVP is built.

### 3. Target User and Core Use Case

Primary user: a frequent WhatsApp Status poster who sometimes spends time deciding which song fits a photo or video. The user wants a relevant starting shortlist but may prefer manual search or no music for some posts.

Core use case: "When I am preparing a Status and want to add music, I want to choose what the Status is about or describe it briefly, so I can quickly find tracks that fit the moment."

### 4. MVP Scope and Prioritisation

**4.1 P0 — Must have**

- A simple simulated Status creation entry point with photo/video selection placeholder or upload interaction.
- An optional occasion selection screen containing the agreed categories.
- An "Other" option with a short free-text description.
- Intent interpretation for custom text, with a transparent fallback if the LLM is unavailable or returns an uncertain result.
- A mock song catalogue stored locally in a structured JSON file.
- A ranking function that returns up to 10 tracks using context relevance and catalogue metadata.
- A recommendation results screen showing song title, artist, language and simple relevance/trend labels.
- A simulated track preview and selectable music segment interaction.
- A Status preview screen and simulated publish confirmation.
- A clear route to skip recommendations or return to manual search.

**4.2 Out of scope**

- Real upload to WhatsApp Status.
- Real audio streaming or actual playable copyrighted songs.
- Live trend data or city-level usage analytics.
- Image/video analysis.
- User accounts, persistent personal profiles or cross-session personalisation.
- Production data collection or real-world performance claims.

### 5. User Flow

1. User opens the prototype landing screen and chooses to create a Status.
2. User selects or uploads a sample image/video, or continues with a placeholder.
3. User opens the music assistant.
4. User either selects an occasion, selects "Other" and types a description, or skips assistance.
5. The system generates 10 recommendations and displays them.
6. User can preview a recommendation using a simulated preview control, select a track, and choose a segment.
7. User reviews a simulated Status preview.
8. User clicks "Publish Status" and sees a prototype-only success confirmation.

### 6. Screen-Level Requirements

**Screen 1 — Status setup**

- Show a clear "Create Status" entry action.
- Allow the user to choose a local image/video if feasible, otherwise show a clearly labelled sample placeholder.
- Provide a "Continue" action to move to music selection.
- Do not inspect, describe or infer content from the selected media.

**Screen 2 — Occasion selection**

- Display the following options: Birthday wishes; Party & celebrations; Friends & get-together; Travel & vacation; Love & romance; Special moments; Other.
- Allow only one occasion to be selected at a time.
- When "Other" is selected, show a text field with concise helper text asking what the Status is about.
- Validate custom text: trim whitespace; reject empty input; set a sensible maximum length (recommended 160 characters).
- Include a visible "Skip" or "Search music manually" option.
- Do not make occasion selection mandatory.

**Screen 3 — Recommendations**

- Show a heading that reflects the selected occasion or interpreted custom intent.
- Display up to 10 unique tracks.
- Each track row/card must show title, artist and language; optional tags may show occasion fit or trend grouping.
- Provide a simulated preview control and a "Select" action.
- Provide "Refresh recommendations", "Change occasion" and "Search manually" actions.
- Do not label mock popularity values as real-time or actual WhatsApp trends.

**Screen 4 — Track and segment selection**

- Show the selected track title and artist.
- Provide a simulated audio preview control; clearly indicate that playback is simulated if no licensed audio is integrated.
- Provide a segment selector with a simple visual timeline or start/end controls.
- Allow the user to confirm the selection or go back to recommendations.

**Screen 5 — Status preview and publish simulation**

- Show the selected media placeholder/sample, selected song and selected segment.
- Provide "Back" to edit music selection.
- Provide "Publish Status" as a simulation only.
- After publish is clicked, show a clear confirmation that the prototype has simulated publishing; do not suggest that a real WhatsApp Status was posted.

### 7. AI and Recommendation Requirements

**7.1 Custom intent interpretation** — For predefined categories, use the selected category directly as the recommendation context. For "Other", use an LLM to convert the text into a small structured intent object. Suggested fields: primary occasion/theme, mood, energy level and optional language hint. The model must not invent a specific user language or location if it was not supplied. Example input: "A fun day out with college friends." Expected interpretation: theme=friendship; mood=upbeat; occasion=get-together. The exact schema can be adjusted during implementation but must remain consistent between the intent interpreter and ranking function.

**7.2 Fallback behaviour**

- If no LLM key is configured, use a simple keyword/rule-based intent fallback for the prototype.
- If the LLM request fails or times out, show a friendly message and allow retry or manual category selection.
- If the description is vague, ask the user to add a little more context or offer a small set of likely categories.
- Never block the user from returning to manual music search.

**7.3 Ranking logic** — Use a deterministic, explainable ranking approach for the first version. Candidate songs should be scored using catalogue metadata. A possible initial score is: 45% context/occasion match, 20% mood match, 15% language/region fit when known, and 20% illustrative popularity/trend score. These weights are starting hypotheses for a prototype, not validated optimal weights. If language or region is unknown, do not fabricate it. Re-normalise available score components or omit the unavailable component. Avoid duplicate tracks in the top 10. Include a deterministic tie-breaker so repeated runs with the same input and catalogue are stable.

**7.4 Song catalogue schema** — Each mock record should include: id, title, artist, language, occasion_tags, mood_tags, energy (for example low/medium/high), popularity_score, trend_score, and optional region_tags. Use fictional/sample metadata or clearly labelled illustrative values. Do not imply that these values come from WhatsApp usage data.

### 8. Data, Privacy and Error Handling

- The selected photo/video must not be sent to an LLM or analysed.
- Only the user-entered custom text may be sent to the configured LLM provider for intent interpretation.
- Do not store custom descriptions beyond what is required for the current prototype session unless explicitly needed and disclosed.
- Do not collect real contact lists, WhatsApp messages or Status-viewer data.
- Keep API keys in environment variables; never commit secrets to GitHub.
- Show useful loading, empty, error and retry states for recommendation generation.

### 9. Non-Functional Requirements

- Responsive layout suitable for mobile-sized screens and desktop review.
- Clear, simple interface with minimal steps and understandable labels.
- Recommendation results should appear promptly; show a loading state while processing.
- Core category-based recommendations should work without an external API key.
- The app should remain usable if the LLM is unavailable.
- Keep components and recommendation logic modular enough to update the catalogue and scoring weights.

### 10. Acceptance Criteria

| Area | Acceptance criterion |
| --- | --- |
| Occasion selection | All six predefined occasion options plus Other are visible and selectable. |
| Optional flow | User can skip occasion selection and reach manual-search placeholder/flow. |
| Custom description | Other reveals a text field; empty input is validated; valid input triggers intent interpretation. |
| No media analysis | Changing or uploading media does not trigger image/video analysis or send media to an AI service. |
| Recommendation count | For a valid context, the results view displays up to 10 unique catalogue entries. |
| Ranking relevance | Tracks with matching occasion/context tags rank ahead of unrelated tracks when other score inputs are comparable. |
| Metadata | Every recommendation displays title, artist and language from the mock catalogue. |
| LLM fallback | If no API key exists or the LLM call fails, the app still offers a usable fallback path. |
| Refresh/change | User can refresh recommendations and change the selected context. |
| Track selection | User can select one recommendation and proceed to segment selection. |
| Preview simulation | The interface clearly distinguishes simulated preview from real audio playback. |
| Publish simulation | The final action shows a prototype-only confirmation and does not claim to publish to WhatsApp. |
| Responsive behaviour | Primary flow remains usable at a narrow mobile viewport and desktop viewport. |

### 11. Suggested Prototype Architecture

- Frontend: React with a responsive component system and simple client-side state.
- Catalogue: local JSON file containing 50–100 illustrative tracks.
- Recommendation engine: local JavaScript/TypeScript module that filters and ranks tracks.
- Custom intent: optional server-side API route calling an LLM provider using an environment variable; include a local fallback.
- Deployment: GitHub repository and Vercel deployment, with environment variables configured securely if an LLM API is used.

The implementation stack is a recommendation, not a hard constraint.

### 12. Post-MVP Evaluation — Not Part of the Build

Evaluation will be designed and run after the MVP is functional. Do not build test-case management, automated evaluation dashboards or analytics instrumentation into this MVP.

- Create 30–50 test scenarios across predefined categories and custom text.
- Score recommendation relevance, intent interpretation, diversity and language/region fit where applicable.
- Test vague inputs, unsupported contexts, API failure and fallback behaviour.
- Conduct small exploratory usability sessions with target users.
- Document observed issues, changes made and results from rerunning the same scenarios.

### 13. Open Decisions for Implementation

- Which LLM provider/model will be used for "Other" intent interpretation, if any?
- Will the prototype use a sample image upload or a static placeholder for the Status media step?
- Will the simulated audio preview use a visual-only control or short royalty-free sample clips? If clips are used, verify rights and source.
- What visual style should the prototype use while avoiding any implication that it is an official WhatsApp interface?
