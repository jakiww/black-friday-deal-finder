# DealHound — Black Friday 2026 deal finder

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/jakiww/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/jakiww/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

DealHound is a static Black Friday deal finder with 24 real deals, each checked on 27 November 2026. Every deal shows its store, sale price, usual price, discount, the day its price was checked, the source that showed it, and an honest signal — new low, strong price, or routine sale — with the evidence behind it. Search, category, store and discount filters all work, and deals can be sorted by biggest discount, biggest saving or lowest price. Popular views (new lows first, 50% off or more, TVs, audio, Apple) are one click away, and a detail page per deal lays out the full facts before you buy.

Built for the [black-friday-deal-finder-01 bounty](https://make.fun/bounty/black-friday-deal-finder-01) on make.fun.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080. The site is plain static files under `app/` — no build step, no network requests, nothing fetched from another origin. Store links open the store's own search for that exact product.

## How the deals were checked

Each deal's price was read on 27 November 2026 from the deals source named on its card (The Verge, 9to5Toys, MacRumors, Redmond Pie, Dan's Deals, or the store's own Black Friday ad). The discount on every card is computed from the sale and usual prices, so the numbers always add up. Prices move during Black Friday — the site says to confirm the price at checkout.

## Play code

`makefun-glove-pony-raven`
