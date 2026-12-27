---
title: 'Zomato: show the real price and portion before payment'
product: Zomato
category: Food delivery
date: '2026-07-17'
order: 1
featured: true
summary: 'Three candidate fixes for a food delivery marketplace, scored with RICE and narrowed to one Order Preview.'
problem: 'Newer users are surprised twice: by the final price at checkout, and by the portion that arrives.'
insight: 'Both surprises share one root cause. People commit to paying before they have accurate information, so one fix can address both.'
evidence: '60 Google Play reviews, Feb to Jul 2026, plus personal use'
cover: /images/teardowns/zomato-order-preview.png
coverAlt: Wireframe comparing the current Zomato checkout with a proposed Order Preview that shows the price breakdown and portion size above the Pay button
---

> **70% of newer-user reviews I read mentioned confusion between the quoted price and the final checkout price — and portion sizes on discounted items regularly don't match what the price implied.** Both surprises share the same root cause: the user doesn't have accurate information before they commit to paying. Combining them into one "Order Preview" fix scored clearly ahead of two other ideas on RICE.

## How I Got These Ideas

These problems aren't random — they're things I've personally faced ordering on Zomato, and I checked whether others feel the same by reading through 60 Zomato reviews on the Google Play Store, all posted between February and July 2026 (I'm writing this in July 2026, so these are recent, current complaints, not old ones).

## The Four Ideas, Briefly

1. **Price breakdown is buried** — the final price at checkout is often higher than the quoted price, and the breakdown explaining why is hidden above a scroll, easy for a new user to miss.
2. **Delivery partner brand confusion** — sometimes a Zomato order is delivered by someone wearing a competitor's uniform or bag (a gig worker delivering for multiple platforms), making them hard to identify, especially in busy office areas.
3. **Portion size doesn't match expectations** — especially on discounted items, where the quantity received is noticeably smaller than what the price implied, with no size or quantity info shown upfront.
4. **No easy way to find the best-value meal within a budget** across restaurants — users have to manually browse and compare menus themselves.

> **Combining Ideas 1 and 3:** They look different on the surface — one is about price, one is about food quantity — but they share the same root cause: the user doesn't have accurate information before they commit to paying. Both are discovered too late: the price surprise shows up at checkout, and the portion surprise shows up after delivery. Rather than treating these as two separate features, I combined them into one: a single "Order Preview" that shows the real price breakdown and an estimated portion size together, before the user pays — solving both trust gaps in the same moment instead of two separate fixes.

## Comparing the Three Resulting Options with RICE

I scored all three options — the combined idea, plus ideas 2 and 4 — using RICE (Reach x Impact x Confidence, divided by Effort). I anchored Reach to Zomato's real transacting user base: about 20 million monthly transacting users in India as of FY2025 (Zomato's own reported figures), then estimated what share of that base each idea would realistically affect.

| Idea | Reach/month | Impact | Confidence | Effort | RICE |
| --- | --- | --- | --- | --- | --- |
| **A. Order Preview (price + portion)** | ~8.0M | 3 | 50% | 7 mo | 1,714,000 |
| B. Delivery partner identity check | ~3.0M | 1 | 40% | 6 mo | 200,000 |
| C. Cross-restaurant budget discovery | ~10.0M | 2 | 35% | 10 mo | 700,000 |

### Where these numbers come from

- **Option A** — Reach: ~40% of users (price-conscious, discount-driven, or new to the platform) regularly hit price or portion surprises (~8M/month). Impact rated highest (3) because this is directly about money and trust. Confidence 50%, based on personal experience plus the review patterns I found.
- **Option B** — Reach: ~15% of users, concentrated in office areas and dense societies where mis-identifying delivery partners is common (~3M/month). Impact rated medium (1) — annoying and a brand-perception issue, but not a money-loss issue for the user directly.
- **Option C** — Reach: ~50% of users, since almost any price-conscious user could use a budget discovery tool (~10M/month). Impact rated high (2), but Confidence is lower (35%) since this wasn't a complaint I found directly in reviews — it's my own inference about what price-conscious users would want, not something people were already asking for.

Option A comes out clearly ahead — not just on reach, but because it's the only one grounded directly in real, repeated complaints from the reviews I read, and it's about money and trust, which tends to drive churn faster than a missing discovery feature.

## The Chosen Idea — Order Preview (Price + Portion Transparency)

**The problem:** When someone orders on Zomato, especially a discounted item, two things regularly go wrong. First, the price shown while browsing isn't the final price — taxes, delivery fees, and charges get added at checkout, and the breakdown explaining the difference is placed above a scroll, easy for a new user to miss entirely. Second, especially on discounted items, the quantity or portion received often doesn't match what the price implied — one reviewer described ordering a Rs. 270 item at 50% off and receiving a noticeably smaller portion than expected; another described a gulab jamun order arriving at roughly a quarter of the expected size.

### Who this affects

- College students and young working professionals — Zomato's core user base — who are price-conscious and drawn to discounts.
- Users new to Zomato, or switching from Swiggy or EatClub, who don't yet know where to look for the price breakdown.
- From the reviews I read, roughly 70% of comments from newer users specifically mentioned confusion around final price versus quoted price.

### Why now

> Zomato holds a significant share of the food delivery market alongside Swiggy, but newer entrants like Swiggy Instamart-style competitors, EatSure, and EatClub are competing hard on visible value (buy-one-get-one offers, clear pricing). Transparency is a low-cost way for an established player like Zomato to defend trust while newer players are still building their own reputation — waiting until this becomes a visible churn driver is more expensive than fixing it now.

### What I'd build

A single "Order Preview" block shown directly above the Pay button at checkout — not buried above a scroll — showing the full price breakdown (item total, delivery fee, taxes) in one place. Alongside it, an estimated portion size or quantity tag on discounted items specifically (for example, "~40g per piece" or "2 medium rotis"), sourced from the restaurant at the time they list the item.

**Wireframe:** Today, the price breakdown is hidden above a scroll and portion size isn't shown at all. The proposed version puts both directly above the Pay button, so neither surprise happens after the order is placed.

**How I'd know if it's working:**

- Drop in support tickets or complaints specifically mentioning "price higher than shown" or "portion smaller than expected."
- Repeat order rate on discounted items specifically, before and after the change.

**A number that tells us if something's going wrong:** If cart abandonment at the checkout screen goes up after this ships, that could mean showing the full price breakdown upfront is discouraging orders rather than just informing people — worth watching closely, since the goal is trust, not fewer orders.

![Wireframe comparing the current Zomato checkout with a proposed Order Preview that shows the price breakdown and portion size above the Pay button](/images/teardowns/zomato-order-preview.png "Wireframe: price breakdown and portion size, shown directly above Pay")

## Why Not the Other Two

- **Delivery partner identity (Option B):** this is a real problem and genuinely affects brand perception, but it's closer to an operations/dispatch problem than a product design one — the fix depends on restaurant-side data entry and delivery partner compliance, which is harder to control from the app alone. Lower reach and impact than Option A, and the RICE score reflects that.
- **Cross-restaurant budget discovery (Option C):** a genuinely useful growth feature, and it scores reasonably on reach, but the confidence is lower because it wasn't something people were directly complaining about in the reviews I read — it's my own inference about an unmet need, not a validated one yet. It also needs a much heavier backend investment (cross-restaurant ranking and recommendation logic) than Option A. Worth revisiting as a second priority, not the first fix.

## Open Questions and Risks

- Portion-size labelling depends on restaurants entering accurate data — with nearly 300,000 restaurant partners, getting consistent compliance is a real operational challenge, not just a UI change.
- Some restaurants may resist disclosing exact portion sizes if it makes inconsistent food quality more visible — this could create friction with restaurant partners, not just users.
- My evidence here is personal experience plus 60 Play Store reviews (Feb-July 2026) — real and recent, but still secondary research, not structured interviews. The reach and impact numbers above are estimates built on that, not confirmed data.
