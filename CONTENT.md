# Content wishlist — fill in what you can

The site is live-ready, but these specifics are what turn it into a great fundraising tool.
Hand this to Anthula / Anthony / Dionne — even partial answers help. Everything here has a
placeholder spot in the code (search for `TODO` in `src/data/site.ts`).

## 1. Player stories (highest impact)
For each MATCH-funded kid, a short profile:
- Name, age, hometown/background
- How they were found / when they joined
- What their training week looks like
- Their dream ("play at Wimbledon", "represent SA")
- A good photo

Drop them into the CMS at `/admin` → Players (or send them to whoever manages the site).

## 2. Money
- What does one funded player cost per month, roughly? (coaching / fitness / entries+travel / kit)
  → fill in `playerCosts` in `src/data/site.ts`
- Preferred donation channel: SnapScan code? GivenGain page? EFT banking details?
  → `donationUrl` in `src/data/site.ts`

## 3. Current campaign
Is there a live goal right now? e.g. "Send 4 players to nationals — need R80,000 by March."
→ fill in `campaign` in `src/data/site.ts` (title, description, goal, raised, deadline).
A progress bar appears on the homepage automatically. Set to `null` to hide.

## 4. Registration & tax
- NPO number? PBO number? Section 18A approved (tax-deductible receipts)?
  → `registration` in `src/data/site.ts`. The Section 18A badge alone is worth a lot to
  corporate donors — if the foundation has it, we should shout about it.

## 5. Testimonials
- One quote each from: a player's parent, a player, an existing sponsor or partner
- Bonus: a line from Lloyd Harris or another pro about the academy

## 6. Sponsors & partners
- Logos/names of current or past sponsors → we'll add a "Backed by" wall (nobody wants to be first)

## 7. Ongoing
- One photo + two lines after every tournament the kids play → CMS → News
- Any fixtures/events calendar worth publishing?
