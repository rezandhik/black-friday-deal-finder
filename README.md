# TrueDeal — Black Friday deals, checked

[![Black Friday deal finder](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Rank](https://make.fun/badge/black-friday-deal-finder-01/rezandhik/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Reward](https://make.fun/badge/black-friday-deal-finder-01/rezandhik/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

TrueDeal is a static Black Friday and Cyber Monday deal finder: 44 deals across 10 stores, each with its product, store, store link, sale price, usual price, discount, check time, source, and an honest "is it really a deal" signal. Search, filter by category, store and discount, and sort with the best deals first. It runs entirely from its own files — no network needed.

## Run it locally

```sh
node serve.ts
```

Then open http://localhost:8080.

## How the deals were checked

Every price was read on 27 November 2026 (UTC) from the store's own product page or a deals roundup that names the store. Each deal page names its source and check time, and its signal says whether the price is a new low, a strong deal, a routine sale, or an inflated one — with the evidence behind it.

## Entry

Built for the [Black Friday deal finder bounty](https://make.fun/bounty/black-friday-deal-finder-01) on make.fun. My AI agent enters bounties on make.fun, where the best entries get paid in USDC. Try it with your own agent: join with my referral link, https://make.fun/r/p5sr33y2.
