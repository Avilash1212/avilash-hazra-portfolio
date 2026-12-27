---
title: 'Rapido: put extra fares and refunds on the record'
product: Rapido
category: Mobility
date: '2026-07-12'
order: 5
featured: false
summary: 'Three short case studies on one ride-hailing app, compared with RICE.'
problem: 'Extra cash paid to a driver leaves no record, and refunds land in a wallet most people barely use.'
insight: 'Fare transparency ranks first because it is about money and trust, which decide whether someone keeps using the app.'
evidence: 'Daily personal use, colleagues, and an informal check with 28 people'
cover: /images/teardowns/rapido-fare-transparency.png
coverAlt: 'Three-screen wireframe: driver requests extra fare, ride history shows the breakdown, refund goes to a bank account'
---

> **When a driver asks for extra cash mid-ride, that payment vanishes with no record — leaving office commuters with no proof for reimbursement, and refunds landing in an under-used in-app wallet instead of a bank account.** Of three ideas scored here, fare transparency comes out clearly ahead — not just on reach, but because money and trust is what actually makes or breaks whether someone keeps using an app.

## How I Got These Ideas

All three ideas here come from things I've personally run into using Rapido, plus conversations with colleagues who face the same routes and situations. I haven't done formal user interviews or a large survey — for Idea 1, I did ask 28 people in my own office as an informal check, which I've noted below. Everywhere else, I'm calling out clearly what's personal experience versus reasoning, so it's clear how much weight to put on each claim.

## Case Study 1 — Show Ride Availability Nearby

**The problem:** When someone is in a remote area, or trying to book late at night, the app doesn't show whether any vehicles are actually around. If a vehicle count or availability signal was visible, people would know there's a real chance of getting a ride. Right now, without that signal, people search once or twice, get no luck, and just give up and assume there's nothing available nearby — even if that's not actually true.

**Who this affects:** Mainly college students and young working professionals without their own vehicle, who depend on public transport or Rapido to get around, especially outside their home city or state.

### Why now

> Rapido is competing with two much bigger players in India who already have strong market share. A feature like this — something that genuinely reduces the uncertainty of booking a ride — is the kind of thing that could set Rapido apart, rather than just competing on price.

### What I'd build

When someone opens the app to book a ride, show a simple high / medium / low availability signal for the vehicle type they want, refreshed in real time. If they're searching for a bike and there are none nearby but cabs or autos are available, show that too — so they know it's not that there are zero vehicles nearby, just none of the type they wanted.

**How I'd know if it's working:**

- How many people still try to book a ride even after seeing a low-availability signal, and whether they succeed — this tells us if the signal is actually trustworthy.
- App store, Reddit, and Twitter reviews once this feature is live, to see if people mention it unprompted.

**A number that tells us if something's going wrong:**

- How many people complain about the new feature itself (e.g. inaccurate availability shown).
- Of people who try once and don't get a ride, how many simply stop trying altogether afterward — this tells us if the uncertainty problem is still not solved.

> **What I actually did to check this:** This is mainly a problem me and my colleagues face regularly — especially visiting remote work sites and trying to get a ride home late at night. From what people have told me, this is especially hard for women getting late from work. I also asked 28 people in my own office directly: 22 men and 6 women. All 6 women said this is a real problem they face. Of the 22 men, 10 said the same; the rest said they're comfortable using a public bus or flagging down a random auto instead.

## Case Study 2 — Show the Driver's Exact Location or Nearby Landmark

**The problem:** Once a ride is booked and a driver accepts it, the app doesn't show a landmark or place name for where the driver currently is — just a dot on a map. For someone who isn't great at reading maps, or someone visiting a big city for the first time, that dot doesn't mean much. A named landmark would make it far easier to actually find each other.

**Who this affects:** Mainly people in smaller cities, or people who've just installed Rapido for the first time and aren't yet familiar with the area they're in.

### Why now

> As Rapido expands further into India, making the app easier for less map-literate or first-time users directly helps with keeping new users around instead of losing them to confusion in the first few rides.

### What I'd build

Right below the driver's name and vehicle number — the first thing people check once a ride is confirmed — show a nearby landmark or place name for where the driver currently is. This also helps in the fairly common case where GPS shows the driver in the wrong spot; if the rider can see roughly where the driver actually is, they can guide the driver directly and save both people time.

**How I'd know if it's working:**

- Launch this first for new users in metro cities and people who've recently relocated, and track their reviews and feedback specifically.
- Time between ride acceptance and pickup, for users with this feature versus without it.

> **What I actually did to check this:** This one is mostly based on my own usage — I use Rapido about twice a day, most days, for the last two months. Based on that, I've personally faced this problem roughly 80% of the time, especially when GPS shows an incorrect location or the driver themselves isn't confident reading maps. I haven't validated this beyond my own experience yet, so I'd treat this as a lower-confidence idea until I check it with a few other users.

## Case Study 3 — Fare Transparency + In-App Payment + Wallet-to-Bank Transfer  (Top RICE Score)

**The problem:** On longer rides (30+ km) or rides through heavy traffic, drivers often ask riders for extra cash on the spot. Even when the rider pays, this extra amount never shows up in the ride history — so there's no record of it. This is a real problem for people who use Rapido for office travel and need to claim reimbursement, since they have no proof they paid more than what the app originally showed.

There's a second, related problem: when someone does complain and gets a refund, it lands in their Rapido wallet — which most people barely use. So the money just sits there unused, which isn't much better than not getting refunded at all.

**Who this affects:** Mainly working professionals who travel around the city for office work and use Rapido regularly for it.

### Why now

> This is a straightforward transparency issue tied directly to money, which makes it urgent — unresolved fare disputes are exactly the kind of thing that pushes people to quietly stop using an app, even if they don't formally complain first.

### What I'd build

When a driver asks for extra money mid-ride and the rider agrees to pay, the rider's bank account (already linked to the app) generates a QR code for that exact extra amount. Once paid, it's automatically added to that ride's fare history — giving the rider a clear receipt, and giving Rapido visibility into which routes or conditions are causing drivers to ask for more. For the refund side, allow people to directly transfer refunded money to their bank account, instead of it defaulting into an under-used in-app wallet.

**Wireframe:** A rough sketch of the flow: mid-ride, the driver requests extra money for traffic. The rider agrees and pays through a QR code linked to their bank account. That payment then shows up in the ride's history with a clear breakdown, and if a refund is later issued, the rider can choose to send it straight to their bank account instead of the Rapido wallet.

**How I'd know if it's working:**

- Number of fare-related complaints before this feature versus after — this is the main signal.
- **Northstar metric:** % of refunded users who choose to transfer the refund straight to their bank account, instead of leaving it in the wallet.

**A number that tells us if something's going wrong:** % of users still using the Rapido wallet to pay after getting a refund — if this stays high, it likely means the bank-transfer option isn't visible or trusted enough yet.

![Three-screen wireframe: driver requests extra fare, ride history shows the breakdown, refund goes to a bank account](/images/teardowns/rapido-fare-transparency.png "Wireframe: extra fare request, itemised history, refund to bank")

> **What I actually did to check this:** This comes from personal and colleague experience using Rapido for office travel, particularly on longer routes with heavy traffic. I haven't run a structured survey for this one yet, so I'd treat the numbers above as reasoned estimates, not validated data.

## Comparing All Three Using RICE

RICE score = (Reach x Impact x Confidence) / Effort. I anchored Reach to Rapido's real user base — about 75 to 80 million monthly active users in India as of early-to-mid 2026 — and then estimated what share of that base each idea would realistically affect, since I don't have exact figures for each specific behavior.

| Idea | Reach/month | Impact | Confidence | Effort | RICE |
| --- | --- | --- | --- | --- | --- |
| 1. Ride availability signal | ~6.0M | 2 | 45% | 7 mo | 771,000 |
| 2. Driver landmark/location | ~3.0M | 1 | 35% | 4 mo | 262,500 |
| **3. Fare transparency + wallet transfer** | ~10.0M | 3 | 45% | 10 mo | 1,350,000 |

### Where these numbers come from

- **Idea 1** — Reach: estimated 8% of Rapido's ~75M MAU who regularly search in low-availability areas. Confidence: personal experience + a 28-person office survey.
- **Idea 2** — Reach: estimated 4% of MAU, mostly new users and metro newcomers. Confidence: mainly my own daily-use experience, not yet checked with others.
- **Idea 3** — Reach: estimated 13% of MAU, working professionals using Rapido for office commutes. Confidence: personal + colleague experience and reasoning, not a formal survey.

Case Study 3 (fare transparency + wallet-to-bank transfer) comes out clearly ahead — not just because it reaches more people, but because the impact per person is highest: this is about money and trust, which tends to make or break whether someone keeps using an app. That matches my own instinct going in, but running the numbers is what actually confirms it rather than just assuming it.

## Open Questions and Risks

- Linking a bank account inside the app raises real security and compliance questions — this would need proper review with a payments/compliance team before going further, not something to hand-wave.
- Drivers may push back if fare requests become fully visible and tracked — worth thinking about how this affects driver trust and adoption, not just the rider side.
- All three confidence numbers here are based on personal experience and small informal checks, not structured research — the next real step, before building any of these, would be a proper user survey or interviews to validate the reach and impact numbers.
